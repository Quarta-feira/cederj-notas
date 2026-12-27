"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const {
  parseGrade,
  parseWeight,
  formatGrade,
  weightedUnits,
  calculateRegular,
  calculateThird,
  calculateSpecial,
} = require("../grade-math.js");

for (const [raw, expected] of [
  ["0", 0],
  ["10", 10],
  ["7,5", 7.5],
  [" 6.1234 ", 6.1234],
]) {
  test(`nota válida: ${raw}`, () =>
    assert.equal(parseGrade(raw, "AD1"), expected));
}
for (const raw of [
  "",
  " ",
  "-1",
  "10.01",
  "abc",
  "Infinity",
  "1e1",
  "2,3.4",
  "1.00001",
  "<b>8</b>",
]) {
  test(`nota inválida: ${JSON.stringify(raw)}`, () =>
    assert.throws(() => parseGrade(raw, "AD1"), /AD1: valor .*0 a 10/));
}
for (const weight of [0.2, 0.3, 0.4]) {
  test(`peso ${weight}`, () => {
    assert.equal(parseWeight(String(weight)), weight);
    assert.equal(weightedUnits(10, 0, weight), weight * 1000000);
    const result = calculateRegular({
      ad1: 10,
      ad2: 10,
      ap1: 5,
      ap2: 5,
      ap3: null,
      weight,
    });
    assert.equal(result.score, 5 + 5 * weight);
  });
}
for (const raw of ["", "0", "0.25", "20", "abc"]) {
  test(`peso inválido: ${raw}`, () =>
    assert.throws(() => parseWeight(raw), /Peso .*20%/));
}
test("formatação brasileira mantém a precisão entre chamadas", () => {
  assert.equal(formatGrade(7.5), "7,5");
  assert.equal(formatGrade(10), "10,0");
  assert.equal(formatGrade(4.12346), "4,1235");
  assert.equal(formatGrade(0), "0,0");
});
test("NS exatamente 6 aprova e ignora AP3 para melhoria", () => {
  const result = calculateRegular({
    ad1: 6,
    ad2: 6,
    ap1: 6,
    ap2: 6,
    ap3: 10,
    weight: 0.3,
  });
  assert.equal(result.score, 6);
  assert.equal(result.status, "Aprovado por nota");
  assert.match(result.label, /NS/);
});
test("NS abaixo de 6 não aprova por arredondamento", () => {
  const result = calculateRegular({
    ad1: 5.9999,
    ad2: 5.9999,
    ap1: 5.9999,
    ap2: 5.9999,
    ap3: null,
    weight: 0.3,
  });
  assert.equal(result.status, "AP3 necessária");
  assert.match(result.message, /4,01/);
});
test("AP3 usa a maior nota entre N1 e N2", () => {
  const result = calculateRegular({
    ad1: 8,
    ad2: 4,
    ap1: 6,
    ap2: 2,
    ap3: 3.4,
    weight: 0.3,
  });
  assert.equal(result.score, 5);
  assert.equal(result.status, "Aprovado por nota");
});
test("AP3 zero é uma nota informada", () => {
  assert.equal(calculateThird(4, 400000, 0, []).score, 2);
  assert.equal(
    calculateThird(4, 400000, 0, []).status,
    "Abaixo da nota de aprovação",
  );
});
test("meta AP3 com notas zero é 10", () =>
  assert.match(calculateThird(0, 0, null, []).message, /10,0/));
test("meta AP3 é arredondada para cima", () =>
  assert.match(calculateThird(4, 456789, null, []).message, /5,44/));
test("NF abaixo de 5 não aprova por arredondamento", () =>
  assert.equal(
    calculateThird(4, 400000, 5.9999, []).status,
    "Abaixo da nota de aprovação",
  ));
test("APE usa combinação quando maior", () =>
  assert.equal(
    calculateSpecial({ ad1: 10, ad2: 8, ape: 4, weight: 0.4 }).score,
    6,
  ));
test("APE usa própria nota quando maior", () =>
  assert.equal(
    calculateSpecial({ ad1: 0, ad2: 0, ape: 7, weight: 0.3 }).score,
    7,
  ));
test("APE exatamente 5 aprova", () =>
  assert.equal(
    calculateSpecial({ ad1: 0, ad2: 0, ape: 5, weight: 0.2 }).status,
    "Aprovado por nota",
  ));
test("APE abaixo de 5 não aprova", () =>
  assert.equal(
    calculateSpecial({ ad1: 0, ad2: 0, ape: 4.9999, weight: 0.2 }).status,
    "Abaixo da nota de aprovação",
  ));
test("resultado final aplica o limite do modo escolhido", () => {
  const { completedResult } = require("../grade-math.js");
  assert.equal(
    completedResult(5, "semester", []).status,
    "Abaixo da nota de aprovação",
  );
  assert.equal(completedResult(5, "special", []).status, "Aprovado por nota");
});
test("resultado pendente preserva a nota semestral e a memória", () => {
  const { pendingThirdResult } = require("../grade-math.js");
  const result = pendingThirdResult(4, 400000, ["NS = 4"]);
  assert.equal(result.score, 4);
  assert.equal(result.steps[0], "NS = 4");
  assert.match(result.message, /6,0/);
});
