"use strict";

/** @typedef {{ad1: number, ad2: number, ap1: number, ap2: number, ap3: number|null, weight: number}} RegularGrades */
/** @typedef {{ad1: number, ad2: number, ape: number, weight: number}} SpecialGrades */
/** @typedef {{score: number, label: string, status: string, message: string, steps: string[]}} GradeResult */

/** Read a decimal grade without treating an empty field as zero. Example: parseGrade('7,5', 'AD1').
 * @param {string} raw @param {string} label @returns {number} */
function parseGrade(raw, label) {
  const normalized = raw.trim().replace(",", ".");
  if (!/^\d{1,2}(\.\d{1,4})?$/.test(normalized) || Number(normalized) > 10) {
    throw new Error(
      `${label}: valor "${raw}" inválido. Informe uma nota de 0 a 10, com até 4 casas decimais.`,
    );
  }
  return Number(normalized);
}

/** Validate the guide's AD weight. Example: parseWeight('0.3').
 * @param {string} raw @returns {number} */
function parseWeight(raw) {
  const weight = Number(raw);
  if (![0.2, 0.3, 0.4].includes(weight)) {
    throw new Error(
      `Peso "${raw}" inválido. Escolha AD 20%, 30% ou 40%, conforme o guia.`,
    );
  }
  return weight;
}

/** @type {Intl.NumberFormat | undefined} */
let gradeFormatter;

/** Format a display value without changing calculation precision. Example: formatGrade(7.5).
 * @param {number} grade @returns {string} */
function formatGrade(grade) {
  gradeFormatter ??= new Intl.NumberFormat("pt-BR", {
    minimumFractionDigits: 1,
    maximumFractionDigits: 4,
  });
  return gradeFormatter.format(grade);
}

/** Combine grades as integers to preserve threshold comparisons. Example: weightedUnits(8, 6, 0.3).
 * @param {number} ad @param {number} ap @param {number} weight @returns {number} */
function weightedUnits(ad, ap, weight) {
  const percentage = parseWeight(String(weight)) * 10;
  const adUnits = Math.round(parseGrade(String(ad), "AD") * 10000);
  const apUnits = Math.round(parseGrade(String(ap), "AP") * 10000);
  return adUnits * percentage + apUnits * (10 - percentage);
}

/** Calculate the regular semester and optional AP3. Example: calculateRegular({ad1:8, ad2:8, ap1:6, ap2:6, ap3:null, weight:0.3}).
 * @param {RegularGrades} grades @returns {GradeResult} */
function calculateRegular(grades) {
  const first = weightedUnits(grades.ad1, grades.ap1, grades.weight);
  const second = weightedUnits(grades.ad2, grades.ap2, grades.weight);
  const semester = (first + second) / 200000;
  const adWeight = grades.weight * 100;
  const steps = [
    `N1 = ${formatGrade(grades.ad1)} × ${adWeight}% + ${formatGrade(grades.ap1)} × ${100 - adWeight}% = ${formatGrade(first / 100000)}`,
    `N2 = ${formatGrade(grades.ad2)} × ${adWeight}% + ${formatGrade(grades.ap2)} × ${100 - adWeight}% = ${formatGrade(second / 100000)}`,
    `NS = (N1 + N2) ÷ 2 = ${formatGrade(semester)}`,
  ];
  if (semester >= 6) return completedResult(semester, "semester", steps);
  return calculateThird(semester, Math.max(first, second), grades.ap3, steps);
}

/** Resolve the AP3 target or final grade. Example: calculateThird(4, 400000, null, []).
 * @param {number} semester @param {number} bestUnits @param {number|null} third @param {string[]} steps @returns {GradeResult} */
function calculateThird(semester, bestUnits, third, steps) {
  if (third === null) return pendingThirdResult(semester, bestUnits, steps);
  const thirdUnits = Math.round(parseGrade(String(third), "AP3") * 10000);
  const finalScore = (thirdUnits * 10 + bestUnits) / 200000;
  const finalSteps = [
    ...steps,
    `NF = (${formatGrade(third)} + ${formatGrade(bestUnits / 100000)}) ÷ 2 = ${formatGrade(finalScore)}`,
  ];
  return completedResult(finalScore, "third", finalSteps);
}

/** Calculate an authorized special assessment. Example: calculateSpecial({ad1:8, ad2:6, ape:5, weight:0.3}).
 * @param {SpecialGrades} grades @returns {GradeResult} */
function calculateSpecial(grades) {
  const first = weightedUnits(grades.ad1, grades.ape, grades.weight);
  const second = weightedUnits(grades.ad2, grades.ape, grades.weight);
  const combined = (first + second) / 200000;
  const average = (grades.ad1 + grades.ad2) / 2;
  const score = Math.max(combined, grades.ape);
  const steps = [
    `AD = (${formatGrade(grades.ad1)} + ${formatGrade(grades.ad2)}) ÷ 2 = ${formatGrade(average)}`,
    `NE1 = AD × ${grades.weight * 100}% + APE × ${100 - grades.weight * 100}% = ${formatGrade(combined)}`,
    `NE2 = APE = ${formatGrade(grades.ape)}`,
    `NFE = maior(NE1, NE2) = ${formatGrade(score)}`,
  ];
  return completedResult(score, "special", steps);
}

/** @type {Record<string, {label: string, cutoff: number, message: string}>} */
const resultCriteria = {
  semester: {
    label: "Nota do semestre · NS",
    cutoff: 6,
    message:
      "Você atingiu NS ≥ 6. A AP3 não é usada para melhorar a nota de quem já foi aprovado. Confira também os demais requisitos da disciplina.",
  },
  third: {
    label: "Nota final · NF",
    cutoff: 5,
    message:
      "Após a AP3, a aprovação por nota exige NF ≥ 5. Confira os demais requisitos no guia da disciplina.",
  },
  special: {
    label: "Nota final especial · NFE",
    cutoff: 5,
    message:
      "A NFE usa o maior valor entre a combinação ponderada e a própria APE. A aprovação por nota exige NFE ≥ 5.",
  },
};

/** Build a final assessment using its approval threshold. Example: completedResult(6, 'semester', []).
 * @param {number} score @param {'semester'|'third'|'special'} kind @param {string[]} steps @returns {GradeResult} */
function completedResult(score, kind, steps) {
  const criterion = resultCriteria[kind];
  return {
    score,
    label: criterion.label,
    message: criterion.message,
    steps,
    status:
      score >= criterion.cutoff
        ? "Aprovado por nota"
        : "Abaixo da nota de aprovação",
  };
}

/** Show the minimum AP3 without pretending a final grade exists. Example: pendingThirdResult(4, 400000, []).
 * @param {number} semester @param {number} bestUnits @param {string[]} steps @returns {GradeResult} */
function pendingThirdResult(semester, bestUnits, steps) {
  const target = Math.ceil((1000000 - bestUnits) / 1000) / 100;
  return {
    score: semester,
    label: "Nota do semestre · NS",
    status: "AP3 necessária",
    message: `Para atingir NF ≥ 5, você precisa de ${formatGrade(target)} na AP3. A meta foi arredondada para cima em centésimos.`,
    steps: [...steps, `Meta AP3 = 10 − maior(N1, N2) → ${formatGrade(target)}`],
  };
}

const GradeMath = {
  completedResult,
  pendingThirdResult,
  parseGrade,
  parseWeight,
  formatGrade,
  weightedUnits,
  calculateRegular,
  calculateThird,
  calculateSpecial,
};
if (typeof module !== "undefined") module.exports = GradeMath;
