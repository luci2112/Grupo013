import { app } from "../server";
import { ClienteRepository } from "../repositories/ClienteRepository";

export function ClienteController() {
  const repository = new ClienteRepository();

  app.get("/clientes", (req, res) => {
    const { email, numero } = req.query;

    if (email) {
      const cliente = repository.buscarPorEmail(email as string);
      if (!cliente) return res.status(404).json({ erro: "Cliente nao encontrado" });
      return res.json(cliente);
    }

    if (numero) {
      const cliente = repository.buscarPorNumero(numero as string);
      if (!cliente) return res.status(404).json({ erro: "Cliente nao encontrado" });
      return res.json(cliente);
    }

    res.json(repository.listar());
  });

  app.get("/clientes/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const cliente = repository.buscarPorId(id);
    if (!cliente) return res.status(404).json({ erro: "Cliente nao encontrado" });
    res.json(cliente);
  });

  app.post("/clientes", (req, res) => {
    try {
      const { email, numero } = req.body;

      if (!email || !email.includes("@")) throw new Error("Email invalido");
      if (!numero || numero.trim().length === 0) throw new Error("Numero e obrigatorio");

      const cliente = repository.salvar({ email, numero });
      res.status(201).json(cliente);
    } catch (err) {
      const mensagem = err instanceof Error ? err.message : "Erro interno";
      res.status(400).json({ erro: mensagem });
    }
  });
}
