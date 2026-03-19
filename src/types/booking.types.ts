export interface BookingRequest {
  name: string;
  phone: string;
  address: string;
  serviceId: string;
  date: string;
  time: string;
  duration: number;
  totalPrice: number;
}

export interface BookingResponse {
  success: boolean;
  message: string;
  bookingId?: string;
}