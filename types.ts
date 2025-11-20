
export interface Product {
  id: string;
  name: string;
  tags: string[];
  price: number;
  currency: string;
  stock: number;
  image: string;
  shortDescription: string;
  longDescription: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export type CartAction =
  | { type: 'ADD_ITEM'; payload: Product }
  | { type: 'REMOVE_ITEM'; payload: { id: string } }
  | { type: 'UPDATE_QUANTITY'; payload: { id: string; quantity: number } }
  | { type: 'CLEAR_CART' }
  | { type: 'SET_CART'; payload: CartItem[] };

export interface CartState {
  items: CartItem[];
}

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  customer: {
    fullName: string;
    email: string;
    phone?: string;
    address: string;
    city: string;
    pincode: string;
  };
  createdAt: string;
}
