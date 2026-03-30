import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiFetch } from "@/lib/api";
import type { Photo } from "@/types";

export const photoKeys = {
  all: ["photos"] as const,
  byGallery: (galleryId: string) => [...photoKeys.all, "gallery", galleryId] as const,
};

export function usePhotos(galleryId: string) {
  return useQuery({
    queryKey: photoKeys.byGallery(galleryId),
    queryFn: () => apiFetch<Photo[]>(`/galleries/${galleryId}/photos`),
    enabled: Boolean(galleryId),
  });
}

export function useDeletePhoto(galleryId: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (photoId: string) =>
      apiFetch<void>(`/photos/${photoId}`, { method: "DELETE" }),
    onSuccess: () =>
      qc.invalidateQueries({ queryKey: photoKeys.byGallery(galleryId) }),
  });
}

export function useUpdatePhotoCaption(galleryId: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ photoId, caption }: { photoId: string; caption: string }) =>
      apiFetch<Photo>(`/photos/${photoId}`, {
        method: "PATCH",
        body: JSON.stringify({ caption }),
      }),
    onSuccess: () =>
      qc.invalidateQueries({ queryKey: photoKeys.byGallery(galleryId) }),
  });
}
