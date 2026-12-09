"use strict";

/** @type {HTMLFormElement} */
const gradeForm = document.querySelector("#grade-form");

/** Locate a required page element. Example: pageElement('result-score').
 * @param {string} id @returns {HTMLElement} */
function pageElement(id) {
  const element = document.getElementById(id);
  if (!element)
    throw new Error(
      `Elemento "${id}" ausente. Esperado um ID existente no documento.`,
    );
  return element;
}

/** Read and validate a visible grade. Example: readGrade('distancia-1', 'AD1').
 * @param {string} id @param {string} [label] @returns {number} */
function readGrade(id, label = id.toUpperCase()) {
  const field = /** @type {HTMLInputElement} */ (pageElement(id));
  try {
    return GradeMath.parseGrade(field.value, label);
  } catch (exception) {
    field.setAttribute("aria-invalid", "true");
    field.focus();
    throw exception;
  }
}

/** Require the weight from the discipline guide. Example: readWeight().
 * @returns {number} */
function readWeight() {
  const field = /** @type {HTMLSelectElement} */ (pageElement("weight"));
  try {
    return GradeMath.parseWeight(field.value);
  } catch (exception) {
    field.setAttribute("aria-invalid", "true");
    field.focus();
    throw exception;
  }
}

/** Assemble the active assessment using validated fields. Example: collectResult().
 * @returns {GradeResult} */
function collectResult() {
  const weight = readWeight();
  const ad1 = readGrade("distancia-1", "AD1");
  const ad2 = readGrade("distancia-2", "AD2");
  const special = new FormData(gradeForm).get("mode") === "special";
  if (special)
    return GradeMath.calculateSpecial({
      weight,
      ad1,
      ad2,
      ape: readGrade("ape"),
    });
  const ap1 = readGrade("ap1");
  const ap2 = readGrade("ap2");
  const thirdField = /** @type {HTMLInputElement} */ (pageElement("ap3"));
  const ap3 = thirdField.value.trim() === "" ? null : readGrade("ap3");
  return GradeMath.calculateRegular({ weight, ad1, ad2, ap1, ap2, ap3 });
}

/** Render a computed result without interpreting input as HTML. Example: renderResult(collectResult()).
 * @param {GradeResult} result @returns {void} */
function renderResult(result) {
  pageElement("result-label").textContent = result.label;
  pageElement("result-score").textContent = GradeMath.formatGrade(result.score);
  pageElement("result-status").textContent = result.status;
  pageElement("result-message").textContent = result.message;
  const calculation = pageElement("calculation");
  calculation.replaceChildren();
  for (const step of result.steps) {
    const paragraph = document.createElement("p");
    paragraph.textContent = step;
    calculation.append(paragraph);
  }
  calculation.hidden = false;
  pageElement("rounding-note").hidden = false;
}

/** Remove stale results whenever a field changes. Example: clearResult().
 * @returns {void} */
function clearResult() {
  pageElement("result-label").textContent = "NOTA DA DISCIPLINA";
  pageElement("result-score").textContent = "—";
  pageElement("result-status").textContent = "Vamos calcular?";
  pageElement("result-message").textContent =
    "Preencha suas avaliações para ver a nota e os próximos passos.";
  pageElement("calculation").hidden = true;
  pageElement("rounding-note").hidden = true;
  pageElement("form-error").hidden = true;
  gradeForm
    .querySelectorAll("[aria-invalid]")
    .forEach((field) => field.removeAttribute("aria-invalid"));
}

/** Switch the applicable fieldsets and discard mode-specific grades. Example: switchMode().
 * @returns {void} */
function switchMode() {
  const special = new FormData(gradeForm).get("mode") === "special";
  const regularFields = /** @type {HTMLFieldSetElement} */ (
    pageElement("regular-fields")
  );
  const specialFields = /** @type {HTMLFieldSetElement} */ (
    pageElement("special-fields")
  );
  regularFields.hidden = special;
  regularFields.disabled = special;
  specialFields.hidden = !special;
  specialFields.disabled = !special;
  for (const id of ["ap1", "ap2", "ap3", "ape"]) {
    /** @type {HTMLInputElement} */ (pageElement(id)).value = "";
  }
  clearResult();
}

/** Submit the active form and expose validation errors. Example: submitGrades(event).
 * @param {SubmitEvent} event @returns {void} */
function submitGrades(event) {
  event.preventDefault();
  clearResult();
  try {
    renderResult(collectResult());
  } catch (exception) {
    pageElement("form-error").textContent =
      exception instanceof Error ? exception.message : String(exception);
    pageElement("form-error").hidden = false;
  }
}

gradeForm.addEventListener("submit", submitGrades);
gradeForm.addEventListener("input", clearResult);
gradeForm
  .querySelectorAll('[name="mode"]')
  .forEach((radio) => radio.addEventListener("change", switchMode));
gradeForm.addEventListener("reset", () => setTimeout(switchMode, 0));
