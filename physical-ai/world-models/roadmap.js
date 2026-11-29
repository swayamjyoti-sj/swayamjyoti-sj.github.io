const years = [2027, 2028, 2029, 2030, 2031];
const pilotPrices = [25, 30, 35, 40, 40];
const licensePrices = [0, 45, 60, 75, 90];
const scenarios = {
  downside: { pilots: [1, 2, 3, 3, 4], licenses: [0, 1, 4, 8, 14], note: "Downside assumes slower pilot recruitment and fewer conversions, at the same illustrative prices." },
  base: { pilots: [2, 4, 5, 6, 8], licenses: [0, 3, 8, 16, 28], note: "Base case assumes pilot conversion and expansion into multi-cell accounts. Higher average license values reflect larger deployments." },
  upside: { pilots: [3, 6, 8, 10, 12], licenses: [0, 5, 12, 25, 42], note: "Upside assumes more referrals from integrators and faster conversion to annual licenses, at the same illustrative prices." }
};
const table = document.querySelector("table");
const scenarioNote = document.querySelector("#scenario-note");

function formatRevenue(thousands) {
  if (thousands === 0) return "€0";
  return thousands >= 1000 ? `€${(thousands / 1000).toFixed(2)}m` : `€${thousands}k`;
}

document.querySelector(".scenarios").addEventListener("change", ({ target }) => {
  const scenario = scenarios[target.value];
  if (!scenario) return;
  table.caption.textContent = `${target.labels[0].textContent.trim()} scenario · annual revenue`;
  years.forEach((year, index) => {
    const pilots = scenario.pilots[index];
    const licenses = scenario.licenses[index];
    const pilotRevenue = pilots * pilotPrices[index];
    const licenseRevenue = licenses * licensePrices[index];
    const values = [
      year,
      `${pilots} × ${formatRevenue(pilotPrices[index])}`,
      licenses ? `${licenses} × ${formatRevenue(licensePrices[index])}` : "—",
      formatRevenue(pilotRevenue),
      formatRevenue(licenseRevenue),
      formatRevenue(pilotRevenue + licenseRevenue)
    ];
    values.forEach((value, column) => {
      table.tBodies[0].rows[index].cells[column].textContent = value;
    });
  });
  scenarioNote.textContent = scenario.note;
});
