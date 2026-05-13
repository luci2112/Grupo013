import Database from "better-sqlite3";
import path from "path";

const dbPath = path.resolve(__dirname, "../../banco.db");
const db = new Database(dbPath);

db.pragma("foreign_keys = ON");

db.exec(`
 CREATE TABLE IF NOT EXISTS Cliente ( 
    id INTEGER PRIMARY KEY AUTOINCREMENT, 
    email VARCHAR(100) UNIQUE NOT NULL, 
    numero VARCHAR(20) UNIQUE NOT NULL
); 

CREATE TABLE IF NOT EXISTS area_do_usuario ( 
    id INTEGER PRIMARY KEY AUTOINCREMENT, 
    cliente_id INTEGER NOT NULL, 
    localizacao VARCHAR(100), 
    nome VARCHAR(200) NOT NULL, 
    numero_de_telefone VARCHAR(20), 
    cep CHAR(9), 
    rua_avenida VARCHAR(100), 
    numero_de_casa INT, 
    FOREIGN KEY (cliente_id) REFERENCES Cliente(id) 
); 

CREATE TABLE IF NOT EXISTS produto ( 
    id INTEGER PRIMARY KEY AUTOINCREMENT, 
    nome VARCHAR(500) NOT NULL, 
    valor DECIMAL(6,2) NOT NULL,
    descricao VARCHAR(500) NOT NULL
); 

CREATE TABLE IF NOT EXISTS estoque ( 
    id INTEGER PRIMARY KEY AUTOINCREMENT, 
    produto_id INTEGER NOT NULL, 
    quantidade_estoque INT NOT NULL, 
    FOREIGN KEY (produto_id) REFERENCES produto(id)
); 

CREATE TABLE IF NOT EXISTS frete (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    cidade VARCHAR(100) NOT NULL,
    estado VARCHAR(50) NOT NULL,
    tipo_entrega VARCHAR(20) NOT NULL 
        CHECK (tipo_entrega IN ('normal', 'expresso')),
    valor DECIMAL(6,2) NOT NULL,
    prazo_dias INT NOT NULL 
        CHECK (prazo_dias > 0)
);

CREATE TABLE IF NOT EXISTS forma_de_pagamento ( 
    id INTEGER PRIMARY KEY AUTOINCREMENT, 
    tipo_de_pagamento VARCHAR(20) NOT NULL
); 

CREATE TABLE IF NOT EXISTS status_pedido ( 
    id INTEGER PRIMARY KEY AUTOINCREMENT, 
    codigo TEXT UNIQUE NOT NULL 
        CHECK (
            codigo IN (
                'pendente',
                'pago',
                'separacao',
                'enviado',
                'entregue',
                'cancelado'
            )
        )
); 

CREATE TABLE IF NOT EXISTS pedido ( 
    id INTEGER PRIMARY KEY AUTOINCREMENT, 
    cliente_id INTEGER NOT NULL, 
    pagamento_id INTEGER NOT NULL, 
    subtotal DECIMAL(6,2) NOT NULL, 
    frete DECIMAL(6,2) NOT NULL, 
    status_id INTEGER NOT NULL DEFAULT 1, 
    FOREIGN KEY (cliente_id) REFERENCES Cliente(id), 
    FOREIGN KEY (pagamento_id) REFERENCES forma_de_pagamento(id), 
    FOREIGN KEY (status_id) REFERENCES status_pedido(id)
); 

CREATE TABLE IF NOT EXISTS itens_pedido ( 
    id INTEGER PRIMARY KEY AUTOINCREMENT, 
    pedido_id INTEGER NOT NULL, 
    produto_id INTEGER NOT NULL, 
    quantidade INT NOT NULL, 
    preco REAL NOT NULL CHECK (preco >= 10), 
    FOREIGN KEY (pedido_id) REFERENCES pedido(id), 
    FOREIGN KEY (produto_id) REFERENCES produto(id)
); 

CREATE TABLE IF NOT EXISTS filtro_de_cor ( 
    id INTEGER PRIMARY KEY AUTOINCREMENT, 
    produto_id INTEGER NOT NULL, 
    cor VARCHAR(50), 
    FOREIGN KEY (produto_id) REFERENCES produto(id)
); 

CREATE TABLE IF NOT EXISTS fornecedor ( 
    id INTEGER PRIMARY KEY AUTOINCREMENT, 
    nome_empresa VARCHAR(100) NOT NULL, 
    cnpj VARCHAR(18) UNIQUE, 
    telefone VARCHAR(20), 
    email VARCHAR(100), 
    endereco VARCHAR(200), 
    cidade VARCHAR(100), 
    estado VARCHAR(50), 
    cep VARCHAR(9)
);

CREATE INDEX IF NOT EXISTS idx_produto_nome 
ON produto(nome);

CREATE INDEX IF NOT EXISTS idx_fornecedor_cnpj 
ON fornecedor(cnpj);

CREATE INDEX IF NOT EXISTS idx_fornecedor_nome_empresa 
ON fornecedor(nome_empresa);

CREATE INDEX IF NOT EXISTS idx_pedido_cliente_id 
ON pedido(cliente_id);

CREATE INDEX IF NOT EXISTS idx_pedido_pagamento_id 
ON pedido(pagamento_id);

CREATE INDEX IF NOT EXISTS idx_itens_pedido_pedido_id 
ON itens_pedido(pedido_id);

CREATE INDEX IF NOT EXISTS idx_itens_pedido_produto_id 
ON itens_pedido(produto_id);

CREATE INDEX IF NOT EXISTS idx_estoque_produto_id 
ON estoque(produto_id);
`);

export default db;;
