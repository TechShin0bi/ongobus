export interface Agency {
  name: string;
  logo?: any;
}

export interface Ticket {
  id: string;
  from: string;
  to: string;
  date: string;
  time: string;
  agency: Agency;
  price: number;
  seatNumber?: string;
  departureTime?: string;
  arrivalTime?: string;
  duration?: string;
  busType?: string;
}
