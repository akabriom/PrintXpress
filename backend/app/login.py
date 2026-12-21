from fastapi import APIRouter, BackgroundTasks, HTTPException, Request, Response
from pydantic import BaseModel, Field

from app.cards import CardLogin, deliver, roster
from app.config import get_settings

router = APIRouter(prefix="/api/auth")
login = CardLogin()
config = get_settings()


class Scan(BaseModel):
    code: str = Field(min_length=1, max_length=2048)


class Check(BaseModel):
    challenge: str = Field(max_length=64)
    pin: str = Field(pattern=r"^[0-9]{6}$")


@router.post("/scan")
def scan(data: Scan, request: Request, tasks: BackgroundTasks):
    if not all((config.card_csv, config.smtp_host, config.smtp_user,
                config.smtp_password, config.smtp_from)):
        raise HTTPException(503, "Card login is not configured")
    try:
        email = roster(config.card_csv).get(data.code.strip())
    except (OSError, ValueError, KeyError, AttributeError):
        raise HTTPException(503, "Roster unavailable") from None
    result = login.begin(data.code.strip(), request.client.host if request.client else "", email)
    if not result:
        raise HTTPException(429, "Please wait before scanning again")
    challenge, pin = result
    if email:
        tasks.add_task(deliver, config, email, pin)
    return {"challenge": challenge}


@router.post("/verify")
def verify(data: Check, response: Response):
    token = login.verify(data.challenge, data.pin)
    if not token:
        raise HTTPException(401, "Invalid or expired code")
    response.set_cookie("px_session", token, httponly=True, secure=config.secure_cookie,
                        samesite="lax", max_age=3600, path="/api")
    return {"ok": True}


def student(request: Request):
    email = login.identity(request.cookies.get("px_session"))
    if not email:
        raise HTTPException(401, "Sign in required")
    return email


@router.get("/session")
def session(request: Request, response: Response):
    student(request)
    response.headers["Cache-Control"] = "no-store"
    return {"ok": True}


@router.post("/logout")
def logout(request: Request, response: Response):
    login.identity(request.cookies.get("px_session"), logout=True)
    response.delete_cookie("px_session", path="/api", secure=config.secure_cookie, httponly=True)
    return {"ok": True}
