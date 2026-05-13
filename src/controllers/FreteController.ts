import { app } from "../server";
import { FreteRepository } from "../repositories/FreteRepository";

export function FreteController() {
  const repository = new FreteRepository();

  app.get("/fretes", (req, res) => {
    res.json(repository.listar());
  });

  app.get("/fretes/:id", (req, res) => {
    const frete = repository.buscarPorId(parseInt(req.params.id));
    if (!frete) return res.status(404).json({ erro: "Frete nao encontrado" });
    res.json(frete);
  });

  app.post("/fretes", (req, res) => {
    try {
      const { cidade, estado, tipoEntrega, valor, prazoDias } = req.body;

      if (!cidade || cidade.trim().length === 0) throw new Error("Cidade e obrigatoria");
      if (!estado || estado.trim().length === 0) throw new Error("Estado e obrigatorio");
      if (tipoEntrega !== "normal" && tipoEntrega !== "expresso") throw new Error("Tipo de entrega invalido");
      if (valor === undefined || valor < 0) throw new Error("Valor nao pode ser negativo");
      if (!prazoDias || prazoDias <= 0) throw new Error("Prazo deve ser maior que zero");

      const frete = repository.salvar({ cidade, estado, tipoEntrega, valor, prazoDias });
      res.status(201).json(frete);
    } catch (err) {
      const mensagem = err instanceof Error ? err.message : "Erro interno";
      res.status(400).json({ erro: mensagem });
    }
  });
}
