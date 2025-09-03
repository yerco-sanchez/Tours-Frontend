import React from "react";
import type { ServiceAllDataDto } from "../../Types/Services";
import ImageCardSlideshow from "../ImageCard";

interface ServiceCardProps {
  service: ServiceAllDataDto;
  onClick: (service: ServiceAllDataDto) => void;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ service, onClick }) => {
  return (
    <div
      className="bg-gray-700 rounded-lg shadow-xl overflow-hidden cursor-pointer flex flex-col"
      onClick={() => onClick(service)}
    >
      {service.photos && service.photos.length > 0 ? (
        <ImageCardSlideshow
          images={service.photos.map((p) => ({
            url: p.url,
            description: p.description || "",
          }))}
          interval={3000}
          width="w-full"
          height="h-48"
        />
      ) : (
        <div className="h-48 flex items-center justify-center bg-gray-600">
          <p className="text-gray-400">Sin imagen</p>
        </div>
      )}

      <div className="p-6 flex-grow flex flex-col justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white mb-2">
            {service.name}
          </h2>
          <p className="text-gray-300 line-clamp-2">
            {service.description || "Sin descripción."}
          </p>
        </div>
        <div className="mt-4">
          <button
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-md transition-colors duration-300"
            onClick={(e) => {
              e.stopPropagation(); // 👈 para que solo abra el modal de servicio
              onClick(service);
            }}
          >
            Ver más
          </button>
        </div>
      </div>
    </div>
  );
};

export default ServiceCard;
