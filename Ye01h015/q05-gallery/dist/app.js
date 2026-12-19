const cases = [
  { kind: "Hydro", latest: "00038", end: 38, movie: "assets/movies/q05_y01_hydro_midplane_t0_t38.mp4", meridionalMovie: "assets/movies/q05_y01_hydro_meridional_t0_t38.mp4", profileMovie: "assets/movies/q05_y01_hydro_profiles_t0_t38.mp4" },
  { kind: "MHD", latest: "00040", end: 40, movie: "assets/movies/q05_y01_mhd_midplane_t0_t40.mp4", meridionalMovie: "assets/movies/q05_y01_mhd_meridional_t0_t40.mp4", profileMovie: "assets/movies/q05_y01_mhd_profiles_t0_t40.mp4" }
];

const grid = document.querySelector("#case-grid");
const dialog = document.querySelector("#movie-dialog");
const player = document.querySelector("#movie-player");
const options = document.querySelector("#movie-options");

grid.innerHTML = cases.map((item, index) => `
  <article class="case-card ready">
    <button type="button" data-case="${index}" aria-label="Open ${item.kind} movies">
      <div class="card-top"><span class="case-number">CASE ${String(index + 1).padStart(2, "0")}</span><span class="badge ${item.kind.toLowerCase()}">${item.kind === "MHD" ? "MHD · β₀ 1000" : "HYDRO"}</span></div>
      <h2>40–400 <i>r</i><sub>g</sub></h2>
      <div class="seed">seed 12345</div>
      <div class="card-bottom"><span class="snapshot">latest snapshot<strong>${item.latest}</strong></span><span class="availability">3 views · t = 0–${item.end}</span></div>
    </button>
  </article>`).join("");

grid.addEventListener("click", event => {
  const button = event.target.closest("button[data-case]");
  if (!button) return;
  const item = cases[Number(button.dataset.case)];
  document.querySelector("#dialog-kicker").textContent = item.kind === "MHD" ? "MHD · β₀ = 1000 · SEED 12345" : "HYDRO · SEED 12345";
  document.querySelector("#dialog-title").innerHTML = `40–400 <i>r</i><sub>g</sub> domain`;
  document.querySelector("#dialog-meta").textContent = `Disk: 50–200 r_g · snapshots 00000–${String(item.end).padStart(5, "0")} · density capped at 10¹¹ g cm⁻³ with atmosphere/floor masking.`;
  const movies = [["Midplane", item.movie], ["Meridional", item.meridionalMovie], ["1D profiles", item.profileMovie]];
  options.innerHTML = "";
  movies.forEach(([label, source], index) => {
    const choice = document.createElement("button");
    choice.className = `movie-choice${index ? "" : " active"}`;
    choice.textContent = label;
    choice.onclick = () => {
      player.src = source;
      player.play().catch(() => {});
      options.querySelectorAll("button").forEach(option => option.classList.remove("active"));
      choice.classList.add("active");
    };
    options.appendChild(choice);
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

document.querySelector("#close-dialog").onclick = closeMovie;
dialog.addEventListener("click", event => { if (event.target === dialog) closeMovie(); });
dialog.addEventListener("cancel", event => { event.preventDefault(); closeMovie(); });
