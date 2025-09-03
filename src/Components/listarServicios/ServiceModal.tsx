import React from "react";
import type { ServiceAllDataDto } from "../../Types/Services";
import ImageCardSlideshow from "../ImageCard";
import ReviewsList from "./ReviewsList";
import ReviewForm from "./ReviewForm";

interface ServiceModalProps {
  service: ServiceAllDataDto;
  locationAddress: string;
  onClose: () => void;
  onSubmitReview: (rating: number, comment: string) => Promise<void>;
  reviewLoading: boolean;
  reviewError: string;
}

const ServiceModal: React.FC<ServiceModalProps> = ({
  service,
  locationAddress,
  onClose,
  onSubmitReview,
  reviewLoading,
  reviewError,
}) => {
  return (
    <div className="fixed inset-0 bg-gray-900 bg-opacity-75 flex justify-center items-center z-50 p-4">
      <div className="bg-gray-800 rounded-lg shadow-2xl max-w-2xl w-full mx-auto relative text-white p-6 overflow-y-auto max-h-full">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 bg-gray-700 hover:bg-gray-600 text-white p-2 rounded-full text-xl"
        >
          &times;
        </button>

        {/* Fotos */}
        {service.photos && service.photos.length > 0 && (
          <div className="m-6">
            <ImageCardSlideshow
              images={service.photos.map((p) => ({
                url: p.url,
                description: p.description || "",
              }))}
              interval={3000}
              width="w-full"
              height="h-64"
            />
          </div>
        )}

        {/* Info servicio */}
        <h2 className="text-3xl font-bold mb-2">{service.name}</h2>
        <p className="text-gray-300 mb-4">{service.description}</p>
        <p className="text-gray-300 mb-4">Ubicación: {locationAddress}</p>

        <hr className="my-4 border-gray-600" />

        {/* Reseñas */}
        <ReviewsList reviews={service.reviews || []} />

        <hr className="my-4 border-gray-600" />

        {/* Formulario de reseña */}
        <ReviewForm
          onSubmit={onSubmitReview}
          loading={reviewLoading}
          error={reviewError}
        />
      </div>
    </div>
  );
};

export default ServiceModal;
