import db from "../database/database";
import { Frete } from "../models/Frete";

type FreteRow = { id: number; cidade: string; estado: string; tipo_entrega: "normal" | "expresso"; valor: number; prazo_dias: number };

export class FreteRepository {
  salvar(frete: Frete): Frete {
    const resultado = db
      .prepare("INSERT INTO frete (cidade, estado, tipo_entrega, valor, prazo_dias) VALUES (?, ?, ?, ?, ?)")
      .run(frete.cidade, frete.estado, frete.tipoEntrega, frete.valor, frete.prazoDias);

    return { ...frete, id: Number(resultado.lastInsertRowid) };
  }

  listar(): Frete[] {
    const rows = db.prepare("SELECT * FROM frete").all() as FreteRow[];
    return rows.map((row) => this.mapear(row));
  }

  buscarPorId(id: number): Frete | null {
    const row = db.prepare("SELECT * FROM frete WHERE id = ?").get(id) as FreteRow;
    return row ? this.mapear(row) : null;
  }

  private mapear(row: FreteRow): Frete {
    return {
      id: row.id,
      cidade: row.cidade,
      estado: row.estado,
      tipoEntrega: row.tipo_entrega,
      valor: row.valor,
      prazoDias: row.prazo_dias,
    };
  }
}
