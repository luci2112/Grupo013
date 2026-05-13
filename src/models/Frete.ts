export interface Frete {
  id?: number;
  cidade: string;
  estado: string;
  tipoEntrega: "normal" | "expresso";
  valor: number;
  prazoDias: number;
}
