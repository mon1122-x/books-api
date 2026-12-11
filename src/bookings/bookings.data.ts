export type BookingRoom = 'R301' | 'R302' | 'R401' | 'R402';

export interface Booking {
  id: number;
  room: BookingRoom;
  bookedBy: string;
  date: string;
  startHour: number;
  hours: number;
}

export const bookings: Booking[] = [
  { id: 1, room: 'R301', bookedBy: 'Somchai Prasert', date: '2026-12-10', startHour: 9, hours: 2 },
  { id: 2, room: 'R302', bookedBy: 'Suda Chaiyaphum', date: '2026-12-10', startHour: 13, hours: 3 },
  { id: 3, room: 'R401', bookedBy: 'Anan Thongdee', date: '2026-12-11', startHour: 10, hours: 1 },
  { id: 4, room: 'R402', bookedBy: 'Kanya Srisuk', date: '2026-12-11', startHour: 14, hours: 4 },
  { id: 5, room: 'R301', bookedBy: 'Nattapong Boonma', date: '2026-12-12', startHour: 8, hours: 2 },
  { id: 6, room: 'R302', bookedBy: 'Waranya Jaidee', date: '2026-12-12', startHour: 15, hours: 2 },
  { id: 7, room: 'R401', bookedBy: 'Pongsakorn Meesuk', date: '2026-12-13', startHour: 11, hours: 3 },
  { id: 8, room: 'R402', bookedBy: 'Siriporn Kaewta', date: '2026-12-13', startHour: 16, hours: 2 },
  { id: 9, room: 'R301', bookedBy: 'Thanawat Rungruang', date: '2026-12-14', startHour: 9, hours: 4 },
  { id: 10, room: 'R302', bookedBy: 'Patcharee Wattana', date: '2026-12-14', startHour: 12, hours: 1 },
];