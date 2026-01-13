
import React from 'react';
import { BeerItem } from '../types';
import { CURRENCY_FORMAT } from '../constants';
import { TrashIcon, CheckIcon } from './Icons';

interface BeerItemCardProps {
  item: BeerItem;
  index: number;
  isBest: boolean;
  isWorst: boolean;
  onRemove: (id: string) => void;
}

const BeerItemCard: React.FC<BeerItemCardProps> = ({ item, index, isBest, isWorst, onRemove }) => {
  const pricePerLiter = item.unitPrice * 1000;

  return (
    <div className={`relative p-5 rounded-[32px] border-2 transition-all ${
      isBest 
        ? 'bg-[#fdfde9] border-yellow-400 shadow-md scale-102 ring-1 ring-yellow-200' 
        : isWorst 
          ? 'bg-red-50 border-red-100 opacity-90' 
          : 'bg-white border-slate-100 shadow-sm'
    }`}>
      <div className="flex justify-between items-start mb-1">
        <div className="flex-1">
          <span className="text-slate-400 font-bold text-[11px] uppercase tracking-widest block mb-1">
            BREJA {index + 1} {item.name ? `• ${item.name}` : ''}
          </span>
          <div className="flex flex-wrap items-center gap-2 mb-1">
            <h3 className="font-black text-slate-800 text-2xl leading-tight tracking-tight">
              {item.label}
            </h3>
            {isBest && (
              <span className="bg-yellow-400 text-yellow-900 text-[10px] px-2.5 py-1 rounded-full font-black flex items-center gap-1 shadow-sm uppercase tracking-tight">
                MELHOR PREÇO 🍻
              </span>
            )}
          </div>
          <p className="text-slate-400 font-bold text-sm">
            {item.volume}ml • {CURRENCY_FORMAT.format(item.price)}
          </p>
        </div>
        <button 
          onClick={() => onRemove(item.id)}
          className="p-2 text-slate-300 hover:text-red-500 transition-colors active:scale-90"
          aria-label="Remover item"
        >
          <TrashIcon className="w-5 h-5" />
        </button>
      </div>

      <div className="flex items-end justify-between mt-6 pt-5 border-t border-slate-100/80">
        <div className="flex gap-10">
          <div className="flex flex-col">
            <span className="text-[10px] uppercase font-black text-slate-400 tracking-widest mb-1.5">Por ml</span>
            <span className={`text-2xl font-mono font-black tracking-tighter ${isBest ? 'text-[#16a34a]' : isWorst ? 'text-red-600' : 'text-slate-700'}`}>
              R$ {item.unitPrice.toFixed(4).replace('.', ',')}
            </span>
          </div>
          <div className="flex flex-col border-l border-slate-50 pl-8">
            <span className="text-[10px] uppercase font-black text-slate-400 tracking-widest mb-1.5">Por Litro</span>
            <span className={`text-2xl font-mono font-black tracking-tighter ${isBest ? 'text-[#16a34a]' : isWorst ? 'text-red-600' : 'text-slate-700'}`}>
              R$ {pricePerLiter.toFixed(2).replace('.', ',')}
            </span>
          </div>
        </div>
        
        {isBest && (
            <div className="flex items-center text-[#16a34a] font-black text-sm mb-1 animate-in fade-in slide-in-from-right duration-500">
                <CheckIcon className="w-6 h-6 mr-1 stroke-[4px]" />
                Mais barato!
            </div>
        )}
      </div>
    </div>
  );
};

export default BeerItemCard;
