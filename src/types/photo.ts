export interface Photo {
  id: string;
  galleryId: string;
  order: number;
  caption: string | null;
  originalUrl: string;
  largeUrl: string;
  thumbnailUrl: string;
  width: number;
  height: number;
  sizeBytes: number;
  createdAt: string;
  updatedAt: string;
}

export interface UploadItem {
  file: File;
  galleryId: string;
  progress: number;
  status: "pending" | "uploading" | "done" | "error";
  error?: string;
}
