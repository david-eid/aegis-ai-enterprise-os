from datetime import UTC, datetime
from pathlib import Path
from uuid import uuid4

from fastapi import HTTPException, UploadFile, status

from config import Settings
from schemas.uploads import UploadedFileResponse


class FileStorageService:
    def __init__(self, settings: Settings) -> None:
        self.settings = settings

    async def store(self, file: UploadFile) -> UploadedFileResponse:
        content = await file.read()
        if len(content) > self.settings.max_upload_bytes:
            raise HTTPException(
                status_code=status.HTTP_413_REQUEST_ENTITY_TOO_LARGE,
                detail=f"File exceeds {self.settings.max_upload_mb}MB limit.",
            )

        safe_name = Path(file.filename or "upload.bin").name
        storage_name = f"{uuid4().hex}-{safe_name}"
        storage_path = self.settings.upload_dir / storage_name
        storage_path.write_bytes(content)

        return UploadedFileResponse(
            filename=safe_name,
            content_type=file.content_type or "application/octet-stream",
            size_bytes=len(content),
            storage_path=str(storage_path),
            uploaded_at=datetime.now(UTC),
        )
