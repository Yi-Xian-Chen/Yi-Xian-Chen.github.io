const cases = [
  { kind: "Hydro", latest: "00024", end: 24, movie: "assets/movies/Q075_hydro/midplane_t0_t24.mp4", meridionalMovie: "assets/movies/Q075_hydro/meridional_t0_t24.mp4", profileMovie: "assets/movies/Q075_hydro/profiles.mp4" },
  { kind: "MHD", latest: "00029", end: 29, movie: "assets/movies/Q075_mhd/midplane_t0_t29.mp4", meridionalMovie: "assets/movies/Q075_mhd/meridional_t0_t29.mp4", profileMovie: "assets/movies/Q075_mhd/profiles.mp4" }
];

const grid = document.querySelector("#case-grid");
const dialog = document.querySelector("#movie-dialog");
const player = document.querySelector("#movie-player");
const options = document.querySelector("#movie-options");

grid.innerHTML = cases.map((item, index) => `
  <article class="case-card ready">
    <button type="button" data-case="${index}" aria-label="Open ${item.kind} movies">
      <div class="card-top"><span class="case-number">CASE ${String(index + 1).padStart(2, "0")}</span><span class="badge ${item.kind.toLowerCase()}">${item.kind.toUpperCase()}</span></div>
      <h2>${item.kind}</h2>
      <div class="card-bottom"><span class="snapshot">latest snapshot<strong>${item.latest}</strong></span><span class="availability">3 views · t = 0–${item.end}</span></div>
    </button>
  </article>`).join("");

grid.addEventListener("click", event => {
  const button = event.target.closest("button[data-case]");
  if (!button) return;
  const item = cases[Number(button.dataset.case)];
  document.querySelector("#dialog-kicker").textContent = item.kind.toUpperCase();
  document.querySelector("#dialog-title").textContent = `${item.kind} disk evolution`;
  document.querySelector("#dialog-meta").textContent = `Snapshots 00000–${String(item.end).padStart(5, "0")}`;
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
