import db from "../database/database";
import { Produto } from "../models/Produto";

type ProdutoRow = {
  id: number;
  nome: string;
  valor: number;
  descricao: string;
  quantidade_estoque?: number;
};

export class ProdutoRepository {
  salvar(produto: Produto): Produto {
    const insertProduto = db.prepare("INSERT INTO produto (nome, valor, descricao) VALUES (?, ?, ?)");
    const insertEstoque = db.prepare("INSERT INTO estoque (produto_id, quantidade_estoque) VALUES (?, ?)");

    const executar = db.transaction(() => {
      const resultado = insertProduto.run(produto.nome, produto.valor, produto.descricao);
      const produtoId = Number(resultado.lastInsertRowid);
      const quantidadeEstoque = produto.quantidadeEstoque ?? 0;

      insertEstoque.run(produtoId, quantidadeEstoque);

      return {
        id: produtoId,
        nome: produto.nome,
        valor: produto.valor,
        descricao: produto.descricao,
        quantidadeEstoque,
      };
    });

    return executar();
  }

  listar(): Produto[] {
    const rows = db
      .prepare(
        "SELECT p.id, p.nome, p.valor, p.descricao, e.quantidade_estoque FROM produto p LEFT JOIN estoque e ON e.produto_id = p.id"
      )
      .all() as ProdutoRow[];

    return rows.map((row) => this.mapear(row));
  }

  buscarPorId(id: number): Produto | null {
    const row = db
      .prepare(
        "SELECT p.id, p.nome, p.valor, p.descricao, e.quantidade_estoque FROM produto p LEFT JOIN estoque e ON e.produto_id = p.id WHERE p.id = ?"
      )
      .get(id) as ProdutoRow;

    return row ? this.mapear(row) : null;
  }

  buscarPorNome(nome: string): Produto | null {
    const row = db
      .prepare(
        "SELECT p.id, p.nome, p.valor, p.descricao, e.quantidade_estoque FROM produto p LEFT JOIN estoque e ON e.produto_id = p.id WHERE p.nome LIKE ?"
      )
      .get(`%${nome}%`) as ProdutoRow;

    return row ? this.mapear(row) : null;
  }

  atualizarEstoque(produtoId: number, quantidadeEstoque: number): void {
    db.prepare("UPDATE estoque SET quantidade_estoque = ? WHERE produto_id = ?").run(quantidadeEstoque, produtoId);
  }

  private mapear(row: ProdutoRow): Produto {
    return {
      id: row.id,
      nome: row.nome,
      valor: row.valor,
      descricao: row.descricao,
      quantidadeEstoque: row.quantidade_estoque ?? 0,
    };
  }
}
