import db from "../database/database";
import { StatusPedido } from "../models/StatusPedido";

export class StatusPedidoRepository {
  salvar(statusPedido: StatusPedido): StatusPedido {
    const resultado = db.prepare("INSERT INTO status_pedido (codigo) VALUES (?)").run(statusPedido.codigo);
    return { ...statusPedido, id: Number(resultado.lastInsertRowid) };
  }

  listar(): StatusPedido[] {
    return db.prepare("SELECT * FROM status_pedido").all() as StatusPedido[];
  }

  buscarPorId(id: number): StatusPedido | null {
    return (db.prepare("SELECT * FROM status_pedido WHERE id = ?").get(id) as StatusPedido) ?? null;
  }
}
