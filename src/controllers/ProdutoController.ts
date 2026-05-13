import { app } from "../server";
import { ProdutoRepository } from "../repositories/ProdutoRepository";

export function ProdutoController() {
  const repository = new ProdutoRepository();

  app.get("/produtos", (req, res) => {
    const { nome } = req.query;

    if (nome) {
      const produto = repository.buscarPorNome(nome as string);
      if (!produto) return res.status(404).json({ erro: "Produto nao encontrado" });
      return res.json(produto);
    }

    res.json(repository.listar());
  });

  app.get("/produtos/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const produto = repository.buscarPorId(id);
    if (!produto) return res.status(404).json({ erro: "Produto nao encontrado" });
    res.json(produto);
  });

  app.post("/produtos", (req, res) => {
    try {
      const { nome, valor, descricao, quantidadeEstoque } = req.body;

      if (!nome || nome.trim().length === 0) throw new Error("Nome e obrigatorio");
      if (valor === undefined || valor <= 0) throw new Error("Valor deve ser maior que zero");
      if (!descricao || descricao.trim().length === 0) throw new Error("Descricao e obrigatoria");
      if (quantidadeEstoque !== undefined && quantidadeEstoque < 0) throw new Error("Estoque nao pode ser negativo");

      const produto = repository.salvar({ nome, valor, descricao, quantidadeEstoque });
      res.status(201).json(produto);
    } catch (err) {
      const mensagem = err instanceof Error ? err.message : "Erro interno";
      res.status(400).json({ erro: mensagem });
    }
  });
}
