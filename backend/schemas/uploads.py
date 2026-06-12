from datetime import datetime

from pydantic import BaseModel


class UploadedFileResponse(BaseModel):
    filename: str
    content_type: str
    size_bytes: int
    storage_path: str
    uploaded_at: datetime
