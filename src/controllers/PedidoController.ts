import { app } from "../server";
import { PedidoRepository } from "../repositories/PedidoRepository";
import { ProdutoRepository } from "../repositories/ProdutoRepository";
import { ItemPedido } from "../models/ItemPedido";

export function PedidoController() {
  const pedidoRepository = new PedidoRepository();
  const produtoRepository = new ProdutoRepository();

  app.get("/pedidos", (req, res) => {
    res.json(pedidoRepository.listar());
  });

  app.post("/pedidos", (req, res) => {
    try {
      const { clienteId, pagamentoId, frete, statusId, itens } = req.body;

      if (!clienteId) throw new Error("Cliente e obrigatorio");
      if (!pagamentoId) throw new Error("Forma de pagamento e obrigatoria");
      if (frete === undefined || frete < 0) throw new Error("Frete nao pode ser negativo");
      if (!itens || itens.length === 0) throw new Error("O pedido deve ter ao menos um item");

      let subtotal = 0;
      const itensDoPedido: ItemPedido[] = [];
      const estoqueParaAtualizar: { id: number; novoEstoque: number }[] = [];

      for (const item of itens) {
        const produto = produtoRepository.buscarPorId(item.produtoId);
        if (!produto) throw new Error(`Produto ${item.produtoId} nao encontrado`);
        if (!item.quantidade || item.quantidade <= 0) throw new Error("Quantidade deve ser maior que zero");
        if (produto.valor < 10) throw new Error(`Preco do produto "${produto.nome}" deve ser maior ou igual a 10`);
        if (produto.quantidadeEstoque !== undefined && item.quantidade > produto.quantidadeEstoque) {
          throw new Error(`Estoque insuficiente para "${produto.nome}". Disponivel: ${produto.quantidadeEstoque}`);
        }

        subtotal += item.quantidade * produto.valor;

        itensDoPedido.push({
          produtoId: produto.id!,
          quantidade: item.quantidade,
          preco: produto.valor,
        });

        estoqueParaAtualizar.push({ id: produto.id!, novoEstoque: (produto.quantidadeEstoque ?? 0) - item.quantidade });
      }

      const pedido = pedidoRepository.salvar({ clienteId, pagamentoId, subtotal, frete, statusId, itens: itensDoPedido });

      for (const produto of estoqueParaAtualizar) {
        produtoRepository.atualizarEstoque(produto.id, produto.novoEstoque);
      }

      res.status(201).json(pedido);
    } catch (err) {
      const mensagem = err instanceof Error ? err.message : "Erro interno";
      res.status(400).json({ erro: mensagem });
    }
  });
}
