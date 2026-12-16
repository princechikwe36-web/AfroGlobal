const grid = document.getElementById("trackGrid");
const notice = document.getElementById("notice");
const input = document.getElementById("searchInput");
let activeGenre = "";

async function loadTracks() {
  notice.textContent = "Searching catalogue…";
  const params = new URLSearchParams();
  if (input.value.trim()) params.set("q", input.value.trim());
  if (activeGenre) params.set("genre", activeGenre);
  try {
    const response = await fetch(`/api/search?${params}`);
    const data = await response.json();
    renderTracks(data.results || []);
    notice.textContent = data.mode === "demo"
      ? "Preview catalogue is active. Live global charts will appear after a licensed music provider is connected."
      : data.message || "";
  } catch {
    notice.textContent = "Could not reach the music catalogue. Please try again.";
    grid.innerHTML = "";
  }
}

function renderTracks(tracks) {
  if (!tracks.length) {
    grid.innerHTML = '<p class="empty">No matching tracks found. Try another search.</p>';
    return;
  }
  grid.innerHTML = tracks.map(track => `
    <article class="track">
      <div class="track-top">
        <div class="art">♫</div>
        <div><h3>${escapeHtml(track.title)}</h3><p>${escapeHtml(track.artist)}</p></div>
      </div>
      <span class="tag">${escapeHtml(track.genre)} · ${escapeHtml(track.source)}</span>
    </article>`).join("");
}
function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[c]));
}
document.getElementById("searchForm").addEventListener("submit", e => { e.preventDefault(); loadTracks(); });
document.getElementById("genres").addEventListener("click", e => {
  const button = e.target.closest("button[data-genre]");
  if (!button) return;
  activeGenre = button.dataset.genre;
  document.querySelectorAll(".chip").forEach(chip => chip.classList.toggle("active", chip === button));
  loadTracks();
});
document.getElementById("year").textContent = new Date().getFullYear();
loadTracks();
