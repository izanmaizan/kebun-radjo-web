export const SITUS = 'https://kebun-radjo.vercel.app';
export const PLAY = 'https://play.google.com/store/apps/details?id=com.kebunradjo.lunablue';
export const APK = 'https://github.com/izanmaizan/kebun-radjo-web/releases/latest/download/kebun-radjo.apk';
export const APK_VERSI = '1.2.1';
export const MASUKAN = 'https://github.com/izanmaizan/kebun-radjo-web/issues';
export const DIPERBARUI = '2026-12-21';

export type Bahasa = 'id' | 'en';

export const KODE_KOMODITAS = ['kopi', 'alpukat', 'aren', 'cengkeh', 'duku', 'durian', 'gambir', 'jambu-biji', 'jambu-mete', 'jeruk', 'kakao', 'karet', 'kayu-manis', 'kelapa', 'kelengkeng', 'kemiri', 'lada', 'mangga', 'manggis', 'markisa', 'nangka', 'nilam', 'pala', 'pepaya', 'pinang', 'pisang', 'rambutan', 'salak', 'sawit', 'teh', 'vanili'];

const KOMODITAS = {
  id: ['Kopi', 'Alpukat', 'Aren', 'Cengkeh', 'Duku', 'Durian', 'Gambir', 'Jambu biji', 'Jambu mete', 'Jeruk', 'Kakao', 'Karet', 'Kayu manis', 'Kelapa', 'Kelengkeng', 'Kemiri', 'Lada', 'Mangga', 'Manggis', 'Markisa', 'Nangka', 'Nilam', 'Pala', 'Pepaya', 'Pinang', 'Pisang', 'Rambutan', 'Salak', 'Sawit', 'Teh', 'Vanili'],
  en: ['Coffee', 'Avocado', 'Sugar palm', 'Clove', 'Duku (langsat)', 'Durian', 'Gambier', 'Guava', 'Cashew', 'Citrus', 'Cocoa', 'Rubber', 'Cinnamon', 'Coconut', 'Longan', 'Candlenut', 'Pepper', 'Mango', 'Mangosteen', 'Passion fruit', 'Jackfruit', 'Patchouli', 'Nutmeg', 'Papaya', 'Areca nut', 'Banana', 'Rambutan', 'Snake fruit (salak)', 'Oil palm', 'Tea', 'Vanilla'],
};

export const teks = {
  id: {
    lang: 'id-ID',
    og: '/og-id.jpg',
    jalur: { beranda: '/', privasi: '/privasi', alternatif: '/alternatif' },
    nav: { fitur: 'Fitur', komoditas: 'Komoditas', cara: 'Cara pakai', faq: 'Tanya jawab', alternatif: 'Perbandingan', unduh: 'Unduh aplikasi', bahasa: 'English', pilihBahasa: 'Pilih bahasa', menu: 'Menu' },
    judul: 'Kebun Radjo: Aplikasi Catatan Kebun Offline untuk Petani',
    deskripsi: 'Aplikasi Android gratis untuk petani: ukur batas lahan dengan GPS, data pohon dan foto, jadwal pupuk, catat panen, dan kirim data lewat WhatsApp. Jalan tanpa internet, tanpa akun. 31 komoditas.',
    hero: {
            h1: 'Catat kebun tanpa sinyal, dari batas lahan sampai panen.',
      sub: 'Kebun Radjo menggantikan buku catatan yang basah dan luas lahan yang hanya kira-kira. Berjalan di kebun, aplikasi merekam batasnya. Semua tersimpan di HP Anda, tanpa internet.',
      cta: 'Unduh di Google Play',
      cta2: 'Lihat cara kerjanya',
      chip: ['Gratis', 'Tanpa akun', 'Tanpa iklan', 'Android 7.0+'],
      status: 'Sedang uji tertutup di Google Play.', statusApk: 'Unduh APK-nya langsung',
      alt: 'Petani memegang HP di tepi kebun kopi yang batasnya ditandai garis putus-putus, dengan danau dan bukit berkabut di belakang',
    },
    ringkasan: {
      h2: 'Apa itu Kebun Radjo?',
      p: 'Kebun Radjo adalah aplikasi Android gratis untuk mencatat kebun tanaman keras. Petani memetakan batas kebun dengan GPS, menandai tiap pohon, mencatat perawatan dan panen, lalu berbagi data ke koperasi lewat berkas WhatsApp. Aplikasi ini dibuat untuk petani anggota KSU Solok Radjo di Alahan Panjang, Kabupaten Solok, Sumatera Barat, dan bisa dipakai petani di mana saja.',
      fakta: [
        ['31', 'komoditas siap pakai'],
        ['Rp 0', 'biaya, tanpa langganan'],
        ['±20 m', 'batas akurasi GPS yang diterima'],
      ],
    },
    masalah: {
      h2: 'Kebun besar, catatan berserakan?',
      daftar: [
        ['Luas kebun cuma kira-kira', 'Berjalan mengelilingi kebun, Kebun Radjo menghitung luasnya dalam hektare dan menyimpan bentuk batasnya.'],
        ['Lupa kapan terakhir memupuk', 'Setiap perawatan tercatat per pohon atau per kebun, dan pengingat jadwal muncul tepat waktu.'],
        ['Data panen ada di kertas', 'Panen tercatat per tanggal, bentuk, dan mutu, lalu dijumlahkan otomatis per komoditas.'],
      ],
    },
    fitur: {
      h2: 'Semua yang dibutuhkan di kebun',
      sub: 'Dirancang bersama petani dataran tinggi: tombol besar, bahasa sehari-hari, dan tetap jalan di tempat tanpa sinyal.',
      daftar: [
        ['batas', 'Batas lahan GPS', 'Rekam batas sambil berjalan atau ketuk di peta. Luas dihitung otomatis, ketinggian kebun terisi sendiri.'],
        ['catatan', 'Data tiap pohon', 'Beri kode, posisi, varietas, umur, dan foto untuk setiap pohon, lengkap dengan tanaman sela.'],
        ['jadwal', 'Jadwal dan pengingat', 'Pemupukan, pemangkasan, penyiangan, penyemprotan. Notifikasi berjalan di HP, tanpa server.'],
        ['timbang', 'Catatan panen', 'Berat, bentuk panen, dan mutu sesuai komoditas. Ringkasan produksi tampil di beranda.'],
        ['peta', 'Peta luring', 'Unduh peta satelit area kebun saat ada sinyal, lalu buka kapan saja di lapangan.'],
        ['berbagi', 'Kirim lewat WhatsApp', 'Satu berkas .ksr berisi kebun, pohon, dan foto. Penerima tinggal membukanya, data langsung bergabung.'],
      ],
    },
    detail: [
      { gambar: 'batas', judul: 'Tahu persis luas dan bentuk kebun Anda', isi: 'Mulai rekam, lalu berjalan di tepi kebun. Titik dengan akurasi GPS lebih buruk dari 20 meter ditolak supaya batas tetap rapi. Bentuk kebun yang tidak beraturan pun terukur, dan Anda bisa menggeser titiknya di peta setelahnya.', alt: 'Ilustrasi kebun di lereng bukit dengan batas putus-putus dan penanda di tiap sudut' },
      { gambar: 'pohon', judul: 'Setiap pohon punya riwayat', isi: 'Pohon diberi kode seperti A-001 dan ditandai di peta. Foto, varietas, tanggal tanam, dan setiap perawatan tersimpan di pohon itu, sehingga Anda tahu pohon mana yang perlu perhatian.', alt: 'Tangan petani memegang tangkai kopi berbuah merah dengan label nomor, gunting pangkas, dan karung pupuk' },
      { gambar: 'panen', judul: 'Panen tercatat, hasil terlihat', isi: 'Catat berat setiap panen beserta bentuknya, misalnya buah merah, gabah, atau biji kering, dan mutunya. Jadwal perawatan berikutnya bisa dibuat langsung dari catatan.', alt: 'Petani memetik buah kopi ke keranjang sementara petani lain menimbang karung panen' },
      { gambar: 'luring', judul: 'Tanpa sinyal pun tetap bisa berbagi', isi: 'Data disimpan di HP, bukan di server. Saat ingin melapor ke koperasi atau pindah HP, kirim satu berkas lewat WhatsApp, Bluetooth, atau Google Drive. Data yang sama tidak tergandakan saat digabung.', alt: 'Dua petani di beranda rumah kayu saling berbagi berkas lewat HP di daerah tanpa sinyal' },
    ],
    komoditas: {
      h2: 'Satu aplikasi untuk 31 komoditas',
      sub: 'Kopi sudah tersedia di aplikasi. Komoditas lain diunduh sekali, sesuai pilihan Anda, lengkap dengan bentuk panen, mutu, varietas, dan perawatan khasnya. Satu kebun boleh punya beberapa tanaman sela.',
      daftar: KOMODITAS.id,
      bawaan: 'bawaan',
      menyusul: 'Komoditas lain menyusul',
      usul: 'Usulkan komoditas',
      alt: 'Panorama kebun kopi, jeruk, sawit, kayu manis, cabai, bawang, teh, dan kakao di perbukitan berkabut',
    },
    layar: { h2: 'Lihat aplikasinya', alt: ['Beranda: ringkasan kebun, jadwal, dan produksi', 'Daftar kebun dengan luas dan jumlah pohon', 'Jadwal perawatan yang akan datang', 'Detail kebun dengan batas lahan di peta satelit'] },
    cara: {
      h2: 'Mulai dalam 4 langkah',
      daftar: [
        ['Pasang aplikasinya', 'Unduh dari Google Play, atau langsung dari APK di halaman ini. Tidak perlu mendaftar akun.'],
        ['Pilih komoditas', 'Tentukan tanaman utama dan tanaman sela kebun Anda. Ukuran unduhan katalog tampil sebelum diunduh.'],
        ['Rekam batas kebun', 'Nyalakan GPS dan berjalan mengelilingi kebun, atau ketuk sudut-sudutnya di peta.'],
        ['Catat setiap hari', 'Tambah pohon, perawatan, dan panen. Kirim berkasnya ke koperasi kapan pun dibutuhkan.'],
      ],
    },
    untuk: {
      h2: 'Cocok untuk siapa?',
      daftar: [
        ['petani', 'Petani', 'Mencatat kebun sendiri tanpa repot dan tanpa kuota.'],
        ['catatan', 'Pengurus koperasi', 'Mengumpulkan data kebun anggota lewat berkas yang dikirim ke WhatsApp.'],
        ['info', 'Penyuluh lapangan', 'Mendata banyak kebun dalam sehari di daerah tanpa sinyal.'],
        ['laporan', 'Pendamping dan peneliti', 'Mendapat data batas, pohon, dan panen yang rapi dari lapangan.'],
      ],
    },
    banding: {
      h2: 'Mengapa memilih Kebun Radjo?',
      sub: 'Aplikasi pemetaan umum kuat untuk mengukur lahan tetapi tidak mencatat panen. Platform ketertelusuran perusahaan lengkap tetapi butuh akun dan internet untuk sinkron. Kebun Radjo berada di tengahnya.',
      kolom: ['', 'Kebun Radjo', 'Aplikasi GPS umum', 'Platform perusahaan', 'Buku catatan'],
      baris: [
        ['Jalan tanpa internet', 'ya', 'ya', 'sebagian', 'ya'],
        ['Tanpa akun atau pendaftaran', 'ya', 'sebagian', 'tidak', 'ya'],
        ['Ukur luas dan batas kebun', 'ya', 'ya', 'ya', 'tidak'],
        ['Catatan pohon, perawatan, panen', 'ya', 'tidak', 'ya', 'sebagian'],
        ['Pengingat jadwal', 'ya', 'tidak', 'sebagian', 'tidak'],
        ['Gratis untuk petani', 'ya', 'sebagian', 'sebagian', 'ya'],
      ],
      label: { ya: 'Ya', tidak: 'Tidak', sebagian: 'Sebagian' },
      tautan: 'Baca perbandingan lengkap dan sumbernya',
    },
    faq: {
      h2: 'Tanya jawab',
      daftar: [
        ['Apakah Kebun Radjo gratis?', 'Ya. Kebun Radjo gratis, tanpa iklan, tanpa langganan, dan tanpa pembelian di dalam aplikasi.'],
        ['Apakah perlu internet?', 'Tidak. Semua fitur pencatatan berjalan tanpa internet. Sinyal hanya dibutuhkan untuk mengunduh peta satelit, katalog komoditas, dan mengisi ketinggian kebun secara otomatis.'],
        ['Bagaimana cara mengukur luas kebun dengan HP?', 'Buka kebun, pilih rekam batas, lalu berjalan di tepi kebun dengan GPS menyala. Aplikasi menghitung luas dalam hektare dari titik-titik yang terekam. Anda juga bisa mengetuk sudut kebun langsung di peta satelit.'],
        ['Seberapa akurat ukurannya?', 'Aplikasi hanya menerima titik dengan akurasi GPS 20 meter atau lebih baik. Hasil terbaik didapat di tempat terbuka, setelah GPS menyala satu sampai dua menit.'],
        ['Komoditas apa saja yang didukung?', 'Ada 31 komoditas, antara lain kopi, jeruk, sawit, kakao, karet, cengkeh, kayu manis, pala, lada, teh, vanili, durian, dan alpukat. Setiap kebun punya satu komoditas utama dan boleh punya beberapa tanaman sela.'],
        ['Di mana data saya disimpan? Apakah aman?', 'Data hanya disimpan di HP Anda. Tidak ada server dan tidak ada akun, jadi pengembang tidak bisa melihat catatan kebun Anda. Data hanya keluar dari HP bila Anda sendiri mengirim berkasnya.'],
        ['Bagaimana mengirim data ke koperasi atau pindah HP?', 'Pilih Kirim, lalu kirim berkas .ksr lewat WhatsApp, Bluetooth, atau Google Drive. Di HP penerima, buka berkas itu dengan Kebun Radjo. Data yang sama tidak tergandakan; yang terbaru yang dipakai.'],
        ['Saya memakai versi lama (1.1.x). Bagaimana pindah ke versi 1.2?', 'Mulai versi 1.2, Kebun Radjo terpasang sebagai aplikasi baru di samping versi lama. Pasang versi baru, buka versi lama, pilih Kirim lalu Semua kebun, dan bagikan berkasnya ke Kebun Radjo yang baru. Setelah kebun Anda tampil di aplikasi baru, versi lama boleh dihapus.'],
        ['Apakah bisa dipakai di iPhone?', 'Belum. Saat ini Kebun Radjo hanya tersedia untuk Android 7.0 ke atas.'],
        ['Bahasa apa saja yang tersedia?', 'Bahasa Indonesia, Inggris, Melayu, Spanyol, dan Portugis (Brasil). Bawaannya mengikuti bahasa HP dan bisa diganti di Pengaturan. Bahasa lain menyusul.'],
        ['Bisakah dipasang tanpa Google Play?', 'Bisa. Unduh APK resmi di bagian Pasang langsung dari APK. Versi APK bisa diperbarui dengan menimpanya tanpa kehilangan data.'],
        ['Apakah Kebun Radjo membantu kepatuhan EUDR?', 'Kebun Radjo menyimpan batas kebun sebagai poligon koordinat, yang bisa menjadi bahan data geolokasi. Namun Kebun Radjo bukan alat sertifikasi atau uji tuntas EUDR.'],
        ['Siapa yang membuat Kebun Radjo?', 'Kebun Radjo dikembangkan untuk petani anggota Koperasi Serba Usaha (KSU) Solok Radjo di Alahan Panjang, Sumatera Barat. Masukan dan laporan masalah bisa disampaikan lewat halaman masukan.'],
      ],
    },
    apk: {
      h2: 'Pasang langsung dari APK',
      p: 'Versi Google Play sedang ditinjau. Sambil menunggu, pasang aplikasinya dari berkas APK resmi ini.',
      tombol: 'Unduh APK',
      ukuran: '83 MB, Android 7 ke atas',
      langkah: [
        ['Pasang', 'Buka berkas yang terunduh. Bila diminta, izinkan browser Anda memasang aplikasi dari sumber tidak dikenal.'],
        ['Perbarui', 'APK versi baru bisa dipasang menimpa versi lama. Data kebun tetap ada.'],
        ['Pindah ke Google Play', 'Cadangkan dulu lewat Kirim, lalu Semua kebun. Hapus APK ini, pasang dari Play, lalu terima berkas cadangannya. Keduanya tidak bisa saling menimpa karena tanda tangannya berbeda.'],
      ],
    },
    ajakan: { h2: 'Kebun tercatat rapi, mulai hari ini.', p: 'Gratis, tanpa akun, dan tetap jalan di kebun yang jauh dari sinyal.', alt: 'Ayah dan anak duduk di tepi kebun kopi saat senja, melihat HP bersama' },
    kaki: { tagline: 'Aplikasi catatan kebun luring untuk petani.', privasi: 'Kebijakan privasi', masukan: 'Masukan', data: 'Data katalog', hak: 'LunaBlue', diperbarui: 'Diperbarui' },
  },
  en: {
    lang: 'en',
    og: '/og-en.jpg',
    jalur: { beranda: '/en', privasi: '/en/privacy', alternatif: '/en/alternatives' },
    nav: { fitur: 'Features', komoditas: 'Crops', cara: 'How it works', faq: 'FAQ', alternatif: 'Compare', unduh: 'Get the app', bahasa: 'Bahasa Indonesia', pilihBahasa: 'Choose language', menu: 'Menu' },
    judul: 'Kebun Radjo: Offline Farm Record App for Smallholder Farmers',
    deskripsi: 'Free Android app for farmers: map field boundaries with GPS, record trees and photos, schedule fertilizing, log harvests, and share data over WhatsApp. Works offline, no account. 31 crops.',
    hero: {
            h1: 'Farm records that work without signal, from boundary to harvest.',
      sub: 'Kebun Radjo replaces soggy notebooks and guessed field sizes. Walk your farm and the app traces its boundary. Everything stays on your phone, no internet needed.',
      cta: 'Get it on Google Play',
      cta2: 'See how it works',
      chip: ['Free', 'No account', 'No ads', 'Android 7.0+'],
      status: 'Currently in closed testing on Google Play.', statusApk: 'Download the APK directly',
      alt: 'A farmer holding a phone at the edge of a coffee farm outlined with a dashed boundary, with a lake and misty hills behind',
    },
    ringkasan: {
      h2: 'What is Kebun Radjo?',
      p: 'Kebun Radjo is a free Android app for recording perennial crop farms. Farmers map farm boundaries with GPS, tag every tree, log maintenance and harvests, then share the data with their cooperative as a WhatsApp file. It was built for members of the KSU Solok Radjo cooperative in Alahan Panjang, Solok, West Sumatra, Indonesia, and works for farmers anywhere.',
      fakta: [
        ['31', 'ready-made crops'],
        ['$0', 'cost, no subscription'],
        ['±20 m', 'GPS accuracy threshold'],
      ],
    },
    masalah: {
      h2: 'Big farm, scattered records?',
      daftar: [
        ['Field size is a guess', 'Walk around the farm and Kebun Radjo calculates its area in hectares and keeps the boundary shape.'],
        ['Forgot when you last fertilized', 'Every task is logged per tree or per farm, and reminders show up on time.'],
        ['Harvest data lives on paper', 'Harvests are logged by date, form, and grade, then totaled per crop automatically.'],
      ],
    },
    fitur: {
      h2: 'Everything you need in the field',
      sub: 'Designed with highland farmers: big buttons, plain language, and it keeps working where there is no signal.',
      daftar: [
        ['batas', 'GPS field boundaries', 'Trace the boundary as you walk or tap it on the map. Area is calculated and elevation filled in automatically.'],
        ['catatan', 'Per-tree records', 'Code, position, variety, age, and photo for every tree, including intercrops.'],
        ['jadwal', 'Schedules and reminders', 'Fertilizing, pruning, weeding, spraying. Notifications run on the phone, no server.'],
        ['timbang', 'Harvest log', 'Weight, harvest form, and grade per crop. A production summary sits on the home screen.'],
        ['peta', 'Offline maps', 'Download satellite maps of your farms while online, then open them anytime in the field.'],
        ['berbagi', 'Share over WhatsApp', 'One .ksr file holds farms, trees, and photos. The recipient opens it and the data merges.'],
      ],
    },
    detail: [
      { gambar: 'batas', judul: 'Know the exact size and shape of your farm', isi: 'Start recording and walk the edge of the farm. Points with GPS accuracy worse than 20 meters are rejected to keep the boundary clean. Irregular shapes are measured too, and you can drag points on the map afterwards.', alt: 'Illustration of a hillside farm with a dashed boundary and pins at each corner' },
      { gambar: 'pohon', judul: 'Every tree has a history', isi: 'Trees get codes like A-001 and a spot on the map. Photo, variety, planting date, and every maintenance task are stored on the tree, so you know which ones need attention.', alt: 'A farmer holding a coffee branch with red cherries and a numbered tag, next to pruning shears and a fertilizer sack' },
      { gambar: 'panen', judul: 'Harvests logged, results visible', isi: 'Record the weight of each harvest with its form, such as fresh cherry, parchment, or dried bean, and its grade. Schedule the next task straight from the record.', alt: 'A farmer picking coffee cherries into a basket while another weighs a harvest sack' },
      { gambar: 'luring', judul: 'Share even without signal', isi: 'Data lives on the phone, not on a server. To report to your cooperative or switch phones, send one file over WhatsApp, Bluetooth, or Google Drive. Duplicate records are never doubled when merged.', alt: 'Two farmers on a wooden porch sharing a file between phones in an area with no signal' },
    ],
    komoditas: {
      h2: 'One app for 31 crops',
      sub: 'Coffee is built in. Other crops download once, as you choose them, with their harvest forms, grades, varieties, and typical care. A farm can have several intercrops.',
      daftar: KOMODITAS.en,
      bawaan: 'built in',
      menyusul: 'More crops coming',
      usul: 'Suggest a crop',
      alt: 'Panorama of coffee, citrus, oil palm, cinnamon, chili, shallot, tea, and cocoa crops across misty hills',
    },
    layar: { h2: 'See the app', alt: ['Home: farm summary, schedule, and production', 'Farm list with area and tree count', 'Upcoming maintenance schedule', 'Farm detail with boundary on satellite map'] },
    cara: {
      h2: 'Start in 4 steps',
      daftar: [
        ['Install the app', 'Download from Google Play, or straight from the APK on this page. No sign-up needed.'],
        ['Choose your crops', 'Pick the main crop and intercrops of each farm. The catalog download size is shown first.'],
        ['Record the boundary', 'Turn on GPS and walk around the farm, or tap its corners on the map.'],
        ['Log every day', 'Add trees, tasks, and harvests. Send the file to your cooperative whenever needed.'],
      ],
    },
    untuk: {
      h2: 'Who is it for?',
      daftar: [
        ['petani', 'Farmers', 'Keep your own farm records without hassle or mobile data.'],
        ['catatan', 'Cooperative staff', 'Collect members\u2019 farm data through files sent over WhatsApp.'],
        ['info', 'Extension workers', 'Survey many farms a day in areas with no signal.'],
        ['laporan', 'NGOs and researchers', 'Get clean boundary, tree, and harvest data from the field.'],
      ],
    },
    banding: {
      h2: 'Why Kebun Radjo?',
      sub: 'General mapping apps measure land well but do not log harvests. Enterprise traceability platforms are complete but need accounts and internet to sync. Kebun Radjo sits in between.',
      kolom: ['', 'Kebun Radjo', 'General GPS apps', 'Enterprise platforms', 'Paper notebook'],
      baris: [
        ['Works offline', 'ya', 'ya', 'sebagian', 'ya'],
        ['No account or sign-up', 'ya', 'sebagian', 'tidak', 'ya'],
        ['Field area and boundary', 'ya', 'ya', 'ya', 'tidak'],
        ['Tree, task, and harvest records', 'ya', 'tidak', 'ya', 'sebagian'],
        ['Schedule reminders', 'ya', 'tidak', 'sebagian', 'tidak'],
        ['Free for farmers', 'ya', 'sebagian', 'sebagian', 'ya'],
      ],
      label: { ya: 'Yes', tidak: 'No', sebagian: 'Partly' },
      tautan: 'Read the full comparison and sources',
    },
    faq: {
      h2: 'Frequently asked questions',
      daftar: [
        ['Is Kebun Radjo free?', 'Yes. Kebun Radjo is free, with no ads, no subscription, and no in-app purchases.'],
        ['Does it need internet?', 'No. All record keeping works offline. A connection is only needed to download satellite maps, crop catalogs, and to fill in farm elevation automatically.'],
        ['How do I measure my farm area with a phone?', 'Open a farm, choose record boundary, and walk its edge with GPS on. The app calculates the area in hectares from the recorded points. You can also tap the corners on the satellite map.'],
        ['How accurate is it?', 'The app only accepts points with GPS accuracy of 20 meters or better. Best results come in open areas after GPS has been on for one to two minutes.'],
        ['Which crops are supported?', 'There are 31 crops, including coffee, citrus, oil palm, cocoa, rubber, clove, cinnamon, nutmeg, pepper, tea, vanilla, durian, and avocado. Each farm has one main crop and can have several intercrops.'],
        ['Where is my data stored? Is it safe?', 'Data is stored only on your phone. There is no server and no account, so the developer cannot see your farm records. Data only leaves the phone when you send the file yourself.'],
        ['How do I send data to my cooperative or move to a new phone?', 'Choose Send, then share the .ksr file over WhatsApp, Bluetooth, or Google Drive. On the receiving phone, open the file with Kebun Radjo. Duplicates are not created; the newest version wins.'],
        ['I use an old version (1.1.x). How do I move to 1.2?', 'From version 1.2, Kebun Radjo installs as a new app next to the old one. Install the new version, open the old one, choose Send, then All farms, and share the file to the new Kebun Radjo. Once your farms show up in the new app, you can remove the old version.'],
        ['Is there an iPhone version?', 'Not yet. Kebun Radjo is currently available for Android 7.0 and later.'],
        ['Which languages does it support?', 'Indonesian, English, Malay, Spanish, and Portuguese (Brazil). It follows the phone language by default and can be changed in Settings. More languages are coming.'],
        ['Can I install it without Google Play?', 'Yes. Download the official APK in the Install straight from the APK section. A newer APK installs over the old one without losing data.'],
        ['Does Kebun Radjo help with EUDR compliance?', 'Kebun Radjo stores farm boundaries as coordinate polygons, which can serve as input for geolocation data. It is not an EUDR certification or due diligence tool.'],
        ['Who makes Kebun Radjo?', 'Kebun Radjo was developed for members of the KSU Solok Radjo multipurpose cooperative in Alahan Panjang, West Sumatra, Indonesia. Feedback and bug reports are welcome on the feedback page.'],
      ],
    },
    apk: {
      h2: 'Install straight from the APK',
      p: 'The Google Play version is under review. In the meantime, install the app from this official APK file.',
      tombol: 'Download APK',
      ukuran: '83 MB, Android 7 or later',
      langkah: [
        ['Install', 'Open the downloaded file. If asked, allow your browser to install apps from unknown sources.'],
        ['Update', 'A newer APK installs over the old one. Your farm data stays.'],
        ['Move to Google Play', 'Back up first with Send, then All farms. Remove this APK, install from Play, then receive the backup file. The two cannot install over each other because their signatures differ.'],
      ],
    },
    ajakan: { h2: 'Tidy farm records, starting today.', p: 'Free, no account, and it keeps working on farms far from any signal.', alt: 'A father and child sitting at the edge of a coffee farm at dusk, looking at a phone together' },
    kaki: { tagline: 'Offline farm record app for farmers.', privasi: 'Privacy policy', masukan: 'Feedback', data: 'Catalog data', hak: 'LunaBlue', diperbarui: 'Updated' },
  },
} as const;

export type Teks = (typeof teks)[Bahasa];
