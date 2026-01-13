
import { SizeOption } from './types';

export const BEER_SIZES: SizeOption[] = [
  { label: 'Lata 269ml', volume: 269, icon: 'can' },
  { label: 'Lata 350ml', volume: 350, icon: 'can' },
  { label: 'Lata 473ml', volume: 473, icon: 'can' },
  { label: 'Garrafa 300ml', volume: 300, icon: 'bottle' },
  { label: 'Garrafa 330ml', volume: 330, icon: 'bottle' },
  { label: 'Long Neck 355ml', volume: 355, icon: 'bottle' },
  { label: 'Garrafa 600ml', volume: 600, icon: 'bottle' },
  { label: 'Garrafa 1L', volume: 1000, icon: 'bottle' },
];

export const CURRENCY_FORMAT = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
});

export const UNIT_PRICE_FORMAT = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
  minimumFractionDigits: 4,
  maximumFractionDigits: 4,
});
