import React from 'react';
import { User } from 'lucide-react';

// --- Datos de Ejemplo para la visualización ---
const mockUser = {
  firstNames: 'Ana',
  paternalLastName: 'García',
  maternalLastName: 'López',
  email: 'ana.garcia@email.com',
};

const mockReservations = [
  {
    id: 'res1',
    serviceName: 'Tour por los Viñedos de Tarija',
    date: '2024-11-20',
    status: 'Confirmada',
    paymentStatus: 'Pagado',
    guests: 2,
  },
  {
    id: 'res2',
    serviceName: 'Aventura en la Ruta del Cóndor',
    date: '2025-01-15',
    status: 'Pendiente',
    paymentStatus: 'Pendiente de Pago',
    guests: 1,
  },
];

const mockUserReviews = [
  {
    id: 'rev1',
    serviceName: 'Tour por los Viñedos de Tarija',
    comment: 'Una experiencia increíble. Los vinos son excelentes y el guía muy amable. Definitivamente lo haré de nuevo.',
    rating: 5,
  },
];

// Componentes de estilo
const Card = ({ children, className = '' }: { children: React.ReactNode; className?: string }) => (
  <div className={`bg-white p-6 rounded-xl shadow-lg border border-gray-100 h-full ${className}`}>
    {children}
  </div>
);

const StarRating = ({ rating }: { rating: number }) => {
  const stars = [];
  for (let i = 1; i <= 5; i++) {
    stars.push(
      <svg
        key={i}
        className={`w-5 h-5 ${i <= rating ? 'text-yellow-400' : 'text-gray-300'}`}
        fill="currentColor"
        viewBox="0 0 20 20"
      >
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.96a1 1 0 00.95.69h4.156c.969 0 1.371 1.24.588 1.81l-3.36 2.44a1 1 0 00-.364 1.118l1.287 3.96c.3.921-.755 1.688-1.54 1.118l-3.36-2.44a1 1 0 00-1.176 0l-3.36 2.44c-.785.57-1.84-.197-1.54-1.118l1.287-3.96a1 1 0 00-.364-1.118L2.99 9.39c-.783-.57-.381-1.81.588-1.81h4.156a1 1 0 00.95-.69l1.286-3.96z" />
      </svg>
    );
  }
  return <div className="flex">{stars}</div>;
};

// --- El componente de la página de perfil ---
const ProfilePage: React.FC = () => {
  const fullName = `${mockUser.firstNames} ${mockUser.paternalLastName || ''} ${mockUser.maternalLastName || ''}`.trim();

  return (
    <section className="bg-gray-100 py-20 px-6 min-h-screen">
      <div className="container mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold font-montserrat mb-8 text-emerald-600 text-center">Mi Perfil</h1>
        
        <div className="grid md:grid-cols-2 gap-8">
          <Card>
            <h2 className="text-2xl font-bold mb-4 text-gray-800">Datos Personales</h2>
            <div className="flex flex-col items-center justify-center space-y-4">
              <div className="w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center text-gray-500">
                <User size={48} />
              </div>
              <h3 className="text-xl font-semibold text-gray-800">{fullName}</h3>
            </div>
            <div className="space-y-4 mt-6">
              <p><span className="font-semibold">Correo Electrónico:</span> {mockUser.email}</p>
            </div>
            <button className="mt-6 bg-emerald-600 text-white font-bold py-2 px-6 rounded-full shadow-lg hover:bg-emerald-700 transition-colors">
              Editar Perfil
            </button>
          </Card>

          <Card>
            <h2 className="text-2xl font-bold mb-4 text-gray-800">Mis Reservas</h2>
            <div className="space-y-4">
              {mockReservations.map((reservation) => (
                <div key={reservation.id} className="p-4 bg-gray-50 rounded-lg shadow-sm border border-gray-200">
                  <p className="font-semibold text-gray-800">{reservation.serviceName}</p>
                  <p className="text-sm text-gray-600">Fecha: {reservation.date}</p>
                  <p className="text-sm text-gray-600">Estado: <span className={`${reservation.status === 'Confirmada' ? 'text-green-500' : 'text-yellow-500'} font-medium`}>{reservation.status}</span></p>
                  <p className="text-sm text-gray-600">Pago: <span className={`${reservation.paymentStatus === 'Pagado' ? 'text-green-500' : 'text-red-500'} font-medium`}>{reservation.paymentStatus}</span></p>
                  <button className="mt-2 text-sm text-emerald-600 hover:underline">Ver detalles</button>
                </div>
              ))}
            </div>
          </Card>

          <Card className="col-span-1 md:col-span-2">
            <h2 className="text-2xl font-bold mb-4 text-gray-800">Mis Reseñas</h2>
            <div className="space-y-4">
              {mockUserReviews.map((review) => (
                <div key={review.id} className="p-4 bg-gray-50 rounded-lg shadow-sm border border-gray-200">
                  <p className="font-semibold text-gray-800">{review.serviceName}</p>
                  <StarRating rating={review.rating} />
                  <p className="text-gray-600 italic mt-2">“{review.comment}”</p>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default ProfilePage;
