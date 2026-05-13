export interface AreaDoUsuario {
  id?: number;
  clienteId: number;
  localizacao?: string | null;
  nome: string;
  numeroDeTelefone?: string | null;
  cep?: string | null;
  ruaAvenida?: string | null;
  numeroDeCasa?: number | null;
}
