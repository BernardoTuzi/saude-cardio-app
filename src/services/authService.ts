import api from './api';
import { LoginRequest, LoginResponse, UsuarioCadastroRequest, UsuarioResponse } from '../types';

export const loginService = async (dadosLogin: LoginRequest): Promise<LoginResponse> => {
  const resposta = await api.post<LoginResponse>('/login', dadosLogin);
  return resposta.data;
};


export const cadastroService = async (dadosCadastro: UsuarioCadastroRequest): Promise<UsuarioResponse> => {
  
  const resposta = await api.post<UsuarioResponse>('/usuarios', dadosCadastro);
  return resposta.data;
};