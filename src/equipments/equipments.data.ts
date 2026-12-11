export type EquipmentType = 'camera' | 'laptop' | 'sensor' | 'projector';
export type EquipmentStatus = 'available' | 'borrowed' | 'repair';

export type Equipment = {
  id: number;
  name: string;
  type: EquipmentType;
  status: EquipmentStatus;
  pricePerDay: number;
  year: number;
};

export const equipments: Equipment[] = [
  { id: 1, name: 'Canon EOS R6', type: 'camera', status: 'available', pricePerDay: 500, year: 2566 },
  { id: 2, name: 'MacBook Pro 14', type: 'laptop', status: 'borrowed', pricePerDay: 800, year: 2567 },
  { id: 3, name: 'Ultrasonic Sensor Kit', type: 'sensor', status: 'available', pricePerDay: 150, year: 2565 },
  { id: 4, name: 'Epson EB-X51', type: 'projector', status: 'repair', pricePerDay: 600, year: 2564 },
  { id: 5, name: 'Sony A7 IV', type: 'camera', status: 'available', pricePerDay: 700, year: 2567 },
  { id: 6, name: 'ThinkPad X1 Carbon', type: 'laptop', status: 'available', pricePerDay: 750, year: 2566 },
  { id: 7, name: 'LiDAR Sensor Module', type: 'sensor', status: 'borrowed', pricePerDay: 300, year: 2568 },
  { id: 8, name: 'BenQ MW560', type: 'projector', status: 'available', pricePerDay: 550, year: 2565 },
  { id: 9, name: 'GoPro Hero 12', type: 'camera', status: 'borrowed', pricePerDay: 350, year: 2567 },
  { id: 10, name: 'Dell Latitude 7440', type: 'laptop', status: 'available', pricePerDay: 650, year: 2566 },
];