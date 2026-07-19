(function () {
  const NM_TO_LBFT = 0.737562;

  const resultsEl = document.getElementById("results");
  const emptyStateEl = document.getElementById("emptyState");
  const searchInput = document.getElementById("searchInput");
  const unitToggle = document.getElementById("unitToggle");
  const disclaimer = document.getElementById("disclaimer");
  const disclaimerOk = document.getElementById("disclaimerOk");

  let unit = localStorage.getItem("torqueUnit") || "nm";
  updateUnitLabel();

  const sorted = [...TORQUE_DATA].sort((a, b) =>
    a.make.localeCompare(b.make) || a.model.localeCompare(b.model)
  );

  function formatTorque(nm) {
    if (unit === "lbft") {
      return { value: Math.round(nm * NM_TO_LBFT), label: "lb-ft" };
    }
    return { value: nm, label: "Nm" };
  }

  function render(filterText) {
    const q = filterText.trim().toLowerCase();
    const filtered = q
      ? sorted.filter(
          (item) =>
            item.make.toLowerCase().includes(q) ||
            item.model.toLowerCase().includes(q) ||
            (item.make + " " + item.model).toLowerCase().includes(q)
        )
      : sorted;

    resultsEl.innerHTML = "";

    if (filtered.length === 0) {
      emptyStateEl.hidden = false;
      return;
    }
    emptyStateEl.hidden = true;

    let currentMake = null;
    const frag = document.createDocumentFragment();

    filtered.forEach((item) => {
      if (item.make !== currentMake) {
        currentMake = item.make;
        const header = document.createElement("div");
        header.className = "group-header";
        header.textContent = currentMake;
        frag.appendChild(header);
      }

      const torque = formatTorque(item.nm);

      const card = document.createElement("div");
      card.className = "card";
      card.innerHTML = `
        <div class="card-main">
          <div class="card-model">${escapeHtml(item.model)}</div>
          <div class="card-meta">${item.socket ? "Socket " + escapeHtml(item.socket) : ""}</div>
          ${item.notes ? `<div class="card-note">${escapeHtml(item.notes)}</div>` : ""}
        </div>
        <div class="card-torque">
          <div class="torque-value">${torque.value}</div>
          <div class="torque-unit">${torque.label}</div>
        </div>
      `;
      frag.appendChild(card);
    });

    resultsEl.appendChild(frag);
  }

  function escapeHtml(str) {
    const div = document.createElement("div");
    div.textContent = str;
    return div.innerHTML;
  }

  function updateUnitLabel() {
    unitToggle.textContent = unit === "lbft" ? "lb-ft" : "Nm";
  }

  searchInput.addEventListener("input", () => render(searchInput.value));

  unitToggle.addEventListener("click", () => {
    unit = unit === "nm" ? "lbft" : "nm";
    localStorage.setItem("torqueUnit", unit);
    updateUnitLabel();
    render(searchInput.value);
  });

  if (!localStorage.getItem("torqueDisclaimerSeen")) {
    disclaimer.hidden = false;
  }
  disclaimerOk.addEventListener("click", () => {
    localStorage.setItem("torqueDisclaimerSeen", "1");
    disclaimer.hidden = true;
  });

  render("");

  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("sw.js").catch(() => {});
    });
  }
})();
