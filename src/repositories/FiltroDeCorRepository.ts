import db from "../database/database";
import { FiltroDeCor } from "../models/FiltroDeCor";

type FiltroDeCorRow = { id: number; produto_id: number; cor: string | null };

export class FiltroDeCorRepository {
  salvar(filtroDeCor: FiltroDeCor): FiltroDeCor {
    const resultado = db
      .prepare("INSERT INTO filtro_de_cor (produto_id, cor) VALUES (?, ?)")
      .run(filtroDeCor.produtoId, filtroDeCor.cor);

    return { ...filtroDeCor, id: Number(resultado.lastInsertRowid) };
  }

  listar(): FiltroDeCor[] {
    const rows = db.prepare("SELECT * FROM filtro_de_cor").all() as FiltroDeCorRow[];
    return rows.map((row) => this.mapear(row));
  }

  buscarPorProdutoId(produtoId: number): FiltroDeCor[] {
    const rows = db.prepare("SELECT * FROM filtro_de_cor WHERE produto_id = ?").all(produtoId) as FiltroDeCorRow[];
    return rows.map((row) => this.mapear(row));
  }

  private mapear(row: FiltroDeCorRow): FiltroDeCor {
    return { id: row.id, produtoId: row.produto_id, cor: row.cor };
  }
}
