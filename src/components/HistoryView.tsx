import React from 'react';
import { DeliveryRecord } from '../types';
import { History, CheckCircle2, AlertTriangle, Download, Trash2, Calendar, MapPin, DollarSign } from 'lucide-react';

interface HistoryViewProps {
  records: DeliveryRecord[];
  onClearHistory: () => void;
}

export const HistoryView: React.FC<HistoryViewProps> = ({ records, onClearHistory }) => {
  const totalQueries = records.length;
  const validUberabaCount = records.filter(r => r.validUberaba).length;
  const invalidCount = totalQueries - validUberabaCount;
  const totalRevenue = records.reduce((acc, r) => acc + (r.validUberaba ? r.deliveryFee : 0), 0);

  const exportCSV = () => {
    const headers = ['Data/Hora', 'CEP', 'Logradouro', 'Bairro', 'Cidade', 'UF', 'Atendido Uberaba', 'Taxa (R$)'];
    const rows = records.map(r => [
      r.timestamp,
      r.cep,
      `"${r.logradouro}"`,
      `"${r.bairro}"`,
      r.localidade,
      r.uf,
      r.validUberaba ? 'SIM' : 'NAO',
      r.deliveryFee.toFixed(2),
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `consultas_cep_uberaba_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            Histórico de Consultas e Entregas do Dia
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Registro automático de todos os CEPs consultados no caixa do supermercado hoje.
          </p>
        </div>
        {records.length > 0 && (
          <div className="flex items-center gap-3">
            <button
              onClick={exportCSV}
              className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs rounded-xl shadow-md transition-colors flex items-center gap-2 cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>Exportar Relatório CSV</span>
            </button>
            <button
              onClick={onClearHistory}
              className="px-3 py-2 bg-rose-50 hover:bg-rose-100 dark:bg-rose-950/40 text-rose-700 dark:text-rose-300 font-semibold text-xs rounded-xl transition-colors flex items-center gap-2"
            >
              <Trash2 className="w-4 h-4" />
              <span>Limpar</span>
            </button>
          </div>
        )}
      </div>

      {/* Stats Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-xs">
          <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider block mb-1">
            Total Consultas
          </span>
          <span className="text-3xl font-bold font-mono text-slate-900 dark:text-white">
            {totalQueries}
          </span>
        </div>
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-xs">
          <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider block mb-1">
            Entregas em Uberaba
          </span>
          <span className="text-3xl font-bold font-mono text-emerald-600 dark:text-emerald-400">
            {validUberabaCount}
          </span>
        </div>
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-xs">
          <span className="text-xs font-semibold text-rose-600 dark:text-rose-400 uppercase tracking-wider block mb-1">
            Fora de Uberaba
          </span>
          <span className="text-3xl font-bold font-mono text-rose-600 dark:text-rose-400">
            {invalidCount}
          </span>
        </div>
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-xs">
          <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider block mb-1">
            Total Taxas Frete
          </span>
          <span className="text-3xl font-bold font-mono text-slate-900 dark:text-white">
            R$ {totalRevenue.toFixed(2)}
          </span>
        </div>
      </div>

      {/* History Table */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xs overflow-hidden">
        {records.length === 0 ? (
          <div className="p-12 text-center">
            <History className="w-12 h-12 text-slate-300 mx-auto mb-3" />
            <p className="text-sm font-medium text-slate-600 dark:text-slate-400">
              Nenhum registro de consulta no histórico hoje.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-800 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                  <th className="py-3.5 px-6">Horário</th>
                  <th className="py-3.5 px-6">CEP</th>
                  <th className="py-3.5 px-6">Endereço / Bairro</th>
                  <th className="py-3.5 px-6">Cidade / UF</th>
                  <th className="py-3.5 px-6">Status Uberaba</th>
                  <th className="py-3.5 px-6 text-right">Taxa Frete</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-sm">
                {records.map(r => (
                  <tr key={r.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors">
                    <td className="py-4 px-6 text-xs text-slate-500 dark:text-slate-400 font-mono">
                      {r.timestamp}
                    </td>
                    <td className="py-4 px-6 font-mono font-bold text-slate-900 dark:text-white">
                      {r.cep}
                    </td>
                    <td className="py-4 px-6">
                      <div className="font-semibold text-slate-800 dark:text-slate-200">
                        {r.logradouro} {r.notes ? `(${r.notes})` : ''}
                      </div>
                      <div className="text-xs text-slate-500">
                        {r.bairro}
                      </div>
                    </td>
                    <td className="py-4 px-6 text-slate-600 dark:text-slate-300">
                      {r.localidade} - {r.uf}
                    </td>
                    <td className="py-4 px-6">
                      {r.validUberaba ? (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 text-xs font-semibold border border-emerald-200 dark:border-emerald-800">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Atendido
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-rose-50 dark:bg-rose-950/50 text-rose-700 dark:text-rose-300 text-xs font-semibold border border-rose-200 dark:border-rose-900">
                          <AlertTriangle className="w-3.5 h-3.5" />
                          Fora de Uberaba
                        </span>
                      )}
                    </td>
                    <td className="py-4 px-6 text-right font-mono font-bold text-slate-900 dark:text-white">
                      {r.validUberaba ? `R$ ${r.deliveryFee.toFixed(2)}` : '—'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
