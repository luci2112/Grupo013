import db from "../database/database";
import { Cliente } from "../models/Cliente";

export class ClienteRepository {
  salvar(cliente: Cliente): Cliente {
    const resultado = db
      .prepare("INSERT INTO Cliente (email, numero) VALUES (?, ?)")
      .run(cliente.email, cliente.numero);

    return { id: Number(resultado.lastInsertRowid), email: cliente.email, numero: cliente.numero };
  }

  listar(): Cliente[] {
    return db.prepare("SELECT * FROM Cliente").all() as Cliente[];
  }

  buscarPorId(id: number): Cliente | null {
    return (db.prepare("SELECT * FROM Cliente WHERE id = ?").get(id) as Cliente) ?? null;
  }

  buscarPorEmail(email: string): Cliente | null {
    return (db.prepare("SELECT * FROM Cliente WHERE email LIKE ?").get(`%${email}%`) as Cliente) ?? null;
  }

  buscarPorNumero(numero: string): Cliente | null {
    return (db.prepare("SELECT * FROM Cliente WHERE numero = ?").get(numero) as Cliente) ?? null;
  }
}
