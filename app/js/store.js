// Penyimpanan lokal: data perencana dan pelacak tinggal di browser pengguna.
// Semua akses dibungkus try/catch — kalau penyimpanan tidak tersedia
// (misalnya mode privat yang ketat), situs tetap jalan dengan data di memori.

const memory = {};

function canUseStorage() {
  try {
    return typeof localStorage !== 'undefined' && localStorage !== null;
  } catch {
    return false;
  }
}

export function load(key, fallback) {
  if (canUseStorage()) {
    try {
      const raw = localStorage.getItem('sakukeluarga:' + key);
      if (raw != null) return JSON.parse(raw);
    } catch {
      // lanjut ke fallback di memori
    }
  }
  if (key in memory) return memory[key];
  return fallback;
}

export function save(key, value) {
  memory[key] = value;
  if (canUseStorage()) {
    try {
      localStorage.setItem('sakukeluarga:' + key, JSON.stringify(value));
    } catch {
      // penyimpanan penuh atau diblokir: data tetap ada di memori sesi ini
    }
  }
}

export function remove(key) {
  delete memory[key];
  if (canUseStorage()) {
    try {
      localStorage.removeItem('sakukeluarga:' + key);
    } catch {
      // abaikan
    }
  }
}
