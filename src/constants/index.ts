export const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001/api";
export const APP_URL = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";

export const MAX_FILE_SIZE_MB = 20;
export const MAX_FILE_SIZE_BYTES = MAX_FILE_SIZE_MB * 1024 * 1024;
export const ACCEPTED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp", "image/heic"];

export const GALLERY_PHOTOS_PER_PAGE = 48;
export const DASHBOARD_GALLERIES_PER_PAGE = 12;

export const ACCESS_COOKIE_NAME = "ig_gallery_access";
export const AUTH_COOKIE_NAME = "ig_auth_token";
