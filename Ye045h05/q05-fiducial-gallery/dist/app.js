const cases = [
  { domain: "40–400", seed: "67890", kind: "Hydro", latest: "00017", movieEnd: "17", movie: "assets/movies/q05_40x400_seed67890_hydro_t0_t17.mp4", profileMovie: "assets/movies/q05_case01_profiles.mp4", meridionalMovie: "assets/movies/q05_40x400_seed67890_hydro_meridional_t0_t17.mp4" },
  { domain: "40–400", seed: "67890", kind: "MHD", latest: "00037", movieEnd: "37", movie: "assets/movies/q05_40x400_seed67890_mhd_t0_t26.mp4", profileMovie: "assets/movies/q05_case02_profiles.mp4", meridionalMovie: "assets/movies/q05_case2_meridional_t0_t37.mp4" },
  { domain: "40–400", seed: "12345", kind: "Hydro", latest: "00012", movieEnd: "12", movie: "assets/movies/q05_40x400_seed12345_hydro_t0_t12.mp4", profileMovie: "assets/movies/q05_case03_profiles.mp4", meridionalMovie: "assets/movies/q05_40x400_seed12345_hydro_meridional_t0_t12.mp4" },
  { domain: "40–400", seed: "12345", kind: "MHD", latest: "00010", movieEnd: "10", movie: "assets/movies/q05_40x400_seed12345_mhd_t0_t10.mp4", profileMovie: "assets/movies/q05_case04_profiles.mp4", meridionalMovie: "assets/movies/q05_40x400_seed12345_mhd_meridional_t0_t10.mp4" },
  { domain: "30–400", seed: "67890", kind: "Hydro", latest: "00011", movieEnd: "11", movie: "assets/movies/q05_30x400_seed67890_hydro_t0_t11_rhomax1e11.mp4", profileMovie: "assets/movies/q05_case05_profiles.mp4", meridionalMovie: "assets/movies/q05_30x400_seed67890_hydro_meridional_t0_t11.mp4", scaleNote: "Density color scale capped at 10¹¹ g cm⁻³." },
  { domain: "30–400", seed: "67890", kind: "MHD", latest: "00008", movieEnd: "8", movie: "assets/movies/q05_30x400_seed67890_mhd_t0_t8_rhomax1e11.mp4", profileMovie: "assets/movies/q05_case06_profiles.mp4", meridionalMovie: "assets/movies/q05_30x400_seed67890_mhd_meridional_t0_t8.mp4", scaleNote: "Density color scale capped at 10¹¹ g cm⁻³." },
  { domain: "30–400", seed: "12345", kind: "Hydro", latest: "00008", movieEnd: "8", movie: "assets/movies/q05_30x400_seed12345_hydro_t0_t8_rhomax1e11.mp4", profileMovie: "assets/movies/q05_case07_profiles.mp4", meridionalMovie: "assets/movies/q05_30x400_seed12345_hydro_meridional_t0_t8.mp4", scaleNote: "Density color scale capped at 10¹¹ g cm⁻³." },
  { domain: "30–400", seed: "12345", kind: "MHD", latest: "00009", movieEnd: "9", movie: "assets/movies/q05_30x400_seed12345_mhd_t0_t9.mp4", profileMovie: "assets/movies/q05_case08_profiles.mp4", meridionalMovie: "assets/movies/q05_30x400_seed12345_mhd_meridional_t0_t9.mp4" }
];

const grid = document.querySelector("#case-grid");
const dialog = document.querySelector("#movie-dialog");
const player = document.querySelector("#movie-player");
const title = document.querySelector("#dialog-title");
const kicker = document.querySelector("#dialog-kicker");
const meta = document.querySelector("#dialog-meta");
const options = document.querySelector("#movie-options");

function render(domain = "all") {
  const visible = cases.filter(item => domain === "all" || item.domain === domain);
  grid.innerHTML = visible.map((item) => {
    const index = cases.indexOf(item) + 1;
    const ready = Boolean(item.movie);
    const kindClass = item.kind.toLowerCase();
    return `
      <article class="case-card ${ready ? "ready" : "pending"}">
        <button type="button" ${ready ? `data-case="${index - 1}"` : "disabled"} aria-label="${ready ? "Play" : "Movie unavailable for"} ${item.domain} rg, seed ${item.seed}, ${item.kind}">
          <div class="card-top">
            <span class="case-number">CASE ${String(index).padStart(2, "0")}</span>
            <span class="badge ${kindClass}">${item.kind === "MHD" ? "MHD · β₀ 1000" : "HYDRO"}</span>
          </div>
          <h2>${item.domain} <i>r</i><sub>g</sub></h2>
          <div class="seed">seed ${item.seed}</div>
          <div class="card-bottom">
            <span class="snapshot">latest snapshot<strong>${item.latest}</strong></span>
            <span class="availability">${ready ? `Play t = 0–${item.movieEnd}` : "Cartoon pending"}</span>
          </div>
        </button>
      </article>`;
  }).join("");
}

grid.addEventListener("click", event => {
  const button = event.target.closest("button[data-case]");
  if (!button) return;
  const item = cases[Number(button.dataset.case)];
  kicker.textContent = `${item.kind === "MHD" ? "MHD · β₀ = 1000" : "HYDRO"} · SEED ${item.seed}`;
  title.innerHTML = `${item.domain} <i>r</i><sub>g</sub> domain`;
  meta.textContent = `Midplane diagnostics, snapshots 00000–${String(item.movieEnd).padStart(5, "0")}. Disk: 50–200 r_g.${item.scaleNote ? ` ${item.scaleNote}` : ""}`;
  options.innerHTML = "";
  const movies = item.profileMovie ? [["Midplane", item.movie], ["Meridional", item.meridionalMovie], ["1D profiles", item.profileMovie]] : item.meridionalMovie ? [["Midplane", item.movie], ["Meridional", item.meridionalMovie]] : [["Movie", item.movie]];
  movies.forEach(([label, source], index) => {
    const button = document.createElement("button");
    button.className = "movie-choice";
    button.textContent = label;
    button.addEventListener("click", () => {
      player.src = source;
      player.play().catch(() => {});
      options.querySelectorAll("button").forEach(item => item.classList.remove("active"));
      button.classList.add("active");
    });
    options.appendChild(button);
    if (index === 0) button.classList.add("active");
  });
  player.src = movies[0][1];
  dialog.showModal();
  player.play().catch(() => {});
});

function closeMovie() {
  player.pause();
  player.removeAttribute("src");
  player.load();
  dialog.close();
}

document.querySelector("#close-dialog").addEventListener("click", closeMovie);
dialog.addEventListener("click", event => {
  if (event.target === dialog) closeMovie();
});
dialog.addEventListener("cancel", event => {
  event.preventDefault();
  closeMovie();
});

document.querySelector("#domain-filter").addEventListener("click", event => {
  const button = event.target.closest("button[data-domain]");
  if (!button) return;
  document.querySelectorAll("#domain-filter button").forEach(item => item.classList.toggle("active", item === button));
  render(button.dataset.domain);
});

render();
