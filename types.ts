
export interface BeerItem {
  id: string;
  name?: string; // Optional field for the beer name
  label: string;
  volume: number; // in ml
  price: number; // in R$
  unitPrice: number; // price per ml
}

export interface SizeOption {
  label: string;
  volume: number;
  icon: 'can' | 'bottle' | 'other';
}
