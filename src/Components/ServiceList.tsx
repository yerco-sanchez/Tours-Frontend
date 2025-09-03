import React from "react";
import type { ServiceAllDataDto } from "../Types/Services";
import ServiceCard from "./ServiceCard";

interface ServiceListProps {
  services: ServiceAllDataDto[];
  onEdit: (service: ServiceAllDataDto) => void;
  onDelete: (id: number) => void;
  onViewPhotos: (id: number) => void;
}

const ServiceList: React.FC<ServiceListProps> = ({
  services,
  onEdit,
  onDelete,
  onViewPhotos,
}) => {
  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      {services.map((service) => (
        <ServiceCard
          key={service.id}
          service={service}
          onEdit={() => onEdit(service)}
          onDelete={() => onDelete(service.id)}
          onViewPhotos={() => onViewPhotos(service.id)}
        />
      ))}
    </div>
  );
};

export default ServiceList;
