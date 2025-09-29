// enum ProjectType
const ProjectType = {
  Organic: 0,
  Semi_detached: 1,
  Embedded: 2
};

// BasicModel class (аналог BasicModel у C#)
const BasicModel = {
  modelTable: [
    [2.4, 1.05, 2.5, 0.38], // Organic
    [3.0, 1.12, 2.5, 0.35], // Semi-detached
    [3.6, 1.20, 2.5, 0.32]  // Embedded
  ],

  getEfforts(codeSize, type) {
    const coeffs = this.modelTable[type];
    return coeffs[0] * Math.pow(codeSize, coeffs[1]);
  },

  getTimeToDevelop(codeSize, type) {
    const coeffs = this.modelTable[type];
    return coeffs[2] * Math.pow(this.getEfforts(codeSize, type), coeffs[3]);
  },

  getPersonsToDevelop(codeSize, type) {
    return this.getEfforts(codeSize, type) / this.getTimeToDevelop(codeSize, type);
  }
};

// DOM elements
const txtCodeSize = document.getElementById("txtCodeSize");
const cmbProjectType = document.getElementById("cmbProjectType");
const btnGetData = document.getElementById("btnGetData");
const lblEfforts = document.getElementById("lblEfforts");
const lblTimeTo = document.getElementById("lblTimeTo");
const lblDevelopers = document.getElementById("lblDevelopers");

// event handler
btnGetData.addEventListener("click", () => {
  const codeSize = parseInt(txtCodeSize.value, 10);
  if (isNaN(codeSize) || codeSize <= 0) {
    alert("Введіть правильне значення KSLOC!");
    return;
  }

  const typeText = cmbProjectType.value;
  const type = ProjectType[typeText.replace("-", "_")] ?? 0;

  const efforts = BasicModel.getEfforts(codeSize, type).toFixed(2);
  const time = BasicModel.getTimeToDevelop(codeSize, type).toFixed(2);
  const persons = BasicModel.getPersonsToDevelop(codeSize, type).toFixed(1);

  lblEfforts.textContent = `${efforts} чел/міс.`;
  lblTimeTo.textContent = `${time} міс.`;
  lblDevelopers.textContent = `${persons} чел.`;
});
