import { app } from "../server";
import { EstoqueRepository } from "../repositories/EstoqueRepository";

export function EstoqueController() {
  const repository = new EstoqueRepository();

  app.get("/estoques", (req, res) => {
    const { produtoId } = req.query;

    if (produtoId) {
      const estoque = repository.buscarPorProdutoId(Number(produtoId));
      if (!estoque) return res.status(404).json({ erro: "Estoque nao encontrado" });
      return res.json(estoque);
    }

    res.json(repository.listar());
  });

  app.post("/estoques", (req, res) => {
    try {
      const { produtoId, quantidadeEstoque } = req.body;

      if (!produtoId) throw new Error("Produto e obrigatorio");
      if (quantidadeEstoque === undefined || quantidadeEstoque < 0) throw new Error("Estoque nao pode ser negativo");

      const estoque = repository.salvar({ produtoId, quantidadeEstoque });
      res.status(201).json(estoque);
    } catch (err) {
      const mensagem = err instanceof Error ? err.message : "Erro interno";
      res.status(400).json({ erro: mensagem });
    }
  });
}
