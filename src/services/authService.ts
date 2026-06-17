import api from './api';
import { LoginRequest, LoginResponse, UsuarioCadastroRequest, UsuarioResponse } from '../types';

export const loginService = async (dadosLogin: LoginRequest): Promise<LoginResponse> => {
  const resposta = await api.post<LoginResponse>('/api/login', {
    email: dadosLogin.email,
    senha: dadosLogin.senha // Certifique-se de que o LoginRequest no Front também usa 'senha'
  });
  return resposta.data;
};

export const cadastroService = async (dadosCadastro: UsuarioCadastroRequest): Promise<UsuarioResponse> => {
  // Mantido como '/api/usuarios' se você também adicionou o @RequestMapping("/api") na classe
  const resposta = await api.post<UsuarioResponse>('/api/usuarios', dadosCadastro);
  return resposta.data;
};