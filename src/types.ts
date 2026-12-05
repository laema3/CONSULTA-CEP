export interface CepResult {
  cep: string;
  logradouro: string;
  complemento: string;
  bairro: string;
  localidade: string;
  uf: string;
  ibge?: string;
  gia?: string;
  ddd?: string;
  siafi?: string;
  erro?: boolean;
}

export interface DeliveryRecord {
  id: string;
  timestamp: string;
  cep: string;
  logradouro: string;
  bairro: string;
  localidade: string;
  uf: string;
  validUberaba: boolean;
  deliveryFee: number;
  cashierId?: string;
  notes?: string;
}

export interface NeighborhoodZone {
  id: string;
  name: string;
  zone: string;
  fee: number;
  estimatedMinutes: number;
  active: boolean;
}
