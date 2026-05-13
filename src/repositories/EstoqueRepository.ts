import db from "../database/database";
import { Estoque } from "../models/Estoque";

type EstoqueRow = { id: number; produto_id: number; quantidade_estoque: number };

export class EstoqueRepository {
  salvar(estoque: Estoque): Estoque {
    const resultado = db
      .prepare("INSERT INTO estoque (produto_id, quantidade_estoque) VALUES (?, ?)")
      .run(estoque.produtoId, estoque.quantidadeEstoque);

    return { ...estoque, id: Number(resultado.lastInsertRowid) };
  }

  listar(): Estoque[] {
    const rows = db.prepare("SELECT * FROM estoque").all() as EstoqueRow[];
    return rows.map((row) => this.mapear(row));
  }

  buscarPorProdutoId(produtoId: number): Estoque | null {
    const row = db.prepare("SELECT * FROM estoque WHERE produto_id = ?").get(produtoId) as EstoqueRow;
    return row ? this.mapear(row) : null;
  }

  atualizarQuantidade(produtoId: number, quantidadeEstoque: number): void {
    db.prepare("UPDATE estoque SET quantidade_estoque = ? WHERE produto_id = ?").run(quantidadeEstoque, produtoId);
  }

  private mapear(row: EstoqueRow): Estoque {
    return {
      id: row.id,
      produtoId: row.produto_id,
      quantidadeEstoque: row.quantidade_estoque,
    };
  }
}
