const id = location.hash.slice(1);
const openBox = document.getElementById("open-box");
const swedish = navigator.language.toLowerCase().startsWith("sv");
if (swedish) {
  document.documentElement.lang = "sv";
  document.title = "Boxie QR-etikett";
  document.getElementById("heading").textContent = "Öppna din låda";
  document.getElementById("description").textContent = "Öppna etiketten i Boxie för att se lådan och dess innehåll.";
  document.getElementById("app-store").textContent = "Hämta Boxie";
  openBox.textContent = "Öppna i Boxie";
}
function boxUUID(fragment) {
  if (/^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i.test(fragment)) return fragment;
  if (!/^[A-Za-z0-9_-]{21}[AQgw]$/.test(fragment)) return null;

  const bytes = atob(fragment.replaceAll("-", "+").replaceAll("_", "/") + "==");
  const hex = Array.from(bytes, (byte) => byte.charCodeAt(0).toString(16).padStart(2, "0")).join("");
  return [hex.slice(0, 8), hex.slice(8, 12), hex.slice(12, 16), hex.slice(16, 20), hex.slice(20)].join("-");
}

const uuid = boxUUID(id);
if (uuid) {
  openBox.href = `boxie://box#${uuid}`;
  openBox.hidden = false;
  document.querySelector('meta[name="apple-itunes-app"]').content =
    `app-id=6751249914, app-argument=${openBox.href}`;
}
