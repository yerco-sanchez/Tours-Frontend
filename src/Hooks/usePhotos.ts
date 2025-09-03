import { useState } from 'react';
import type { Photo, CreatePhotoDto, UpdatePhotoDto } from '../Types/Services'; 
import { useAuthStore } from './UseAuth';

const API_BASE_URL = 'https://localhost:7064/Api/Photos';

export const usePhotos = () => {
    const { token } = useAuthStore();
    const [photos, setPhotos] = useState<Photo[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const getPhotosByService = async (serviceId: string) => {
        setLoading(true);
        setError(null);
        try {
            const response = await fetch(`${API_BASE_URL}/${serviceId}`, {
                headers: {
                    'Authorization': `Bearer ${token}`,
                },
            });
            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.message || 'Error al cargar las fotos del servicio.');
            }
            const data: Photo[] = await response.json();
            setPhotos(data);
        } catch (err: any) {
            setError(err.message || 'Error al cargar las fotos del servicio.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const addPhoto = async (serviceId: string, photoData: CreatePhotoDto) => {
        setLoading(true);
        setError(null);
        try {
            const formData = new FormData();
            formData.append('photo', photoData.photo);
            if (photoData.description) {
                formData.append('description', photoData.description);
            }

            const response = await fetch(`${API_BASE_URL}/${serviceId}`, {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${token}`,
                    // El Content-Type se maneja automáticamente por el navegador
                    // cuando se envía un FormData.
                },
                body: formData,
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.message || 'Error al agregar la foto.');
            }

            const newPhoto: Photo = await response.json();
            setPhotos(prevPhotos => [...prevPhotos, newPhoto]);
        } catch (err: any) {
            setError(err.message || 'Error al agregar la foto.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const updatePhoto = async (serviceId: string, photoId: string, updatedData: UpdatePhotoDto) => {
        setLoading(true);
        setError(null);
        try {
            const response = await fetch(`${API_BASE_URL}/${serviceId}/${photoId}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`,
                },
                body: JSON.stringify(updatedData),
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.message || 'Error al actualizar la foto.');
            }

            // Actualiza la foto en el estado local con los nuevos datos
            const updatedPhoto: Photo = await response.json();
            setPhotos(prevPhotos => prevPhotos.map(p => (p.id === photoId ? updatedPhoto : p)));
        } catch (err: any) {
            setError(err.message || 'Error al actualizar la foto.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const deletePhoto = async (serviceId: string, photoId: string) => {
        setLoading(true);
        setError(null);
        try {
            const response = await fetch(`${API_BASE_URL}/${serviceId}/${photoId}`, {
                method: 'DELETE',
                headers: {
                    'Authorization': `Bearer ${token}`,
                },
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.message || 'Error al eliminar la foto.');
            }
            
            setPhotos(prevPhotos => prevPhotos.filter(p => p.id !== photoId));
        } catch (err: any) {
            setError(err.message || 'Error al eliminar la foto.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    return {
        photos,
        loading,
        error,
        getPhotosByService,
        addPhoto,
        updatePhoto,
        deletePhoto,
    };
};