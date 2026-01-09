
export enum Role {
  ADMIN = 'admin',
  COMERCIAL = 'comercial',
  RH = 'rh'
}

export enum UserStatus {
  ATIVO = 'ativo',
  BLOQUEADO = 'bloqueado'
}

export enum JobStatus {
  ABERTA = 'aberta',
  TRIAGEM = 'triagem',
  ENTREVISTAS = 'entrevistas',
  FINALIZADA = 'finalizada'
}

export enum CandidatoStatus {
  TRIAGEM = 'triagem',
  QUALIFICADO = 'qualificado',
  REPROVADO = 'reprovado',
  APROVADO_CLIENTE = 'aprovado pelo cliente'
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  status: UserStatus;
}

export interface Cliente {
  id: string;
  nome_fantasia: string;
  razao_social: string;
  cnpj: string;
  contato_nome: string;
  contato_email: string;
  licenciado_comercial_id: string;
}

export interface Candidato {
  id: string;
  vaga_id: string;
  nome: string;
  email?: string;
  telefone?: string;
  curriculo_nome?: string;
  curriculo_base64?: string;
  status: CandidatoStatus;
  parecer?: string;
}

export interface Vaga {
  id: string;
  titulo: string;
  cliente_id: string;
  licenciado_comercial_id: string;
  licenciado_rh_id?: string;
  status: JobStatus;
  valor: number;
  comissao_comercial: number;
  comissao_rh: number;
  comissao_recrutare: number;
  parecer_tecnico?: string;
  data_criacao: string;
  data_finalizacao?: string;
}

export interface Fatura {
  id: string;
  vaga_id: string;
  valor_total: number;
  status: 'A FATURAR' | 'PAGO' | 'PENDENTE';
  data_vencimento: string;
}
