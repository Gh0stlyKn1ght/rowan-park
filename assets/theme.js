const toggle = document.getElementById("theme");
function setLight(value) {
  document.documentElement.classList.toggle("light", value);
  toggle.setAttribute("aria-pressed", String(value));
}
try { setLight(localStorage.getItem("portfolio-light") === "true"); } catch {}
toggle.onclick = () => {
  const light = !document.documentElement.classList.contains("light");
  setLight(light);
  try { localStorage.setItem("portfolio-light", String(light)); } catch {}
};
