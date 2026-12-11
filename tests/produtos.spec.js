import { test as base, expect } from "@playwright/test";
import { criarUsuario, fazerLogin, gerarProduto } from "./helpers/dados.js";

// Uma conta administrativa só é criada para os cenários que precisam dela.
const test = base.extend({
  cabecalhosAdmin: async ({ request }, use) => {
    const admin = await criarUsuario(request);
    const token = await fazerLogin(request, admin.email, admin.password);
    await use({ Authorization: token });
  },
});

test.describe("Produtos (rotas autenticadas)", () => {

  test("Admin deve cadastrar um produto", async ({ request, cabecalhosAdmin }) => {
    const response = await request.post("/produtos", {
      headers: cabecalhosAdmin,
      data: gerarProduto(),
    });
    const body = await response.json();

    expect(response.status()).toBe(201);
    expect(body.message).toBe("Cadastro realizado com sucesso");
    expect(body._id).toBeTruthy();
  });

  test("Não deve cadastrar produto sem token", async ({ request }) => {
    const response = await request.post("/produtos", { data: gerarProduto() });

    expect(response.status()).toBe(401);
    expect((await response.json()).message).toBe(
      "Token de acesso ausente, inválido, expirado ou usuário do token não existe mais"
    );
  });

  test("Não deve cadastrar produto com token inválido", async ({ request }) => {
    const response = await request.post("/produtos", {
      headers: { Authorization: "Bearer tokenInvalido123" },
      data: gerarProduto(),
    });

    expect(response.status()).toBe(401);
  });

  test("Usuário não-admin não deve cadastrar produto", async ({ request }) => {
    const comum = await criarUsuario(request, "false");
    const tokenComum = await fazerLogin(request, comum.email, comum.password);

    const response = await request.post("/produtos", {
      headers: { Authorization: tokenComum },
      data: gerarProduto(),
    });

    expect(response.status()).toBe(403);
    expect((await response.json()).message).toBe("Rota exclusiva para administradores");
  });

  test("Não deve cadastrar produto com nome duplicado", async ({ request, cabecalhosAdmin }) => {
    const produto = gerarProduto();
    const options = { headers: cabecalhosAdmin, data: produto };
    const primeiroCadastro = await request.post("/produtos", options);
    expect(primeiroCadastro.status(), "o primeiro cadastro precisa funcionar").toBe(201);

    const response = await request.post("/produtos", options);

    expect(response.status()).toBe(400);
    expect((await response.json()).message).toBe("Já existe produto com esse nome");
  });

  test("Fluxo E2E: cadastrar, consultar, alterar e excluir produto", async ({ request, cabecalhosAdmin }) => {
    const produto = gerarProduto();

    // 1. Cadastrar
    const criar = await request.post("/produtos", { headers: cabecalhosAdmin, data: produto });
    expect(criar.status()).toBe(201);
    const { _id } = await criar.json();

    // 2. Consultar
    const consultar = await request.get(`/produtos/${_id}`);
    expect(consultar.status()).toBe(200);
    expect((await consultar.json()).nome).toBe(produto.nome);

    // 3. Alterar preço
    const alterar = await request.put(`/produtos/${_id}`, {
      headers: cabecalhosAdmin,
      data: { ...produto, preco: 999 },
    });
    expect(alterar.status()).toBe(200);
    const produtoAlterado = await request.get(`/produtos/${_id}`);
    expect(produtoAlterado.status()).toBe(200);
    expect((await produtoAlterado.json()).preco).toBe(999);

    // 4. Excluir
    const excluir = await request.delete(`/produtos/${_id}`, { headers: cabecalhosAdmin });
    expect(excluir.status()).toBe(200);
    expect((await excluir.json()).message).toBe("Registro excluído com sucesso");
  });
});
