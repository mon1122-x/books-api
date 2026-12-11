export type MenuCategory = 'rice' | 'noodle' | 'drink' | 'dessert';

export type Menu = {
  id: number;
  name: string;
  shop: string;
  category: MenuCategory;
  price: number;
  spicyLevel: number;
};

export const menus: Menu[] = [
  { id: 1, name: 'Khao Pad Kra Pao Moo Sap', shop: 'Jay Lek Kitchen', category: 'rice', price: 55, spicyLevel: 4 },
  { id: 2, name: 'Pad Thai Goong Sod', shop: 'Noodle Corner', category: 'noodle', price: 65, spicyLevel: 1 },
  { id: 3, name: 'Thai Iced Tea', shop: 'Sweet Cup Cafe', category: 'drink', price: 35, spicyLevel: 0 },
  { id: 4, name: 'Mango Sticky Rice', shop: 'Sweet Cup Cafe', category: 'dessert', price: 60, spicyLevel: 0 },
  { id: 5, name: 'Khao Man Gai Tod', shop: 'Jay Lek Kitchen', category: 'rice', price: 50, spicyLevel: 1 },
  { id: 6, name: 'Boat Noodle Beef', shop: 'Noodle Corner', category: 'noodle', price: 45, spicyLevel: 3 },
  { id: 7, name: 'Iced Americano', shop: 'Bean & Brew', category: 'drink', price: 50, spicyLevel: 0 },
  { id: 8, name: 'Bua Loy Kai Wan', shop: 'Grandma Dessert', category: 'dessert', price: 40, spicyLevel: 0 },
  { id: 9, name: 'Khao Moo Daeng Moo Grob', shop: 'Jay Lek Kitchen', category: 'rice', price: 60, spicyLevel: 1 },
  { id: 10, name: 'Tom Yum Noodle', shop: 'Noodle Corner', category: 'noodle', price: 60, spicyLevel: 5 },
];