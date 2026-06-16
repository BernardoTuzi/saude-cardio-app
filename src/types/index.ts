// src/types/index.ts

export type Sexo = 'masculino' | 'feminino' | 'outro';
export type StatusAlerta = 'normal' | 'atencao' | 'critico';

export interface Usuario {
  id?: number; 
  nome: string;
  sobrenome: string;
  email: string;
  telefone: string;
  senha?: string; 
  dataNascimento: string; 
  sexo: Sexo;
  paisResidencia: string;
  dataCriacao?: string; 
}

export interface RegistroSaude {
  id?: number;
  usuario?: Usuario; 
  pressaoArterial: string;
  frequenciaCardiaca: number;
  nivelOxigenio: number;
  pesoCorporal: number;
  sintomas: string[];
  dataHora?: string; 
  statusAlerta: StatusAlerta;
}


export interface LoginRequest {
  email: string;
  password: string; 
}

export interface LoginResponse {
  token: string;
  id: number;
  email: string;
  firstName: string;
  lastName: string;
}

export interface UsuarioCadastroRequest {
  nome: string;
  sobrenome: string;
  email: string;
  telefone: string;
  senha: string;
  confirmarSenha?: string; 
  dataNascimento: string; 
  sexo: Sexo; 
  paisResidencia: string;
}

export interface UsuarioResponse {
  id: number;
  nome: string;
  email: string;
  dataCriacao: string;
}


export interface RegistroSaudeRequest {
  pressaoArterial: string;
  frequenciaCardiaca: number;
  nivelOxigenio: number;
  pesoCorporal: number;
  sintomas: string[];
}

export interface RegistroSaudeResponse {
  idRegistro: number;
  dataHora: string;
  statusAlerta: StatusAlerta; 
}

export interface RelatorioDiarioResponse {
  data: string; 
  mediaPressao: string;
  mediaFrequencia: number;
  variacaoPeso: number;
}

export interface Erro {
  codigo: number;
  mensagem: string;
}