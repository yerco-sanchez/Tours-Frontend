import React, { useState, useEffect } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { useCreateService } from "../Hooks/service/useCreateService";
import { useFetchServices } from "../Hooks/service/useFetchServices";
import { useFetchServiceTypes } from "../Hooks/service/useFetchServiceTypes";
import { useFetchSuppliers } from "../Hooks/service/useFetchSuppliers";
import { useManageService } from "../Hooks/service/useManageService";
import { usePhotos } from "../Hooks/usePhotos";
import LocationPicker from "../Components/LocationPicker";
import { useReverseGeocoding } from "../Hooks/service/useReverseGeocoding";
import ServiceCard from "../Components/services/ServiceCard";

import {
  Plus,
  Trash2,
  Image as ImageIcon,
  X,
  Edit,
  CheckCircle,
  Tag,
  Globe,
} from "lucide-react";

import type {
  ServiceAllDataDto,
  CreateTourServiceDto,
  UpdatePhotoDto,
} from "../Types/Services";

export interface UpdateServiceDto {
  serviceId: string;
  description?: string;
  location?: string;
}

const Input: React.FC<{
  label: string;
  value: string;
  onChange?: (e: ChangeEvent<HTMLInputElement>) => void;
  disabled?: boolean;
}> = ({ label, value, onChange, disabled = false }) => (
  <div>
    <label className="block font-medium mb-1 text-gray-900">{label}</label>
    <input
      className="bg-white w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 text-gray-900"
      value={value}
      onChange={onChange}
      disabled={disabled}
    />
  </div>
);

const Textarea: React.FC<{
  label: string;
  value: string;
  onChange: (e: ChangeEvent<HTMLTextAreaElement>) => void;
}> = ({ label, value, onChange }) => (
  <div>
    <label className="block font-medium mb-1 text-gray-900">{label}</label>
    <textarea
      className="bg-white w-full h-32 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 text-gray-900"
      value={value}
      onChange={onChange}
    />
  </div>
);

const Button: React.FC<{
  onClick: () => void;
  className: string;
  children: React.ReactNode;
}> = ({ onClick, className, children }) => (
  <button
    onClick={onClick}
    className={`px-6 py-3 rounded-full font-bold shadow-sm flex items-center space-x-2 transition-colors duration-200 ${className}`}
  >
    {children}
  </button>
);

const Card: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
    {children}
  </div>
);

const ManageServicesPage: React.FC = () => {
  const { createService, loading: creating } = useCreateService();
  const {
    services,
    loading: loadingServices,
    refreshServices,
  } = useFetchServices();
  const { types: serviceTypes, loading: loadingTypes } = useFetchServiceTypes();
  const { suppliers, loading: loadingSuppliers } = useFetchSuppliers();
  const { updateService, deleteService } = useManageService();
  const { getAddress } = useReverseGeocoding();
  const { photos, getPhotosByService, addPhoto, updatePhoto, deletePhoto } =
    usePhotos();

  const [currentService, setCurrentService] =
    useState<ServiceAllDataDto | null>(null);
  const [isEditingService, setIsEditingService] =
    useState<ServiceAllDataDto | null>(null);
  const [isManagingPhotos, setIsManagingPhotos] =
    useState<ServiceAllDataDto | null>(null);

  const [newService, setNewService] = useState<Partial<CreateTourServiceDto>>({
    name: "",
    tourServiceTypeId: "",
    supplierId: "",
    description: "",
    location: "",
    photos: [],
  });

  const [coords, setCoords] = useState<{ lat: number; lng: number } | null>(
    null
  );
  const [address, setAddress] = useState("");
  const [newPhoto, setNewPhoto] = useState<{
    file: File | null;
    description: string;
  }>({ file: null, description: "" });
  const [editingPhoto, setEditingPhoto] = useState<{
    id: string;
    description: string;
  } | null>(null);
  const [newPhotos, setNewPhotos] = useState<
    Array<{ file: File; description: string }>
  >([]);

  const handleLocationSelect = async (lat: number, lng: number) => {
    setCoords({ lat, lng });
    const fullAddress = await getAddress(lat, lng);
    setAddress(fullAddress);
    setNewService({ ...newService, location: `${lat},${lng}` });
    if (isEditingService)
      setIsEditingService({ ...isEditingService, location: `${lat},${lng}` });
  };

  const resetForm = () => {
    setNewService({
      name: "",
      tourServiceTypeId: "",
      supplierId: "",
      description: "",
      location: "",
      photos: [],
    });
    setIsEditingService(null);
    setIsManagingPhotos(null);
    setNewPhoto({ file: null, description: "" });
    setCoords(null);
    setAddress("");
    setEditingPhoto(null);
    setNewPhotos([]);
  };

  const handleCreateService = async () => {
    if (
      !newService.name ||
      !newService.supplierId ||
      !newService.tourServiceTypeId
    )
      return alert("Complete todos los campos");

    const serviceWithPhotos: CreateTourServiceDto = {
      ...newService,
      photos: newPhotos.map((p) => ({
        photo: p.file,
        description: p.description,
      })),
    } as CreateTourServiceDto;

    await createService(serviceWithPhotos);
    refreshServices();
    resetForm();
  };

  const handleAddLocalPhoto = (
    e: ChangeEvent<HTMLInputElement>,
    description: string
  ) => {
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0];
      setNewPhotos([...newPhotos, { file, description }]);
      e.target.value = "";
    }
  };

  const handleDeleteLocalPhoto = (index: number) => {
    setNewPhotos(newPhotos.filter((_, i) => i !== index));
  };

  const handleUpdateService = async () => {
    if (!isEditingService) return;
    await updateService({
      serviceId: isEditingService.id,
      description: isEditingService.description,
      location: isEditingService.location,
    });
    refreshServices();
    setIsEditingService(null);
  };

  const handleDeleteService = async (id: string) => {
    if (window.confirm("¿Seguro de eliminar?")) {
      await deleteService(id);
      refreshServices();
    }
  };

  const handleAddPhoto = async (serviceId: string) => {
    if (!newPhoto.file || !newPhoto.description) return;
    await addPhoto(serviceId, {
      photo: newPhoto.file,
      description: newPhoto.description,
    });
    getPhotosByService(serviceId);
    setNewPhoto({ file: null, description: "" });
  };

  const handleUpdatePhoto = async (
    serviceId: string,
    photoId: string,
    description: string
  ) => {
    await updatePhoto(serviceId, {
      id: photoId,
      description,
    } as UpdatePhotoDto);
    getPhotosByService(serviceId);
    setEditingPhoto(null);
  };

  const handleDeletePhoto = async (serviceId: string, photoId: string) => {
    if (window.confirm("¿Seguro de eliminar la foto?")) {
      await deletePhoto(serviceId, photoId);
      getPhotosByService(serviceId);
    }
  };

  if (loadingServices || loadingTypes || loadingSuppliers)
    return <div className="p-4 text-center text-white">Cargando datos...</div>;

  return (
    <section className="bg-gray-100 py-10 min-h-screen font-sans">
      <div className="container mx-auto">
        <h1 className="text-4xl font-bold text-emerald-600 text-center mb-8">
          Gestión de Servicios
        </h1>

        {/* Crear Servicio */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-4 text-gray-900">
            Crear Nuevo Servicio
          </h2>
          <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div>
                <label className="block font-medium mb-1 text-gray-900">
                  Nombre
                </label>
                <input
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 text-gray-900 bg-white"
                  value={newService.name}
                  onChange={(e) =>
                    setNewService({ ...newService, name: e.target.value })
                  }
                />
              </div>
              <div>
                <label className="block font-medium mb-1 text-gray-900">
                  Tipo de Servicio
                </label>
                <select
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 bg-white text-gray-900"
                  value={newService.tourServiceTypeId}
                  onChange={(e) =>
                    setNewService({
                      ...newService,
                      tourServiceTypeId: e.target.value,
                    })
                  }
                >
                  <option value="">Seleccione...</option>
                  {serviceTypes?.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block font-medium mb-1 text-gray-900">
                  Proveedor
                </label>
                <select
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 bg-white"
                  value={newService.supplierId}
                  onChange={(e) =>
                    setNewService({ ...newService, supplierId: e.target.value })
                  }
                >
                  <option value="">Seleccione...</option>
                  {suppliers?.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="md:col-span-2 lg:col-span-3">
                <label className="block font-medium mb-1 text-gray-900">
                  Descripción
                </label>
                <textarea
                  className="w-full h-32 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 text-gray-900 bg-white"
                  value={newService.description}
                  onChange={(e) =>
                    setNewService({
                      ...newService,
                      description: e.target.value,
                    })
                  }
                />
              </div>
              <div>
                <label className="block font-medium mb-1 text-gray-900">
                  Ubicación
                </label>
                <LocationPicker onLocationSelect={handleLocationSelect} />
                {coords && (
                  <p className="mt-2 text-gray-500">
                    Coordenadas: {coords.lat.toFixed(4)},{" "}
                    {coords.lng.toFixed(4)}
                  </p>
                )}
              </div>
              <div>
                <label className="block font-medium mb-1 text-gray-900">
                  Galería de Imágenes
                </label>
                <div className="flex flex-col space-y-2">
                  <div className="flex space-x-2">
                    <input
                      type="file"
                      id="photo-upload"
                      className="hidden"
                      onChange={(e) =>
                        handleAddLocalPhoto(e, newPhoto.description)
                      }
                    />
                    <input
                      type="text"
                      placeholder="Descripción de la imagen"
                      value={newPhoto.description}
                      onChange={(e) =>
                        setNewPhoto({
                          ...newPhoto,
                          description: e.target.value,
                        })
                      }
                      className="flex-1 px-4 py-2 border rounded-lg text-gray-900 bg-white"
                    />
                    <label
                      htmlFor="photo-upload"
                      className="cursor-pointer flex items-center space-x-1 px-4 py-2 bg-purple-500 hover:bg-purple-600 text-white rounded-lg"
                    >
                      <ImageIcon className="w-4 h-4" />
                      <span>Subir Foto</span>
                    </label>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {newPhotos.map((photo, index) => (
                      <div key={index} className="relative group">
                        <img
                          src={URL.createObjectURL(photo.file)}
                          alt={photo.description}
                          className="w-20 h-20 object-cover rounded-lg"
                        />
                        <button
                          onClick={() => handleDeleteLocalPhoto(index)}
                          className="absolute top-0 right-0 p-1 bg-red-600 rounded-full text-white"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-6 flex justify-end">
              <Button
                onClick={handleCreateService}
                className="bg-emerald-600 text-white hover:bg-emerald-700"
              >
                <Plus className="w-5 h-5" />
                <span>Crear Servicio</span>
              </Button>
            </div>
          </div>
        </div>

        {/* Sección de Servicios Existentes */}
        <div>
          <h2 className="text-2xl font-bold mb-4 text-gray-800">
            Servicios Existentes
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => (
              <ServiceCard
                key={service.id}
                service={service}
                onEdit={(service) => setIsEditingService(service)}
                onDelete={(id) => handleDeleteService(id)}
                onGallery={(service) => {
                  setIsManagingPhotos(service);
                  getPhotosByService(service.id);
                }}
              />
            ))}
          </div>
        </div>

        {/* Modal de edición */}
        {isEditingService && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 p-4">
            <div className="relative w-full max-w-2xl">
              <Card>
                <h2 className="text-2xl font-bold mb-4 text-gray-800">
                  Editar Servicio
                </h2>
                <div
                  className="absolute top-4 right-4 cursor-pointer"
                  onClick={() => setIsEditingService(null)}
                >
                  <X className="w-6 h-6 text-gray-500 hover:text-gray-800" />
                </div>
                <div className="grid md:grid-cols-2 gap-6">
                  <Input
                    label="Nombre del Servicio"
                    value={isEditingService.name}
                    disabled={true}
                  />
                  <div>
                    <label className="block font-medium mb-1 text-gray-900">
                      Ubicación
                    </label>
                    <LocationPicker
                      onLocationSelect={(lat, lng) =>
                        setIsEditingService({
                          ...isEditingService,
                          location: `${lat},${lng}`,
                        })
                      }
                    />
                    <p className="mt-2 text-gray-500 text-sm">
                      {isEditingService.location}
                    </p>
                  </div>
                  <div className="md:col-span-2">
                    <Textarea
                      label="Descripción"
                      value={isEditingService.description || ""}
                      onChange={(e) =>
                        setIsEditingService({
                          ...isEditingService,
                          description: e.target.value,
                        })
                      }
                    />
                  </div>
                </div>
                <div className="mt-8 flex justify-end space-x-4">
                  <Button
                    onClick={() => setIsEditingService(null)}
                    className="bg-gray-200 text-gray-700 hover:bg-gray-300"
                  >
                    <span>Cancelar</span>
                  </Button>
                  <Button
                    onClick={handleUpdateService}
                    className="bg-emerald-600 text-white hover:bg-emerald-700"
                  >
                    <CheckCircle className="w-5 h-5" />
                    <span>Guardar Cambios</span>
                  </Button>
                </div>
              </Card>
            </div>
          </div>
        )}

        {/* Modal de Galería de Fotos */}
        {isManagingPhotos && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 p-4">
            <div className="relative w-full max-w-3xl">
              <Card>
                <div className="flex justify-between items-center mb-4">
                  <h2 className="bg-white text-2xl font-bold text-gray-800">
                    Gestión de Fotos para{" "}
                    <span className="text-purple-600">
                      {isManagingPhotos.name}
                    </span>
                  </h2>
                  <button
                    onClick={() => setIsManagingPhotos(null)}
                    className="p-2 rounded-full bg-gray-200 hover:bg-gray-300"
                  >
                    <X className="w-6 h-6 text-gray-600" />
                  </button>
                </div>

                {/* Sección para subir nueva foto */}
                <div className="border-b pb-4 mb-6 border-gray-200">
                  <h3 className="text-xl font-semibold mb-2 text-gray-700">
                    Subir Nueva Foto
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input
                      label="Descripción de la foto"
                      value={newPhoto.description}
                      onChange={(e) =>
                        setNewPhoto({
                          ...newPhoto,
                          description: e.target.value,
                        })
                      }
                    />
                    <div>
                      <label className="block font-medium mb-1 text-gray-900">
                        Archivo de la Imagen
                      </label>
                      <input
                        type="file"
                        onChange={(e) => {
                          if (e.target.files) {
                            setNewPhoto({
                              ...newPhoto,
                              file: e.target.files[0],
                            });
                          }
                        }}
                        className="w-full text-gray-900 bg-white"
                      />
                    </div>
                  </div>
                  <div className="mt-4 flex justify-end">
                    <Button
                      onClick={() =>
                        isManagingPhotos && handleAddPhoto(isManagingPhotos.id)
                      }
                      className="bg-emerald-600 text-white hover:bg-emerald-700 disabled:opacity-50"
                      disabled={!newPhoto.description || !newPhoto.file}
                    >
                      <Plus className="w-5 h-5" />
                      <span>Añadir Foto</span>
                    </Button>
                  </div>
                </div>

                {/* Sección de fotos existentes */}
                <div>
                  <h3 className="text-xl font-semibold mb-2 text-gray-700">
                    Fotos Existentes
                  </h3>
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {photos.map((photo) => (
                      <div
                        key={photo.id}
                        className="relative rounded-lg overflow-hidden shadow-md group"
                      >
                        <img
                          src={photo.url}
                          alt={photo.description}
                          className="w-full h-40 object-cover"
                        />
                        <div className="absolute inset-0 bg-black bg-opacity-40 flex flex-col justify-end p-3 transition-opacity duration-300">
                          {editingPhoto && editingPhoto?.id === photo.id ? (
                            <div className="space-y-2">
                              <input
                                type="text"
                                className="w-full p-1 text-sm rounded"
                                value={editingPhoto.description}
                                onChange={(e) =>
                                  setEditingPhoto({
                                    ...editingPhoto,
                                    description: e.target.value,
                                  })
                                }
                              />
                              <div className="flex space-x-2">
                                <Button
                                  onClick={() =>
                                    isManagingPhotos &&
                                    handleUpdatePhoto(
                                      isManagingPhotos.id,
                                      photo.id,
                                      editingPhoto.description
                                    )
                                  }
                                  className="bg-green-500 text-white py-1 px-2 text-sm hover:bg-green-600"
                                >
                                  <CheckCircle className="w-4 h-4" />
                                </Button>
                                <Button
                                  onClick={() => setEditingPhoto(null)}
                                  className="bg-gray-400 text-white py-1 px-2 text-sm hover:bg-gray-500"
                                >
                                  <X className="w-4 h-4" />
                                </Button>
                              </div>
                            </div>
                          ) : (
                            <>
                              <p className="text-white text-sm font-medium line-clamp-2">
                                {photo.description}
                              </p>
                              <div className="flex space-x-2 mt-2">
                                <Button
                                  onClick={() => setEditingPhoto(photo)}
                                  className="bg-blue-500 text-white py-1 px-3 text-sm hover:bg-blue-600"
                                >
                                  <Edit className="w-4 h-4" />
                                </Button>
                                <Button
                                  onClick={() =>
                                    isManagingPhotos &&
                                    handleDeletePhoto(
                                      isManagingPhotos.id,
                                      photo.id
                                    )
                                  }
                                  className="bg-red-500 text-white py-1 px-3 text-sm hover:bg-red-600"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </Button>
                              </div>
                            </>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </Card>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

const Modal: React.FC<{
  title: string;
  onClose: () => void;
  children: React.ReactNode;
}> = ({ title, onClose, children }) => (
  <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 p-4">
    <div className="bg-white dark:bg-gray-800 rounded-xl w-full max-w-xl p-6 relative shadow-xl">
      <button
        onClick={onClose}
        className="absolute top-4 right-4 text-gray-600 hover:text-gray-900"
      >
        <X className="w-6 h-6" />
      </button>
      <h2 className="text-2xl font-bold mb-4">{title}</h2>
      <div>{children}</div>
    </div>
  </div>
);

export default ManageServicesPage;
