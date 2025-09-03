import React, { ChangeEvent, FormEvent, useState } from "react";
import { Plus, X } from "lucide-react";
import type { CreateTourServiceDto, ServiceAllDataDto, CreatePhotoDto } from "../../Types/Services";
import LocationPicker from "../LocationPicker";

interface ServiceFormModalProps {
  service?: ServiceAllDataDto;
  serviceTypes: { id: string; name: string }[];
  suppliers: { id: string; name: string }[];
  onClose: () => void;
  onSubmit: (data: CreateTourServiceDto) => void;
}

const ServiceFormModal: React.FC<ServiceFormModalProps> = ({ service, serviceTypes, suppliers, onClose, onSubmit }) => {
  const [name, setName] = useState(service?.name || "");
  const [description, setDescription] = useState(service?.description || "");
  const [location, setLocation] = useState(service?.location || "");
  const [tourServiceTypeId, setTourServiceTypeId] = useState(service?.tourServiceTypeId || "");
  const [supplierId, setSupplierId] = useState(service?.supplierId || "");
  const [coords, setCoords] = useState<{ lat: number; lng: number } | null>(null);
  const [newPhotos, setNewPhotos] = useState<CreatePhotoDto[]>([]);

  const handleLocationSelect = (lat: number, lng: number) => {
    setCoords({ lat, lng });
    setLocation(`${lat},${lng}`);
  };

  const addNewPhotoField = () => setNewPhotos(prev => [...prev, { photo: new File([], ""), description: "" }]);

  const handleNewPhotoChange = (e: ChangeEvent<HTMLInputElement>, index: number) => {
    if (!e.target.files) return;
    const file = e.target.files[0];
    setNewPhotos(prev => {
      const copy = [...prev];
      copy[index] = { ...copy[index], photo: file };
      return copy;
    });
  };

  const handleNewPhotoDescriptionChange = (e: ChangeEvent<HTMLInputElement>, index: number) => {
    const desc = e.target.value;
    setNewPhotos(prev => {
      const copy = [...prev];
      copy[index] = { ...copy[index], description: desc };
      return copy;
    });
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSubmit({ name, description, location, tourServiceTypeId, supplierId, photos: newPhotos });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 p-4">
      <div className="bg-white dark:bg-gray-800 rounded-xl w-full max-w-xl p-6 relative shadow-xl">
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-600 hover:text-gray-900">
          <X className="w-6 h-6" />
        </button>
        <h2 className="text-2xl font-bold mb-4">{service ? `Editar: ${service.name}` : "Crear Nuevo Servicio"}</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Nombre"
            required
          />
          <textarea
            className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Descripción"
          />
          <LocationPicker onLocationSelect={handleLocationSelect} />
          <select className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500" value={tourServiceTypeId} onChange={(e) => setTourServiceTypeId(e.target.value)}>
            <option value="">Seleccione Tipo</option>
            {serviceTypes.map((t) => (<option key={t.id} value={t.id}>{t.name}</option>))}
          </select>
          <select className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500" value={supplierId} onChange={(e) => setSupplierId(e.target.value)}>
            <option value="">Seleccione Proveedor</option>
            {suppliers.map((s) => (<option key={s.id} value={s.id}>{s.name}</option>))}
          </select>

          {/* Fotos */}
          {newPhotos.map((p, i) => (
            <div key={i} className="flex flex-col md:flex-row items-center md:space-x-2 space-y-2 md:space-y-0">
              <input type="file" accept="image/*" onChange={(e) => handleNewPhotoChange(e, i)} className="text-black" />
              <input type="text" value={p.description} onChange={(e) => handleNewPhotoDescriptionChange(e, i)} placeholder="Descripción" className="flex-1 px-2 py-1 border border-gray-300 rounded-lg bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500" />
            </div>
          ))}
          <button type="button" onClick={addNewPhotoField} className="bg-emerald-600 hover:bg-emerald-700 text-white py-2 px-4 rounded-lg transition-colors">
            <Plus className="inline w-4 h-4 mr-1" /> Agregar Foto
          </button>

          <div className="flex justify-end space-x-2 mt-4">
            <button type="button" onClick={onClose} className="px-4 py-2 bg-gray-300 hover:bg-gray-400 text-gray-700 rounded-lg transition-colors">Cancelar</button>
            <button type="submit" className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg transition-colors">{service ? "Guardar" : "Crear"}</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ServiceFormModal;
