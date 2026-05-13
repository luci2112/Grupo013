import express from "express";

import { AreaDoUsuarioController } from "./controllers/AreaDoUsuarioController";
import { ClienteController } from "./controllers/ClienteController";
import { EstoqueController } from "./controllers/EstoqueController";
import { FiltroDeCorController } from "./controllers/FiltroDeCorController";
import { FormaDePagamentoController } from "./controllers/FormaDePagamentoController";
import { FornecedorController } from "./controllers/FornecedorController";
import { FreteController } from "./controllers/FreteController";
import { PedidoController } from "./controllers/PedidoController";
import { ProdutoController } from "./controllers/ProdutoController";
import { StatusPedidoController } from "./controllers/StatusPedidoController";

export const app = express();

app.use(express.json());

AreaDoUsuarioController();
ClienteController();
EstoqueController();
FiltroDeCorController();
FormaDePagamentoController();
FornecedorController();
FreteController();
PedidoController();
ProdutoController();
StatusPedidoController();

app.listen(3000, () => {
  console.log("Servidor rodando em http://localhost:3000");
});
