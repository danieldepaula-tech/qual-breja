
import React, { useState, useMemo } from 'react';
import { BEER_SIZES } from '../constants';
import { SizeOption } from '../types';
import { CanIcon, BottleIcon, PlusIcon } from './Icons';

interface AddBeerModalProps {
  onAdd: (volume: number, price: number, label: string, beerName?: string) => void;
  onClose: () => void;
}

const AddBeerModal: React.FC<AddBeerModalProps> = ({ onAdd, onClose }) => {
  const [beerName, setBeerName] = useState('');
  const [selectedSize, setSelectedSize] = useState<SizeOption | null>(BEER_SIZES[1]); // Default 350ml
  const [customVolume, setCustomVolume] = useState<string>('');
  const [rawPrice, setRawPrice] = useState<string>(''); // string of digits for price mask
  const [isCustom, setIsCustom] = useState(false);

  const handlePriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, ''); // strip non-digits
    if (value.length <= 8) {
      setRawPrice(value);
    }
  };

  const displayPrice = useMemo(() => {
    if (!rawPrice) return '0,00';
    const num = parseInt(rawPrice) / 100;
    return num.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }, [rawPrice]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const vol = isCustom ? parseInt(customVolume) : selectedSize?.volume;
    const p = rawPrice ? parseInt(rawPrice) / 100 : 0;
    
    if (vol && p > 0) {
      const label = isCustom ? `Personalizado ${vol}ml` : selectedSize?.label || `${vol}ml`;
      onAdd(vol, p, label, beerName.trim() || undefined);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-lg rounded-t-3xl sm:rounded-3xl shadow-2xl p-6 overflow-y-auto max-h-[90vh] animate-in slide-in-from-bottom duration-300">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-black text-slate-800">Nova Cerveja</h2>
          <button onClick={onClose} className="p-2 bg-slate-100 rounded-full text-slate-500 active:scale-90 transition-transform">
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Beer Name Input (Optional) */}
          <div>
            <label className="block text-sm font-bold text-slate-500 uppercase mb-2 tracking-wide">Nome da Cerveja (Opcional)</label>
            <input
              type="text"
              placeholder="Ex: Skol, Brahma, Heineken..."
              value={beerName}
              onChange={(e) => setBeerName(e.target.value)}
              className="w-full text-lg font-semibold p-4 bg-slate-100 rounded-2xl border-none focus:ring-4 focus:ring-yellow-400 text-slate-900 outline-none transition-all placeholder:text-slate-400"
            />
          </div>

          {/* Packaging Selection */}
          <div>
            <label className="block text-sm font-bold text-slate-500 uppercase mb-3 tracking-wide">Tamanho da Embalagem</label>
            <div className="grid grid-cols-3 gap-2 h-40 overflow-y-auto pr-1">
              {BEER_SIZES.map((size) => (
                <button
                  key={size.label}
                  type="button"
                  onClick={() => { setSelectedSize(size); setIsCustom(false); }}
                  className={`flex flex-col items-center justify-center p-3 rounded-xl border-2 transition-all ${
                    !isCustom && selectedSize?.label === size.label 
                      ? 'border-yellow-500 bg-yellow-50 text-yellow-700 shadow-sm' 
                      : 'border-slate-100 bg-slate-50 text-slate-400'
                  }`}
                >
                  {size.icon === 'can' ? <CanIcon className="w-6 h-6 mb-1" /> : <BottleIcon className="w-6 h-6 mb-1" />}
                  <span className="text-[10px] font-bold text-center leading-tight">{size.label}</span>
                </button>
              ))}
              <button
                type="button"
                onClick={() => setIsCustom(true)}
                className={`flex flex-col items-center justify-center p-3 rounded-xl border-2 transition-all ${
                  isCustom 
                    ? 'border-yellow-500 bg-yellow-50 text-yellow-700 shadow-sm' 
                    : 'border-slate-100 bg-slate-50 text-slate-400'
                }`}
              >
                <PlusIcon className="w-6 h-6 mb-1" />
                <span className="text-[10px] font-bold uppercase">Outro</span>
              </button>
            </div>
          </div>

          {/* Custom Volume Input */}
          {isCustom && (
            <div className="animate-in slide-in-from-top duration-200">
              <label className="block text-sm font-bold text-slate-500 uppercase mb-2 tracking-wide">Volume (ml)</label>
              <input
                type="number"
                inputMode="numeric"
                required
                autoFocus
                value={customVolume}
                onChange={(e) => setCustomVolume(e.target.value)}
                placeholder="Ex: 400"
                className="w-full text-2xl font-bold p-4 bg-slate-100 rounded-2xl border-none focus:ring-4 focus:ring-yellow-400 text-slate-900 outline-none transition-all"
              />
            </div>
          )}

          {/* Price Input */}
          <div>
            <label className="block text-sm font-bold text-slate-500 uppercase mb-2 tracking-wide">Preço (R$)</label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-2xl font-bold text-slate-400">R$</span>
              <input
                type="text"
                inputMode="numeric"
                required
                value={displayPrice === '0,00' ? '' : displayPrice}
                onChange={handlePriceChange}
                placeholder="0,00"
                className="w-full text-3xl font-black pl-14 p-4 bg-slate-100 rounded-2xl border-none focus:ring-4 focus:ring-yellow-400 text-slate-900 outline-none transition-all placeholder:text-slate-300"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={(!isCustom && !selectedSize) || (isCustom && !customVolume) || !rawPrice}
            className="w-full bg-yellow-400 hover:bg-yellow-500 disabled:opacity-50 disabled:bg-slate-200 disabled:text-slate-400 active:scale-95 text-yellow-900 font-black text-xl py-5 rounded-2xl shadow-lg shadow-yellow-100 transition-all flex items-center justify-center gap-2"
          >
            ADICIONAR À LISTA
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddBeerModal;
