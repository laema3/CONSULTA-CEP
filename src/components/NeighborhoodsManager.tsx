import React, { useState } from 'react';
import { NeighborhoodZone } from '../types';
import { MapPin, DollarSign, Clock, Plus, Search, Check, Edit2, Save, X } from 'lucide-react';

interface NeighborhoodsManagerProps {
  neighborhoods: NeighborhoodZone[];
  onUpdateNeighborhood: (updated: NeighborhoodZone) => void;
  onAddNeighborhood: (newZone: Omit<NeighborhoodZone, 'id'>) => void;
}

export const NeighborhoodsManager: React.FC<NeighborhoodsManagerProps> = ({
  neighborhoods,
  onUpdateNeighborhood,
  onAddNeighborhood,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editFee, setEditFee] = useState<number>(0);
  const [editMinutes, setEditMinutes] = useState<number>(30);

  const [isAdding, setIsAdding] = useState(false);
  const [newName, setNewName] = useState('');
  const [newZoneName, setNewZoneName] = useState('Zona Central');
  const [newFee, setNewFee] = useState<number>(10.00);
  const [newMinutes, setNewMinutes] = useState<number>(40);

  const filtered = neighborhoods.filter(n =>
    n.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    n.zone.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const startEdit = (n: NeighborhoodZone) => {
    setEditingId(n.id);
    setEditFee(n.fee);
    setEditMinutes(n.estimatedMinutes);
  };

  const saveEdit = (id: string) => {
    const target = neighborhoods.find(n => n.id === id);
    if (target) {
      onUpdateNeighborhood({
        ...target,
        fee: editFee,
        estimatedMinutes: editMinutes,
      });
    }
    setEditingId(null);
  };

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    onAddNeighborhood({
      name: newName.trim(),
      zone: newZoneName,
      fee: newFee,
      estimatedMinutes: newMinutes,
      active: true,
    });
    setNewName('');
    setIsAdding(false);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            Bairros e Taxas de Entrega — Uberaba, MG
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Gerencie os bairros atendidos pelo supermercado e suas respectivas taxas de frete.
          </p>
        </div>
        <button
          onClick={() => setIsAdding(!isAdding)}
          className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs rounded-xl shadow-md transition-colors flex items-center justify-center gap-2 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Adicionar Novo Bairro</span>
        </button>
      </div>

      {/* Add Neighborhood Form Modal / Box */}
      {isAdding && (
        <form onSubmit={handleCreate} className="bg-white dark:bg-slate-900 border border-emerald-200 dark:border-emerald-800 rounded-2xl p-6 shadow-md mb-8">
          <div className="flex items-center justify-between mb-4 pb-2 border-b border-slate-100 dark:border-slate-800">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">Cadastrar Bairro em Uberaba</h3>
            <button type="button" onClick={() => setIsAdding(false)} className="text-slate-400 hover:text-slate-600">
              <X className="w-4 h-4" />
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">Nome do Bairro</label>
              <input
                type="text"
                required
                value={newName}
                onChange={e => setNewName(e.target.value)}
                placeholder="Ex: Jardim America"
                className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg text-sm text-slate-900 dark:text-white"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">Região / Zona</label>
              <select
                value={newZoneName}
                onChange={e => setNewZoneName(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg text-sm text-slate-900 dark:text-white"
              >
                <option value="Zona Central">Zona Central</option>
                <option value="Zona Leste">Zona Leste</option>
                <option value="Zona Norte">Zona Norte</option>
                <option value="Zona Sul">Zona Sul</option>
                <option value="Zona Oeste">Zona Oeste</option>
                <option value="Zona Nordeste">Zona Nordeste</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">Taxa de Entrega (R$)</label>
              <input
                type="number"
                step="0.50"
                required
                value={newFee}
                onChange={e => setNewFee(parseFloat(e.target.value))}
                className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg text-sm text-slate-900 dark:text-white"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">Tempo Est. (min)</label>
              <input
                type="number"
                required
                value={newMinutes}
                onChange={e => setNewMinutes(parseInt(e.target.value) || 30)}
                className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg text-sm text-slate-900 dark:text-white"
              />
            </div>
          </div>
          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={() => setIsAdding(false)}
              className="px-4 py-2 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-semibold rounded-lg"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-emerald-600 text-white text-xs font-semibold rounded-lg hover:bg-emerald-700"
            >
              Salvar Bairro
            </button>
          </div>
        </form>
      )}

      {/* Search Filter Bar */}
      <div className="mb-6 relative">
        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
          <Search className="w-4 h-4" />
        </div>
        <input
          type="text"
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
          placeholder="Pesquisar bairro ou zona de Uberaba..."
          className="w-full pl-10 pr-4 py-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 shadow-xs"
        />
      </div>

      {/* Neighborhoods Table */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-800 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                <th className="py-3.5 px-6">Bairro</th>
                <th className="py-3.5 px-6">Região</th>
                <th className="py-3.5 px-6">Taxa de Entrega</th>
                <th className="py-3.5 px-6">Tempo Estimado</th>
                <th className="py-3.5 px-6 text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-sm">
              {filtered.map(item => (
                <tr key={item.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors">
                  <td className="py-4 px-6 font-semibold text-slate-900 dark:text-white flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-emerald-600 shrink-0" />
                    {item.name}
                  </td>
                  <td className="py-4 px-6 text-slate-600 dark:text-slate-400">
                    {item.zone}
                  </td>
                  <td className="py-4 px-6 font-mono font-bold text-emerald-600 dark:text-emerald-400">
                    {editingId === item.id ? (
                      <input
                        type="number"
                        step="0.5"
                        value={editFee}
                        onChange={e => setEditFee(parseFloat(e.target.value) || 0)}
                        className="w-24 px-2 py-1 bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded text-sm font-mono"
                      />
                    ) : (
                      `R$ ${item.fee.toFixed(2)}`
                    )}
                  </td>
                  <td className="py-4 px-6 text-slate-600 dark:text-slate-400">
                    {editingId === item.id ? (
                      <input
                        type="number"
                        value={editMinutes}
                        onChange={e => setEditMinutes(parseInt(e.target.value) || 30)}
                        className="w-20 px-2 py-1 bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded text-sm font-mono"
                      />
                    ) : (
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-slate-400" />
                        {item.estimatedMinutes} min
                      </span>
                    )}
                  </td>
                  <td className="py-4 px-6 text-right">
                    {editingId === item.id ? (
                      <button
                        onClick={() => saveEdit(item.id)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 bg-emerald-600 text-white rounded-lg text-xs font-semibold hover:bg-emerald-700"
                      >
                        <Save className="w-3.5 h-3.5" />
                        Salvar
                      </button>
                    ) : (
                      <button
                        onClick={() => startEdit(item)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-lg text-xs font-semibold hover:bg-slate-200 dark:hover:bg-slate-700"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                        Editar
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
