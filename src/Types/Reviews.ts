
export interface ReviewBasicDataDto {
  personId: string;
  personFullName: string;
  comment?: string;
  reviewDate: string;
  rating: number;
}

export interface ReviewPostDto {
  tourServiceId: string;
  comment?: string;
  rating: number;
}
