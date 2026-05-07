from fastapi import (
    APIRouter,
    Depends,
    HTTPException
)

from sqlalchemy.orm import Session

from app.db import get_db
from app.models import Notification

router = APIRouter()


@router.get("/notifications")
def get_notifications(
    db: Session = Depends(get_db)
):

    notifications = db.query(Notification).order_by(
        Notification.created_at.desc()
    ).all()

    return notifications


@router.patch("/notifications/{notification_id}/read")
def mark_notification_read(
    notification_id: str,
    db: Session = Depends(get_db)
):

    notification = db.query(Notification).filter(
        Notification.id == notification_id
    ).first()

    if not notification:
        raise HTTPException(
            status_code=404,
            detail="Notification not found"
        )

    notification.is_read = True

    db.commit()

    return {
        "message": "Notification marked as read"
    }


@router.patch("/notifications/read-all")
def mark_all_read(
    db: Session = Depends(get_db)
):

    notifications = db.query(Notification).all()

    for notification in notifications:
        notification.is_read = True

    db.commit()

    return {
        "message": "All notifications marked as read"
    }