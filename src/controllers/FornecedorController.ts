import { app } from "../server";
import { FornecedorRepository } from "../repositories/FornecedorRepository";

export function FornecedorController() {
  const repository = new FornecedorRepository();

  app.get("/fornecedores", (req, res) => {
    const { nomeEmpresa } = req.query;

    if (nomeEmpresa) {
      const fornecedor = repository.buscarPorNomeEmpresa(nomeEmpresa as string);
      if (!fornecedor) return res.status(404).json({ erro: "Fornecedor nao encontrado" });
      return res.json(fornecedor);
    }

    res.json(repository.listar());
  });

  app.get("/fornecedores/:id", (req, res) => {
    const fornecedor = repository.buscarPorId(parseInt(req.params.id));
    if (!fornecedor) return res.status(404).json({ erro: "Fornecedor nao encontrado" });
    res.json(fornecedor);
  });

  app.post("/fornecedores", (req, res) => {
    try {
      const { nomeEmpresa, cnpj, telefone, email, endereco, cidade, estado, cep } = req.body;

      if (!nomeEmpresa || nomeEmpresa.trim().length === 0) throw new Error("Nome da empresa e obrigatorio");

      const fornecedor = repository.salvar({ nomeEmpresa, cnpj, telefone, email, endereco, cidade, estado, cep });
      res.status(201).json(fornecedor);
    } catch (err) {
      const mensagem = err instanceof Error ? err.message : "Erro interno";
      res.status(400).json({ erro: mensagem });
    }
  });
}
