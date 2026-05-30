/**
 * Data Struktur Statis Arsitektur OKR Kabinet Lentera Cipta 2026
 * Sumber Struktur Data Utama: Dokumen Perencanaan Lentera OKR Tracker v2.0
 */
export const DIVISIONS = {
  presdir: {
    icon: '👑', name: 'Presdir', label: 'President Director', dept: 'Pimpinan Inti', color: '#4361ee',
    profile: { name: 'Rafa Azlan', role: 'President Director', major: 'Informatika / 2024', func: 'Kepemimpinan & arah strategis organisasi', emoji: '👑' },
    objectives: [
      { id: 'O1', title: 'Memimpin organisasi secara efektif dan bertanggung jawab menuju kondisi ideal GDO 2026', krs: [
        { id: 'KR1', desc: 'Terlaksananya sosialisasi visi-misi & SOP kepada seluruh BPH pada fase pertama 100 hari kerja', baseline: 'Belum terlaksana', target: '100% selesai Fase 1', owner: 'Presdir', type: 'Sustain', initiative: 'Rapat perdana BPH + penerbitan SOP resmi', risk: 'Agenda bentrok → Jadwalkan H-7 & kirim undangan formal' },
        { id: 'KR2', desc: 'Minimal 90% program kerja kabinet berjalan sesuai timeline RKD yang telah ditetapkan', baseline: '0% program kerja berjalan', target: '>=90% on schedule', owner: 'Presdir', type: 'Sustain', initiative: 'Dashboard monitoring proker bulanan', risk: 'Proker molor UTS/UAS → Buffer 2 minggu di timeline RKD' },
        { id: 'KR3', desc: 'Skor rata-rata KPI kabinet dari hasil audit Terasi 1 & 2 mencapai minimal 0.7', baseline: 'Belum ada baseline', target: 'Rata-rata score >= 0.7', owner: 'Presdir', type: 'Growth', initiative: 'Template OKR ini + sesi Terasi', risk: 'Divisi tidak mengisi OKR → Reminder mingguan via VPresdir' }
      ]},
      { id: 'O2', title: "Membangun komunikasi eksternal & kemitraan strategis yang memperkuat eksistensi UKM R'nB", krs: [
        { id: 'KR1', desc: 'Terjalinnya minimal 3 MoU/kerjasama baru dengan institusi/komunitas eksternal selama 2026', baseline: 'MoU aktif: data Dept. Networking', target: '+3 MoU baru', owner: 'Presdir', type: 'Growth', initiative: "Bersama Dir. Networking & Div. PR", risk: 'Respon lambat → Buka komunikasi paralel 5-6 instansi sekaligus' },
        { id: 'KR2', desc: "Presdir mewakili R'nB di minimal 2 forum/event universitas tingkat rektorat atau eksternal kampus", baseline: '0 forum dihadiri', target: '>=2 forum dihadiri', owner: 'Presdir', type: 'Growth', initiative: 'Koordinasi dengan Dir. Networking', risk: 'Undangan mendadak → Pantau kalender rektorat aktif setiap bulan' }
      ]},
      { id: 'O3', title: 'Menjamin akuntabilitas keuangan dan tata kelola administrasi yang transparan', krs: [
        { id: 'KR1', desc: 'Laporan keuangan bulanan tersedia dan dapat diakses seluruh pengurus, published tepat waktu setiap bulan', baseline: 'Laporan tidak rutin', target: '12 laporan tepat waktu', owner: 'Presdir / Div. Admin', type: 'Sustain', initiative: 'SOP keuangan + platform digital', risk: 'Bendahara tidak update → SOP deadline wajib tgl 5 tiap bulan' },
        { id: 'KR2', desc: 'Saldo akhir periode kepengurusan dalam kondisi surplus (pendapatan > pengeluaran)', baseline: 'Saldo awal: isi nominal', target: 'Surplus >= 0', owner: 'Presdir / Div. Admin', type: 'Growth', initiative: 'Business Enterprise + dana kemahasiswaan', risk: 'Pengeluaran tak terduga → Dana darurat minimal 10% dari total RAPBO' }
      ]}
    ]
  },
  vpresdir: {
    icon: '📋', name: 'VPresdir', label: 'Vice President Director', dept: 'Pimpinan Inti', color: '#7048e8',
    profile: { name: 'Fajrul Fatwa Hidayat', role: 'Vice President Director', major: 'Teknik Geodesi / 2024', func: 'Koordinasi internal, monitoring, evaluasi seluruh divisi', emoji: '📋' },
    objectives: [
      { id: 'O1', title: 'Memastikan seluruh divisi berjalan efektif, terkoordinasi, dan on track sepanjang periode', krs: [
        { id: 'KR1', desc: '100% divisi menyerahkan laporan progres OKR bulanan tepat waktu (paling lambat tgl 5 bulan berikutnya)', baseline: '0% divisi lapor rutin', target: '100% lapor tepat waktu', owner: 'VPresdir', type: 'Sustain', initiative: 'Reminder + template laporan standar', risk: 'Divisi sibuk → Kirim reminder H-3 & H-1 otomatis' },
        { id: 'KR2', desc: 'Sesi monitoring evaluasi cross-divisi (Terasi) terlaksana minimal 2 kali per periode', baseline: 'Belum ada sesi Terasi', target: '2 sesi Terasi terlaksana', owner: 'VPresdir', type: 'Sustain', initiative: 'Jadwal Terasi di kalender kabinet', risk: 'Peserta tidak hadir → Wajibkan hadir via pakta + rekam sesi' },
        { id: 'KR3', desc: 'Minimal 80% action items dari sesi Terasi ditindaklanjuti dalam 2 minggu setelah sesi', baseline: 'Belum ada data', target: '>=80% action items resolved', owner: 'VPresdir', type: 'Growth', initiative: 'Tracking action items via Notion/GSheet', risk: 'Action items tidak ada PIC → Setiap AI wajib ada nama & deadline' }
      ]},
      { id: 'O2', title: 'Menjaga soliditas internal dan kesejahteraan (well-being) seluruh pengurus', krs: [
        { id: 'KR1', desc: 'Tingkat retensi pengurus minimal 85% hingga akhir periode', baseline: 'Tingkat resign periode lalu: isi data', target: '>=85% pengurus aktif sampai akhir', owner: 'VPresdir', type: 'Sustain', initiative: 'Monitoring beban kerja + komunikasi rutin', risk: 'Overload kuliah → Deteksi dini via survei beban kerja bulanan' },
        { id: 'KR2', desc: 'Prinsip Golden Hours (koordinasi jam 08.00-21.00 WIB) dipatuhi >=95% dari seluruh koordinasi resmi', baseline: 'Belum ada aturan formal', target: '>=95% koordinasi dalam golden hours', owner: 'VPresdir', type: 'Sustain', initiative: 'Sosialisasi SOP + komitmen di awal periode', risk: 'Urgensi mendadak malam hari → Protokol darurat maksimal 22.00 WIB' },
        { id: 'KR3', desc: 'Kepuasan pengurus terhadap iklim organisasi (survei anonim mid-periode) minimal 3.5/5.0', baseline: 'Belum ada survei', target: '>=3.5/5.0', owner: 'VPresdir', type: 'Growth', initiative: 'Survei Google Form anonim + tindak lanjut', risk: 'Responden tidak jujur → Pastikan anonimitas penuh' }
      ]},
      { id: 'O3', title: 'Mengawal implementasi RE-ACT sebagai engine utama pengembangan kompetensi anggota', krs: [
        { id: 'KR1', desc: 'RE-ACT terlaksana secara rutin minimal 40 sesi dalam setahun (rata-rata 1 sesi/minggu aktif)', baseline: '0 sesi (program baru)', target: '>=40 sesi RE-ACT', owner: 'VPresdir', type: 'Growth', initiative: 'Koordinasi Div. Edu + Div. IP', risk: 'Fasilitator tidak ada → Siapkan bank topik + jadwal fasilitator rotasi' },
        { id: 'KR2', desc: 'Rata-rata kehadiran anggota aktif di sesi RE-ACT minimal 70% per sesi', baseline: 'Belum ada data', target: '>=70% rata-rata kehadiran', owner: 'VPresdir', type: 'Growth', initiative: 'Absensi digital + incentive kehadiran', risk: 'Anggota jenuh → Variasikan format sesi (workshop, diskusi, pitch)' }
      ]},
      { id: 'O4', title: 'Mengawal pencapaian seluruh OKR divisi agar skor akhir periode >=0.7', krs: [
        { id: 'KR1', desc: 'Seluruh 9 divisi/jabatan memiliki OKR terdokumentasi dan di-review minimal setiap bulan', baseline: '0 divisi punya OKR formal', target: '9/9 divisi OKR aktif', owner: 'VPresdir', type: 'Sustain', initiative: 'Template OKR ini + onboarding divisi', risk: 'Manajer tidak paham OKR → Sesi pelatihan OKR di awal periode' },
        { id: 'KR2', desc: 'Rata-rata skor OKR akhir seluruh divisi minimal 0.65 di akhir periode kepengurusan', baseline: 'Belum ada baseline', target: 'Rata-rata score >= 0.65', owner: 'VPresdir', type: 'Growth', initiative: 'Review berkala + coaching kepala divisi', risk: 'Divisi under-perform → Early warning system via Rekap OKR bulanan' }
      ]}
    ]
  },
  dirhrd: {
    icon: '👥', name: 'Dir-HRD', label: 'Director HRD', dept: 'HRD Department', color: '#16a34a',
    profile: { name: 'Salma Mustika', role: 'Director HRD', major: 'Psikologi / 2024', func: 'Pengembangan SDM, kaderisasi, akreditasi anggota', emoji: '👥' },
    objectives: [
      { id: 'O1', title: 'Membangun sistem kaderisasi yang komprehensif, terstandarisasi, dan menghasilkan kader berdaya saing', krs: [
        { id: 'KR1', desc: 'Kurikulum kaderisasi (Basic-Middle-Expert) beserta IKK selesai disusun dan disahkan di Fase 1', baseline: 'Belum ada kurikulum formal', target: '100% tersusun', owner: 'Dir. HRD', type: 'Sustain', initiative: 'Workshop kurikulum + benchmark', risk: 'Tidak sesuai kebutuhan → Libatkan alumni' },
        { id: 'KR2', desc: 'Minimal 75% anggota aktif berhasil meningkat minimal 1 level kaderisasi di akhir periode', baseline: 'Level kader: baseline isi data', target: '>=75% naik level', owner: 'Dir. HRD', type: 'Growth', initiative: 'RE-ACT + Intensive Class + mentoring', risk: 'Anggota tidak aktif → Sistem reward kenaikan level' },
        { id: 'KR3', desc: 'Pelaksanaan RE-ACT dengan rata-rata kehadiran >=70% sepanjang 2026', baseline: '0 sesi terlaksana', target: '>=40 sesi, rata-rata >=70%', owner: 'Dir. HRD + Div. Edu', type: 'Sustain', initiative: 'Jadwal RE-ACT di kalender kabinet', risk: 'Jadwal bentrok → Survei jadwal sebelum penetapan' }
      ]},
      { id: 'O2', title: 'Meningkatkan partisipasi dan prestasi anggota dalam kompetisi ilmiah/bisnis nasional', krs: [
        { id: 'KR1', desc: 'Tingkat partisipasi anggota dalam kompetisi nasional minimal 40% dari total anggota aktif', baseline: 'Partisipasi kompetisi: isi data', target: '>=40% anggota ikut kompetisi', owner: 'Dir. HRD', type: 'Growth', initiative: 'Sosialisasi kompetisi + coaching proposal', risk: 'Kurang informasi → Kalinfo rutin + Find Partner program' },
        { id: 'KR2', desc: "Minimal 5 tim/individu dari R'nB lolos seleksi/mendapat pendanaan dalam kompetisi nasional", baseline: '0 tim lolos (baseline baru)', target: '>=5 tim/individu lolos', owner: 'Dir. HRD', type: 'Growth', initiative: 'Intensive Class + mentoring dari alumni', risk: 'Kualitas proposal rendah → Review berlapis sebelum submit' },
        { id: 'KR3', desc: 'Program Sobat Prestatif terlaksana rutin tiap bulan (12 sesi sepanjang 2026)', baseline: '0 sesi terlaksana', target: '12 sesi Sobat Prestatif', owner: 'Dir. HRD', type: 'Sustain', initiative: 'Kolaborasi Div. Akr + undang alumni', risk: 'Speaker tidak tersedia → Bank speaker 6 bulan ke depan' }
      ]},
      { id: 'O3', title: 'Menginternalisasi budaya organisasi dan meningkatkan rasa kepemilikan anggota', krs: [
        { id: 'KR1', desc: 'Pakta integritas ditandatangani oleh 100% pengurus di awal periode', baseline: 'Belum ada pakta integritas', target: '100% tanda tangan pakta', owner: 'Dir. HRD', type: 'Sustain', initiative: 'Upacara pelantikan + penandatanganan pakta resmi', risk: 'Pengurus baru tidak hadir → Tandatangan digital sebagai alternatif' },
        { id: 'KR2', desc: 'Indeks kepuasan dan keterikatan anggota (engagement score) minimal 3.5/5.0', baseline: 'Belum ada survei', target: 'Engagement score >= 3.5/5.0', owner: 'Dir. HRD', type: 'Growth', initiative: 'Survei mid & akhir periode + tindak lanjut', risk: 'Data tidak representatif → Pastikan minimal 80% response rate' }
      ]}
    ]
  },
  dirrnd: {
    icon: '🔬', name: 'Dir-RnD', label: 'Director R&D', dept: 'R&D Department', color: '#d97706',
    profile: { name: 'Daffa Ikbar Rabbaanee', role: 'Director R&D', major: 'Teknik Industri / 2024', func: 'Riset, bisnis, pengabdian masyarakat', emoji: '🔬' },
    objectives: [
      { id: 'O1', title: 'Membangun ekosistem riset yang produktif dan menghasilkan karya berkualitas tinggi', krs: [
        { id: 'KR1', desc: "Minimal 10 karya ilmiah/proposal riset dari anggota R'nB disubmit ke kompetisi/jurnal nasional", baseline: '0 karya submit', target: '>=10 karya submit', owner: 'Dir. RnD', type: 'Growth', initiative: 'Intensive Class + reviewing berlapis', risk: 'Kualitas rendah → Workshop proposal writing awal periode' },
        { id: 'KR2', desc: 'Modul/kurikulum riset yang relevan selesai direvisi dan digunakan dalam RE-ACT', baseline: 'Modul belum ter-update', target: 'Modul riset tersedia & aktif', owner: 'Dir. RnD', type: 'Sustain', initiative: 'Benchmark kurikulum riset', risk: 'Tidak ada reviewer ahli → Gandeng dosen/alumni S2' },
        { id: 'KR3', desc: 'Program Intensive Class (IC) Basic terlaksana minimal 3 sesi dengan peserta >=15 per sesi', baseline: '0 sesi IC', target: '>=3 sesi IC, >=15 peserta/sesi', owner: 'Dir. RnD', type: 'Growth', initiative: 'IC Gelatik, PMW, PKM bersama Div. Edu', risk: 'Peserta tidak memenuhi kuota → Promosi masif H-2 minggu' }
      ]},
      { id: 'O2', title: 'Mengoptimalkan program Business Enterprise sebagai laboratorium kewirausahaan nyata', krs: [
        { id: 'KR1', desc: 'Seluruh 9 divisi menjalankan unit bisnis Business Enterprise aktif minimal 1 semester', baseline: '0 divisi punya unit bisnis', target: '9/9 divisi punya unit bisnis', owner: 'Dir. RnD', type: 'Growth', initiative: 'Onboarding BE + pendampingan model bisnis', risk: 'Ide tidak feasible → Pitching session' },
        { id: 'KR2', desc: 'Total pendapatan Business Enterprise kabinet minimal berkontribusi pada RAPBO', baseline: 'Belum ada BE aktif', target: 'BE berkontribusi ke RAPBO', owner: 'Dir. RnD', type: 'Growth', initiative: 'BE Day + marketplace internal', risk: 'Tidak laku → Market research sebelum launch' }
      ]},
      { id: 'O3', title: 'Menguatkan program pengabdian masyarakat yang berdampak nyata dan berkelanjutan', krs: [
        { id: 'KR1', desc: 'Desa binaan memiliki program intervensi minimal 2 kali kunjungan terstruktur sepanjang 2026', baseline: '0 kunjungan terstruktur', target: '>=2 kunjungan desa binaan', owner: 'Dir. RnD + Div. EP', type: 'Sustain', initiative: 'Kolaborasi Div. EP + survei kebutuhan desa', risk: 'Perizinan lambat → Proses izin H-3 bulan' },
        { id: 'KR2', desc: 'Minimal 1 proposal pengabdian masyarakat berbasis pendanaan eksternal disubmit', baseline: '0 proposal disubmit', target: '>=1 proposal dikirim', owner: 'Dir. RnD', type: 'Growth', initiative: 'Tim penulisan proposal + mentoring dosen', risk: 'Deadline mendadak → Pantau kalender kompetisi sejak Januari' },
        { id: 'KR3', desc: 'Program Mangrove Heroes terlaksana minimal 1 kali dengan peserta >=100 orang', baseline: '0 sesi Mangrove Heroes', target: '>=1 sesi, >=100 peserta', owner: 'Dir. RnD + Div. EP', type: 'Growth', initiative: 'Kolaborasi komunitas lingkungan + CSR', risk: 'Cuaca buruk → Siapkan tanggal cadangan' }
      ]}
    ]
  },
  dirnet: {
    icon: '🌐', name: 'Dir-Net', label: 'Director Networking', dept: 'Networking Dept.', color: '#0891b2',
    profile: { name: 'Muhammad Firdaus Argifari', role: 'Director Networking', major: 'Informatika / 2024', func: 'Media, PR, branding, kemitraan eksternal', emoji: '🌐' },
    objectives: [
      { id: 'O1', title: "Memperkuat branding dan eksistensi digital UKM R'nB di tingkat universitas dan nasional", krs: [
        { id: 'KR1', desc: 'Follower Instagram aktif meningkat minimal 20% dari baseline awal periode', baseline: 'Followers: isi data saat ini', target: '+20% followers', owner: 'Dir. Net + Div. Media', type: 'Growth', initiative: 'Konten kalender + kolaborasi KOL mahasiswa', risk: 'Growth stagnan → Analisis kompetitor + pivot konten strategy' },
        { id: 'KR2', desc: 'Minimal 4 publikasi media eksternal (liputan/artikel) tentang kegiatan R\'nB sepanjang 2026', baseline: '0 publikasi eksternal', target: '>=4 publikasi media', owner: 'Dir. Net + Div. PR', type: 'Growth', initiative: 'Press release template + jaringan media kampus', risk: 'Kegiatan kurang newsworthy → Framing ulang angle berita' }
      ]},
      { id: 'O2', title: 'Membangun dan memperluas jaringan kemitraan strategis yang menguntungkan organisasi', krs: [
        { id: 'KR1', desc: 'Minimal 3 MoU/kerjasama baru dengan institusi/komunitas eksternal selama 2026', baseline: 'MoU aktif: isi data', target: '+3 MoU baru', owner: 'Dir. Net', type: 'Growth', initiative: 'Database partner + outreach terstruktur', risk: 'Respon lambat → Diversifikasi saluran komunikasi' },
        { id: 'KR2', desc: 'Networking event terlaksana minimal 2 kali sepanjang 2026 dengan peserta >=50 per event', baseline: '0 event diselenggarakan', target: '>=2 event, >=50 peserta', owner: 'Dir. Net', type: 'Growth', initiative: 'Kolaborasi UKM lain + sponsorship perusahaan', risk: 'Peserta sedikit → Sistem undangan + early bird benefit' },
        { id: 'KR3', desc: 'Database kontak partner eksternal tersusun dan diupdate secara berkala (minimal bulanan)', baseline: 'Belum ada database', target: 'Database aktif & terkelola', owner: 'Dir. Net', type: 'Sustain', initiative: 'CRM sederhana via GSheet + PIC database', risk: 'Data tidak terupdate → Reminder bulanan via kalender kabinet' }
      ]}
    ]
  },
  divadmin: {
    icon: '📁', name: 'Div-Admin', label: 'Div. Administrasi', dept: 'Pimpinan Inti', color: '#84cc16',
    profile: { name: 'Zalfa ', role: 'Kepala Div. Administrasi', major: 'Statistika / 2024', func: 'Tata kelola administrasi, kesekretariatan, arsip', emoji: '📁' },
    objectives: [
      { id: 'O1', title: 'Membangun sistem administrasi yang rapi, terpusat, dan mudah diakses seluruh pengurus', krs: [
        { id: 'KR1', desc: '100% surat masuk dan keluar terarsip dalam sistem digital dengan naming convention yang konsisten', baseline: 'Arsip tidak terstruktur', target: '100% surat terarsip digital', owner: 'Div. Admin', type: 'Sustain', initiative: 'Sistem folder Google Drive + SOP naming', risk: 'File tidak terklasifikasi → Pelatihan SOP arsip di awal periode' },
        { id: 'KR2', desc: 'Kalender kegiatan kabinet 2026 tersusun dan diupdate real-time (sync semua divisi)', baseline: 'Belum ada kalender terpusat', target: 'Kalender aktif & sync', owner: 'Div. Admin', type: 'Sustain', initiative: 'Google Calendar shared + PIC update per divisi', risk: 'Divisi tidak update → Reminder mingguan' },
        { id: 'KR3', desc: 'Laporan keuangan bulanan diterbitkan tepat waktu (paling lambat tgl 5 bulan berikutnya) selama 12 bulan', baseline: 'Laporan tidak rutin', target: '12/12 laporan tepat waktu', owner: 'Div. Admin', type: 'Sustain', initiative: 'Template laporan standar + SOP keuangan', risk: 'Data tidak masuk → Deadline ketat + koordinasi langsung' }
      ]},
      { id: 'O2', title: 'Mendukung penyelenggaraan kegiatan kabinet secara logistik dan administratif', krs: [
        { id: 'KR1', desc: '100% notulensi rapat BPH dan divisi terdokumentasi dalam 24 jam setelah rapat', baseline: 'Notulensi tidak konsisten', target: '100% notulensi terdokumentasi', owner: 'Div. Admin', type: 'Sustain', initiative: 'Template notulensi standar + PIC per rapat', risk: 'Notulis tidak hadir → Rekam audio sebagai backup' },
        { id: 'KR2', desc: 'Inventaris aset UKM (fisik + digital) tersusun dan terverifikasi minimal 2 kali per periode', baseline: 'Inventaris tidak ada', target: 'Inventaris lengkap & diverifikasi 2x', owner: 'Div. Admin', type: 'Sustain', initiative: 'Form inventaris GSheet + audit rutin', risk: 'Barang hilang tidak terdeteksi → Sistem check-out/check-in aset' },
        { id: 'KR3', desc: 'Kepuasan pengurus terhadap layanan administrasi (survei) minimal 3.5/5.0', baseline: 'Belum ada survei', target: 'Satisfaction >= 3.5/5.0', owner: 'Div. Admin', type: 'Growth', initiative: 'Survei mid & akhir periode', risk: 'Feedback tidak digunakan → Tindak lanjut wajib dalam 1 minggu' }
      ]}
    ]
  },
  divedu: {
    icon: '📚', name: 'Div-Edu', label: 'Div. Pendidikan', dept: 'HRD Department', color: '#a855f7',
    profile: { name: 'Hafizha', role: 'Kepala Div. Pendidikan', major: 'PILLARS / 2024', func: 'Pengelolaan program pendidikan & pengembangan anggota', emoji: '📚' },
    objectives: [
      { id: 'O1', title: 'Mengelola dan mengeksekusi program RE-ACT sebagai engine pengembangan kompetensi utama', krs: [
        { id: 'KR1', desc: 'RE-ACT terlaksana minimal 40 sesi sepanjang 2026 dengan rata-rata kehadiran >=70%', baseline: '0 sesi terlaksana', target: '>=40 sesi, avg 70%+', owner: 'Div. Edu', type: 'Growth', initiative: 'Kurikulum RE-ACT terstruktur + bank topik 1 tahun', risk: 'Peserta jenuh → Rotasi format: workshop, diskusi, hackathon' },
        { id: 'KR2', desc: 'Modul pembelajaran RE-ACT tersedia untuk 12 topik inti (1 topik/bulan) dengan kualitas terstandarisasi', baseline: '0 modul tersedia', target: '12 modul siap pakai', owner: 'Div. Edu', type: 'Sustain', initiative: 'Tim konten + review oleh Dir. HRD & Dir. RnD', risk: 'Modul terlambat → Pipeline 2 bulan ke depan selalu ready' }
      ]},
      { id: 'O2', title: 'Mendukung ekosistem kompetisi dan prestasi melalui program pembelajaran strategis', krs: [
        { id: 'KR1', desc: 'Intensive Class (PKM, LKTI, Business Plan) terlaksana minimal 3 kali dengan peserta >=15 per sesi', baseline: '0 sesi IC terlaksana', target: '>=3 sesi IC, >=15 peserta', owner: 'Div. Edu + Dir. RnD', type: 'Growth', initiative: 'Kalender IC awal tahun + co-fasilitator dari alumni', risk: 'Peserta tidak datang → Daftar tunggu + reminder H-1' },
        { id: 'KR2', desc: 'Minimal 80% peserta Intensive Class merasa puas (rating >=4/5 dari post-survey)', baseline: 'Belum ada data', target: '>=80% satisfied (>=4/5)', owner: 'Div. Edu', type: 'Growth', initiative: 'Survei kepuasan post-IC + iterasi kurikulum', risk: 'Materi tidak relevan → Kuesioner pre-IC untuk cek ekspektasi' },
        { id: 'KR3', desc: 'Database alumni berprestasi terbentuk dan dimanfaatkan sebagai resource pool pembicara/mentor', baseline: 'Tidak ada database alumni aktif', target: 'Database >=20 alumni aktif', owner: 'Div. Edu + Dir. HRD', type: 'Growth', initiative: 'LinkedIn outreach + gathering alumni tahunan', risk: 'Alumni tidak responsif → Insentif berbasis networking' }
      ]}
    ]
  },
  divakr: {
    icon: '🎖', name: 'Div-Akr', label: 'Div. Akreditasi', dept: 'HRD Department', color: '#f97316',
    profile: { name: 'Kynara', role: 'Kepala Div. Akreditasi', major: 'Ekonomi / 2024', func: 'Pengelolaan akreditasi anggota, portofolio, sertifikasi', emoji: '🎖' },
    objectives: [
      { id: 'O1', title: 'Membangun sistem akreditasi anggota yang terstandarisasi dan diakui secara internal', krs: [
        { id: 'KR1', desc: 'Sistem poin akreditasi anggota (Basic, Middle, Expert) selesai dirancang dan diluncurkan di Fase 1', baseline: 'Belum ada sistem akreditasi', target: 'Sistem akreditasi aktif & diluncurkan', owner: 'Div. Akr', type: 'Sustain', initiative: 'Benchmark sistem poin + workshop desain', risk: 'Sistem terlalu rumit → Mulai simple, iterasi setelah 3 bulan' },
        { id: 'KR2', desc: '100% pengurus aktif memiliki portofolio akreditasi yang diupdate setiap semester', baseline: '0 portofolio tersedia', target: '100% pengurus punya portofolio', owner: 'Div. Akr', type: 'Sustain', initiative: 'Template portofolio standar + reminder pengisian', risk: 'Pengurus tidak mengisi → Jadikan syarat kenaikan level' },
        { id: 'KR3', desc: 'Laporan akreditasi periode 1 (semester 1) diterbitkan sesuai deadline untuk keperluan RKD', baseline: 'Belum ada laporan akreditasi', target: 'Laporan akreditasi S1 tepat waktu', owner: 'Div. Akr', type: 'Sustain', initiative: 'Timeline akreditasi di kalender kabinet', risk: 'Data tidak lengkap → Cross-check dengan laporan divisi lain' }
      ]},
      { id: 'O2', title: 'Mendokumentasikan dan mempromosikan prestasi anggota secara sistematis', krs: [
        { id: 'KR1', desc: 'Semua prestasi anggota (kompetisi, publikasi, award) terdokumentasi dalam database real-time', baseline: 'Dokumentasi prestasi tidak ada', target: 'Database prestasi aktif & real-time', owner: 'Div. Akr', type: 'Sustain', initiative: 'Form pelaporan prestasi + GSheet database', risk: 'Anggota lupa lapor → Integrasi dengan feed sosial internal' },
        { id: 'KR2', desc: 'Program Sobat Prestatif terlaksana 12 sesi dengan rata-rata peserta >=20 per sesi', baseline: '0 sesi terlaksana', target: '12 sesi Sobat Prestatif', owner: 'Div. Akr + Dir. HRD', type: 'Growth', initiative: 'Kalender Sobat Prestatif + speaker dari alumni', risk: 'Peserta sedikit → Kolaborasi dengan Div. Edu' },
        { id: 'KR3', desc: 'Sertifikat penghargaan internal diterbitkan untuk top performer di setiap event utama', baseline: '0 sertifikat diterbitkan', target: 'Sertifikat diterbitkan di setiap event utama', owner: 'Div. Akr', type: 'Sustain', initiative: 'Template sertifikat + SOP penerbitan', risk: 'Tidak ada event → Buat event internal jika external minim' }
      ]}
    ]
  },
  divip: {
    icon: '⚡', name: 'Div-IP', label: 'Div. Internal Program', dept: 'R&D Department', color: '#eab308',
    profile: { name: 'Nadia Izza', role: 'Kepala Div. Internal Program', major: 'Farmasi / 2024', func: 'Pengelolaan program internal, koperasi, Business Enterprise', emoji: '⚡' },
    objectives: [
      { id: 'O1', title: 'Mengoptimalkan Business Enterprise sebagai sumber pendapatan dan laboratorium kewirausahaan', krs: [
        { id: 'KR1', desc: 'Minimal 7 divisi memiliki unit bisnis Business Enterprise aktif dan berjalan minimal 1 semester', baseline: '0 unit bisnis aktif', target: '>=7 unit bisnis aktif', owner: 'Div. IP', type: 'Growth', initiative: 'BE Onboarding Day + mentoring model bisnis', risk: 'Ide tidak feasible → Pitching + peer review antar divisi' },
        { id: 'KR2', desc: 'Total transaksi Business Enterprise kabinet mencapai target RAPBO yang ditetapkan', baseline: 'Belum ada transaksi', target: 'Target RAPBO BE terpenuhi', owner: 'Div. IP', type: 'Growth', initiative: 'BE Day event + marketplace internal', risk: 'Penjualan rendah → Market research sebelum launch' },
        { id: 'KR3', desc: 'Laporan keuangan Business Enterprise per divisi disubmit ke Div. Admin setiap bulan tepat waktu', baseline: 'Belum ada laporan BE', target: '12/12 laporan BE tepat waktu', owner: 'Div. IP', type: 'Sustain', initiative: 'Template laporan BE standar + reminder bulanan', risk: 'Divisi tidak lapor → BE tidak diakui dalam poin akreditasi' }
      ]},
      { id: 'O2', title: 'Mengelola program internal yang meningkatkan kohesi dan kapasitas kolektif kabinet', krs: [
        { id: 'KR1', desc: 'Kabaret (Kunjungan Bersama) terlaksana minimal 2 kali dengan peserta >=80% pengurus', baseline: '0 kabaret terlaksana', target: '>=2 Kabaret, >=80% kehadiran', owner: 'Div. IP', type: 'Growth', initiative: 'Survey lokasi + anggaran kabaret dari RAPBO', risk: 'Peserta tidak hadir → Libur hari kerja + incentive' },
        { id: 'KR2', desc: 'Program koperasi/tabungan internal anggota berjalan dan diikuti minimal 50% pengurus aktif', baseline: 'Program koperasi belum ada', target: '>=50% pengurus ikut koperasi', owner: 'Div. IP', type: 'Growth', initiative: 'Sosialisasi koperasi + sistem iuran digital', risk: 'Tidak ada kepercayaan → Transparansi laporan keuangan koperasi' },
        { id: 'KR3', desc: 'Pengadaan merchandise kabinet (2026) terlaksana minimal 1 kali dengan peserta >=70% pengurus', baseline: '0 merchandise 2026', target: '>=1 batch merchandise, >=70% beli', owner: 'Div. IP', type: 'Sustain', initiative: 'Desain bersama Div. Media + preorder sistem', risk: 'Desain tidak disukai → Voting desain sebelum produksi' }
      ]},
      { id: 'O3', title: 'Membangun ekosistem internal yang produktif dan berbudaya kewirausahaan', krs: [
        { id: 'KR1', desc: 'Entrepreneurship Culture Index (survei internal) kabinet minimal 3.5/5.0 di akhir periode', baseline: 'Belum ada survei', target: '>=3.5/5.0', owner: 'Div. IP', type: 'Growth', initiative: 'Program BE + RE-ACT topik kewirausahaan', risk: 'Budaya tidak terbentuk → Konsisten expose anggota' },
        { id: 'KR2', desc: 'Minimal 1 produk/layanan dari Business Enterprise R\'nB mendapat exposure media eksternal', baseline: '0 exposure eksternal', target: '>=1 produk/layanan diliput media', owner: 'Div. IP + Dir. Net', type: 'Growth', initiative: 'Kolaborasi Div. PR + pitch ke media kampus', risk: 'Produk tidak menarik → Pilih produk dengan angle social impact' },
        { id: 'KR3', desc: 'Workshop kewirausahaan eksternal (pembicara dari startup/industri) terlaksana minimal 1 kali', baseline: '0 workshop eksternal', target: '>=1 workshop kewirausahaan eksternal', owner: 'Div. IP + Dir. HRD', type: 'Growth', initiative: 'Undang founder startup + kolaborasi komunitas', risk: 'Pembicara tidak tersedia → Buka undangan 3 bulan sebelum acara' }
      ]}
    ]
  },
  divep: {
    icon: '🌱', name: 'Div-EP', label: 'Div. External Program', dept: 'R&D Department', color: '#10b981',
    profile: { name: 'Abid Zakaria', role: 'Kepala Div. External Program', major: 'Agribisnis / 2024', func: 'Program pengabdian masyarakat, lingkungan, dampak sosial', emoji: '🌱' },
    objectives: [
      { id: 'O1', title: 'Melaksanakan program pengabdian masyarakat yang berdampak nyata dan terukur', krs: [
        { id: 'KR1', desc: 'Desa binaan mendapat kunjungan intervensi terstruktur minimal 2 kali sepanjang 2026', baseline: '0 kunjungan', target: '>=2 kunjungan terstruktur', owner: 'Div. EP', type: 'Sustain', initiative: 'MoU dengan desa + program kerja terstruktur', risk: 'Perizinan lama → Mulai koordinasi H-3 bulan' },
        { id: 'KR2', desc: 'Program Mangrove Heroes terlaksana 1 kali dengan minimal 100 peserta dari berbagai elemen masyarakat', baseline: '0 sesi terlaksana', target: '>=1 sesi, >=100 peserta', owner: 'Div. EP + Dir. RnD', type: 'Growth', initiative: 'Kolaborasi komunitas lingkungan + CSR perusahaan', risk: 'Cuaca buruk → Tanggal cadangan + lokasi backup' },
        { id: 'KR3', desc: 'Minimal 1 proposal PPK Ormawa/Innovillage atau skema pendanaan eksternal disubmit atas nama R\'nB', baseline: '0 proposal disubmit', target: '>=1 proposal terkirim', owner: 'Div. EP + Dir. RnD', type: 'Growth', initiative: 'Tim penulisan + mentoring dosen pembimbing', risk: 'Deadline mendadak → Monitoring kalender hibah sejak Januari' }
      ]},
      { id: 'O2', title: 'Membangun kesadaran dan kontribusi lingkungan yang terukur dari sivitas R\'nB', krs: [
        { id: 'KR1', desc: 'Kampanye lingkungan (online + offline) terlaksana minimal 4 kali sepanjang 2026', baseline: '0 kampanye', target: '>=4 kampanye lingkungan', owner: 'Div. EP + Div. Media', type: 'Sustain', initiative: 'Kalender kampanye global + konten sosmed', risk: 'Kampanye tidak berpengaruh → Ukur dampak dengan survei kecil' },
        { id: 'KR2', desc: 'Minimal 30% pengurus aktif terlibat dalam minimal 1 kegiatan program EP sepanjang 2026', baseline: '0% keterlibatan', target: '>=30% pengurus terlibat EP', owner: 'Div. EP', type: 'Growth', initiative: 'Open recruitment volunteer + incentive poin', risk: 'Minat rendah → Social proof dari kegiatan sebelumnya' },
        { id: 'KR3', desc: 'Impact report kegiatan EP tersusun dan dipublikasikan di akhir periode', baseline: 'Belum ada impact report', target: '1 impact report diterbitkan', owner: 'Div. EP', type: 'Sustain', initiative: 'Template impact report + data dari setiap kegiatan', risk: 'Data tidak terkumpul → PIC dokumentasi di setiap kegiatan' }
      ]}
    ]
  },
  divpr: {
    icon: '🤝', name: 'Div-PR', label: 'Div. Public Relations', dept: 'Networking Dept.', color: '#ec4899',
    profile: { name: 'Sarah Amalia', role: 'Kepala Div. Public Relations', major: 'Manajemen / 2024', func: 'Hubungan masyarakat, sponsorship, komunikasi eksternal', emoji: '🤝' },
    objectives: [
      { id: 'O1', title: "Memperkuat citra dan reputasi UKM R'nB di mata publik kampus dan eksternal", krs: [
        { id: 'KR1', desc: "Minimal 4 liputan/artikel media eksternal (pers kampus/media nasional) tentang kegiatan R'nB", baseline: '0 liputan eksternal', target: '>=4 liputan media', owner: 'Div. PR + Dir. Net', type: 'Growth', initiative: 'Press release template + relasi dengan jurnalis', risk: 'Tidak ada newsworthy event → Framing ulang angle: social impact' },
        { id: 'KR2', desc: 'Brand awareness R\'nB di kalangan mahasiswa baru UNDIP mencapai >50% recognition rate', baseline: 'Tidak ada data', target: '>50% mahasiswa baru kenal R\'nB', owner: 'Div. PR', type: 'Growth', initiative: 'Booth PKKMB + kolaborasi BEM universitas', risk: 'Tidak ada data awal → Survei quick sebelum & sesudah PKKMB' },
        { id: 'KR3', desc: 'Minimal 2 kolaborasi konten/kegiatan bersama UKM/komunitas mahasiswa lain di UNDIP', baseline: '0 kolaborasi', target: '>=2 kolaborasi lintas UKM', owner: 'Div. PR + Dir. Net', type: 'Growth', initiative: 'Mapping UKM sejenis + approach resmi', risk: 'UKM tidak responsif → Mulai dari yang sudah ada relasi' }
      ]},
      { id: 'O2', title: 'Mengamankan pendanaan sponsorship yang mencukupi kebutuhan program kabinet', krs: [
        { id: 'KR1', desc: 'Total nilai sponsorship yang diperoleh mencapai minimal target RAPBO yang ditetapkan', baseline: 'Sponsorship: data baseline', target: 'Target sponsorship RAPBO terpenuhi', owner: 'Div. PR', type: 'Growth', initiative: 'Proposal sponsorship + database perusahaan target', risk: 'Penolakan → Diversifikasi ke 10x lipat calon sponsor' },
        { id: 'KR2', desc: 'Proposal sponsorship dikirim minimal 6 bulan sebelum event utama kabinet', baseline: 'Proposal tidak terstruktur', target: '100% proposal dikirim H-6 bulan', owner: 'Div. PR', type: 'Sustain', initiative: 'Kalender sponsorship + PIC per event', risk: 'Timeline mepet → Mulai dari event terdekat sebagai pilot' },
        { id: 'KR3', desc: 'Kepuasan sponsor terhadap benefit yang diterima minimal 4/5 (post-event survey)', baseline: 'Tidak ada data', target: 'Sponsor satisfaction >= 4/5', owner: 'Div. PR', type: 'Growth', initiative: 'Laporan after-event + follow-up relasi', risk: 'Benefit tidak terpenuhi → SLA benefit yang jelas di MoU' }
      ]}
    ]
  },
  divmedia: {
    icon: '📱', name: 'Div-Media', label: 'Div. Media & Konten', dept: 'Networking Dept.', color: '#8b5cf6',
    profile: { name: 'Faza Naqiatus Zahro', role: 'Kepala Div. Media & Konten', major: 'Statistika / 2024', func: 'Produksi konten, desain grafis, dokumentasi, media sosial', emoji: '📱' },
    objectives: [
      { id: 'O1', title: "Membangun identitas visual dan konten digital R'nB yang kuat, konsisten, dan viral-worthy", krs: [
        { id: 'KR1', desc: 'Content calendar terlaksana 100% sesuai jadwal (minimal 3 konten/minggu di IG utama)', baseline: 'Konten tidak terjadwal', target: '3 konten/minggu, 100% on schedule', owner: 'Div. Media', type: 'Sustain', initiative: 'Content calendar 3 bulan ke depan + template konten', risk: 'Konten terlambat → Buffer 3 konten siap publish setiap saat' },
        { id: 'KR2', desc: 'Brand guideline visual R\'nB tersusun dan diimplementasikan di seluruh materi komunikasi', baseline: 'Tidak ada brand guideline', target: 'Brand guideline aktif & diimplementasi', owner: 'Div. Media', type: 'Sustain', initiative: 'Brand workshop + distribusi ke seluruh divisi', risk: 'Tidak dipatuhi → Review konten sebelum publish' },
        { id: 'KR3', desc: 'Engagement rate rata-rata konten IG R\'nB mencapai minimal 3% sepanjang periode', baseline: 'ER: isi data saat ini', target: 'Avg ER >= 3%', owner: 'Div. Media', type: 'Growth', initiative: 'A/B test format + analytics review bulanan', risk: 'ER turun → Audit konten + refresh strategy tiap kuartal' }
      ]},
      { id: 'O2', title: 'Mendokumentasikan seluruh kegiatan kabinet secara komprehensif dan berkualitas tinggi', krs: [
        { id: 'KR1', desc: '100% kegiatan kabinet terdokumentasi (foto + video) dan terarsip dalam sistem yang terstruktur', baseline: 'Dokumentasi tidak konsisten', target: '100% kegiatan terdokumentasi', owner: 'Div. Media', type: 'Sustain', initiative: 'PIC dokumentasi tiap event + sistem kirim 24 jam', risk: 'PIC tidak hadir → Pool fotografer cadangan' },
        { id: 'KR2', desc: 'After movie / highlight video setiap event utama kabinet selesai dalam 7 hari setelah event', baseline: 'After movie tidak rutin', target: '100% after movie on time', owner: 'Div. Media', type: 'Sustain', initiative: 'Pipeline produksi: raw → edit → review → publish 7 hari', risk: 'Editing lambat → Siapkan editor cadangan per event' }
      ]},
      { id: 'O3', title: 'Meningkatkan kapasitas anggota media dan mengembangkan konten bernilai tinggi', krs: [
        { id: 'KR1', desc: 'Design Class internal terlaksana minimal 2 sesi dengan peserta >=10 per sesi', baseline: '0 sesi Design Class', target: '>=2 sesi Design Class', owner: 'Div. Media', type: 'Growth', initiative: 'Kolaborasi dengan mahasiswa DKV/Seni', risk: 'Pemateri tidak ada → Alumni divisi media generasi sebelumnya' },
        { id: 'KR2', desc: 'Arsip digital (foto, video, desain) terorganisir dengan naming convention yang konsisten', baseline: 'Arsip tidak terstruktur', target: '100% arsip terorganisir', owner: 'Div. Media', type: 'Sustain', initiative: 'Sistem folder + naming convention + PIC arsip', risk: 'File hilang → Backup ganda di dua platform berbeda' },
        { id: 'KR3', desc: 'Follower TikTok/Reels R\'nB meningkat minimal 50% dari baseline awal 2026', baseline: 'Followers TikTok: isi data', target: '+50% followers TikTok/Reels', owner: 'Div. Media', type: 'Growth', initiative: 'Konten series mingguan + trend riding strategy', risk: 'Algoritma berubah → Diversifikasi format konten' }
      ]}
    ]
  }
};

/**
 * Pemetaan warna representatif tiap departemen/jabatan untuk kebutuhan Live Feed UI
 */
export const FEED_COLORS = {
  'Presdir': '#4361ee',
  'VPresdir': '#7048e8',
  'Dir-HRD': '#16a34a',
  'Dir-RnD': '#d97706',
  'Dir-Net': '#0891b2',
  'Div-Admin': '#84cc16',
  'Div-Edu': '#a855f7',
  'Div-Akr': '#f97316',
  'Div-IP': '#eab308',
  'Div-EP': '#10b981',
  'Div-PR': '#ec4899',
  'Div-Media': '#8b5cf6'
};