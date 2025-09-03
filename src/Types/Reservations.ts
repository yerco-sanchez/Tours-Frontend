export interface Reservation {
  id: string;
  departureId: string;
  personId: string;
  peopleCount: number;
  status: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateReservationDto {
  departureId: string;
  peopleCount: number;
}
