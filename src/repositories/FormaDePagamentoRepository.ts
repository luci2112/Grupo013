import db from "../database/database";
import { FormaDePagamento } from "../models/FormaDePagamento";

type FormaDePagamentoRow = { id: number; tipo_de_pagamento: string };

export class FormaDePagamentoRepository {
  salvar(formaDePagamento: FormaDePagamento): FormaDePagamento {
    const resultado = db
      .prepare("INSERT INTO forma_de_pagamento (tipo_de_pagamento) VALUES (?)")
      .run(formaDePagamento.tipoDePagamento);

    return { ...formaDePagamento, id: Number(resultado.lastInsertRowid) };
  }

  listar(): FormaDePagamento[] {
    const rows = db.prepare("SELECT * FROM forma_de_pagamento").all() as FormaDePagamentoRow[];
    return rows.map((row) => ({ id: row.id, tipoDePagamento: row.tipo_de_pagamento }));
  }

  buscarPorId(id: number): FormaDePagamento | null {
    const row = db.prepare("SELECT * FROM forma_de_pagamento WHERE id = ?").get(id) as FormaDePagamentoRow;
    return row ? { id: row.id, tipoDePagamento: row.tipo_de_pagamento } : null;
  }
}
