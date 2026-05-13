import db from "../database/database";
import { Fornecedor } from "../models/Fornecedor";

type FornecedorRow = {
  id: number;
  nome_empresa: string;
  cnpj: string | null;
  telefone: string | null;
  email: string | null;
  endereco: string | null;
  cidade: string | null;
  estado: string | null;
  cep: string | null;
};

export class FornecedorRepository {
  salvar(fornecedor: Fornecedor): Fornecedor {
    const resultado = db
      .prepare("INSERT INTO fornecedor (nome_empresa, cnpj, telefone, email, endereco, cidade, estado, cep) VALUES (?, ?, ?, ?, ?, ?, ?, ?)")
      .run(
        fornecedor.nomeEmpresa,
        fornecedor.cnpj,
        fornecedor.telefone,
        fornecedor.email,
        fornecedor.endereco,
        fornecedor.cidade,
        fornecedor.estado,
        fornecedor.cep
      );

    return { ...fornecedor, id: Number(resultado.lastInsertRowid) };
  }

  listar(): Fornecedor[] {
    const rows = db.prepare("SELECT * FROM fornecedor").all() as FornecedorRow[];
    return rows.map((row) => this.mapear(row));
  }

  buscarPorId(id: number): Fornecedor | null {
    const row = db.prepare("SELECT * FROM fornecedor WHERE id = ?").get(id) as FornecedorRow;
    return row ? this.mapear(row) : null;
  }

  buscarPorNomeEmpresa(nomeEmpresa: string): Fornecedor | null {
    const row = db.prepare("SELECT * FROM fornecedor WHERE nome_empresa LIKE ?").get(`%${nomeEmpresa}%`) as FornecedorRow;
    return row ? this.mapear(row) : null;
  }

  private mapear(row: FornecedorRow): Fornecedor {
    return {
      id: row.id,
      nomeEmpresa: row.nome_empresa,
      cnpj: row.cnpj,
      telefone: row.telefone,
      email: row.email,
      endereco: row.endereco,
      cidade: row.cidade,
      estado: row.estado,
      cep: row.cep,
    };
  }
}
