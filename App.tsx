import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { BeerItem } from './types';
import BeerItemCard from './components/BeerItemCard';
import AddBeerModal from './components/AddBeerModal';
import { PlusIcon, TrashIcon } from './components/Icons';

// 👉 IMPORT DA LOGO
import logo from './assets/qual-breja-logo.png';

const App: React.FC = () => {
  const [items, setItems] = useState<BeerItem[]>(() => {
    try {
      const saved = localStorage.getItem('beer_comparison');
      if (saved) {
        const parsed = JSON.parse(saved);
        return Array.isArray(parsed) ? parsed : [];
      }
      return [];
    } catch {
      return [];
    }
  });

  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem('beer_comparison', JSON.stringify(items));
  }, [items]);

  const handleAddItem = useCallback(
    (volume: number, price: number, label: string, name?: string) => {
      const id =
        typeof crypto !== 'undefined' && crypto.randomUUID
          ? crypto.randomUUID()
          : Math.random().toString(36).substring(2) + Date.now();

      setItems((prev) => [
        ...prev,
        {
          id,
          name,
          label,
          volume,
          price,
          unitPrice: price / volume,
        },
      ]);
    },
    []
  );

  const removeItem = useCallback((id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const clearComparisons = useCallback(() => {
    if (items.length === 0) return;
    if (window.confirm('Deseja limpar todas as comparações?')) {
      setItems([]);
      localStorage.removeItem('beer_comparison');
    }
  }, [items.length]);

  const stats = useMemo(() => {
    if (items.length === 0) return { min: null, max: null };

    let min = items[0].id;
    let max = items[0].id;

    items.forEach((item) => {
      if (item.unitPrice < items.find(i => i.id === min)!.unitPrice) min = item.id;
      if (item.unitPrice > items.find(i => i.id === max)!.unitPrice) max = item.id;
    });

    return { min, max };
  }, [items]);

  return (
    <div className="min-h-screen bg-[#f8fafc] pb-36 flex flex-col items-center">
      {/* HEADER */}
      <header className="w-full bg-yellow-400 p-6 rounded-b-[40px] shadow-xl shadow-yellow-100/50 sticky top-0 z-50">
        <div className="max-w-lg mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img
              src={logo}
              alt="Qual Breja?"
              className="w-12 h-12 rounded-xl bg-white p-1"
            />
            <div className="flex flex-col">
              <h1 className="text-xl font-black text-yellow-900 leading-none">
                Qual Breja?
              </h1>
              <span className="text-[11px] font-semibold text-yellow-900/70">
                A breja que vale mais
              </span>
            </div>
          </div>

          {items.length > 0 && (
            <button
              onClick={clearComparisons}
              className="w-12 h-12 bg-black/5 text-yellow-900 rounded-full hover:bg-black/10 active:scale-90 transition-all flex items-center justify-center border border-yellow-600/10"
              title="Limpar comparações"
            >
              <TrashIcon className="w-6 h-6" />
            </button>
          )}
        </div>
      </header>

      {/* CONTEÚDO */}
      <main className="w-full max-w-lg p-5 flex flex-col gap-6">
        <div className="bg-white/80 backdrop-blur-sm border-b-4 border-yellow-400 p-6 rounded-[32px] shadow-sm">
          <p className="text-slate-800 font-bold text-lg leading-snug">
            O app QUAL BREJA? é a calculadora que ajuda você a descobrir qual breja vale mais a pena.
          </p>
          <p className="text-slate-500 text-sm mt-3 font-medium">
            Coloque a quantidade do vasilhame da cerveja e o valor, e compare qual sai mais em conta.
          </p>
        </div>

        {items.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center px-10">
            <div className="bg-white p-10 rounded-[48px] shadow-lg mb-8 rotate-3">
              <img
                src={logo}
                className="w-24 h-24 opacity-10"
                alt="Qual Breja?"
              />
            </div>
            <h2 className="text-xl font-bold text-slate-300 mb-2">
              Nada por aqui ainda
            </h2>
            <p className="text-slate-300 text-sm">
              Adicione brejas para começar a comparar!
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5">
            {items.map((item, index) => (
              <BeerItemCard
                key={item.id}
                item={item}
                index={index}
                isBest={items.length > 1 && stats.min === item.id}
                isWorst={items.length > 1 && stats.max === item.id}
                onRemove={removeItem}
              />
            ))}
          </div>
        )}
      </main>

      {/* BOTÃO FLUTUANTE */}
      <div className="fixed bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-[#f8fafc] via-[#f8fafc]/90 to-transparent flex justify-center z-40">
        <button
          onClick={() => setIsModalOpen(true)}
          className="max-w-xs w-full bg-[#2d3748] text-white font-black text-lg py-5 px-8 rounded-full shadow-2xl flex items-center justify-center gap-3 active:scale-95 transition-all"
        >
          <PlusIcon className="w-7 h-7" />
          COMPARAR NOVO
        </button>
      </div>

      {isModalOpen && (
        <AddBeerModal
          onAdd={handleAddItem}
          onClose={() => setIsModalOpen(false)}
        />
      )}
    </div>
  );
};

export default App;
