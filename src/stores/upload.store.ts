import { create } from "zustand";
import type { UploadItem } from "@/types";

interface UploadState {
  queue: UploadItem[];
  addFiles: (files: File[], galleryId: string) => void;
  updateProgress: (fileId: string, progress: number) => void;
  markDone: (fileId: string) => void;
  markError: (fileId: string, error: string) => void;
  clearDone: () => void;
}

export const useUploadStore = create<UploadState>((set) => ({
  queue: [],

  addFiles: (files, galleryId) =>
    set((state) => ({
      queue: [
        ...state.queue,
        ...files.map((file) => ({
          file,
          galleryId,
          progress: 0,
          status: "pending" as const,
        })),
      ],
    })),

  updateProgress: (fileName, progress) =>
    set((state) => ({
      queue: state.queue.map((item) =>
        item.file.name === fileName
          ? { ...item, progress, status: "uploading" as const }
          : item
      ),
    })),

  markDone: (fileName) =>
    set((state) => ({
      queue: state.queue.map((item) =>
        item.file.name === fileName
          ? { ...item, progress: 100, status: "done" as const }
          : item
      ),
    })),

  markError: (fileName, error) =>
    set((state) => ({
      queue: state.queue.map((item) =>
        item.file.name === fileName
          ? { ...item, status: "error" as const, error }
          : item
      ),
    })),

  clearDone: () =>
    set((state) => ({
      queue: state.queue.filter((item) => item.status !== "done"),
    })),
}));
