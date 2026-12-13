export const projects = [
  {
    id: "01", label: "PROYEK KLIEN", name: "Fotomotif", category: "Proyek klien · Pengembangan backend", kind: "fotomotif",
    title: "Marketplace foto otomotif untuk pengendara dan fotografer",
    description: "Fotomotif adalah marketplace foto otomotif yang mempertemukan pengendara dengan fotografer. Saya berkontribusi pada backend untuk pengelolaan profil dan koleksi, pengajuan fotografer, penerbitan foto, serta pembelian dan unduhan foto digital.",
    context: "Proyek klien berbayar", status: "Privat", stack: "TypeScript, SvelteKit, PostgreSQL, Midtrans", url: "",
    video: "/video/landing-fotomotif.mp4",
    caseStudy: {
      intro: "Fotomotif membantu pengendara menemukan dan membeli foto kendaraan mereka dari katalog. Fotografer bisa mengajukan akses jual, mengunggah foto, dan menerbitkannya untuk dijual. Fotomotif dikembangkan bersama tim untuk klien, dengan fokus kontribusi saya pada backend.",
      sections: [
        {
          heading: "Profil dan koleksi pengendara",
          paragraphs: [
            "Saya berkontribusi pada pengelolaan profil pengguna dan Koleksi Saya. Pengguna dapat memperbarui informasi profil serta menyimpan data motor dan foto referensinya. Setelah membeli foto, pengguna dapat melihat hasil pembeliannya di tab Foto Dibeli dan mengunduh file asli dari akun yang melakukan pembelian.",
          ],
        },
        {
          heading: "Pengajuan fotografer dan penerbitan foto",
          paragraphs: [
            "Saya mengerjakan alur pengajuan dan peninjauan fotografer, termasuk cara pengajuan dikembalikan saat ada bagian yang perlu diperbaiki. Peninjau bisa meminta revisi pada bagian tertentu. Misalnya, jika yang perlu diperbaiki hanya bio, pemohon bisa memperbaruinya dan mengirim ulang pengajuan dengan dokumen identitas yang sudah tersimpan.",
            "Setelah mendapat akses jual, fotografer bisa mengunggah foto. Saya juga berkontribusi pada pemrosesan unggahan yang menyiapkan pratinjau bertanda air di latar belakang. Fotografer bisa melihat status pemrosesan dan menerbitkan foto ketika pratinjaunya siap.",
          ],
        },
        {
          heading: "Pembelian dan akses foto asli",
          paragraphs: [
            "Saya berkontribusi pada alur pembelian dari keranjang dan penyelesaian pesanan hingga pembayaran lewat Midtrans, termasuk QRIS dan rekening virtual. Status pembayaran menentukan kapan foto asli tersedia di Koleksi Saya. Selama pembayaran masih menunggu verifikasi, akses unduh belum diberikan. Setelah pembayaran terverifikasi, pembeli bisa membuka kembali koleksinya dan mengunduh foto dari sana.",
          ],
        },
      ],
    },
  },
  {
    id: "02", label: "PROYEK KLIEN", name: "Raffseal", category: "Proyek klien · Pengembangan backend", kind: "raffseal",
    title: "Dashboard operasional untuk pemasok komponen industri",
    description: "Raffseal adalah aplikasi operasional yang tim saya bangun untuk PT Indonusa Raffseal, pemasok komponen industri. Saya mengembangkan backend Laravel untuk persetujuan pesanan pelanggan, pencatatan stok dari pembelian dan penjualan, serta riwayat aktivitas pengguna.",
    context: "Proyek klien", status: "Privat", stack: "PHP, Laravel, Filament, Livewire", url: "",
    website: "https://indoraffseal.com/",
    video: "/video/raffseal-preview.mp4",
    caseStudy: {
      intro: "Raffseal membantu tim operasional memantau pesanan pelanggan, stok, pembelian, dan penjualan dalam satu dashboard. Proyek ini dikembangkan bersama tim untuk PT Indonusa Raffseal, dengan fokus kontribusi saya pada backend.",
      sections: [
        {
          heading: "Persetujuan dan revisi pesanan",
          paragraphs: [
            "Saya mengerjakan alur pengajuan, peninjauan, dan persetujuan PO pelanggan. Saat pesanan dikembalikan untuk revisi, staf dapat memperbaikinya dan mengajukan ulang. Catatan dari peninjauan sebelumnya tetap tersedia, sehingga tim bisa menelusuri perubahan meski pesanan beberapa kali direvisi. Status persetujuan dan progres pekerjaan dicatat terpisah agar tim bisa melihat apakah pesanan sudah disetujui dan apakah pengerjaannya sudah dimulai.",
          ],
        },
        {
          heading: "Pencatatan stok dan konversi satuan",
          paragraphs: [
            "Saya berkontribusi pada pencatatan stok dari pembelian dan penjualan. Produk bisa masuk dan keluar dengan satuan berbeda. Misalnya, produk dibeli per set dan dijual per unit. Sistem memakai konversi yang ditetapkan untuk produk tersebut agar kedua transaksi tercatat dalam saldo stok yang sama.",
          ],
        },
        {
          heading: "Hak akses dan pemantauan aktivitas",
          paragraphs: [
            "Saya mengerjakan pembatasan tindakan berdasarkan peran serta pencatatan aktivitas pengguna. Tim dapat menelusuri siapa yang mengajukan dan meninjau pesanan. Saya juga berkontribusi pada filter periode agar tim bisa melihat tren pesanan dan penjualan dalam rentang tanggal yang dibutuhkan.",
          ],
        },
      ],
    },
  },
  {
    id: "03", label: "PROYEK SKRIPSI", name: "AcadAgent", category: "Proyek skripsi · Pengembangan full-stack", kind: "acadagent",
    title: "Sistem manajemen tugas akademik dengan penentuan prioritas dan penjadwalan",
    description: "AcadAgent membantu mahasiswa mencatat tugas, menentukan tugas yang perlu didahulukan, dan menyusun jadwal pengerjaan. Saya mengembangkan backend dan antarmukanya, termasuk mekanisme prioritas berbasis AHP dan SAW serta penjadwalan berdasarkan waktu yang tersedia.",
    context: "Proyek skripsi",
    stack: "Laravel, PostgreSQL, Next.js, TypeScript, Google Calendar API",
    demo: "https://skripsi-frontend-psi.vercel.app/",
    video: "/video/acadagent-preview.mp4",
    url: "",
    caseStudy: {
      role: "Pengembangan full-stack",
      intro: "AcadAgent membantu mahasiswa mengelola beberapa tugas yang perlu dikerjakan dalam waktu bersamaan. Saya mengembangkan sistem ini sebagai proyek skripsi, mulai dari perancangan basis data dan REST API hingga antarmuka untuk mencatat tugas, melihat rincian prioritas, dan menyusun jadwal pengerjaan.",
      sections: [
        {
          heading: "Penentuan prioritas tugas",
          paragraphs: [
            "Saya menggunakan konsep *urgensi* dan *kepentingan* dari Eisenhower Matrix sebagai dasar untuk memilih empat kriteria: *tenggat*, *progres*, *bobot nilai*, dan *tingkat kesulitan*. AHP digunakan untuk menentukan bobot keempat kriteria berdasarkan penilaian perbandingan berpasangan dari enam dosen. SAW kemudian digunakan untuk menghitung skor setiap tugas dari nilai kriteria dan bobotnya.",
            "Sistem mengurutkan tugas dari skor tertinggi. Pengguna dapat membuka rincian skor untuk melihat kontribusi setiap kriteria. Pada 20 skenario uji, peringkat sistem memiliki korelasi Spearman sebesar 0,8015 dengan peringkat pembanding yang dibentuk dari penilaian 28 mahasiswa.",
          ],
        },
        {
          heading: "Pencatatan tugas dari gambar, PDF, dan teks",
          paragraphs: [
            "Saya mengintegrasikan Vision AI untuk mengambil informasi tugas dari gambar atau PDF, serta LLM untuk memproses deskripsi tugas dalam bahasa bebas. Pengguna dapat memeriksa dan menyunting hasilnya sebelum menyimpan tugas. LLM juga membantu memperkirakan *tingkat kesulitan*, salah satu nilai yang digunakan dalam perhitungan skor prioritas.",
          ],
        },
        {
          heading: "Penjadwalan dan sinkronisasi kalender",
          paragraphs: [
            "Saya mengembangkan penjadwalan yang membagi tugas menjadi sesi berdasarkan urutan prioritas, estimasi durasi, tenggat, dan waktu yang disediakan pengguna. Jika waktu yang tersedia sebelum tenggat belum cukup, sistem menampilkan peringatan. Sesi pengerjaan yang sudah disusun dapat disinkronkan ke Google Calendar.",
          ],
        },
      ],
    },
  },
  {
    id: "04", label: "PROYEK PARUH WAKTU", name: "MeyJuice ERP", category: "Pekerjaan paruh waktu · Pengembangan full-stack", kind: "meyjuice",
    title: "Sistem internal untuk produksi dan persediaan buah beku",
    description: "Saya mengembangkan REST API dan dashboard internal MeyJuice untuk mencatat penerimaan bahan baku, pemakaian stok dalam produksi, dan penyiapan produk jadi untuk pesanan.",
    context: "Proyek internal MeyJuice", status: "Akses terbatas",
    stack: "PHP, Laravel, MySQL, Next.js, TypeScript, REST API", url: "",
    image: "/img/meyjuice-erp.png", video: "",
    caseStudy: {
      role: "Pengembangan full-stack",
      intro: "MeyJuice ERP membantu tim mencatat perjalanan stok dari penerimaan bahan baku, pemakaian untuk produksi, hingga produk jadi disiapkan untuk pesanan. Saya mengembangkan REST API dan dashboard untuk mendukung operasional MeyJuice. Kebutuhannya berangkat dari alur kerja sehari-hari, ketika buah datang beberapa kali, matang pada waktu berbeda, dan baru dipacking setelah dibekukan.",
      sections: [
        {
          heading: "Pemakaian bahan baku dan pencatatan produksi",
          paragraphs: ["Saya mengembangkan alur produksi yang menghitung kebutuhan bahan dari resep produk. Sistem menggunakan FIFO untuk menentukan batch stok yang dicatat sebagai terpakai, mulai dari batch yang lebih dulu masuk. Jika stok satu batch kurang, sistem mengambil sisanya dari batch berikutnya. Setiap proses produksi mencatat bahan yang terpakai, menghitung biaya bahan per unit, dan menambah batch produk jadi."],
        },
        {
          heading: "Mutasi stok dan stok opname",
          paragraphs: ["Saya mengembangkan riwayat mutasi stok per batch untuk bahan baku dan produk jadi. Tim bisa melihat bagaimana saldo berubah setelah bahan diterima, dipakai untuk produksi, atau disesuaikan. Saat stok opname, tim memasukkan hasil hitung fisik dan membandingkannya dengan saldo di sistem. Selisih dicatat sebagai penyesuaian ketika opname diselesaikan."],
        },
        {
          heading: "Reservasi, pesanan, dan laporan",
          paragraphs: ["Saya mengembangkan reservasi stok agar tim bisa menahan produk untuk kebutuhan tertentu sambil tetap melihat jumlah yang tersedia. Sistem juga mencatat proses pesanan dari pembuatan dan konfirmasi hingga pemenuhan atau pembatalan. Dashboard menampilkan laporan penjualan, pemakaian bahan, dan limbah produksi. Tindakan operasional seperti menjalankan produksi, menyelesaikan opname, dan mengelola pesanan dibatasi sesuai peran pengguna."],
        },
      ],
    },
  },
  {
    id: "05", label: "PROYEK KULIAH", name: "Kedai Djanggo", category: "Proyek kuliah · UMKM", kind: "djanggo",
    title: "Sistem pemesanan makanan untuk UMKM",
    description: "Dikembangkan untuk UMKM sebagai bagian dari tugas kuliah. Aplikasi ini mencakup pemesanan lewat kode QR, keranjang pelanggan, pembayaran Midtrans, dan antarmuka admin untuk mengelola pesanan, menu, sesi kasir, serta laporan.",
    context: "Tugas kuliah untuk UMKM", status: "Repositori publik",
    stack: "Laravel · Blade · Alpine.js · Tailwind CSS · Midtrans", url: "https://github.com/azra-ahmad/kedai-djanggo",
    note: "Monitor menampilkan antarmuka admin, sementara ponsel menampilkan antarmuka pelanggan.",
  },
  {
    id: "06", label: "PROYEK KULIAH", name: "JudolCrusher", category: "Proyek kuliah · Penulisan ilmiah", kind: "judolcrusher",
    title: "Penyaringan komentar spam judi online di YouTube",
    description: "Dikembangkan untuk Penulisan Ilmiah pada 2025. JudolCrusher menggunakan SVM dan pencocokan pola untuk mendeteksi dugaan spam judi online di komentar YouTube. Pengguna dapat meninjau hasil, mengoreksi label, dan menghapus spam dari video mereka sendiri.",
    context: "Penulisan Ilmiah · Penelitian kuliah", status: "Repositori privat",
    stack: "Python · Flask · scikit-learn · YouTube Data API · Google OAuth",
    url: "", video: "/video/judolcrusher-preview.mp4",
    note: "Video menampilkan antarmuka terbaru.",
  },
];

export const otherProjects = [
  { name: "CrowdCast", description: "Nonton bareng dan obrolan · Tugas jaringan komputer", stack: "Python / Flask / TCP / UDP", url: "https://github.com/azra-ahmad/CrowdCast" },
  { name: "Katalog Film", description: "Katalog film dan antarmuka admin", stack: "PHP / CodeIgniter", url: "https://github.com/azra-ahmad/katalog-film" },
  { name: "ZooQuiz", description: "Kuis web bertema hewan", stack: "Next.js / TypeScript", url: "https://github.com/azra-ahmad/ZooQuiz" },
  { name: "Libo", description: "Aplikasi desktop untuk pengelolaan perpustakaan", stack: "Java / Spring Boot", url: "https://github.com/azra-ahmad/libo" },
];
