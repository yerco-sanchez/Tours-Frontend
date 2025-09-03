// Tipos para la gestión de servicios
export interface ServiceAllDataDto {
    id: string;
    name: string;
    tourServiceType: string;
    supplier: string;
    description?: string;
    location?: string;
    photos: Photo[];
    reviews: ReviewBasicDataDto[];
}

export interface CreateTourServiceDto {
    tourServiceTypeId: string;
    supplierId: string;
    name: string;
    description?: string;
    location?: string;
    photos: CreatePhotoDto[];
}

export interface UpdateServiceDto {
    serviceId: string;
    description?: string;
    location?: string;
}

// Tipos para la gestión de fotos
export interface Photo {
    id: string;
    url: string;
    description?: string;
}

export interface CreatePhotoDto {
    photo: File;
    description?: string;
}

export interface    UpdatePhotoDto {
    id: string;
    description?: string;
}

// Tipos básicos para otros objetos
export interface TourServiceType {
    id: string;
    name: string;
}

export interface Supplier {
    id: string;
    name: string;
}

export interface ReviewBasicDataDto {
    personId: string;
    personFullName: string;
    comment?: string;
    reviewDate: string;
    rating: number;
}
