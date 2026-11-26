// Router: rute hash ke halaman. Tiap halaman punya fungsi render (mengembalikan
// HTML) dan fungsi mount (memasang diagram dan pendengar setelah HTML terpasang).
// window.__shotReady memberi tahu skrip screenshot kapan halaman selesai tampil.

import { home, homeMount } from './views-home.js';
import { planner, plannerMount } from './views-planner.js';
import { tracker, trackerMount } from './views-tracker.js';
import { savings, savingsMount } from './views-savings.js';
import { sample, sampleMount } from './views-sample.js';
import { guide, guideMount } from './views-guide.js';

const PAGES = {
  home: { render: home, mount: homeMount, title: 'SakuKeluarga — Anggaran Rumah Tangga' },
  perencana: { render: planner, mount: plannerMount, title: 'Perencana Anggaran — SakuKeluarga' },
  pelacak: { render: tracker, mount: trackerMount, title: 'Pelacak Pengeluaran — SakuKeluarga' },
  tabungan: { render: savings, mount: savingsMount, title: 'Kalkulator Target Tabungan — SakuKeluarga' },
  contoh: { render: sample, mount: sampleMount, title: 'Contoh Anggaran Keluarga — SakuKeluarga' },
  panduan: { render: guide, mount: guideMount, title: 'Panduan Anggaran — SakuKeluarga' },
};

function routeFromHash() {
  const hash = location.hash || '#/';
  const name = hash.replace(/^#\/?/, '').split('/')[0].split('?')[0];
  return PAGES[name] ? name : 'home';
}

export function renderRoute() {
  window.__shotReady = false;
  const name = routeFromHash();
  const page = PAGES[name];
  const app = document.getElementById('app');
  app.innerHTML = page.render();
  document.title = page.title;
  document.querySelectorAll('.mainnav a').forEach((a) => {
    a.classList.toggle('active', a.dataset.route === name);
  });
  try {
    page.mount();
  } catch (err) {
    console.error('mount gagal untuk', name, err);
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}
