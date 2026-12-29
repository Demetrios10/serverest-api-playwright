import assert from "node:assert/strict";
import test from "node:test";
import { gerarEmail, gerarProduto, gerarUsuario } from "../tests/helpers/massa.js";

test("emails de teste têm formato esperado e são únicos", () => {
  const emails = Array.from({ length: 50 }, gerarEmail);
  assert.equal(new Set(emails).size, emails.length);
  for (const email of emails) {
    assert.match(email, /^qa_[0-9a-f-]{36}@teste\.com$/);
  }
});

test("usuários preservam o nível de acesso solicitado", () => {
  assert.equal(gerarUsuario().administrador, "true");
  assert.equal(gerarUsuario("false").administrador, "false");
  assert.notEqual(gerarUsuario().email, gerarUsuario().email);
});

test("produtos têm dados válidos e nomes distintos", () => {
  const first = gerarProduto();
  const second = gerarProduto();
  assert.notEqual(first.nome, second.nome);
  assert.equal(first.preco, 150);
  assert.equal(first.quantidade, 10);
});
