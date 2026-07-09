export interface MenuItem {
  id: string;
  name: string;
  category: 'pastries' | 'savory' | 'beverages';
  description: string;
  price: number | null;
  tags?: string[];
  image: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  source: string;
  rating: number;
}

export interface LocationDetail {
  name: string;
  address: string;
  phone?: string;
  hours?: string;
}
