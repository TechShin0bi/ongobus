import { logo } from "@assets/index";

export const TICKETS = [
  {
    id: '1',
    from: 'New York',
    to: 'Los Angeles',
    date: '2024-01-15',
    time: '08:30 AM',
    agency: {
      name: 'OnGo Bus',
      logo: logo,
    },
    price: 89.99,
    seatNumber: 'A12',
  },
  {
    id: '2',
    from: 'Chicago',
    to: 'Miami',
    date: '2024-01-20',
    time: '02:15 PM',
    agency: {
      name: 'OnGo Bus',
      logo: logo,
    },
    price: 75.50,
    seatNumber: 'B07',
  },
  // Add more tickets as needed
];