import { app } from "../server";
import { AreaDoUsuarioRepository } from "../repositories/AreaDoUsuarioRepository";

export function AreaDoUsuarioController() {
  const repository = new AreaDoUsuarioRepository();

  app.get("/areas-usuario", (req, res) => {
    const { clienteId } = req.query;

    if (clienteId) {
      return res.json(repository.buscarPorClienteId(Number(clienteId)));
    }

    res.json(repository.listar());
  });

  app.get("/areas-usuario/:id", (req, res) => {
    const area = repository.buscarPorId(parseInt(req.params.id));
    if (!area) return res.status(404).json({ erro: "Area do usuario nao encontrada" });
    res.json(area);
  });

  app.post("/areas-usuario", (req, res) => {
    try {
      const { clienteId, localizacao, nome, numeroDeTelefone, cep, ruaAvenida, numeroDeCasa } = req.body;

      if (!clienteId) throw new Error("Cliente e obrigatorio");
      if (!nome || nome.trim().length === 0) throw new Error("Nome e obrigatorio");

      const area = repository.salvar({ clienteId, localizacao, nome, numeroDeTelefone, cep, ruaAvenida, numeroDeCasa });
      res.status(201).json(area);
    } catch (err) {
      const mensagem = err instanceof Error ? err.message : "Erro interno";
      res.status(400).json({ erro: mensagem });
    }
  });
}
