from fastapi import APIRouter, UploadFile, File, Depends, HTTPException
from typing import List

from sqlalchemy.orm import Session

import os
import shutil
from datetime import datetime

from app.db import get_db
from app.models import Document, Notification
from app.sse import broadcast_notification

router = APIRouter()

UPLOAD_DIR = "app/uploads"

os.makedirs(UPLOAD_DIR, exist_ok=True)


@router.post("/upload")
async def upload_files(
    files: List[UploadFile] = File(...),
    db: Session = Depends(get_db)
):

    uploaded_docs = []

    for file in files:

        # validate PDF
        if file.content_type != "application/pdf":
            raise HTTPException(
                status_code=400,
                detail=f"{file.filename} is not a PDF"
            )

        file_path = os.path.join(
            UPLOAD_DIR,
            file.filename
        )

        # save file
        with open(file_path, "wb") as buffer:
            shutil.copyfileobj(file.file, buffer)

        file_size = os.path.getsize(file_path)

        document = Document(
            filename=file.filename,
            file_size=file_size,
            file_type=file.content_type,
            file_path=file_path,
            status="complete"
        )

        db.add(document)

        uploaded_docs.append(document)

    db.commit()

    # bulk notification
    if len(files) > 3:

        notification_message = (
            f"{len(files)} files uploaded successfully"
        )

        notification = Notification(
            message=notification_message,
            type="success"
        )

        db.add(notification)
        db.commit()

        await broadcast_notification({
            "message": notification_message,
            "type": "success",
            "timestamp": datetime.now().isoformat()
        })

    return {
        "message": "Files uploaded successfully",
        "count": len(files)
    }