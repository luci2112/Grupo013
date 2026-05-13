import db from "../database/database";
import { Pedido } from "../models/Pedido";
import { ItemPedido } from "../models/ItemPedido";

type PedidoRow = { id: number; cliente_id: number; pagamento_id: number; subtotal: number; frete: number; status_id: number };
type ItemPedidoRow = { id: number; pedido_id: number; produto_id: number; quantidade: number; preco: number };

export class PedidoRepository {
  salvar(pedido: Pedido): Pedido {
    const insertPedido = db.prepare(
      "INSERT INTO pedido (cliente_id, pagamento_id, subtotal, frete, status_id) VALUES (?, ?, ?, ?, ?)"
    );
    const insertItem = db.prepare("INSERT INTO itens_pedido (pedido_id, produto_id, quantidade, preco) VALUES (?, ?, ?, ?)");

    const executar = db.transaction(() => {
      const statusId = pedido.statusId ?? 1;
      const resultado = insertPedido.run(pedido.clienteId, pedido.pagamentoId, pedido.subtotal, pedido.frete, statusId);
      const pedidoId = Number(resultado.lastInsertRowid);

      const itensSalvos: ItemPedido[] = pedido.itens.map((item) => {
        const res = insertItem.run(pedidoId, item.produtoId, item.quantidade, item.preco);
        return {
          id: Number(res.lastInsertRowid),
          pedidoId,
          produtoId: item.produtoId,
          quantidade: item.quantidade,
          preco: item.preco,
        };
      });

      return { id: pedidoId, clienteId: pedido.clienteId, pagamentoId: pedido.pagamentoId, subtotal: pedido.subtotal, frete: pedido.frete, statusId, itens: itensSalvos };
    });

    return executar();
  }

  listar(): Pedido[] {
    const pedidos = db.prepare("SELECT * FROM pedido").all() as PedidoRow[];
    const buscarItens = db.prepare("SELECT * FROM itens_pedido WHERE pedido_id = ?");

    return pedidos.map((pedido) => {
      const itensRows = buscarItens.all(pedido.id) as ItemPedidoRow[];
      const itens: ItemPedido[] = itensRows.map((item) => ({
        id: item.id,
        pedidoId: item.pedido_id,
        produtoId: item.produto_id,
        quantidade: item.quantidade,
        preco: item.preco,
      }));

      return {
        id: pedido.id,
        clienteId: pedido.cliente_id,
        pagamentoId: pedido.pagamento_id,
        subtotal: pedido.subtotal,
        frete: pedido.frete,
        statusId: pedido.status_id,
        itens,
      };
    });
  }
}
