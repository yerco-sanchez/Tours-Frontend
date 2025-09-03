import { useState } from 'react';
import { useAuthStore } from '../UseAuth'; // Asegúrate de que la ruta sea correcta
import type { ReviewBasicDataDto } from '../../Types/Services';

export const useCreateReview = () => {
    const { token, isAuthenticated } = useAuthStore();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const createReview = async (reviewData: ReviewBasicDataDto) => {
        setLoading(true);
        setError(null);

        // Verificamos si el usuario está autenticado y tiene un token
        if (!isAuthenticated || !token) {
            setError('No estás autenticado. Por favor, inicia sesión para dejar una reseña.');
            setLoading(false);
            throw new Error('Authentication required.');
        }

        try {
            const response = await fetch("https://localhost:7064/Api/Reviews/NewReview", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`, // Incluye el token en el encabezado
                },
                body: JSON.stringify(reviewData), // Envía los datos de la reseña
            });

            if (!response.ok) {
                const errorText = await response.text();
                throw new Error(errorText || "Error al crear la reseña.");
            }

        } catch (err: any) {
            setError(err.message || 'Ocurrió un error inesperado al enviar la reseña.');
            throw err;
        } finally {
            setLoading(false);
        }
    };

    return { createReview, loading, error };
};