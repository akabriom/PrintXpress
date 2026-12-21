from enum import Enum
from typing import Optional
from datetime import datetime
from uuid import uuid4

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware

from app.config import get_settings

settings = get_settings()
app = FastAPI(title=settings.app_name, version="0.2.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.allowed_origins,
    allow_credentials=True,
    allow_methods=["GET", "POST", "PUT", "DELETE"],
    allow_headers=["*"],
)


@app.get("/api/health", tags=["health"])
def health_check() -> dict[str, str | bool]:
    return {"status": "ok", "service": "CampusPrint API", "supabase_configured": settings.supabase_configured}


class PrintStatus(str, Enum):
    SUBMITTED = "submitted"
    ACCEPTED = "accepted"
    PRINTING = "printing"
    READY = "ready"
    COLLECTED = "collected"
    REJECTED = "rejected"


class PrintType(str, Enum):
    REMOTE = "remote"
    WALK_IN = "walk_in"


# In-memory storage for demonstration
# In production, this would be a proper database
orders_db: dict[str, dict] = {}


@app.post("/api/orders", tags=["orders"])
def create_order(order: dict) -> dict:
    """Create a new print order"""
    order_id = str(uuid4())[:8]
    new_order = {
        "id": order_id,
        "student_id": order.get("student_id"),
        "document_name": order.get("document_name"),
        "pages": order.get("pages", 1),
        "copies": order.get("copies", 1),
        "print_type": order.get("print_type", PrintType.REMOTE.value),
        "color": order.get("color", False),
        "size": order.get("size", "A4"),
        "cost": order.get("cost", 0.0),
        "status": PrintStatus.SUBMITTED.value,
        "created_at": datetime.now().isoformat(),
        "pickup_time": order.get("pickup_time"),
        "payment_status": "pending" if order.get("print_type") == PrintType.WALK_IN.value else "paid",
    }
    orders_db[order_id] = new_order
    return new_order


@app.get("/api/orders", tags=["orders"])
def list_orders(status: Optional[str] = None) -> list[dict]:
    """List all orders, optionally filtered by status"""
    orders = list(orders_db.values())
    if status:
        orders = [o for o in orders if o["status"] == status]
    return orders


@app.get("/api/orders/{order_id}", tags=["orders"])
def get_order(order_id: str) -> dict:
    """Get a specific order by ID"""
    if order_id not in orders_db:
        raise HTTPException(status_code=404, detail="Order not found")
    return orders_db[order_id]


@app.put("/api/orders/{order_id}/accept", tags=["orders"])
def accept_order(order_id: str) -> dict:
    """Accept an order for printing"""
    if order_id not in orders_db:
        raise HTTPException(status_code=404, detail="Order not found")
    order = orders_db[order_id]
    order["status"] = PrintStatus.ACCEPTED.value
    order["accepted_at"] = datetime.now().isoformat()
    return order


@app.put("/api/orders/{order_id}/start", tags=["orders"])
def start_print(order_id: str) -> dict:
    """Start printing an accepted order"""
    if order_id not in orders_db:
        raise HTTPException(status_code=404, detail="Order not found")
    order = orders_db[order_id]
    order["status"] = PrintStatus.PRINTING.value
    order["printing_started_at"] = datetime.now().isoformat()
    return order


@app.put("/api/orders/{order_id}/complete", tags=["orders"])
def complete_order(order_id: str) -> dict:
    """Mark an order as ready for pickup"""
    if order_id not in orders_db:
        raise HTTPException(status_code=404, detail="Order not found")
    order = orders_db[order_id]
    order["status"] = PrintStatus.READY.value
    order["completed_at"] = datetime.now().isoformat()
    return order


@app.put("/api/orders/{order_id}/collect", tags=["orders"])
def collect_order(order_id: str) -> dict:
    """Mark an order as collected"""
    if order_id not in orders_db:
        raise HTTPException(status_code=404, detail="Order not found")
    order = orders_db[order_id]
    order["status"] = PrintStatus.COLLECTED.value
    order["collected_at"] = datetime.now().isoformat()
    return order


@app.put("/api/orders/{order_id}/reject", tags=["orders"])
def reject_order(order_id: str, reason: str = "Invalid document") -> dict:
    """Reject an order"""
    if order_id not in orders_db:
        raise HTTPException(status_code=404, detail="Order not found")
    order = orders_db[order_id]
    order["status"] = PrintStatus.REJECTED.value
    order["rejection_reason"] = reason
    return order


@app.delete("/api/orders/{order_id}", tags=["orders"])
def delete_order(order_id: str) -> dict:
    """Delete an order (after collection or rejection)"""
    if order_id not in orders_db:
        raise HTTPException(status_code=404, detail="Order not found")
    del orders_db[order_id]
    return {"message": "Order deleted successfully"}


@app.post("/api/payments/confirm", tags=["payments"])
def confirm_payment(order_id: str) -> dict:
    """Confirm counter payment for a walk-in order"""
    if order_id not in orders_db:
        raise HTTPException(status_code=404, detail="Order not found")
    order = orders_db[order_id]
    order["payment_status"] = "paid"
    order["payment_confirmed_at"] = datetime.now().isoformat()
    return order


@app.get("/api/stats", tags=["stats"])
def get_stats() -> dict:
    """Get system statistics"""
    orders = list(orders_db.values())
    return {
        "total_orders": len(orders),
        "pending": len([o for o in orders if o["status"] == PrintStatus.SUBMITTED.value]),
        "accepted": len([o for o in orders if o["status"] == PrintStatus.ACCEPTED.value]),
        "printing": len([o for o in orders if o["status"] == PrintStatus.PRINTING.value]),
        "ready": len([o for o in orders if o["status"] == PrintStatus.READY.value]),
        "collected": len([o for o in orders if o["status"] == PrintStatus.COLLECTED.value]),
    }