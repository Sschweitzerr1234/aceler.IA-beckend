import assert from "node:assert/strict";
import test from "node:test";
import { estimarCusto } from "./custo.mjs";

test("duas parcelas de 0,25 microdólar custam 1 microdólar ao todo", () => {
  assert.equal(estimarCusto(1, 1, 0.25, 0.25), 1);
});

test("um custo total inteiro mantém seu valor", () => {
  assert.equal(estimarCusto(2, 4, 3, 2), 14);
});

test("uma solicitação sem tokens custa zero", () => {
  assert.equal(estimarCusto(0, 0, 3, 2), 0);
});
