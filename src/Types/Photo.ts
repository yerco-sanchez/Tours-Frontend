// src/types/Photo.ts
export type Photo = {
  id: string;
  url: string;
  isMain: boolean;
};

export type PhotoPostDto = {
  url: string;
  isMain: boolean;
};