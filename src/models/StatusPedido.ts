export interface StatusPedido {
  id?: number;
  codigo: "pendente" | "pago" | "separacao" | "enviado" | "entregue" | "cancelado";
}
