/* SI-MBG - versi statis untuk GitHub Pages.
   Data disimpan di localStorage browser (pengganti MySQL). */
(function () {
  'use strict';

  var DB_KEY = 'mbg_db_v1';
  var USER_KEY = 'mbg_user';

  // ===== Data awal (dari db_mbg.sql) =====
  var SEED = {
    bahan_baku: [
      { id_bahan: 1, nama_bahan: 'Beras', satuan: 'kg' },
      { id_bahan: 2, nama_bahan: 'Ayam', satuan: 'kg' },
      { id_bahan: 3, nama_bahan: 'Bayam', satuan: 'kg' },
      { id_bahan: 4, nama_bahan: 'Pisang', satuan: 'kg' },
      { id_bahan: 5, nama_bahan: 'Telur', satuan: 'butir' },
      { id_bahan: 6, nama_bahan: 'Kangkung', satuan: 'kg' },
      { id_bahan: 7, nama_bahan: 'Jeruk', satuan: 'buah' },
      { id_bahan: 8, nama_bahan: 'Ikan', satuan: 'kg' },
      { id_bahan: 9, nama_bahan: 'Tahu', satuan: 'kg' },
      { id_bahan: 10, nama_bahan: 'Minyak goreng', satuan: 'liter' }
    ],
    dapur_umum: [
      { id_sppg: 1, nama_sppg: 'SPPG Wonokromo 01', alamat_sppg: 'Jl. Wonokromo No. 12, Surabaya', no_telepon: '031-5551001' },
      { id_sppg: 2, nama_sppg: 'SPPG Rungkut 02', alamat_sppg: 'Jl. Rungkut Industri No. 5, Surabaya', no_telepon: '031-5551002' }
    ],
    detail_menu_bahan: [
      [1, 1, 0.1], [1, 2, 0.08], [1, 3, 0.05], [1, 4, 0.1], [1, 10, 0.01],
      [2, 1, 0.1], [2, 5, 1], [2, 6, 0.05], [2, 7, 1], [2, 10, 0.01],
      [3, 1, 0.1], [3, 8, 0.08], [3, 9, 0.04], [3, 10, 0.01]
    ].map(function (r) { return { id_paket: r[0], id_bahan: r[1], jumlah_bahan_per_porsi: r[2] }; }),
    paket_menu: [
      { id_paket: 1, nama_paket: 'Paket A - Ayam Goreng', keterangan: 'Nasi, ayam goreng, sayur bayam, pisang', status_aktif: 1 },
      { id_paket: 2, nama_paket: 'Paket B - Telur Balado', keterangan: 'Nasi, telur balado, tumis kangkung, jeruk', status_aktif: 1 },
      { id_paket: 3, nama_paket: 'Paket C - Ikan Kuah Kuning', keterangan: 'Nasi, ikan kuah kuning, tahu, semangka', status_aktif: 1 }
    ],
    pengiriman_harian: [
      [1, '2026-12-07', 1, 1, 1, 300, 300],
      [2, '2026-12-07', 1, 2, 1, 250, 248],
      [3, '2026-12-07', 2, 3, 2, 400, 400],
      [4, '2026-12-08', 1, 1, 2, 300, 295],
      [5, '2026-12-08', 2, 4, 3, 500, 500],
      [6, '2026-12-09', 1, 2, 3, 250, 250],
      [7, '2026-12-10', 1, 1, 1, 300, null],
      [8, '2026-12-10', 2, 3, 2, 400, null]
    ].map(function (r) {
      return { id_pengiriman: r[0], tanggal: r[1], id_sppg: r[2], id_sekolah: r[3], id_paket: r[4], porsi_terkirim: r[5], porsi_diterima: r[6] };
    }),
    riwayat_alergi: [
      { id_riwayat: 1, id_siswa: 1, nama_alergen: 'Kacang tanah', tanggal_dicatat: '2026-07-20', status_aktif: 1, catatan: 'Reaksi kulit ringan' },
      { id_riwayat: 2, id_siswa: 1, nama_alergen: 'Udang', tanggal_dicatat: '2026-09-05', status_aktif: 1, catatan: null },
      { id_riwayat: 3, id_siswa: 2, nama_alergen: 'Telur', tanggal_dicatat: '2026-07-22', status_aktif: 1, catatan: null },
      { id_riwayat: 4, id_siswa: 4, nama_alergen: 'Susu sapi', tanggal_dicatat: '2026-08-10', status_aktif: 0, catatan: 'Sudah tidak alergi menurut dokter' }
    ],
    sekolah_penerima: [
      { id_sekolah: 1, nama_sekolah: 'SDN Wonokromo 1', alamat_sekolah: 'Jl. Wonokromo Baru No. 3, Surabaya', jenjang: 'SD' },
      { id_sekolah: 2, nama_sekolah: 'SDN Jagir 2', alamat_sekolah: 'Jl. Jagir Wonokromo No. 8, Surabaya', jenjang: 'SD' },
      { id_sekolah: 3, nama_sekolah: 'SMPN 5 Surabaya', alamat_sekolah: 'Jl. Pemuda No. 22, Surabaya', jenjang: 'SMP' },
      { id_sekolah: 4, nama_sekolah: 'SMAN 9 Surabaya', alamat_sekolah: 'Jl. Jawa No. 15, Surabaya', jenjang: 'SMA' }
    ],
    siswa: [
      { id_siswa: 1, id_sekolah: 1, nama_siswa: 'Ahmad Fauzi', kelas: '4A' },
      { id_siswa: 2, id_sekolah: 1, nama_siswa: 'Siti Aisyah', kelas: '5B' },
      { id_siswa: 3, id_sekolah: 2, nama_siswa: 'Budi Santoso', kelas: '3A' },
      { id_siswa: 4, id_sekolah: 3, nama_siswa: 'Dewi Lestari', kelas: '8C' },
      { id_siswa: 5, id_sekolah: 4, nama_siswa: 'Rizky Pratama', kelas: '10A' }
    ]
  };

  // ===== Definisi tabel (sama seperti config.php) =====
  var TABLES = {
    dapur_umum: {
      label: 'Dapur Umum (SPPG)', pk: ['id_sppg'], auto: true,
      cols: {
        nama_sppg: { label: 'Nama SPPG', type: 'text', req: true },
        alamat_sppg: { label: 'Alamat', type: 'text', req: true },
        no_telepon: { label: 'No. Telepon', type: 'text' }
      }
    },
    sekolah_penerima: {
      label: 'Sekolah Penerima', pk: ['id_sekolah'], auto: true,
      cols: {
        nama_sekolah: { label: 'Nama Sekolah', type: 'text', req: true },
        alamat_sekolah: { label: 'Alamat', type: 'text', req: true },
        jenjang: { label: 'Jenjang', type: 'enum', req: true, opts: ['SD', 'SMP', 'SMA', 'SMK'] }
      }
    },
    siswa: {
      label: 'Siswa', pk: ['id_siswa'], auto: true,
      cols: {
        id_sekolah: { label: 'Sekolah', type: 'fk', req: true, ref: ['sekolah_penerima', 'id_sekolah', 'nama_sekolah'] },
        nama_siswa: { label: 'Nama Siswa', type: 'text', req: true },
        kelas: { label: 'Kelas', type: 'text', req: true }
      }
    },
    riwayat_alergi: {
      label: 'Riwayat Alergi', pk: ['id_riwayat'], auto: true,
      cols: {
        id_siswa: { label: 'Siswa', type: 'fk', req: true, ref: ['siswa', 'id_siswa', 'nama_siswa'], cascade: true },
        nama_alergen: { label: 'Alergen', type: 'text', req: true },
        tanggal_dicatat: { label: 'Tanggal Dicatat', type: 'date', req: true },
        status_aktif: { label: 'Status Aktif', type: 'bool' },
        catatan: { label: 'Catatan', type: 'text' }
      }
    },
    paket_menu: {
      label: 'Paket Menu', pk: ['id_paket'], auto: true,
      cols: {
        nama_paket: { label: 'Nama Paket', type: 'text', req: true },
        keterangan: { label: 'Keterangan', type: 'text' },
        status_aktif: { label: 'Status Aktif', type: 'bool' }
      }
    },
    bahan_baku: {
      label: 'Bahan Baku', pk: ['id_bahan'], auto: true,
      cols: {
        nama_bahan: { label: 'Nama Bahan', type: 'text', req: true },
        satuan: { label: 'Satuan', type: 'enum', req: true, opts: ['kg', 'liter', 'butir', 'buah'] }
      }
    },
    detail_menu_bahan: {
      label: 'Detail Menu & Bahan', pk: ['id_paket', 'id_bahan'], auto: false,
      cols: {
        id_paket: { label: 'Paket Menu', type: 'fk', req: true, ref: ['paket_menu', 'id_paket', 'nama_paket'], cascade: true },
        id_bahan: { label: 'Bahan Baku', type: 'fk', req: true, ref: ['bahan_baku', 'id_bahan', 'nama_bahan'] },
        jumlah_bahan_per_porsi: { label: 'Jumlah per Porsi', type: 'decimal', req: true }
      }
    },
    pengiriman_harian: {
      label: 'Pengiriman Harian', pk: ['id_pengiriman'], auto: true,
      cols: {
        tanggal: { label: 'Tanggal', type: 'date', req: true },
        id_sppg: { label: 'Dapur Umum', type: 'fk', req: true, ref: ['dapur_umum', 'id_sppg', 'nama_sppg'] },
        id_sekolah: { label: 'Sekolah', type: 'fk', req: true, ref: ['sekolah_penerima', 'id_sekolah', 'nama_sekolah'] },
        id_paket: { label: 'Paket Menu', type: 'fk', req: true, ref: ['paket_menu', 'id_paket', 'nama_paket'] },
        porsi_terkirim: { label: 'Porsi Terkirim', type: 'number', req: true },
        porsi_diterima: { label: 'Porsi Diterima', type: 'number', null_text: 'Belum dicatat' }
      }
    }
  };

  // ===== Penyimpanan =====
  var db = loadDb();
  var flash = '';

  function clone(o) { return JSON.parse(JSON.stringify(o)); }
  function loadDb() {
    try {
      var s = localStorage.getItem(DB_KEY);
      if (s) return JSON.parse(s);
    } catch (e) {}
    return clone(SEED);
  }
  function saveDb() {
    try { localStorage.setItem(DB_KEY, JSON.stringify(db)); } catch (e) {}
  }
  function resetDb() {
    db = clone(SEED);
    saveDb();
  }
  function getUser() {
    try { return JSON.parse(sessionStorage.getItem(USER_KEY)); } catch (e) { return null; }
  }

  // ===== Util =====
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function nf(n, d) {
    return Number(n).toLocaleString('id-ID', { minimumFractionDigits: d || 0, maximumFractionDigits: d || 0 });
  }
  function fmtTgl(s) {
    var p = String(s).split('-');
    return p.length === 3 ? p[2] + '-' + p[1] + '-' + p[0] : s;
  }
  function validDate(s) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(s)) return false;
    var d = new Date(s + 'T00:00:00Z');
    return !isNaN(d) && d.toISOString().slice(0, 10) === s;
  }
  function byId(t, id) {
    var T = TABLES[t];
    return db[t].find(function (r) { return String(r[T.pk[0]]) === String(id); });
  }
  function fkLabel(def, val) {
    var r = db[def.ref[0]].find(function (x) { return String(x[def.ref[1]]) === String(val); });
    return r ? r[def.ref[2]] : '';
  }
  function rowKey(T, r) { return T.pk.map(function (p) { return r[p]; }).join('~'); }
  function findByKey(t, key) {
    var T = TABLES[t];
    return db[t].find(function (r) { return rowKey(T, r) === key; });
  }
  function nextId(t) {
    var pk = TABLES[t].pk[0];
    return db[t].reduce(function (m, r) { return Math.max(m, r[pk]); }, 0) + 1;
  }
  function sortRows(t, rows) {
    var T = TABLES[t];
    var out = rows.slice();
    if (t === 'pengiriman_harian') {
      out.sort(function (a, b) { return a.tanggal < b.tanggal ? 1 : a.tanggal > b.tanggal ? -1 : b.id_pengiriman - a.id_pengiriman; });
    } else {
      out.sort(function (a, b) {
        for (var i = 0; i < T.pk.length; i++) {
          var d = a[T.pk[i]] - b[T.pk[i]];
          if (d) return d;
        }
        return 0;
      });
    }
    return out;
  }

  // ===== Layout =====
  function layout(title, active, inner) {
    var u = getUser() || {};
    document.title = title + ' - Portal SI-MBG';
    document.body.className = '';
    var nav = '<a href="#/"' + (active === '' ? ' class="on"' : '') + '>Dashboard Monitoring</a>' +
      '<div class="grp">Master &amp; Operasional</div>';
    Object.keys(TABLES).forEach(function (k) {
      nav += '<a href="#/t/' + k + '"' + (active === k ? ' class="on"' : '') + '>' + esc(TABLES[k].label) + '</a>';
    });
    return '<div class="wrap"><aside>' +
      '<div class="brand"><span class="tag">BGN &bull; RI</span><h1>SI-MBG</h1><p class="sub">Makan Bergizi Gratis</p></div>' +
      '<nav>' + nav + '</nav>' +
      '<button class="btn ghost sm reset" data-act="reset" type="button">Reset Data Demo</button>' +
      '</aside><div class="content"><header class="topbar">' +
      '<div><b>Sistem Informasi Pemantauan Makan Bergizi Gratis</b></div>' +
      '<div class="userbox"><span class="role-pill">' + esc(u.role) + '</span>' +
      '<button class="logout-btn" data-act="logout" type="button">Keluar</button></div>' +
      '</header><main>' + inner + '</main></div></div>';
  }
  function render(html) { document.getElementById('app').innerHTML = html; }

  // ===== Halaman Login =====
  function viewLogin(err) {
    document.title = 'Login Command Center - SI MBG';
    document.body.className = 'login-page';
    render(
      '<div class="box"><div class="top"><div class="badge-instansi">COMMAND CENTER SYSTEM</div>' +
      '<h1>SI-MBG NASIONAL</h1><p>Sistem Monitoring Makan Bergizi Gratis</p></div>' +
      '<form data-form="login">' +
      (err ? '<div class="alert err">' + esc(err) + '</div>' : '') +
      '<label>Otoritas / Peran<select name="role">' +
      '<option value="Admin Pusat BGN">Admin Pusat (BGN)</option>' +
      '<option value="Koordinator SPPG">Koordinator Dapur (SPPG)</option>' +
      '<option value="Operator Sekolah">Operator Sekolah Penerima</option></select></label>' +
      '<label>ID Pengguna<input type="text" name="username" value="admin" required autofocus></label>' +
      '<label>Kode Sandi<input type="password" name="password" value="123" required></label>' +
      '<button class="btn" type="submit">Otorisasi Masuk</button>' +
      '<div class="hint">Akses Demo: ID <b>admin</b> &bull; Sandi <b>123</b></div></form></div>'
    );
  }

  // ===== Dashboard =====
  function viewDash(params) {
    var dates = db.pengiriman_harian.map(function (r) { return r.tanggal; }).sort();
    var maxDate = dates.length ? dates[dates.length - 1] : new Date().toISOString().slice(0, 10);
    var tgl = params.get('tgl') || '';
    if (!validDate(tgl)) tgl = maxDate;

    var rows = db.pengiriman_harian.filter(function (r) { return r.tanggal === tgl; });
    var kirim = 0, terima = 0, belum = 0;
    rows.forEach(function (r) {
      kirim += r.porsi_terkirim;
      if (r.porsi_diterima == null) belum++; else terima += r.porsi_diterima;
    });

    var kiriman = rows.map(function (r) {
      return {
        r: r,
        sekolah: (byId('sekolah_penerima', r.id_sekolah) || {}).nama_sekolah || '',
        dapur: (byId('dapur_umum', r.id_sppg) || {}).nama_sppg || '',
        paket: (byId('paket_menu', r.id_paket) || {}).nama_paket || ''
      };
    }).sort(function (a, b) { return a.sekolah.localeCompare(b.sekolah); });

    var sudah = {};
    rows.forEach(function (r) { sudah[r.id_sekolah] = true; });
    var belumKirim = db.sekolah_penerima.filter(function (s) { return !sudah[s.id_sekolah]; })
      .sort(function (a, b) { return a.nama_sekolah.localeCompare(b.nama_sekolah); });

    var bhn = {};
    rows.forEach(function (p) {
      db.detail_menu_bahan.filter(function (d) { return d.id_paket === p.id_paket; }).forEach(function (d) {
        bhn[d.id_bahan] = (bhn[d.id_bahan] || 0) + d.jumlah_bahan_per_porsi * p.porsi_terkirim;
      });
    });
    var bahan = Object.keys(bhn).map(function (id) {
      var b = byId('bahan_baku', id) || {};
      return { nama: b.nama_bahan || '', satuan: b.satuan || '', total: bhn[id] };
    }).sort(function (a, b) { return a.nama.localeCompare(b.nama); });

    var alMap = {};
    db.riwayat_alergi.filter(function (a) { return a.status_aktif; }).forEach(function (a) {
      (alMap[a.id_siswa] = alMap[a.id_siswa] || []).push(a.nama_alergen);
    });
    var alergi = Object.keys(alMap).map(function (id) {
      var s = byId('siswa', id) || {};
      var sp = byId('sekolah_penerima', s.id_sekolah) || {};
      return { siswa: s.nama_siswa || '', kelas: s.kelas || '', sekolah: sp.nama_sekolah || '', alergen: alMap[id].join(', ') };
    }).sort(function (a, b) { return a.sekolah.localeCompare(b.sekolah) || a.siswa.localeCompare(b.siswa); });

    var h = '<h2>Dashboard</h2>';
    if (flash) { h += '<div class="alert ok">' + esc(flash) + '</div>'; flash = ''; }
    h += '<div class="cards">';
    Object.keys(TABLES).forEach(function (k) {
      h += '<a class="stat" href="#/t/' + k + '"><b>' + db[k].length + '</b><span>' + esc(TABLES[k].label) + '</span></a>';
    });
    h += '</div>';
    h += '<form class="bar" data-form="tgl"><label class="inline">Tanggal laporan ' +
      '<input type="date" name="tgl" value="' + esc(tgl) + '"></label>' +
      '<button class="btn" type="submit">Tampilkan</button></form>';
    h += '<div class="cards">' +
      '<div class="stat"><b>' + rows.length + '</b><span>Pengiriman</span></div>' +
      '<div class="stat"><b>' + nf(kirim) + '</b><span>Porsi terkirim</span></div>' +
      '<div class="stat"><b>' + nf(terima) + '</b><span>Porsi diterima</span></div>' +
      '<div class="stat ' + (belum > 0 ? 'warn' : '') + '"><b>' + belum + '</b><span>Belum dikonfirmasi</span></div></div>';

    h += '<div class="card tbl"><h3>Pengiriman tanggal ' + esc(fmtTgl(tgl)) + '</h3><table><thead><tr>' +
      '<th>Sekolah</th><th>Dapur</th><th>Paket</th><th>Terkirim</th><th>Diterima</th><th>Status</th></tr></thead><tbody>';
    if (!kiriman.length) h += '<tr><td colspan="6" class="empty">Tidak ada pengiriman pada tanggal ini.</td></tr>';
    kiriman.forEach(function (k) {
      var r = k.r, st;
      if (r.porsi_diterima == null) st = '<span class="badge w">Belum dikonfirmasi</span>';
      else if (r.porsi_terkirim > r.porsi_diterima) st = '<span class="badge x">Kurang ' + (r.porsi_terkirim - r.porsi_diterima) + ' porsi</span>';
      else st = '<span class="badge g">Sesuai</span>';
      h += '<tr><td>' + esc(k.sekolah) + '</td><td>' + esc(k.dapur) + '</td><td>' + esc(k.paket) + '</td><td>' +
        r.porsi_terkirim + '</td><td>' + (r.porsi_diterima == null ? '&mdash;' : r.porsi_diterima) + '</td><td>' + st + '</td></tr>';
    });
    h += '</tbody></table></div>';

    h += '<div class="two"><div class="card tbl"><h3>Kebutuhan bahan baku</h3><table><thead><tr><th>Bahan</th><th>Total</th><th>Satuan</th></tr></thead><tbody>';
    if (!bahan.length) h += '<tr><td colspan="3" class="empty">Tidak ada data.</td></tr>';
    bahan.forEach(function (b) { h += '<tr><td>' + esc(b.nama) + '</td><td>' + nf(b.total, 2) + '</td><td>' + esc(b.satuan) + '</td></tr>'; });
    h += '</tbody></table></div>';
    h += '<div class="card tbl"><h3>Sekolah belum dikirimi</h3><table><thead><tr><th>Sekolah</th><th>Jenjang</th></tr></thead><tbody>';
    if (!belumKirim.length) h += '<tr><td colspan="2" class="empty">Semua sekolah sudah dikirimi.</td></tr>';
    belumKirim.forEach(function (s) { h += '<tr><td>' + esc(s.nama_sekolah) + '</td><td>' + esc(s.jenjang) + '</td></tr>'; });
    h += '</tbody></table></div></div>';

    h += '<div class="card tbl"><h3>Siswa dengan alergi aktif</h3><table><thead><tr><th>Siswa</th><th>Kelas</th><th>Sekolah</th><th>Alergen</th></tr></thead><tbody>';
    if (!alergi.length) h += '<tr><td colspan="4" class="empty">Tidak ada alergi aktif.</td></tr>';
    alergi.forEach(function (a) {
      h += '<tr><td>' + esc(a.siswa) + '</td><td>' + esc(a.kelas) + '</td><td>' + esc(a.sekolah) + '</td><td>' + esc(a.alergen) + '</td></tr>';
    });
    h += '</tbody></table></div>';
    h += '<div class="footnote">Data demo tersimpan di browser Anda (localStorage).</div>';

    render(layout('Dashboard', '', h));
  }

  // ===== Daftar data =====
  function viewList(t, errors) {
    var T = TABLES[t];
    var h = '<h2>' + esc(T.label) + '</h2>';
    if (flash) { h += '<div class="alert ok">' + esc(flash) + '</div>'; flash = ''; }
    (errors || []).forEach(function (m) { h += '<div class="alert err">' + esc(m) + '</div>'; });
    h += '<div class="bar"><input id="cari" type="search" placeholder="Cari di tabel...">' +
      '<a class="btn" href="#/t/' + t + '/add">+ Tambah</a></div>';
    h += '<div class="card tbl"><table id="tbl"><thead><tr>';
    if (T.auto) h += '<th>' + esc(T.pk[0].toUpperCase()) + '</th>';
    Object.keys(T.cols).forEach(function (c) { h += '<th>' + esc(T.cols[c].label) + '</th>'; });
    h += '<th class="aksi">Aksi</th></tr></thead><tbody>';
    var rows = sortRows(t, db[t]);
    if (!rows.length) h += '<tr><td colspan="' + (Object.keys(T.cols).length + 2) + '" class="empty">Belum ada data.</td></tr>';
    rows.forEach(function (r) {
      h += '<tr>';
      if (T.auto) h += '<td>' + esc(r[T.pk[0]]) + '</td>';
      Object.keys(T.cols).forEach(function (c) {
        var d = T.cols[c], v = r[c], out;
        if (d.type === 'fk') out = esc(fkLabel(d, v));
        else if (d.type === 'bool') out = v ? '<span class="badge g">Aktif</span>' : '<span class="badge x">Nonaktif</span>';
        else if (v === null || v === undefined || v === '') out = d.null_text ? '<span class="badge w">' + esc(d.null_text) + '</span>' : '&mdash;';
        else out = esc(v);
        h += '<td>' + out + '</td>';
      });
      var key = encodeURIComponent(rowKey(T, r));
      h += '<td class="aksi"><a href="#/t/' + t + '/edit/' + key + '">Edit</a>' +
        '<button class="link danger" type="button" data-act="delete" data-t="' + t + '" data-key="' + esc(rowKey(T, r)) + '">Hapus</button></td></tr>';
    });
    h += '</tbody></table></div>';
    render(layout(T.label, t, h));
    var cari = document.getElementById('cari');
    if (cari) cari.addEventListener('input', function () {
      var q = cari.value.toLowerCase();
      document.querySelectorAll('#tbl tbody tr').forEach(function (tr) {
        tr.style.display = tr.textContent.toLowerCase().indexOf(q) > -1 ? '' : 'none';
      });
    });
  }

  // ===== Form tambah / edit =====
  function viewForm(t, mode, key, preset, errors) {
    var T = TABLES[t];
    var existing = null;
    if (mode === 'edit') {
      existing = findByKey(t, key);
      if (!existing) { location.hash = '#/t/' + t; return; }
    }
    var row = preset || existing || {};
    var fresh = !preset && !existing;
    var h = '<h2>' + esc(T.label) + '</h2>';
    (errors || []).forEach(function (m) { h += '<div class="alert err">' + esc(m) + '</div>'; });
    h += '<div class="card"><h3>' + (mode === 'edit' ? 'Edit' : 'Tambah') + ' data</h3>' +
      '<form data-form="save" data-t="' + t + '" data-mode="' + mode + '" data-key="' + esc(key || '') + '">';
    Object.keys(T.cols).forEach(function (c) {
      var d = T.cols[c];
      var locked = mode === 'edit' && !T.auto && T.pk.indexOf(c) > -1;
      var val = row[c] != null ? row[c] : ((fresh && d.type === 'bool') ? 1 : '');
      h += '<label>' + esc(d.label) + (d.req ? ' <span class="req">*</span>' : '');
      if (d.type === 'fk') {
        var opts = db[d.ref[0]].map(function (o) { return [o[d.ref[1]], o[d.ref[2]]]; })
          .sort(function (a, b) { return String(a[1]).localeCompare(String(b[1])); });
        h += selectHtml(c, opts, val, d.req, locked);
      } else if (d.type === 'enum') {
        h += selectHtml(c, d.opts.map(function (o) { return [o, o]; }), val, d.req, false);
      } else if (d.type === 'bool') {
        h += '<span class="chk"><input type="checkbox" name="' + esc(c) + '" value="1"' + (val ? ' checked' : '') + '> Aktif</span>';
      } else if (d.type === 'number') {
        h += '<input type="number" min="0" step="1" name="' + esc(c) + '" value="' + esc(val) + '">';
      } else if (d.type === 'decimal') {
        h += '<input type="number" min="0" step="0.0001" name="' + esc(c) + '" value="' + esc(val) + '">';
      } else if (d.type === 'date') {
        h += '<input type="date" name="' + esc(c) + '" value="' + esc(val) + '">';
      } else {
        h += '<input type="text" name="' + esc(c) + '" value="' + esc(val) + '">';
      }
      h += '</label>';
    });
    h += '<div class="actions"><button class="btn" type="submit">Simpan</button> ' +
      '<a class="btn ghost" href="#/t/' + t + '">Batal</a></div></form></div>';
    render(layout(T.label, t, h));
  }
  function selectHtml(name, opts, val, req, disabled) {
    var h = '<select' + (disabled ? ' disabled' : ' name="' + esc(name) + '"') + (req && !disabled ? ' required' : '') + '>' +
      '<option value="">-- pilih --</option>';
    opts.forEach(function (o) {
      h += '<option value="' + esc(o[0]) + '"' + (String(o[0]) === String(val) ? ' selected' : '') + '>' + esc(o[1]) + '</option>';
    });
    return h + '</select>';
  }

  // ===== Simpan / hapus =====
  function saveForm(form) {
    var t = form.dataset.t, mode = form.dataset.mode, key = form.dataset.key;
    var T = TABLES[t], fd = new FormData(form);
    var errors = [], d = {}, raws = {};
    var existing = mode === 'edit' ? findByKey(t, key) : null;

    Object.keys(T.cols).forEach(function (c) {
      var def = T.cols[c];
      if (mode === 'edit' && !T.auto && T.pk.indexOf(c) > -1) { d[c] = existing[c]; raws[c] = existing[c]; return; }
      if (def.type === 'bool') { d[c] = fd.has(c) ? 1 : 0; raws[c] = d[c]; return; }
      var raw = String(fd.get(c) == null ? '' : fd.get(c)).trim();
      raws[c] = raw;
      if (raw === '') {
        if (def.req) errors.push(def.label + ' wajib diisi.');
        d[c] = null; return;
      }
      switch (def.type) {
        case 'number': case 'fk':
          if (!/^\d+$/.test(raw)) errors.push(def.label + ' harus berupa angka bulat.');
          d[c] = parseInt(raw, 10); break;
        case 'decimal':
          if (isNaN(Number(raw)) || Number(raw) <= 0) errors.push(def.label + ' harus angka lebih dari 0.');
          d[c] = Number(raw); break;
        case 'date':
          if (!validDate(raw)) errors.push(def.label + ' tidak valid.');
          d[c] = raw; break;
        case 'enum':
          if (def.opts.indexOf(raw) < 0) errors.push(def.label + ' tidak valid.');
          d[c] = raw; break;
        default: d[c] = raw;
      }
    });

    if (!errors.length) {
      // relasi (foreign key)
      Object.keys(T.cols).forEach(function (c) {
        var def = T.cols[c];
        if (def.type === 'fk' && d[c] != null && !db[def.ref[0]].some(function (r) { return r[def.ref[1]] === d[c]; }))
          errors.push('Relasi tidak valid: data induk tidak ditemukan.');
      });
      // aturan tabel
      if (t === 'pengiriman_harian') {
        if (d.porsi_terkirim <= 0) errors.push('Nilai melanggar aturan tabel (porsi terkirim harus lebih dari 0).');
        if (d.porsi_diterima != null && d.porsi_diterima > d.porsi_terkirim) errors.push('Nilai melanggar aturan tabel (porsi diterima tidak boleh melebihi porsi terkirim).');
        var dup = db[t].some(function (r) {
          return r.tanggal === d.tanggal && r.id_sekolah === d.id_sekolah && r.id_paket === d.id_paket &&
            (!existing || r.id_pengiriman !== existing.id_pengiriman);
        });
        if (dup) errors.push('Data sudah ada (kunci duplikat).');
      }
      if (!T.auto && mode === 'add') {
        var dupPk = db[t].some(function (r) { return T.pk.every(function (p) { return r[p] === d[p]; }); });
        if (dupPk) errors.push('Data sudah ada (kunci duplikat).');
      }
    }

    if (errors.length) { viewForm(t, mode, key, raws, errors); return; }

    if (mode === 'edit') {
      Object.keys(d).forEach(function (c) { existing[c] = d[c]; });
    } else {
      var rec = {};
      if (T.auto) rec[T.pk[0]] = nextId(t);
      Object.keys(d).forEach(function (c) { rec[c] = d[c]; });
      db[t].push(rec);
    }
    saveDb();
    flash = 'Data berhasil disimpan.';
    location.hash = '#/t/' + t;
  }

  function deleteRow(t, key) {
    var T = TABLES[t];
    var row = findByKey(t, key);
    if (!row) return;
    // cek relasi yang masih memakai data ini (RESTRICT), kecuali yang CASCADE
    var blocked = false;
    Object.keys(TABLES).forEach(function (x) {
      Object.keys(TABLES[x].cols).forEach(function (c) {
        var def = TABLES[x].cols[c];
        if (def.type === 'fk' && def.ref[0] === t && !def.cascade) {
          if (db[x].some(function (r) { return r[c] === row[def.ref[1]]; })) blocked = true;
        }
      });
    });
    if (blocked) { viewList(t, ['Data tidak bisa dihapus/diubah karena masih dipakai tabel lain.']); return; }
    // CASCADE
    Object.keys(TABLES).forEach(function (x) {
      Object.keys(TABLES[x].cols).forEach(function (c) {
        var def = TABLES[x].cols[c];
        if (def.type === 'fk' && def.ref[0] === t && def.cascade) {
          db[x] = db[x].filter(function (r) { return r[c] !== row[def.ref[1]]; });
        }
      });
    });
    db[t] = db[t].filter(function (r) { return r !== row && rowKey(T, r) !== key; });
    saveDb();
    flash = 'Data berhasil dihapus.';
    viewList(t);
  }

  // ===== Router =====
  function route() {
    var h = (location.hash || '').replace(/^#/, '') || '/';
    var qi = h.indexOf('?');
    var path = qi > -1 ? h.slice(0, qi) : h;
    var qs = qi > -1 ? h.slice(qi + 1) : '';
    var user = getUser();
    if (!user && path !== '/login') { location.hash = '#/login'; return; }
    if (user && path === '/login') { location.hash = '#/'; return; }
    if (path === '/login') { viewLogin(); return; }
    var parts = path.split('/').filter(Boolean);
    if (!parts.length) { viewDash(new URLSearchParams(qs)); return; }
    if (parts[0] === 't' && TABLES[parts[1]]) {
      var t = parts[1];
      if (!parts[2]) { viewList(t); return; }
      if (parts[2] === 'add') { viewForm(t, 'add', ''); return; }
      if (parts[2] === 'edit' && parts[3]) { viewForm(t, 'edit', decodeURIComponent(parts[3])); return; }
    }
    location.hash = '#/';
  }

  // ===== Event =====
  document.addEventListener('click', function (e) {
    var el = e.target.closest('[data-act]');
    if (!el) return;
    var act = el.dataset.act;
    if (act === 'logout') {
      if (confirm('Keluar dari sistem?')) {
        try { sessionStorage.removeItem(USER_KEY); } catch (x) {}
        location.hash = '#/login';
        route();
      }
    } else if (act === 'delete') {
      if (confirm('Hapus data ini?')) deleteRow(el.dataset.t, el.dataset.key);
    } else if (act === 'reset') {
      if (confirm('Kembalikan semua data ke data demo awal?')) {
        resetDb();
        flash = 'Data demo berhasil dikembalikan.';
        location.hash = '#/';
        route();
      }
    }
  });

  document.addEventListener('submit', function (e) {
    var form = e.target.closest('form[data-form]');
    if (!form) return;
    e.preventDefault();
    var type = form.dataset.form;
    if (type === 'login') {
      var fd = new FormData(form);
      if (String(fd.get('username')).trim() === 'admin' && String(fd.get('password')).trim() === '123') {
        try { sessionStorage.setItem(USER_KEY, JSON.stringify({ nama: 'Administrator Sistem', role: fd.get('role') })); } catch (x) {}
        location.hash = '#/';
        route();
      } else {
        viewLogin('AKSES DITOLAK: Username atau sandi salah! (Demo: admin / 123)');
      }
    } else if (type === 'tgl') {
      location.hash = '#/?tgl=' + encodeURIComponent(new FormData(form).get('tgl'));
    } else if (type === 'save') {
      saveForm(form);
    }
  });

  window.addEventListener('hashchange', route);
  route();
})();
