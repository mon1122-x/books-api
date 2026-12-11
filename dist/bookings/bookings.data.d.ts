export type BookingRoom = 'R301' | 'R302' | 'R401' | 'R402';
export interface Booking {
    id: number;
    room: BookingRoom;
    bookedBy: string;
    date: string;
    startHour: number;
    hours: number;
}
export declare const bookings: Booking[];
