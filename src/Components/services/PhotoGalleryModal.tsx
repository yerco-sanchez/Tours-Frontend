import React, { useState } from "react";
import { Plus, Trash2, X } from "lucide-react";
import type { Photo } from "../../Types/Services";

interface PhotoGalleryModalProps {
  serviceName: string;
  photos: Photo[];
  onClose: () => void;
  onAddPhoto: (description: string, file: File) => void;
  onUpdatePhoto: (id: string, description: string) => void;
  onDeletePhoto: (id: string) => void;
}

const PhotoGalleryModal: React.FC<PhotoGalleryModalProps> = ({ serviceName, photos, onClose, onAddPhoto, onUpdatePhoto, onDeletePhoto }) => {
  const [newPhotoDesc, setNewPhotoDesc] = useState("");

  const handleAddPhoto = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      onAddPhoto(newPhotoDesc, e.target.files[0]);
      setNewPhotoDesc("");
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 p-4">
      <div className="bg-white dark:bg-gray-800 rounded-xl w-full max-w-2xl p-6 relative shadow-xl">
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-600 hover:text-gray-900">
          <X className="w-6 h-6" />
        </button>
        <h2 className="text-2xl font-bold mb-4">Galería: {serviceName}</h2>

        <div className="flex items-center space-x-2 mb-4">
          <input type="text" placeholder="Descripción" className="flex-1 px-4 py-2 border border-gray-300 rounded-lg bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500" value={newPhotoDesc} onChange={(e) => setNewPhotoDesc(e.target.value)} />
          <input type="file" accept="image/*" onChange={handleAddPhoto} />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {photos.map((photo) => (
            <div key={photo.id} className="relative group border rounded-lg overflow-hidden">
              <img src={photo.url} alt={photo.description} className="w-full h-32 object-cover" />
              <div className="absolute inset-0 bg-black bg-opacity-50 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity p-2 space-y-1">
                <input type="text" defaultValue={photo.description} onBlur={(e) => onUpdatePhoto(photo.id, e.target.value)} className="w-full p-1 text-sm rounded bg-white text-gray-900 border border-gray-300" />
                <button onClick={() => onDeletePhoto(photo.id)} className="bg-red-600 hover:bg-red-700 text-white rounded-full p-2">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PhotoGalleryModal;
