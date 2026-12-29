import { expect } from "@playwright/test";
import { gerarUsuario } from "./massa.js";

export { gerarEmail, gerarProduto, gerarUsuario } from "./massa.js";

export async function criarUsuario(request, admin = "true") {
  const usuario = gerarUsuario(admin);
  const response = await request.post("/usuarios", { data: usuario });
  expect(response.status()).toBe(201);
  const body = await response.json();
  return { ...usuario, _id: body._id };
}

export async function fazerLogin(request, email, password) {
  const response = await request.post("/login", { data: { email, password } });
  expect(response.status()).toBe(200);
  const body = await response.json();
  return body.authorization; // "Bearer xxx"
}

export const ID_INEXISTENTE = "0000000000000000";
