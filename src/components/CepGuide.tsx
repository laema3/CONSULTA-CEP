import React from 'react';
import { COMMON_UBERABA_CEPS } from '../data/uberabaData';
import { BookOpen, MapPin, Search } from 'lucide-react';

export const CepGuide: React.FC = () => {
  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white mb-2">
          Guia de Referência de CEPs — Uberaba, MG
        </h2>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Faixa geral de CEPs da cidade de Uberaba: <strong className="font-mono text-slate-800 dark:text-slate-200">38010-000</strong> até <strong className="font-mono text-slate-800 dark:text-slate-200">38099-999</strong>.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {COMMON_UBERABA_CEPS.map((item, idx) => (
          <div key={idx} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-xs flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 flex items-center justify-center text-emerald-600 dark:text-emerald-400 shrink-0">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-base font-bold text-slate-900 dark:text-white">
                  {item.bairro}
                </span>
                <span className="px-2 py-0.5 bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 rounded font-mono text-xs font-bold">
                  {item.cep}
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Principal referência: {item.rua}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
