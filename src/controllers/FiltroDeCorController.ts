import { app } from "../server";
import { FiltroDeCorRepository } from "../repositories/FiltroDeCorRepository";

export function FiltroDeCorController() {
  const repository = new FiltroDeCorRepository();

  app.get("/filtros-cor", (req, res) => {
    const { produtoId } = req.query;

    if (produtoId) {
      return res.json(repository.buscarPorProdutoId(Number(produtoId)));
    }

    res.json(repository.listar());
  });

  app.post("/filtros-cor", (req, res) => {
    try {
      const { produtoId, cor } = req.body;

      if (!produtoId) throw new Error("Produto e obrigatorio");

      const filtroDeCor = repository.salvar({ produtoId, cor });
      res.status(201).json(filtroDeCor);
    } catch (err) {
      const mensagem = err instanceof Error ? err.message : "Erro interno";
      res.status(400).json({ erro: mensagem });
    }
  });
}
