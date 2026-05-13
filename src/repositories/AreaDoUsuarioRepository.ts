import db from "../database/database";
import { AreaDoUsuario } from "../models/AreaDoUsuario";

type AreaDoUsuarioRow = {
  id: number;
  cliente_id: number;
  localizacao: string | null;
  nome: string;
  numero_de_telefone: string | null;
  cep: string | null;
  rua_avenida: string | null;
  numero_de_casa: number | null;
};

export class AreaDoUsuarioRepository {
  salvar(area: AreaDoUsuario): AreaDoUsuario {
    const resultado = db
      .prepare(
        "INSERT INTO area_do_usuario (cliente_id, localizacao, nome, numero_de_telefone, cep, rua_avenida, numero_de_casa) VALUES (?, ?, ?, ?, ?, ?, ?)"
      )
      .run(area.clienteId, area.localizacao, area.nome, area.numeroDeTelefone, area.cep, area.ruaAvenida, area.numeroDeCasa);

    return { ...area, id: Number(resultado.lastInsertRowid) };
  }

  listar(): AreaDoUsuario[] {
    const rows = db.prepare("SELECT * FROM area_do_usuario").all() as AreaDoUsuarioRow[];
    return rows.map((row) => this.mapear(row));
  }

  buscarPorId(id: number): AreaDoUsuario | null {
    const row = db.prepare("SELECT * FROM area_do_usuario WHERE id = ?").get(id) as AreaDoUsuarioRow;
    return row ? this.mapear(row) : null;
  }

  buscarPorClienteId(clienteId: number): AreaDoUsuario[] {
    const rows = db.prepare("SELECT * FROM area_do_usuario WHERE cliente_id = ?").all(clienteId) as AreaDoUsuarioRow[];
    return rows.map((row) => this.mapear(row));
  }

  private mapear(row: AreaDoUsuarioRow): AreaDoUsuario {
    return {
      id: row.id,
      clienteId: row.cliente_id,
      localizacao: row.localizacao,
      nome: row.nome,
      numeroDeTelefone: row.numero_de_telefone,
      cep: row.cep,
      ruaAvenida: row.rua_avenida,
      numeroDeCasa: row.numero_de_casa,
    };
  }
}
