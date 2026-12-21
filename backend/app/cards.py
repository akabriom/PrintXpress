"""Single-process campus card login. Keep the roster outside the repository."""
import csv
import secrets
import smtplib
import ssl
from collections import deque
from email.message import EmailMessage
from functools import lru_cache
from threading import Lock
from time import monotonic


@lru_cache
def roster(path):
    rows = {}
    with open(path, encoding="utf-8-sig", newline="") as stream:
        for row in csv.DictReader(stream):
            card, email = row["code"].strip(), row["email"].strip().lower()
            if not card or card in rows or email.count("@") != 1 or any(
                c.isspace() or c in ",;<>:" for c in email
            ):
                raise ValueError("Invalid roster or duplicate card")
            rows[card] = email
    if not rows or len(set(rows.values())) != len(rows):
        raise ValueError("Expected one card per student")
    return rows


def deliver(config, email, pin):
    msg = EmailMessage()
    msg["Subject"] = "Your PrintXpress sign-in code"
    msg["From"] = config.smtp_from
    msg["To"] = email
    msg.set_content(f"Enter {pin} in PrintXpress within 5 minutes. "
                    "If you did not request this, ignore this message.")
    with smtplib.SMTP(config.smtp_host, config.smtp_port, timeout=12) as server:
        server.starttls(context=ssl.create_default_context())
        server.login(config.smtp_user, config.smtp_password)
        server.send_message(msg)


class CardLogin:
    def __init__(self):
        self.lock = Lock()
        self.pending = {}
        self.sessions = {}
        self.requests = deque()

    def begin(self, card, ip, email):
        with self.lock:
            now = monotonic()
            while self.requests and self.requests[0][0] <= now - 600:
                self.requests.popleft()
            if (len(self.requests) >= 500
                    or sum(addr == ip for _, addr, _ in self.requests) >= 30
                    or sum(key == card for _, _, key in self.requests) >= 4
                    or any(key == card and now - t < 60 for t, _, key in self.requests)):
                return None
            self.requests.append((now, ip, card))
            self.pending = {k: v for k, v in self.pending.items() if v[0] > now}
            challenge = secrets.token_urlsafe(32)
            pin = f"{secrets.randbelow(1000000):06}"
            if email:
                self.pending[challenge] = (now + 300, email, pin, 5)
            return challenge, pin

    def verify(self, challenge, pin):
        with self.lock:
            record = self.pending.pop(challenge, None)
            now = monotonic()
            if not record or record[0] <= now:
                return None
            expiry, email, expected, tries = record
            if not secrets.compare_digest(expected, pin):
                if tries > 1:
                    self.pending[challenge] = (expiry, email, expected, tries - 1)
                return None
            token = secrets.token_urlsafe(32)
            self.sessions = {k: v for k, v in self.sessions.items() if v[0] > now}
            self.sessions[token] = (now + 3600, email)
            return token

    def identity(self, token, logout=False):
        with self.lock:
            expiry, email = self.sessions.get(token, (0, None))
            if logout or expiry <= monotonic():
                self.sessions.pop(token, None)
                return None
            return email
