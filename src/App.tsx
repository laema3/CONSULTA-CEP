/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { CashierPOS } from './components/CashierPOS';
import { NeighborhoodsManager } from './components/NeighborhoodsManager';
import { HistoryView } from './components/HistoryView';
import { CepGuide } from './components/CepGuide';
import { NeighborhoodZone, DeliveryRecord } from './types';
import { INITIAL_NEIGHBORHOODS } from './data/uberabaData';

export default function App() {
  const [activeTab, setActiveTab] = useState<'pos' | 'neighborhoods' | 'history' | 'guide'>('pos');
  const [storeName] = useState('Supermercado Express Uberaba');
  const [autoCopy] = useState(true);

  // Neighborhoods state with localStorage persistence
  const [neighborhoods, setNeighborhoods] = useState<NeighborhoodZone[]>(() => {
    const saved = localStorage.getItem('uberaba_neighborhoods');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return INITIAL_NEIGHBORHOODS;
      }
    }
    return INITIAL_NEIGHBORHOODS;
  });

  // Delivery records history with localStorage persistence
  const [deliveryRecords, setDeliveryRecords] = useState<DeliveryRecord[]>(() => {
    const saved = localStorage.getItem('uberaba_delivery_history');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return [];
      }
    }
    return [];
  });

  useEffect(() => {
    localStorage.setItem('uberaba_neighborhoods', JSON.stringify(neighborhoods));
  }, [neighborhoods]);

  useEffect(() => {
    localStorage.setItem('uberaba_delivery_history', JSON.stringify(deliveryRecords));
  }, [deliveryRecords]);

  const handleUpdateNeighborhood = (updated: NeighborhoodZone) => {
    setNeighborhoods(prev => prev.map(n => n.id === updated.id ? updated : n));
  };

  const handleAddNeighborhood = (newZone: Omit<NeighborhoodZone, 'id'>) => {
    const item: NeighborhoodZone = {
      ...newZone,
      id: Date.now().toString(),
    };
    setNeighborhoods(prev => [item, ...prev]);
  };

  const handleAddDeliveryRecord = (recordData: Omit<DeliveryRecord, 'id' | 'timestamp'>) => {
    const newRecord: DeliveryRecord = {
      ...recordData,
      id: Date.now().toString(),
      timestamp: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
    };
    setDeliveryRecords(prev => [newRecord, ...prev]);
  };

  const handleClearHistory = () => {
    if (window.confirm('Deseja limpar todo o histórico de consultas de hoje?')) {
      setDeliveryRecords([]);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col font-sans selection:bg-emerald-500 selection:text-white">
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        storeName={storeName}
      />

      <main className="flex-1">
        {activeTab === 'pos' && (
          <CashierPOS
            neighborhoods={neighborhoods}
            onAddDeliveryRecord={handleAddDeliveryRecord}
            autoCopy={autoCopy}
          />
        )}
        {activeTab === 'neighborhoods' && (
          <NeighborhoodsManager
            neighborhoods={neighborhoods}
            onUpdateNeighborhood={handleUpdateNeighborhood}
            onAddNeighborhood={handleAddNeighborhood}
          />
        )}
        {activeTab === 'history' && (
          <HistoryView
            records={deliveryRecords}
            onClearHistory={handleClearHistory}
          />
        )}
        {activeTab === 'guide' && (
          <CepGuide />
        )}
      </main>

      <footer className="py-6 px-6 text-center text-xs text-slate-500 dark:text-slate-400 border-t border-slate-200 dark:border-slate-800">
        Sistema de Consulta de CEP para Supermercado em Uberaba, MG · Validação Automática ViaCEP
      </footer>
    </div>
  );
}
