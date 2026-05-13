import { app } from "../server";
import { FormaDePagamentoRepository } from "../repositories/FormaDePagamentoRepository";

export function FormaDePagamentoController() {
  const repository = new FormaDePagamentoRepository();

  app.get("/formas-pagamento", (req, res) => {
    res.json(repository.listar());
  });

  app.get("/formas-pagamento/:id", (req, res) => {
    const formaDePagamento = repository.buscarPorId(parseInt(req.params.id));
    if (!formaDePagamento) return res.status(404).json({ erro: "Forma de pagamento nao encontrada" });
    res.json(formaDePagamento);
  });

  app.post("/formas-pagamento", (req, res) => {
    try {
      const { tipoDePagamento } = req.body;

      if (!tipoDePagamento || tipoDePagamento.trim().length === 0) throw new Error("Tipo de pagamento e obrigatorio");

      const formaDePagamento = repository.salvar({ tipoDePagamento });
      res.status(201).json(formaDePagamento);
    } catch (err) {
      const mensagem = err instanceof Error ? err.message : "Erro interno";
      res.status(400).json({ erro: mensagem });
    }
  });
}
