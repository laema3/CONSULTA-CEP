import { NeighborhoodZone } from '../types';

export const INITIAL_NEIGHBORHOODS: NeighborhoodZone[] = [
  { id: '1', name: 'Centro', zone: 'Zona Central', fee: 7.00, estimatedMinutes: 30, active: true },
  { id: '2', name: 'Abadia', zone: 'Zona Central', fee: 8.00, estimatedMinutes: 35, active: true },
  { id: '3', name: 'Mercês', zone: 'Zona Central', fee: 8.00, estimatedMinutes: 35, active: true },
  { id: '4', name: 'Fabrício', zone: 'Zona Central', fee: 8.00, estimatedMinutes: 35, active: true },
  { id: '5', name: 'São Benedito', zone: 'Zona Central', fee: 8.00, estimatedMinutes: 35, active: true },
  { id: '6', name: 'Vila Maria', zone: 'Zona Central', fee: 8.00, estimatedMinutes: 35, active: true },
  { id: '7', name: 'Estados Unidos', zone: 'Zona Leste', fee: 9.00, estimatedMinutes: 40, active: true },
  { id: '8', name: 'Santa Marta', zone: 'Zona Leste', fee: 10.00, estimatedMinutes: 45, active: true },
  { id: '9', name: 'Boa Vista', zone: 'Zona Norte', fee: 10.00, estimatedMinutes: 45, active: true },
  { id: '10', name: 'Olinda', zone: 'Zona Sul', fee: 10.00, estimatedMinutes: 45, active: true },
  { id: '11', name: 'Morada do Sol', zone: 'Zona Leste', fee: 12.00, estimatedMinutes: 50, active: true },
  { id: '12', name: 'Parque das Américas', zone: 'Zona Nordeste', fee: 12.00, estimatedMinutes: 50, active: true },
  { id: '13', name: 'Beija-Flor', zone: 'Zona Sul', fee: 12.00, estimatedMinutes: 50, active: true },
  { id: '14', name: 'Jardim Uberaba', zone: 'Zona Norte', fee: 10.00, estimatedMinutes: 45, active: true },
  { id: '15', name: 'Residencial 2000', zone: 'Zona Oeste', fee: 15.00, estimatedMinutes: 60, active: true },
  { id: '16', name: 'Pacaembu', zone: 'Zona Leste', fee: 12.00, estimatedMinutes: 50, active: true },
  { id: '17', name: 'Vila Olímpica', zone: 'Zona Sul', fee: 11.00, estimatedMinutes: 45, active: true },
  { id: '18', name: 'Recreio dos Bandeirantes', zone: 'Zona Leste', fee: 12.00, estimatedMinutes: 50, active: true },
];

export const COMMON_UBERABA_CEPS = [
  { cep: '38010-000', bairro: 'Centro', rua: 'Praça Rui Barbosa' },
  { cep: '38025-440', bairro: 'Abadia', rua: 'Rua São Sebastião' },
  { cep: '38050-250', bairro: 'Estados Unidos', rua: 'Avenida Santos Dumont' },
  { cep: '38060-000', bairro: 'Boa Vista', rua: 'Avenida Leopoldino de Oliveira' },
  { cep: '38040-000', bairro: 'Mercês', rua: 'Rua Comendador Martins' },
  { cep: '38030-100', bairro: 'Fabrício', rua: 'Rua da Constituição' },
  { cep: '38080-120', bairro: 'Parque das Américas', rua: 'Rua Ituiutaba' },
  { cep: '38061-000', bairro: 'Morada do Sol', rua: 'Rua Maria da Conceição G. Borges' },
  { cep: '38022-200', bairro: 'São Benedito', rua: 'Rua Tristão de Castro' },
  { cep: '38055-500', bairro: 'Residencial 2000', rua: 'Rua Projetada' },
];
