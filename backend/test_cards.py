import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

from app.cards import CardLogin, roster


class TestCards(unittest.TestCase):
    def setUp(self):
        self.login = CardLogin()
        self.email = "test@example.invalid"
        self.challenge, self.pin = self.login.begin("001", "ip", self.email)

    def test_roster(self):
        with tempfile.TemporaryDirectory() as folder:
            path = Path(folder) / "test.csv"
            path.write_text("code,email\n001,test@example.invalid\n")
            self.assertEqual(roster(path)["001"], self.email)

    def test_session_and_replay(self):
        token = self.login.verify(self.challenge, self.pin)
        self.assertEqual(self.login.identity(token), self.email)
        self.assertIsNone(self.login.verify(self.challenge, self.pin))
        self.login.identity(token, logout=True)
        self.assertIsNone(self.login.identity(token))

    def test_expiry(self):
        with patch("app.cards.monotonic", return_value=float("inf")):
            self.assertIsNone(self.login.verify(self.challenge, self.pin))

    def test_unknown(self):
        key, pin = self.login.begin("missing", "ip", None)
        self.assertIsNone(self.login.verify(key, pin))

    def test_attempt_limit(self):
        for _ in range(5):
            self.assertIsNone(self.login.verify(self.challenge, "wrong"))
        self.assertIsNone(self.login.verify(self.challenge, self.pin))

    def test_cooldown(self):
        self.assertIsNone(self.login.begin("001", "other", self.email))
