import React, { useState, useRef, useEffect } from 'react';
import { Search, CheckCircle2, AlertTriangle, Copy, Check, RefreshCcw, MapPin, DollarSign, Clock, Building, ArrowRight, Sparkles } from 'lucide-react';
import { CepResult, DeliveryRecord, NeighborhoodZone } from '../types';
import { COMMON_UBERABA_CEPS } from '../data/uberabaData';

interface CashierPOSProps {
  neighborhoods: NeighborhoodZone[];
  onAddDeliveryRecord: (record: Omit<DeliveryRecord, 'id' | 'timestamp'>) => void;
  autoCopy: boolean;
}

export const CashierPOS: React.FC<CashierPOSProps> = ({ neighborhoods, onAddDeliveryRecord, autoCopy }) => {
  const [cepInput, setCepInput] = useState('');
  const [houseNumber, setHouseNumber] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<CepResult | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [lastCheckedCep, setLastCheckedCep] = useState<string | null>(null);

  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const playBeep = (type: 'success' | 'error') => {
    try {
      const audioCtx = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      
      if (type === 'success') {
        osc.frequency.setValueAtTime(587.33, audioCtx.currentTime); // D5
        osc.frequency.setValueAtTime(880, audioCtx.currentTime + 0.1); // A5
        gain.gain.setValueAtTime(0.1, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.3);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.3);
      } else {
        osc.frequency.setValueAtTime(300, audioCtx.currentTime);
        osc.frequency.setValueAtTime(200, audioCtx.currentTime + 0.15);
        gain.gain.setValueAtTime(0.15, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.4);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.4);
      }
    } catch {
      // Ignore audio context errors if blocked by browser
    }
  };

  const handleCepSearch = async (targetCep?: string) => {
    const rawCep = (targetCep !== undefined ? targetCep : cepInput).replace(/\D/g, '');
    
    if (rawCep.length !== 8) {
      setErrorMsg('Digite um CEP válido com 8 dígitos.');
      setResult(null);
      playBeep('error');
      return;
    }

    setLoading(true);
    setErrorMsg(null);
    setResult(null);

    try {
      const response = await fetch(`https://viacep.com.br/ws/${rawCep}/json/`);
      const data: CepResult = await response.json();

      if (data.erro) {
        setErrorMsg('CEP não encontrado na base nacional dos Correios.');
        setResult(null);
        playBeep('error');
        setLoading(false);
        return;
      }

      setResult(data);
      setLastCheckedCep(rawCep);

      const isUberaba = Boolean(data.localidade && data.localidade.toLowerCase() === 'uberaba' && data.uf === 'MG');

      // Find matching delivery fee in neighborhoods
      const foundZone = neighborhoods.find(
        n => n.name.toLowerCase() === (data.bairro || '').toLowerCase()
      );
      const deliveryFee = foundZone ? foundZone.fee : 10.00;

      // Record in history
      onAddDeliveryRecord({
        cep: data.cep,
        logradouro: data.logradouro || 'Endereço não especificado',
        bairro: data.bairro || 'Bairro Geral',
        localidade: data.localidade,
        uf: data.uf,
        validUberaba: isUberaba,
        deliveryFee: isUberaba ? deliveryFee : 0,
        notes: houseNumber ? `Nº ${houseNumber}` : undefined
      });

      if (isUberaba) {
        playBeep('success');
        if (autoCopy) {
          copyAddressToClipboard(data, houseNumber);
        }
      } else {
        playBeep('error');
      }
    } catch {
      setErrorMsg('Erro de conexão ao consultar o CEP. Verifique a internet.');
      playBeep('error');
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleCepSearch();
    }
  };

  const copyAddressToClipboard = (res: CepResult, num: string) => {
    const text = `${res.logradouro}${num ? `, ${num}` : ''} - ${res.bairro}, ${res.localidade} - ${res.uf}, CEP: ${res.cep}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const isUberabaResult = result && result.localidade?.toLowerCase() === 'uberaba' && result.uf === 'MG';
  const matchedNeighborhood = result ? neighborhoods.find(n => n.name.toLowerCase() === (result.bairro || '').toLowerCase()) : null;
  const currentFee = matchedNeighborhood ? matchedNeighborhood.fee : 10.00;
  const estimatedTime = matchedNeighborhood ? matchedNeighborhood.estimatedMinutes : 40;

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      {/* POS Header / Instruction Card */}
      <div className="bg-gradient-to-r from-emerald-900 to-slate-900 rounded-2xl p-6 md:p-8 text-white shadow-xl mb-8 relative overflow-hidden">
        <div className="absolute right-0 top-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 text-xs font-semibold mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            Terminal de Frente de Caixa (Supermercado)
          </div>
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight mb-2">
            Consulta Rápida de CEP para Entrega
          </h2>
          <p className="text-slate-300 text-sm max-w-xl">
            Digite o CEP do cliente e pressione <kbd className="px-2 py-0.5 bg-slate-800 border border-slate-700 rounded text-emerald-400 font-mono text-xs">ENTER</kbd> para validar instantaneamente se o endereço está em Uberaba, MG.
          </p>
        </div>
      </div>

      {/* Main Input Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left: Input Form */}
        <div className="lg:col-span-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-xs flex flex-col justify-between">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
              Digite o CEP (Apenas Números ou com Hífen)
            </label>
            <div className="relative mb-4">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
                <Search className="w-5 h-5" />
              </div>
              <input
                ref={inputRef}
                type="text"
                value={cepInput}
                onChange={(e) => setCepInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ex: 38010-000 ou 38050250"
                maxLength={9}
                className="w-full pl-12 pr-4 py-4 bg-slate-50 dark:bg-slate-800/80 border border-slate-300 dark:border-slate-700 rounded-xl text-lg font-mono font-bold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
              />
            </div>

            <div className="grid grid-cols-2 gap-3 mb-6">
              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">
                  Número (Opcional)
                </label>
                <input
                  type="text"
                  value={houseNumber}
                  onChange={(e) => setHouseNumber(e.target.value)}
                  placeholder="Ex: 452"
                  className="w-full px-3 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">
                  Cliente (Opcional)
                </label>
                <input
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Nome do cliente"
                  className="w-full px-3 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
            </div>

            <button
              onClick={() => handleCepSearch()}
              disabled={loading}
              className="w-full py-4 bg-emerald-600 hover:bg-emerald-700 active:scale-[0.99] transition-all text-white font-bold rounded-xl shadow-lg shadow-emerald-600/20 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
              {loading ? (
                <RefreshCcw className="w-5 h-5 animate-spin" />
              ) : (
                <>
                  <span>Consultar e Validar Entrega</span>
                  <ArrowRight className="w-5 h-5" />
                </>
              )}
            </button>
          </div>

          {/* Quick Test CEPs */}
          <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-800">
            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-3">
              CEPs Rápidos de Uberaba para Teste:
            </p>
            <div className="flex flex-wrap gap-2">
              {COMMON_UBERABA_CEPS.slice(0, 6).map((item) => (
                <button
                  key={item.cep}
                  onClick={() => {
                    setCepInput(item.cep);
                    handleCepSearch(item.cep);
                  }}
                  className="px-2.5 py-1.5 bg-slate-100 hover:bg-emerald-50 hover:border-emerald-300 hover:text-emerald-700 dark:bg-slate-800 dark:hover:bg-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 rounded-lg text-xs font-mono transition-colors text-left"
                >
                  <span className="font-bold text-slate-900 dark:text-white">{item.bairro}</span>
                  <span className="block text-[10px] text-slate-500">{item.cep}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Results Display Panel */}
        <div className="lg:col-span-7 flex flex-col">
          {!result && !errorMsg && !loading && (
            <div className="flex-1 bg-white dark:bg-slate-900 border border-dashed border-slate-300 dark:border-slate-700 rounded-2xl p-12 flex flex-col items-center justify-center text-center">
              <div className="w-16 h-16 rounded-2xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-400 mb-4">
                <MapPin className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-200 mb-1">
                Nenhum CEP consultado no momento
              </h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 max-w-sm">
                Insira o CEP no campo ao lado ou clique em um dos atalhos rápidos para verificar o endereço e a taxa de entrega.
              </p>
            </div>
          )}

          {loading && (
            <div className="flex-1 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-12 flex flex-col items-center justify-center text-center">
              <RefreshCcw className="w-10 h-10 text-emerald-600 animate-spin mb-4" />
              <p className="text-base font-medium text-slate-700 dark:text-slate-300">
                Buscando CEP na base dos Correios...
              </p>
            </div>
          )}

          {errorMsg && (
            <div className="flex-1 bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900/50 rounded-2xl p-8 flex flex-col items-center justify-center text-center">
              <div className="w-16 h-16 rounded-2xl bg-rose-100 dark:bg-rose-900/50 flex items-center justify-center text-rose-600 dark:text-rose-400 mb-4">
                <AlertTriangle className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-bold text-rose-900 dark:text-rose-200 mb-2">
                Falha na Consulta
              </h3>
              <p className="text-sm text-rose-700 dark:text-rose-300">
                {errorMsg}
              </p>
            </div>
          )}

          {result && !errorMsg && (
            <div className="flex-1 flex flex-col gap-4">
              {/* Validation Status Banner */}
              {isUberabaResult ? (
                <div className="bg-emerald-600 text-white rounded-2xl p-6 shadow-lg shadow-emerald-600/20 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center">
                      <CheckCircle2 className="w-7 h-7 text-white" />
                    </div>
                    <div>
                      <span className="text-xs uppercase tracking-wider font-semibold text-emerald-100">
                        Validação de Entrega
                      </span>
                      <h3 className="text-xl font-bold">
                        Área Atendida — Uberaba / MG
                      </h3>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-xs text-emerald-100 block">Taxa Sugerida</span>
                    <span className="text-2xl font-black font-mono">
                      R$ {currentFee.toFixed(2)}
                    </span>
                  </div>
                </div>
              ) : (
                <div className="bg-rose-600 text-white rounded-2xl p-6 shadow-lg shadow-rose-600/20 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center">
                      <AlertTriangle className="w-7 h-7 text-white" />
                    </div>
                    <div>
                      <span className="text-xs uppercase tracking-wider font-semibold text-rose-100">
                        Validação de Entrega
                      </span>
                      <h3 className="text-xl font-bold">
                        Fora da Área de Atendimento
                      </h3>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-xs text-rose-100 block">Cidade Encontrada</span>
                    <span className="text-lg font-bold font-mono">
                      {result.localidade} - {result.uf}
                    </span>
                  </div>
                </div>
              )}

              {/* Address Details Card */}
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-xs flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4 pb-4 border-b border-slate-100 dark:border-slate-800">
                    <div>
                      <span className="text-xs text-slate-500 dark:text-slate-400 block">CEP Consultado</span>
                      <span className="text-lg font-mono font-bold text-slate-900 dark:text-white">
                        {result.cep}
                      </span>
                    </div>
                    <div className="text-right">
                      <span className="text-xs text-slate-500 dark:text-slate-400 block">Tempo Estimado</span>
                      <span className="text-sm font-semibold text-slate-900 dark:text-white flex items-center gap-1 justify-end">
                        <Clock className="w-4 h-4 text-emerald-600" />
                        {estimatedTime} minutos
                      </span>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 block mb-1">
                        Logradouro / Rua
                      </span>
                      <p className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                        <Building className="w-4 h-4 text-emerald-600" />
                        {result.logradouro || 'Não especificado'}
                        {houseNumber ? `, Nº ${houseNumber}` : ''}
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 block mb-1">
                          Bairro
                        </span>
                        <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                          {result.bairro || 'Bairro Geral'}
                        </p>
                      </div>
                      <div>
                        <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 block mb-1">
                          Cidade / Estado
                        </span>
                        <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                          {result.localidade} - {result.uf}
                        </p>
                      </div>
                    </div>

                    {customerName && (
                      <div>
                        <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 block mb-1">
                          Cliente
                        </span>
                        <p className="text-sm font-medium text-slate-800 dark:text-slate-200">
                          {customerName}
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Copy Action Button */}
                {isUberabaResult && (
                  <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center gap-3">
                    <button
                      onClick={() => copyAddressToClipboard(result, houseNumber)}
                      className="flex-1 py-3 bg-slate-900 hover:bg-slate-800 dark:bg-slate-800 dark:hover:bg-slate-700 text-white text-xs font-bold rounded-xl transition-colors flex items-center justify-center gap-2"
                    >
                      {copied ? (
                        <>
                          <Check className="w-4 h-4 text-emerald-400" />
                          <span>Endereço Copiado para o Caixa!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" />
                          <span>Copiar Endereço Completo</span>
                        </>
                      )}
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
