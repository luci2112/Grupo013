import { ItemPedido } from "./ItemPedido";

export interface Pedido {
  id?: number;
  clienteId: number;
  pagamentoId: number;
  subtotal: number;
  frete: number;
  statusId?: number;
  itens: ItemPedido[];
}
