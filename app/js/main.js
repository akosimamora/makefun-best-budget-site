// Titik masuk situs: pasang router hash, lalu tampilkan halaman pertama.
// Tidak ada permintaan jaringan — semua modul, gaya, dan data adalah file lokal.

import { renderRoute } from './router.js';

window.__shotReady = false;
window.addEventListener('hashchange', renderRoute);
renderRoute();
