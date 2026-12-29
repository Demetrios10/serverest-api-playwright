import { randomUUID } from "node:crypto";

// Identificadores independentes evitam colisões entre workers.
export function gerarEmail() {
  return `qa_${randomUUID()}@teste.com`;
}

export function gerarUsuario(admin = "true") {
  return {
    nome: "Usuario Teste QA",
    email: gerarEmail(),
    password: "teste123",
    administrador: admin,
  };
}

export function gerarProduto() {
  return {
    nome: `Produto QA ${randomUUID()}`,
    preco: 150,
    descricao: "Produto criado via teste automatizado",
    quantidade: 10,
  };
}
