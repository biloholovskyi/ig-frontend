"use client";

import { useRef } from "react";
import { Upload } from "lucide-react";
import { MAX_FILE_SIZE_MB, ACCEPTED_IMAGE_TYPES } from "@/constants";
import { useUploadStore } from "@/stores/upload.store";

interface PhotoUploadProps {
  galleryId: string;
}

export function PhotoUpload({ galleryId }: PhotoUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const { addFiles } = useUploadStore();

  function handleFiles(files: FileList | null) {
    if (!files) return;
    // TODO: validate file size and type
    // TODO: addFiles(Array.from(files), galleryId) → upload queue
    addFiles(Array.from(files), galleryId);
  }

  return (
    <div
      onDrop={(e) => { e.preventDefault(); handleFiles(e.dataTransfer.files); }}
      onDragOver={(e) => e.preventDefault()}
      onClick={() => inputRef.current?.click()}
      className="border-2 border-dashed border-gray-300 rounded-xl p-12 text-center cursor-pointer hover:border-accent-400 hover:bg-accent-50 transition-colors"
    >
      <Upload className="mx-auto mb-3 text-gray-400" size={32} />
      <p className="text-gray-600 font-medium">Drop photos here or click to upload</p>
      <p className="text-gray-400 text-sm mt-1">
        Max {MAX_FILE_SIZE_MB}MB · {ACCEPTED_IMAGE_TYPES.join(", ")}
      </p>
      <input
        ref={inputRef}
        type="file"
        multiple
        accept={ACCEPTED_IMAGE_TYPES.join(",")}
        className="hidden"
        onChange={(e) => handleFiles(e.target.files)}
      />
    </div>
  );
}
