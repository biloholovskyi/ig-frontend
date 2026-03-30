export interface Gallery {
  id: string;
  slug: string;
  name: string;
  description: string | null;
  isPublished: boolean;
  isPasswordProtected: boolean;
  coverPhotoId: string | null;
  ownerId: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateGalleryInput {
  name: string;
  description?: string;
  isPasswordProtected?: boolean;
  password?: string;
  slug?: string;
}

export interface UpdateGalleryInput extends Partial<CreateGalleryInput> {
  isPublished?: boolean;
  coverPhotoId?: string;
}
