import { app } from "../server";
import { StatusPedidoRepository } from "../repositories/StatusPedidoRepository";

export function StatusPedidoController() {
  const repository = new StatusPedidoRepository();

  app.get("/status-pedido", (req, res) => {
    res.json(repository.listar());
  });

  app.get("/status-pedido/:id", (req, res) => {
    const statusPedido = repository.buscarPorId(parseInt(req.params.id));
    if (!statusPedido) return res.status(404).json({ erro: "Status do pedido nao encontrado" });
    res.json(statusPedido);
  });

  app.post("/status-pedido", (req, res) => {
    try {
      const { codigo } = req.body;
      const codigos = ["pendente", "pago", "separacao", "enviado", "entregue", "cancelado"];

      if (!codigos.includes(codigo)) throw new Error("Codigo de status invalido");

      const statusPedido = repository.salvar({ codigo });
      res.status(201).json(statusPedido);
    } catch (err) {
      const mensagem = err instanceof Error ? err.message : "Erro interno";
      res.status(400).json({ erro: mensagem });
    }
  });
}
