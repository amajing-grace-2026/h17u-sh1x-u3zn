/* Amajing Prospek — logika inti (tanpa tampilan), supaya bisa dites sendiri lewat tes.html */
(function (g) {
  'use strict';
  const K = (id, label, alias, osm, digital) => ({ id, label, alias, osm, digital });
  const KATEGORI = [
    K('kafe', 'Kafe / kedai kopi', 'cafe kopi coffee kedai', ['amenity=cafe', 'shop=coffee']),
    K('restoran', 'Restoran / rumah makan', 'resto rumah makan warung makan kuliner', ['amenity=restaurant']),
    K('cepatsaji', 'Makanan cepat saji', 'fast food ayam geprek burger', ['amenity=fast_food']),
    K('roti', 'Toko roti & kue', 'bakery roti kue cake', ['shop=bakery', 'shop=pastry', 'shop=confectionery']),
    K('hotel', 'Hotel / penginapan', 'penginapan guest house homestay villa', ['tourism=hotel', 'tourism=guest_house', 'tourism=hostel']),
    K('klinik', 'Klinik', 'klinik kesehatan', ['amenity=clinic', 'healthcare=clinic', 'amenity=doctors']),
    K('doktergigi', 'Klinik / dokter gigi', 'gigi dentist', ['amenity=dentist', 'healthcare=dentist']),
    K('apotek', 'Apotek', 'apotik farmasi obat', ['amenity=pharmacy']),
    K('rs', 'Rumah sakit', 'rumah sakit hospital', ['amenity=hospital']),
    K('sekolah', 'Sekolah', 'sd smp sma smk madrasah', ['amenity=school']),
    K('paud', 'TK / PAUD', 'tk paud taman kanak daycare', ['amenity=kindergarten', 'amenity=childcare']),
    K('kampus', 'Kampus', 'universitas kuliah politeknik', ['amenity=university', 'amenity=college']),
    K('bimbel', 'Bimbel / kursus', 'les kursus bimbingan belajar', ['amenity=prep_school', 'amenity=language_school', 'amenity=training', 'office=tutoring']),
    K('salon', 'Salon / barbershop', 'salon barber pangkas rambut kecantikan', ['shop=hairdresser', 'shop=beauty']),
    K('spa', 'Spa / pijat', 'spa pijat massage', ['shop=massage', 'leisure=spa']),
    K('gym', 'Gym / olahraga', 'gym fitness futsal olahraga', ['leisure=fitness_centre', 'leisure=sports_centre']),
    K('laundry', 'Laundry', 'laundry binatu cuci', ['shop=laundry', 'shop=dry_cleaning']),
    K('komputer', 'Toko komputer / laptop', 'laptop komputer', ['shop=computer']),
    K('hp', 'Toko HP / konter', 'konter hp handphone ponsel', ['shop=mobile_phone']),
    K('elektronik', 'Toko elektronik', 'elektronik', ['shop=electronics', 'shop=appliance']),
    K('baju', 'Toko baju / butik', 'baju butik fashion distro sepatu', ['shop=clothes', 'shop=boutique', 'shop=shoes']),
    K('bangunan', 'Toko bangunan', 'bangunan material besi', ['shop=hardware', 'shop=doityourself', 'shop=trade']),
    K('furnitur', 'Toko furnitur', 'mebel furniture furnitur', ['shop=furniture']),
    K('minimarket', 'Minimarket / supermarket', 'supermarket minimarket swalayan', ['shop=supermarket', 'shop=convenience']),
    K('oleholeh', 'Toko oleh-oleh', 'oleh oleh souvenir', ['shop=gift']),
    K('bengkelmobil', 'Bengkel mobil', 'bengkel mobil', ['shop=car_repair']),
    K('bengkelmotor', 'Bengkel / dealer motor', 'bengkel motor dealer', ['shop=motorcycle', 'shop=motorcycle_repair']),
    K('dealermobil', 'Dealer mobil', 'dealer mobil showroom', ['shop=car']),
    K('percetakan', 'Percetakan / fotokopi', 'cetak printing fotokopi', ['shop=copyshop', 'craft=printer']),
    K('foto', 'Studio foto', 'foto photo studio', ['shop=photo', 'craft=photographer']),
    K('petshop', 'Pet shop / dokter hewan', 'hewan pet shop vet', ['shop=pet', 'amenity=veterinary']),
    K('properti', 'Agen properti', 'properti rumah real estate', ['office=estate_agent']),
    K('notaris', 'Notaris / kantor hukum', 'notaris pengacara hukum', ['office=notary', 'office=lawyer']),
    K('travel', 'Agen travel', 'travel tour wisata', ['shop=travel_agency']),
    K('kantor', 'Kantor perusahaan', 'kantor perusahaan pt cv', ['office=company']),
  ];
  const STATUS = [['baru', 'Baru'], ['dihubungi', 'Sudah dihubungi'], ['dibalas', 'Dibalas'], ['janji', 'Janji temu'], ['deal', 'Deal'], ['tidak', 'Tidak cocok'], ['jangan', 'Jangan dihubungi']];
  const JARINGAN = /\b(indomaret|alfamart|alfamidi|starbucks|kopi kenangan|janji jiwa|fore coffee|tomoro|point coffee|mcdonald'?s?|kfc|burger king|pizza hut|richeese|mixue|hokben|superindo|hypermart|kimia farma|k-?24|guardian|watsons|miniso|erafone|ibox|breadtalk|holland bakery|j\.?co|dunkin)/i;
  const rapi = (s) => String(s == null ? '' : s).toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
  const kata = (s) => rapi(s).split(' ').filter((x) => x.length > 2);

  function cariKategori(teks) {
    const t = rapi(teks); if (!t) return null;
    const tepat = KATEGORI.find((k) => rapi(k.label) === t || k.id === t); if (tepat) return tepat;
    const tk = t.split(' '); let juara = null, top = 0;
    for (const k of KATEGORI) {
      const isi = new Set(rapi(k.label + ' ' + k.alias).split(' '));
      const n = tk.filter((x) => isi.has(x)).length / tk.length;
      if (n > top) { top = n; juara = k; }
    }
    return top >= 0.6 ? juara : null;
  }

  /* ---------- kontak ---------- */
  function normalTelp(s) {
    if (!s) return '';
    let d = String(s).split(/[;,/]|\bext\b/i)[0].replace(/\(0\)/, '').replace(/[^\d+]/g, '');
    if (d.startsWith('+')) d = d.slice(1); else if (d.startsWith('00')) d = d.slice(2);
    else if (d.startsWith('0')) d = '62' + d.slice(1); else if (/^8\d{8,11}$/.test(d)) d = '62' + d;
    if (d.startsWith('620')) d = '62' + d.slice(3);
    return /^\d{8,15}$/.test(d) ? d : '';
  }
  const nomorHP = (n) => /^628\d{8,11}$/.test(n);
  const tampilTelp = (n) => (n.startsWith('62') ? '0' + n.slice(2) : '+' + n).replace(/(\d{4})(\d{3,4})(\d+)/, '$1-$2-$3');
  function semuaTelp(s) {
    const out = [];
    for (const p of String(s || '').split(/[;,/]/)) { const n = normalTelp(p); if (n && !out.includes(n)) out.push(n); }
    return out;
  }
  const urlAman = (u) => {
    if (!u) return '';
    try { const x = new URL(/^https?:\/\//i.test(u) ? u : 'https://' + String(u).trim()); return /^https?:$/.test(x.protocol) && x.hostname.includes('.') ? x.href : ''; } catch { return ''; }
  };
  const namaIG = (s) => { const m = String(s || '').match(/(?:instagram\.com\/|^@?)([A-Za-z0-9._]{2,30})\/?/i); return m && !/^(p|reel|reels|explore|accounts|stories|share|https?|www\..*)$/i.test(m[1]) ? m[1].replace(/\.$/, '') : ''; };
  const SOSMED = /(^|\.)(instagram|facebook|fb|tiktok|linktr|wa|twitter|x|youtube|linkin|lynk)\.(com|me|ee|bio|id|page)$/i;
  const hanyaSosmed = (u) => { try { return SOSMED.test(new URL(u).hostname); } catch { return false; } };

  /* Tarik kontak dari teks apa saja (hasil salin-tempel atau halaman web) */
  function ekstrak(teks) {
    const t = String(teks || '');
    const email = [...new Set((t.match(/[A-Z0-9._%+-]+@[A-Z0-9-]+(?:\.[A-Z0-9-]+)*\.[A-Z]{2,10}/gi) || []).map((x) => x.toLowerCase()).filter((x) => !/\.(png|jpe?g|gif|svg|webp|css|js)$|example\.|domain\.|sentry|wixpress|yourname|email@/.test(x)))].slice(0, 5);
    const telp = [];
    const tambah = (x) => { const n = normalTelp(x); if (n && !telp.includes(n)) telp.push(n); };
    for (const m of t.matchAll(/(?:wa\.me\/|api\.whatsapp\.com\/send\/?\?(?:[^"'\s]*?&(?:amp;)?)?phone=|whatsapp:\/\/send\?phone=)(?:%2B|\+)?(\d{8,15})/gi)) tambah('+' + m[1].replace(/^0/, '62'));
    const wa = [...telp];
    for (const m of t.matchAll(/tel:([+\d().\s%-]{8,22})/gi)) tambah(m[1].replace(/%20/g, ''));
    for (const m of t.matchAll(/(?<![\d.\w/=-])(?:\+62|62|0)[\s().-]{0,2}\d{2,4}(?:[\s().-]{0,2}\d{2,4}){1,4}(?![\d\w])/g)) { const n = normalTelp(m[0]); if (n && n.length >= 10 && n.length <= 14) tambah(m[0]); }
    let ig = '';
    for (const m of t.matchAll(/instagram\.com\/[A-Za-z0-9._]+/gi)) { ig = namaIG(m[0]); if (ig) break; }
    if (!ig) { const m = t.match(/(?:^|[\s(])@([A-Za-z0-9._]{3,30})\b(?!\.[a-z]{2,})/); if (m) ig = m[1]; }
    return { email, telp: telp.slice(0, 5), wa, ig };
  }

  /* Rapor singkat sebuah website dari HTML mentahnya */
  function raporSitus(r) {
    // situs yang menolak robot belum tentu mati, jadi jangan dituduh rusak
    if (r.ok ? r.kode >= 400 && r.kode !== 404 && r.kode !== 410 : !/^Situs tidak bisa|NameResolution|ConnectFailure/.test(r.galat || '')) return { hidup: null, masalah: [], ket: 'Tidak bisa dicek otomatis' + (r.kode ? ' (kode ' + r.kode + ')' : '') + '. Buka sendiri untuk memastikan.', email: [], telp: [], wa: [], ig: '' };
    if (!r.ok || r.kode >= 400) return { hidup: false, masalah: ['Website tidak bisa dibuka' + (r.kode ? ' (kode ' + r.kode + ')' : '')], email: [], telp: [], wa: [], ig: '' };
    const html = r.html || '', masalah = [];
    if (!/^https:/i.test(r.url)) masalah.push('Belum aman (tanpa https)');
    if (!/<meta[^>]+name=["']?viewport/i.test(html)) masalah.push('Belum ramah layar HP');
    if (!/<meta[^>]+name=["']?description/i.test(html)) masalah.push('Belum ada deskripsi untuk Google');
    if (r.ms > 4000) masalah.push('Lambat dibuka (' + (r.ms / 1000).toFixed(1) + ' detik)');
    const teks = html.replace(/<(script|style|noscript)\b[\s\S]*?<\/\1>/gi, ' ');
    const polos = teks.replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ');
    const a = ekstrak(teks.replace(/&#0?64;/g, '@').replace(/&amp;/g, '&'));
    if (!a.wa.length) masalah.push('Tidak ada tombol WhatsApp');
    if (polos.replace(/\s+/g, ' ').length < 200) masalah.push('Isi halaman sangat sedikit');
    const kontak = [];
    for (const m of teks.matchAll(/<a\b[^>]*href=["']([^"'#]+)["'][^>]*>([\s\S]{0,120}?)<\/a>/gi)) if (/kontak|contact|hubungi/i.test(m[1] + ' ' + m[2]) && !/^(mailto|tel|whatsapp|javascript):|wa\.me|whatsapp\.com/i.test(m[1])) { try { const u = new URL(m[1], r.url); if (u.host === new URL(r.url).host) kontak.push(u.href); } catch { /* abaikan */ } }
    return { hidup: true, masalah, ...a, halamanKontak: kontak[0] || '' };
  }

  /* ---------- skor ---------- */
  const BOBOT = { cocok: 30, kontak: 25, peluang: 20, ramai: 15, jarak: 10 };
  const NAMA_BOBOT = { cocok: 'Kecocokan', kontak: 'Kontak', peluang: 'Peluang', ramai: 'Ramai & reputasi', jarak: 'Jarak' };
  function gabung(l) { // data dari sumber + yang diisi pengguna (punya pengguna menang)
    const u = l.u || {}, o = { ...l };
    for (const k of ['nama', 'telp', 'email', 'web', 'ig']) if (u[k]) o[k] = u[k];
    return o;
  }
  function skor(l0, profil, bobot) {
    const l = gabung(l0), p = profil || {}, b = { ...BOBOT, ...(bobot || {}) }, r = [];
    const isi = (k, nilai, alasan) => r.push({ k, nama: NAMA_BOBOT[k], maks: b[k], dapat: nilai == null ? null : Math.round(b[k] * Math.max(0, Math.min(1, nilai)) * 10) / 10, alasan });
    // 1. kecocokan
    const teks = ' ' + rapi([l.nama, l.kategori, l.jenis, l.ket].join(' ')) + ' ';
    const target = (p.target || []).map(cariKategori).filter(Boolean).map((k) => k.id);
    const hindari = (p.hindari || []).find((x) => rapi(x) && teks.includes(' ' + rapi(x) + ' '));
    const kunci = (p.kunci || []).filter((x) => rapi(x) && teks.includes(' ' + rapi(x) + ' '));
    const jaringan = !!l.merek || JARINGAN.test(l.nama || '');
    if (hindari) isi('cocok', 0, 'Mengandung kata yang kamu hindari: ' + hindari);
    else if (!(p.target || []).length && !(p.kunci || []).length) isi('cocok', null, 'Profil belum punya target, jadi belum bisa dinilai');
    else {
      let n = target.includes(l.jenisId) ? 0.85 : 0.35, a = target.includes(l.jenisId) ? 'Jenis usahanya masuk target' : 'Jenis usahanya bukan target utama';
      if (kunci.length) { n += 0.25; a += '; cocok kata kunci: ' + kunci.slice(0, 3).join(', '); }
      if (jaringan && !p.terimaJaringan) { n *= 0.45; a += '; cabang jaringan besar, keputusan biasanya di pusat'; }
      isi('cocok', n, a);
    }
    // 2. kontak
    const telp = semuaTelp(l.telp), hp = telp.find(nomorHP);
    if (hp) isi('kontak', l.email ? 1 : 0.92, 'Ada nomor HP' + (l.email ? ' dan email' : ', kemungkinan besar aktif di WhatsApp'));
    else if (telp.length) isi('kontak', l.email ? 0.75 : 0.55, 'Hanya telepon kantor' + (l.email ? ' dan email' : ''));
    else if (l.email) isi('kontak', 0.55, 'Hanya email');
    else if (l.ig || l.web) isi('kontak', 0.3, 'Baru ada ' + (l.ig ? 'Instagram' : 'website') + ', nomornya perlu dicari');
    else isi('kontak', 0, 'Belum ada kontak, perlu dicari dulu');
    // 3. peluang
    const s = l0.u && l0.u.situs;
    if (p.peluang === 'digital') {
      if (s && s.hidup === null) isi('peluang', 0.4, 'Punya website, tapi mutunya belum bisa dicek otomatis');
      else if (s && !s.hidup) isi('peluang', 1, 'Websitenya tidak bisa dibuka');
      else if (s) isi('peluang', 0.25 + Math.min(0.65, s.masalah.length * 0.18), s.masalah.length ? 'Website bisa dibenahi: ' + s.masalah.slice(0, 2).join(', ') : 'Websitenya sudah bagus');
      else if (l.web && hanyaSosmed(l.web)) isi('peluang', 0.85, 'Hanya punya media sosial, belum punya website');
      else if (l.web) isi('peluang', 0.4, 'Sudah punya website (belum dicek mutunya)');
      else if (l.src === 'google') isi('peluang', 0.95, 'Tidak ada website di Google Maps');
      else isi('peluang', null, 'Website tidak tercatat, tapi belum tentu tidak punya');
    } else {
      const tanda = [l.web && 'website', l.jam && 'jam buka jelas', l.ulasan >= 100 && 'ulasan banyak', l.email && 'email usaha', l.ig && 'Instagram'].filter(Boolean);
      isi('peluang', tanda.length ? 0.4 + tanda.length * 0.2 : null, tanda.length ? 'Terlihat serius mengurus usaha: ' + tanda.join(', ') : 'Belum ada tanda yang bisa dinilai');
    }
    // 4. ramai & reputasi (hanya bila datanya ada)
    if (l.ulasan > 0 && l.rating) {
      const ramai = Math.min(1, Math.log10(l.ulasan + 1) / 3), mutu = Math.max(0, Math.min(1, (l.rating - 3) / 1.6));
      isi('ramai', ramai * 0.65 + mutu * 0.35, `Rating ${String(l.rating).replace('.', ',')} dari ${l.ulasan.toLocaleString('id-ID')} ulasan`);
    } else isi('ramai', null, 'Data rating tidak tersedia');
    // 5. jarak
    if (l.jarak != null && l.radius) isi('jarak', 1 - 0.8 * Math.min(1, l.jarak / l.radius), jarakTeks(l.jarak) + ' dari pusat pencarian');
    else isi('jarak', null, 'Jarak tidak diketahui');
    const ada = r.filter((x) => x.dapat != null && x.maks > 0), maks = ada.reduce((a, x) => a + x.maks, 0), total = r.reduce((a, x) => a + x.maks, 0);
    const nilai = l0.u && l0.u.status === 'jangan' ? 0 : maks ? Math.round(ada.reduce((a, x) => a + x.dapat, 0) / maks * 100) : 0;
    return { nilai, yakin: total ? Math.round(maks / total * 100) : 0, rincian: r, jaringan, kelas: nilai >= 75 ? 'panas' : nilai >= 50 ? 'hangat' : 'dingin' };
  }
  function meter(a, b, c, d) { const R = 6371000, r = Math.PI / 180, x = Math.sin((c - a) * r / 2) ** 2 + Math.cos(a * r) * Math.cos(c * r) * Math.sin((d - b) * r / 2) ** 2; return Math.round(2 * R * Math.asin(Math.sqrt(x))); }
  const jarakTeks = (m) => m < 1000 ? m + ' m' : (m / 1000).toFixed(1).replace('.', ',') + ' km';

  /* ---------- duplikat, rute, CSV ---------- */
  function sama(a, b) {
    if (a.id === b.id) return true;
    const A = gabung(a), B = gabung(b), na = rapi(A.nama), nb = rapi(B.nama);
    if (!na || !nb) return false;
    const mirip = na === nb || (Math.min(na.length, nb.length) >= 8 && (na.includes(nb) || nb.includes(na)));
    if (!mirip) return false;
    const ta = semuaTelp(A.telp), tb = semuaTelp(B.telp);
    if (ta.some((x) => tb.includes(x))) return true;
    if (A.lat != null && B.lat != null) return meter(A.lat, A.lon, B.lat, B.lon) < 150;
    return na === nb && !!A.alamat && rapi(A.alamat) === rapi(B.alamat);
  }
  function rute(titik, awal) {
    const sisa = [...titik], out = []; let kini = awal || sisa[0];
    while (sisa.length) { let j = 0, d = Infinity; sisa.forEach((t, i) => { const x = meter(kini.lat, kini.lon, t.lat, t.lon); if (x < d) { d = x; j = i; } }); kini = sisa.splice(j, 1)[0]; out.push(kini); }
    return out;
  }
  const selCSV = (v) => { let s = String(v == null ? '' : v); if (/^[=+\-@\t\r]/.test(s)) s = "'" + s; return /[;"\n\r]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; };
  const buatCSV = (baris) => '\ufeff' + baris.map((b) => b.map(selCSV).join(';')).join('\r\n');
  function bacaCSV(t) {
    t = String(t).replace(/^\ufeff/, ''); const kepala = t.split(/\r?\n/)[0];
    const p = [';', '\t', ','].sort((a, b) => kepala.split(b).length - kepala.split(a).length)[0];
    const out = []; let b = [], s = '', q = false;
    for (let i = 0; i < t.length; i++) {
      const c = t[i];
      if (q) { if (c === '"') { if (t[i + 1] === '"') { s += '"'; i++; } else q = false; } else s += c; }
      else if (c === '"' && !s) q = true; else if (c === p) { b.push(s); s = ''; }
      else if (c === '\n') { b.push(s.replace(/\r$/, '')); out.push(b); b = []; s = ''; } else s += c;
    }
    if (s || b.length) { b.push(s.replace(/\r$/, '')); out.push(b); }
    return out.filter((x) => x.some((y) => y.trim()));
  }

  /* ---------- pesan ---------- */
  function pesanDasar(l0, p, gaya) {
    const l = gabung(l0), nama = l.nama || 'Bapak/Ibu', saya = p.pengirim || '[nama kamu]', usaha = p.usaha ? ' dari ' + p.usaha : '';
    const jual = p.jual || '[yang kamu tawarkan]', manfaat = p.manfaat ? ' ' + p.manfaat.replace(/\.*$/, '.') : '', ajak = (p.ajakan || 'Boleh saya kirim contohnya dulu?').trim();
    const s = l0.u && l0.u.situs;
    let alasan = `Saya menemukan ${nama}${l.lokasi ? ' waktu mencari ' + (l.kategori || 'usaha').toLowerCase().split(' / ')[0] + ' di sekitar ' + l.lokasi : ''}.`;
    if (p.peluang === 'digital' && s && s.masalah.length) alasan = `Saya sempat membuka website ${nama}, dan ada yang mungkin bisa dibantu: ${s.masalah[0].replace(/\s*\(.*\)$/, '').toLowerCase()}.`;
    const tutup = 'Kalau belum berminat tidak apa-apa, cukup kabari saja supaya tidak saya hubungi lagi.';
    const wa = gaya === 'singkat' ? `Halo ${nama}, saya ${saya}${usaha}. Kami menyediakan ${jual}. ${ajak}\n\n${tutup}`
      : gaya === 'langsung' ? `Halo tim ${nama}, saya ${saya}${usaha}.\n\nKami menyediakan ${jual}.${manfaat}\n\n${ajak} Kalau ada orang lain yang mengurus hal ini, boleh saya minta kontaknya?\n\n${tutup}`
      : `Halo tim ${nama}, perkenalkan saya ${saya}${usaha}.\n\n${alasan}\n\nKami menyediakan ${jual}.${manfaat}\n\n${ajak}\n\n${tutup}`;
    return { wa, subjek: `Untuk ${nama}: ${jual}`.slice(0, 78), email: `Yth. tim ${nama},\n\nPerkenalkan, saya ${saya}${usaha}. ${alasan}\n\nKami menyediakan ${jual}.${manfaat}\n\n${ajak}\n\n${tutup}\n\nSalam,\n${saya}${p.usaha ? '\n' + p.usaha : ''}`, lanjut: `Halo tim ${nama}, saya ${saya}${usaha}. Menyambung pesan saya beberapa hari lalu soal ${jual}. ${ajak} Kalau belum perlu, tidak apa-apa, saya tidak akan menghubungi lagi.` };
  }
  function periksaPesan(t) {
    const m = [];
    if (/\[[^\]]+\]|\{\{?[^}]+\}/.test(t)) m.push('Masih ada bagian yang harus diisi: ' + t.match(/\[[^\]]+\]|\{\{?[^}]+\}\}?/)[0]);
    if (t.length > 700) m.push('Terlalu panjang (' + t.length + ' huruf). Usahakan di bawah 700.');
    if (!t.includes('?')) m.push('Tidak ada pertanyaan. Tutup dengan satu pertanyaan mudah supaya dibalas.');
    if ((t.match(/https?:\/\//g) || []).length > 1) m.push('Lebih dari satu link, mudah dikira spam.');
    if ((t.match(/\b[A-Z]{4,}\b/g) || []).length > 3 || /!{2,}/.test(t)) m.push('Terlalu banyak huruf besar atau tanda seru.');
    if (/\b(dijamin|pasti untung|100%|termurah|terbaik se)/i.test(t)) m.push('Ada janji berlebihan. Pastikan bisa dibuktikan.');
    return m;
  }
  g.Inti = { KATEGORI, STATUS, BOBOT, NAMA_BOBOT, rapi, kata, cariKategori, normalTelp, nomorHP, tampilTelp, semuaTelp, urlAman, namaIG, hanyaSosmed, ekstrak, raporSitus, gabung, skor, meter, jarakTeks, sama, rute, buatCSV, bacaCSV, pesanDasar, periksaPesan };
})(typeof window !== 'undefined' ? window : globalThis);
