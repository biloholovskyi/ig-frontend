import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiFetch } from "@/lib/api";
import type { Gallery, CreateGalleryInput, UpdateGalleryInput } from "@/types";

export const galleryKeys = {
  all: ["galleries"] as const,
  list: () => [...galleryKeys.all, "list"] as const,
  detail: (id: string) => [...galleryKeys.all, "detail", id] as const,
  bySlug: (slug: string) => [...galleryKeys.all, "slug", slug] as const,
};

export function useGalleries() {
  return useQuery({
    queryKey: galleryKeys.list(),
    queryFn: () => apiFetch<Gallery[]>("/galleries"),
  });
}

export function useGallery(id: string) {
  return useQuery({
    queryKey: galleryKeys.detail(id),
    queryFn: () => apiFetch<Gallery>(`/galleries/${id}`),
    enabled: Boolean(id),
  });
}

export function useCreateGallery() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (input: CreateGalleryInput) =>
      apiFetch<Gallery>("/galleries", { method: "POST", body: JSON.stringify(input) }),
    onSuccess: () => qc.invalidateQueries({ queryKey: galleryKeys.list() }),
  });
}

export function useUpdateGallery(id: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (input: UpdateGalleryInput) =>
      apiFetch<Gallery>(`/galleries/${id}`, { method: "PATCH", body: JSON.stringify(input) }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: galleryKeys.detail(id) });
      qc.invalidateQueries({ queryKey: galleryKeys.list() });
    },
  });
}

export function useDeleteGallery() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) =>
      apiFetch<void>(`/galleries/${id}`, { method: "DELETE" }),
    onSuccess: () => qc.invalidateQueries({ queryKey: galleryKeys.list() }),
  });
}
