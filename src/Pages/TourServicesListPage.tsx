import React, { useState } from "react";
import { useFetchServices } from "../Hooks/service/useFetchServices";
import { useCreateReview } from "../Hooks/reviews/useCreateReview";
import { useReverseGeocoding } from "../Hooks/service/useReverseGeocoding";
import { useFetchDepartures } from "../Hooks/departures/useFetchDepartures";
import { useCreateReservation } from "../Hooks/reservations/useCreateReservation";
import type { ServiceAllDataDto } from "../Types/Services";
import type { Departure } from "../Types/Departures";
import type { CreateReservationDto } from "../Types/Reservations";
import ImageCardSlideshow from "../Components/ImageCard";
import { Calendar, Users, MapPin, Clock, DollarSign } from "lucide-react";

// Componentes de estilo
const Card = ({ children, className = "" }) => (
  <div className={`bg-white p-6 rounded-xl shadow-lg border border-gray-100 h-full ${className}`}>
    {children}
  </div>
);

const StarRating = ({ rating, interactive = false, onRatingChange = null }) => {
  const stars = [];
  for (let i = 1; i <= 5; i++) {
    stars.push(
      <svg
        key={i}
        className={`w-5 h-5 ${i <= rating ? 'text-yellow-400' : 'text-gray-300'} ${
          interactive ? 'cursor-pointer hover:text-yellow-500' : ''
        }`}
        fill="currentColor"
        viewBox="0 0 20 20"
        onClick={() => interactive && onRatingChange && onRatingChange(i)}
      >
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.96a1 1 0 00.95.69h4.156c.969 0 1.371 1.24.588 1.81l-3.36 2.44a1 1 0 00-.364 1.118l1.287 3.96c.3.921-.755 1.688-1.54 1.118l-3.36-2.44a1 1 0 00-1.176 0l-3.36 2.44c-.785.57-1.84-.197-1.54-1.118l1.287-3.96a1 1 0 00-.364-1.118L2.99 9.39c-.783-.57-.381-1.81.588-1.81h4.156a1 1 0 00.95-.69l1.286-3.96z" />
      </svg>
    );
  }
  return <div className="flex">{stars}</div>;
};

const ServicesListPage: React.FC = () => {
  const { services, loading, error, refreshServices } = useFetchServices();
  const { createReview } = useCreateReview();
  const { getAddress } = useReverseGeocoding();
  const { createReservation, loading: reservationLoading, error: reservationError } = useCreateReservation();
  const [selectedService, setSelectedService] = useState<ServiceAllDataDto | null>(null);
  const [newReview, setNewReview] = useState({ rating: 0, comment: "" });
  const [reviewLoading, setReviewLoading] = useState(false);
  const [reviewError, setReviewError] = useState("");
  const [locationAddress, setLocationAddress] = useState("");
  const [newReservation, setNewReservation] = useState({ departureId: "", peopleCount: 1 });
  const [reservationSuccess, setReservationSuccess] = useState(false);

  const handleCardClick = (service: ServiceAllDataDto) => {
    setSelectedService(service);
    if (service.location) {
      const [lat, lng] = service.location.split(",").map(Number);
      if (!isNaN(lat) && !isNaN(lng)) {
        getAddress(lat, lng).then((address) => setLocationAddress(address));
      }
    } else setLocationAddress("No especificada");
  };

  const handleCloseModal = () => {
    setSelectedService(null);
    setNewReview({ rating: 0, comment: "" });
    setReviewError("");
    setLocationAddress("");
    setNewReservation({ departureId: "", peopleCount: 1 });
    setReservationSuccess(false);
  };

  const handleReviewChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setNewReview((prev) => ({ ...prev, [name]: value }));
  };

  const handleRatingChange = (rating: number) => {
    setNewReview((prev) => ({ ...prev, rating }));
  };

  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedService) return;
    setReviewLoading(true);
    setReviewError("");
    try {
      await createReview({
        tourServiceId: selectedService.id,
        rating: newReview.rating,
        comment: newReview.comment || undefined,
      });
      alert("¡Reseña enviada con éxito!");
      await refreshServices();
      handleCloseModal();
    } catch (err: any) {
      setReviewError(err.message || "Error al enviar la reseña");
    } finally {
      setReviewLoading(false);
    }
  };

  const handleReservationChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setNewReservation((prev) => ({ ...prev, [name]: value }));
  };

  const handleReservationSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReservation.departureId || newReservation.peopleCount < 1) return;
    
    try {
      await createReservation({
        departureId: newReservation.departureId,
        peopleCount: newReservation.peopleCount,
      });
      setReservationSuccess(true);
      setNewReservation({ departureId: "", peopleCount: 1 });
      await refreshServices(); // Refrescar para actualizar cupos
    } catch (err: any) {
      console.error("Error al crear reservación:", err);
    }
  };

  // Función para calcular cupos disponibles
  const calculateAvailableSlots = (departure: Departure) => {
    const totalReservations = departure.reservations?.reduce((total, reservation) => {
      return total + reservation.peopleCount;
    }, 0) || 0;
    return Math.max(0, departure.maxCapacity - totalReservations);
  };

  // Función para formatear fechas
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (loading) return (
    <section className="bg-white py-20 px-6 min-h-screen">
      <div className="container mx-auto text-center">
        <p className="text-xl text-gray-600">Cargando servicios...</p>
      </div>
    </section>
  );

  if (error) return (
    <section className="bg-white py-20 px-6 min-h-screen">
      <div className="container mx-auto text-center">
        <p className="text-xl text-red-500">Error: {error}</p>
      </div>
    </section>
  );

  return (
    <section className="bg-white py-20 px-6 min-h-screen">
      <div className="container mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold font-montserrat mb-8 text-emerald-600 text-center">
          Servicios Turísticos
        </h1>
        
        {services.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-xl text-gray-600">No hay servicios disponibles.</p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => (
              <Card key={service.id} className="cursor-pointer hover:shadow-xl transition-shadow duration-300 transform hover:scale-105">
                <div onClick={() => handleCardClick(service)}>
                  {service.photos && service.photos.length > 0 ? (
                    <div className="mb-4">
                      <ImageCardSlideshow
                        images={service.photos.map((p) => ({
                          url: p.url,
                          description: p.description || "",
                        }))}
                        interval={3000}
                        width="w-full"
                        height="h-48"
                      />
                    </div>
                  ) : (
                    <div className="h-48 flex items-center justify-center bg-gray-100 rounded-lg mb-4">
                      <p className="text-gray-400">Sin imagen</p>
                    </div>
                  )}
                  
                  <div className="flex flex-col justify-between flex-grow">
                    <div>
                      <h2 className="text-2xl font-bold text-emerald-600 mb-2 font-montserrat">
                        {service.name}
                      </h2>
                      <p className="text-gray-600 line-clamp-3 mb-4">
                        {service.description || "Sin descripción."}
                      </p>
                    </div>
                    
                    <button className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 px-6 rounded-full shadow-lg transition-colors transform hover:scale-105">
                      Ver Detalles
                    </button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>

      {/* Modal mejorado para detalles y reseña */}
      {selectedService && (
        <ServiceDetailsModal 
          service={selectedService}
          locationAddress={locationAddress}
          onClose={handleCloseModal}
          onReviewSubmit={handleReviewSubmit}
          onReservationSubmit={handleReservationSubmit}
          onReviewChange={handleReviewChange}
          onReservationChange={handleReservationChange}
          onRatingChange={handleRatingChange}
          newReview={newReview}
          newReservation={newReservation}
          reviewLoading={reviewLoading}
          reviewError={reviewError}
          reservationLoading={reservationLoading}
          reservationError={reservationError}
          reservationSuccess={reservationSuccess}
          calculateAvailableSlots={calculateAvailableSlots}
          formatDate={formatDate}
        />
      )}
    </section>
  );
};

// Componente para el modal de detalles del servicio
const ServiceDetailsModal: React.FC<{
  service: ServiceAllDataDto;
  locationAddress: string;
  onClose: () => void;
  onReviewSubmit: (e: React.FormEvent) => void;
  onReservationSubmit: (e: React.FormEvent) => void;
  onReviewChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  onReservationChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void;
  onRatingChange: (rating: number) => void;
  newReview: { rating: number; comment: string };
  newReservation: { departureId: string; peopleCount: number };
  reviewLoading: boolean;
  reviewError: string;
  reservationLoading: boolean;
  reservationError: string | null;
  reservationSuccess: boolean;
  calculateAvailableSlots: (departure: Departure) => number;
  formatDate: (dateString: string) => string;
}> = ({
  service,
  locationAddress,
  onClose,
  onReviewSubmit,
  onReservationSubmit,
  onReviewChange,
  onReservationChange,
  onRatingChange,
  newReview,
  newReservation,
  reviewLoading,
  reviewError,
  reservationLoading,
  reservationError,
  reservationSuccess,
  calculateAvailableSlots,
  formatDate
}) => {
  const { departures, loading: departuresLoading, error: departuresError } = useFetchDepartures(service.id);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl max-w-6xl w-full mx-auto relative max-h-[90vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 bg-gray-100 hover:bg-gray-200 text-gray-600 p-2 rounded-full text-xl z-10"
        >
          ×
        </button>
        
        <div className="p-8">
          {/* Header del servicio */}
          <div className="grid md:grid-cols-2 gap-8 mb-8">
            <div>
              {service.photos && service.photos.length > 0 && (
                <ImageCardSlideshow
                  images={service.photos.map((p) => ({
                    url: p.url,
                    description: p.description || "",
                  }))}
                  interval={3000}
                  width="w-full"
                  height="h-64"
                />
              )}
            </div>
            
            <div className="flex flex-col justify-center">
              <h2 className="text-4xl font-bold font-montserrat mb-4 text-emerald-600">
                {service.name}
              </h2>
              <p className="text-gray-600 mb-4 text-lg">
                {service.description}
              </p>
              <div className="space-y-2 text-gray-700 mb-6">
                <div className="flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-emerald-600" />
                  <span><span className="font-semibold">Ubicación:</span> {locationAddress}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-semibold">Tipo de Servicio:</span>
                  <span className="bg-emerald-100 text-emerald-800 px-3 py-1 rounded-full text-sm">
                    {service.serviceTypeName}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-semibold">Proveedor:</span>
                  <span className="text-emerald-600 font-medium">{service.supplierName}</span>
                </div>
              </div>
            </div>
          </div>

          <hr className="my-8 border-gray-200" />

          {/* Sección de Salidas Disponibles */}
          <div className="mb-8">
            <h3 className="text-2xl font-bold font-montserrat mb-6 text-gray-800 flex items-center gap-2">
              <Calendar className="w-6 h-6 text-emerald-600" />
              Salidas Disponibles
            </h3>
            
            {departuresLoading ? (
              <div className="text-center py-8">
                <p className="text-gray-600">Cargando salidas...</p>
              </div>
            ) : departuresError ? (
              <div className="text-center py-8">
                <p className="text-red-500">Error al cargar las salidas: {departuresError}</p>
              </div>
            ) : departures && departures.length > 0 ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                {departures.map((departure) => {
                  const availableSlots = calculateAvailableSlots(departure);
                  const isAvailable = availableSlots > 0 && departure.status === 'Available';
                  
                  return (
                    <Card key={departure.departureId} className={`${!isAvailable ? 'opacity-60' : ''}`}>
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                            departure.status === 'Available' 
                              ? 'bg-green-100 text-green-800' 
                              : 'bg-red-100 text-red-800'
                          }`}>
                            {departure.status === 'Available' ? 'Disponible' : 'No Disponible'}
                          </span>
                          <div className="flex items-center gap-1 text-emerald-600">
                            <DollarSign className="w-4 h-4" />
                            <span className="font-bold">${departure.price}</span>
                          </div>
                        </div>
                        
                        <div className="space-y-2">
                          <div className="flex items-center gap-2">
                            <Calendar className="w-4 h-4 text-gray-500" />
                            <span className="text-sm text-gray-600">
                              <strong>Inicio:</strong> {formatDate(departure.startDate)}
                            </span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Clock className="w-4 h-4 text-gray-500" />
                            <span className="text-sm text-gray-600">
                              <strong>Fin:</strong> {formatDate(departure.endDate)}
                            </span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Users className="w-4 h-4 text-gray-500" />
                            <span className="text-sm text-gray-600">
                              <strong>Cupos:</strong> {availableSlots} / {departure.maxCapacity} disponibles
                            </span>
                          </div>
                        </div>
                        
                        {isAvailable && (
                          <div className="w-full bg-emerald-100 h-2 rounded-full">
                            <div 
                              className="bg-emerald-600 h-2 rounded-full transition-all duration-300"
                              style={{ 
                                width: `${((departure.maxCapacity - availableSlots) / departure.maxCapacity) * 100}%` 
                              }}
                            ></div>
                          </div>
                        )}
                      </div>
                    </Card>
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-8">
                <p className="text-gray-400 text-lg">No hay salidas disponibles para este servicio.</p>
              </div>
            )}
          </div>

          <hr className="my-8 border-gray-200" />

          {/* Formulario de Reservación */}
          {departures && departures.length > 0 && (
            <div className="bg-emerald-50 rounded-xl p-6 mb-8">
              <h3 className="text-xl font-bold font-montserrat mb-4 text-gray-800 flex items-center gap-2">
                <Calendar className="w-5 h-5 text-emerald-600" />
                Hacer Reservación
              </h3>
              
              {reservationSuccess && (
                <div className="mb-4 p-4 bg-green-100 border border-green-400 text-green-700 rounded-lg">
                  ¡Reservación creada exitosamente!
                </div>
              )}
              
              {reservationError && (
                <div className="mb-4 p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg">
                  Error: {reservationError}
                </div>
              )}
              
              <form onSubmit={onReservationSubmit} className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">
                      Seleccionar Salida:
                    </label>
                    <select
                      name="departureId"
                      value={newReservation.departureId}
                      onChange={onReservationChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                      required
                    >
                      <option value="">Seleccione una salida...</option>
                      {departures
                        .filter(departure => {
                          const availableSlots = calculateAvailableSlots(departure);
                          return availableSlots > 0 && departure.status === 'Available';
                        })
                        .map((departure) => {
                          const availableSlots = calculateAvailableSlots(departure);
                          return (
                            <option key={departure.departureId} value={departure.departureId}>
                              {formatDate(departure.startDate)} - ${departure.price} ({availableSlots} cupos disponibles)
                            </option>
                          );
                        })}
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">
                      Número de Personas:
                    </label>
                    <input
                      type="number"
                      name="peopleCount"
                      value={newReservation.peopleCount}
                      onChange={onReservationChange}
                      min="1"
                      max={newReservation.departureId ? 
                        departures.find(d => d.departureId === newReservation.departureId) ? 
                          calculateAvailableSlots(departures.find(d => d.departureId === newReservation.departureId)!) : 1 
                        : 1
                      }
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                      required
                    />
                  </div>
                </div>
                
                <button
                  type="submit"
                  disabled={reservationLoading || !newReservation.departureId}
                  className={`w-full py-3 px-6 rounded-lg font-bold transition-colors ${
                    reservationLoading || !newReservation.departureId
                      ? "bg-gray-400 cursor-not-allowed text-white" 
                      : "bg-emerald-600 hover:bg-emerald-700 text-white shadow-lg"
                  }`}
                >
                  {reservationLoading ? "Procesando..." : "Confirmar Reservación"}
                </button>
              </form>
            </div>
          )}

          <hr className="my-8 border-gray-200" />

          {/* Sección de Reseñas */}
          <div className="mb-8">
            <h3 className="text-2xl font-bold font-montserrat mb-6 text-gray-800">
              Reseñas de Clientes
            </h3>
            
            {service.reviews && service.reviews.length > 0 ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {service.reviews.map((review) => (
                  <Card key={review.personId}>
                    <div className="flex items-center mb-3">
                      <StarRating rating={review.rating} />
                    </div>
                    <p className="text-gray-600 italic mb-4">"{review.comment}"</p>
                    <p className="font-semibold text-gray-700">- {review.personFullName}</p>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <p className="text-gray-400 text-lg">Aún no hay reseñas. ¡Sé el primero en dejar una!</p>
              </div>
            )}
          </div>

          <hr className="my-8 border-gray-200" />

          {/* Formulario para nueva reseña */}
          <div className="bg-gray-50 rounded-xl p-6">
            <h3 className="text-xl font-bold font-montserrat mb-4 text-gray-800">
              Escribe tu Reseña
            </h3>
            
            <form onSubmit={onReviewSubmit} className="space-y-6">
              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  Calificación:
                </label>
                <StarRating 
                  rating={newReview.rating} 
                  interactive={true} 
                  onRatingChange={onRatingChange}
                />
              </div>
              
              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  Comentario:
                </label>
                <textarea
                  name="comment"
                  value={newReview.comment}
                  onChange={onReviewChange}
                  rows={4}
                  className="w-full p-3 rounded-lg border border-gray-300 bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 resize-none"
                  placeholder="Comparte tu experiencia..."
                />
              </div>
              
              {reviewError && (
                <p className="text-red-500 text-sm bg-red-50 p-3 rounded-lg">
                  {reviewError}
                </p>
              )}
              
              <button
                type="submit"
                disabled={reviewLoading || newReview.rating === 0}
                className={`w-full py-3 px-6 rounded-full font-bold transition-colors transform hover:scale-105 ${
                  reviewLoading || newReview.rating === 0
                    ? "bg-gray-400 cursor-not-allowed" 
                    : "bg-emerald-600 hover:bg-emerald-700 text-white shadow-lg"
                }`}
              >
                {reviewLoading ? "Enviando..." : "Enviar Reseña"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServicesListPage;