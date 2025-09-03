// Tipos para la gestión de salidas de servicios
export interface Departure {
  departureId: string;
  tourServiceId: string;
  serviceName: string;
  location: string;
  startDate: string;
  endDate: string;
  maxCapacity: number;
  price: number;
  status: DepartureStatus;
  reservations: Reservation[];
}

export interface CreateDepartureDto {
  tourServiceId: string;
  startDate: string;
  endDate: string;
  maxCapacity: number;
  price: number;
  subDepartures: SubDepartureDto[];
}

export interface UpdateDepartureDto {
  departureId: string;
  startDate: string;
  endDate: string;
  maxCapacity: number;
  price: number;
  status: DepartureStatus;
  subDepartures: SubDepartureDto[];
}

export interface SubDepartureDto {
  subDepartureId: string;
  dayOrder: number;
  time: string;
}

export interface Reservation {
  reservationId: string;
  customerId: string;
  customerFullName: string;
  reservationDate: string;
  peopleCount: number;
  totalPrice: number;
  status: ReservationStatus;
  payments: Payment[];
}

export interface Payment {
  paymentId: string;
  date: string;
  amount: number;
  concept: string;
  receiptUri: string;
  status: PaymentStatus;
}

export type DepartureStatus = 'Available' | 'Full' | 'Cancelled' | 'InProgress' | 'Completed';
export type ReservationStatus = 'Pending' | 'Confirmed' | 'Cancelled' | 'Completed';
export type PaymentStatus = 'Pending' | 'Approved' | 'Rejected' | 'Refunded';
