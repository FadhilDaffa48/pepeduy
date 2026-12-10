# Audit Landing Page ExamMate

Audit dilakukan pada **10 Desember 2026 (WIB)**. Acuannya adalah LP-01–LP-08 dan checklist bagian 11. [LANDING_PAGE_REQUIREMENTS.md](LANDING_PAGE_REQUIREMENTS.md)

Audit mencakup deployment publik dan versi workspace di `http://localhost:3000/`. [Landing page publik di Vercel](https://exammate-five.vercel.app/)

## Kesimpulan

**CTA utama versi publik belum sesuai dengan tindakan yang tersedia.** Tombol **Download ExamMate** di hero dan **Download app** di navbar membuka bagian `#download`, yang menjelaskan bahwa unduhan belum tersedia. Pengunjung harus mengeklik **Explore the online demo** untuk mencoba fitur. Versi workspace sudah menautkan CTA utama langsung ke demo. Build produksi masih gagal di footer, dan file TXT resmi belum ditemukan di workspace.

## Ketentuan wajib TK2

| ID | Status | Bukti dan penilaian |
| --- | --- | --- |
| **LP-01** Landing page dibangun dan dideploy | **Terpenuhi** | ExamMate tersedia di Vercel. Versi publik memuat landing page dan demo interaktif. Isinya berbeda dari versi workspace pada CTA dan footer. |
| **LP-02** Minimal satu CTA jelas, relevan, strategis, dan berfungsi | **Minimum terpenuhi, CTA utama publik perlu diperbaiki** | **Explore the online demo** di bagian akhir berfungsi dan sesuai dengan tujuan mencoba produk. Dua CTA yang paling menonjol menjanjikan unduhan yang belum tersedia. CTA utama workspace langsung membuka `#demo` dan lulus uji lokal. |
| **LP-03** Penerapan prinsip UI/UX | **Terpenuhi dengan catatan** | Alur dari manfaat, masalah, fitur, showcase, cara kerja, demo, hingga FAQ mudah dipindai. Hierarki CTA dan layout responsif terbukti pada lima viewport. Urutan fokus menu mobile bermasalah pada kedua versi. |
| **LP-04** Identitas brand konsisten | **Terpenuhi** | Header dan footer memakai lockup ExamMate. Plus Jakarta Sans dan palet navy, indigo, oranye, ungu, serta teal selaras dengan acuan logo Figma. Gaya ikon dan warna CTA juga konsisten. |
| **LP-05** Produk, manfaat, dan relevansi jelas | **Terpenuhi dengan catatan** | Hero menyebut konteks ujian mahasiswa dan menjelaskan manfaat menentukan prioritas belajar serta membuat jadwal berdasarkan waktu luang. Showcase dan demo memberi contoh konkret. Tambahkan konteks prototipe pada bagian **How it works** agar batas fitur yang bisa dicoba lebih cepat dipahami. |
| **LP-06** Semua elemen dan fungsi berjalan baik | **Belum terpenuhi** | Di publik, CTA unduhan tidak menghasilkan unduhan. Di kedua versi, pengguna keyboard melewati tautan menu mobile saat menekan `Tab` setelah membuka menu. Demo, FAQ, dan navigasi yang diuji berfungsi. Build workspace juga gagal. |
| **LP-07** URL dapat diakses melalui Internet | **Terpenuhi** | URL HTTPS mengembalikan HTTP `200` di sesi Chromium dan Firefox baru tanpa login. Gambar dan tautan langsung `/#demo` juga berhasil dimuat. |
| **LP-08** URL dicantumkan dalam TXT resmi | **Belum terverifikasi** | File `[KODE KELOMPOK]_TK2_LANDINGPAGE.txt` dan ZIP pengumpulan tidak ditemukan di workspace. Kode kelompok belum tersedia dalam materi yang diaudit. |

## Audit CTA dan alur pengunjung

| Penempatan | Versi publik | Versi workspace |
| --- | --- | --- |
| **Hero, utama** | **Download ExamMate** → `#download`. Bagian tujuan memberi tahu bahwa unduhan belum tersedia. Label dan hasil aksi tidak sesuai. | **Try the interactive demo** → `#demo`. Pengunjung langsung mendapat instruksi untuk memilih ujian dan mengatur waktu. |
| **Navbar** | **Download app** → `#download`, dengan kendala yang sama seperti hero. | **Try demo** → `#demo`. Tujuannya sesuai. Nama aksesibel perlu disamakan dengan teks yang terlihat. |
| **Hero, sekunder** | **See how it works** → `#how-it-works`. Berfungsi. | Tujuan dan hasil sama. Gaya tombol putih menjaga prioritas CTA utama yang berwarna indigo. |
| **Bagian akhir** | **Explore the online demo** → `#demo`. CTA yang berfungsi dan sesuai label ini muncul setelah FAQ, di bagian unduhan. | **Try the demo** dan **Interactive demo** di footer sama-sama membuka `#demo`. Penutup dengan CTA yang lebih menonjol bisa dipertimbangkan jika sesuai tujuan konversi. |

Pada lima viewport acuan, CTA utama terlihat penuh saat halaman dibuka. Tinggi tombol utama di hero **55 px** dan tombol navbar **44 px**. Kontras teks putih pada CTA indigo **6,29:1**. Pengujian tautan internal menempatkan judul bagian di bawah header. Pilihan ujian dan durasi benar-benar mengubah hasil demo. Sebagai contoh, **Human–Computer Interaction** pada durasi **240 menit** menghasilkan alokasi **144 + 72 + 24 menit**. Workspace juga lulus sembilan pemeriksaan kombinasi dari tiga ujian dan durasi 30, 45, serta 240 menit. Demo menjelaskan bahwa topik dan bobotnya memakai data contoh. [Hero](app/page.tsx#L30) · [Kontrol dan hasil demo](components/study-demo.tsx#L42)

## Temuan dan prioritas

### P0 — Sebelum mengumpulkan

1. **CTA utama publik mengarah ke unduhan yang belum tersedia.** Gunakan alur workspace untuk hero dan navbar apabila targetnya mencoba produk. Uji dari sesi baru bahwa sekali klik langsung membuka `#demo` dan pengguna dapat mengubah input. Jika target resmi GTM adalah unduhan, CTA tersebut memerlukan distribusi yang benar-benar bisa digunakan. [Versi publik, bagian unduhan](https://exammate-five.vercel.app/#download) · [Hero workspace](app/page.tsx#L30)
2. **Build kandidat rilis gagal.** `npm run build` dan `npm run typecheck` melaporkan `TS18047: 'element' is possibly 'null'` di `components/footer.tsx` baris 17 dan 20. Perbaiki pemeriksaan nilai `null` pada pengukuran area gulir dialog, ulangi build dan typecheck, lalu verifikasi pekerjaan yang dideploy pada URL publik. [Komponen footer](components/footer.tsx#L12)
3. **TXT pengumpulan belum terverifikasi.** Setelah deployment akhir lolos uji, pastikan `[KODE KELOMPOK]_TK2_LANDINGPAGE.txt` berisi URL HTTPS publik yang sama dan masuk ke ZIP TK2. [Aturan pengumpulan](LANDING_PAGE_REQUIREMENTS.md#12-pengumpulan-resmi)

### P1 — Aksesibilitas dan kejelasan aksi

- **Menu mobile melewati tautan saat mengetik `Tab`.** Di Chrome pada 390 × 844, tekan `Tab` sampai **Open menu**, tekan `Enter`, lalu `Tab` lagi. Fokus tetap pada toggle saat menu dibuka dan `Tab` berikutnya melompat ke CTA hero. Tautan menu bisa dijangkau dengan beberapa `Shift+Tab`. Sentuhan dan `Escape` berfungsi. Pastikan fokus masuk ke tautan pertama setelah menu terbuka, atau susun urutan DOM agar `Tab` berikutnya langsung masuk ke daftar. [Logika menu](components/navigation.tsx#L68) · [Susunan navbar](components/navigation.tsx#L100)
- **Nama aksesibel CTA navbar berbeda dari teks yang terlihat.** axe 4.14.1 menandai temuan `label-content-name-mismatch` pada kedua versi. Publik menampilkan **Download app** dengan nama aksesibel **Download ExamMate**. Workspace menampilkan **Try demo** dengan nama aksesibel **Try the interactive demo**. Samakan nama aksesibel dengan label visual agar perintah suara berdasarkan teks tombol dapat bekerja. [CTA navbar workspace](components/navigation.tsx#L125) · [WCAG 2.2 — Label in Name](https://www.w3.org/TR/WCAG22/#label-in-name)
- **Bagian cara kerja perlu menyebut prototipe secara eksplisit.** Bagian ini menyuruh pengunjung menambahkan tanggal ujian, topik, dan waktu luang. Demo browser hanya menawarkan ujian contoh dan durasi. Frasa seperti **How the prototype works** akan membantu pengunjung memahami perbedaan sebelum mencoba. Showcase dan FAQ sudah menyebut konteks prototipe. [Cara kerja](app/page.tsx#L136) · [FAQ produk](lib/site.ts#L8)

### P2 — Penyempurnaan

- **CTA hero terpotong pada viewport pendek.** Pada 720 × 450, batas bawah tombol ada di sekitar y=463 pada kedua versi. Tombol navbar tetap terlihat. Kurangi ruang vertikal hero atau atur ulang tata letak pada tinggi viewport kecil. Ukuran ini diuji sebagai viewport tambahan. Zoom browser 200% masih perlu diperiksa langsung. [Layout hero](app/globals.css#L85)
- **Elemen footer workspace dapat dirapikan.** Dua pintasan ikon dan tombol tutup dialog berukuran 42 × 42 px, sedikit di bawah sasaran rekomendasi 44 × 44 px. Pintasan memiliki nama sendiri, tetapi axe meminta pemeriksaan terhadap `aria-label` pada pembungkus `div`. Tinjau juga copy **Privacy Policy** agar penggunaan cookie, penyimpanan browser, dan data yang disebut sesuai dengan perilaku landing page serta demo yang akan dirilis. [Pintasan footer](components/footer.tsx#L70) · [Dialog Privacy](components/footer.tsx#L130) · [Ukuran kontrol](app/globals.css#L298)
- **Metadata dasar tersedia, pratinjau sosial bergambar belum ada.** Publik memiliki judul, deskripsi, favicon, dan teks Open Graph. Belum ada `og:image` atau canonical yang ditetapkan di HTML. `/robots.txt` dan `/sitemap.xml` mengembalikan `404`. Ini merupakan penyempurnaan opsional untuk tautan yang dibagikan dan penemuan halaman. [Metadata](app/layout.tsx#L12)

## Bukti QA

Pengujian browser memakai Chromium 159 dan Firefox 159 dengan sesi baru. Ukuran viewport dan pengukuran di bawah diambil dari Chromium setelah halaman selesai memuat. Simulasi sentuh memakai viewport 390 × 844. Pemeriksaan acuan brand mengacu pada Figma **Logo ExamMate**. Nama layar **Prioritas**, **Detail Alasan**, dan **Jadwal** juga ditemukan pada prototipe **Iterasi 3**, sejalan dengan rangkaian visual di halaman. [Acuan logo](https://www.figma.com/design/ZhWU9WBcIoNxrDwUaiftLJ/HI-Fi-PPD?node-id=265-99) · [Prototipe Iterasi 3](https://www.figma.com/design/ZhWU9WBcIoNxrDwUaiftLJ/HI-Fi-PPD?node-id=698-9775)

| Viewport | Batas bawah CTA hero publik / workspace | Overflow horizontal setelah pemuatan |
| --- | --- | --- |
| 360 × 640 | 427 / 427 px | Tidak ada |
| 390 × 844 | 427 / 427 px | Tidak ada |
| 768 × 1024 | 469 / 469 px | Tidak ada |
| 1024 × 768 | 505 / 502 px | Tidak ada |
| 1440 × 900 | 618 / 634 px | Tidak ada |
| 720 × 450 | 463 / 463 px | Tidak ada |

| Pemeriksaan | Hasil |
| --- | --- |
| Navigasi dan aset | Tautan internal memiliki target yang valid. Klik CTA dan navigasi yang diuji membuka bagian tujuan. Semua gambar yang diperiksa berhasil dimuat. Tidak ada error JavaScript atau respons gagal selama skenario utama. |
| Interaksi dan semantik | Demo, empat FAQ, dan menu lewat sentuhan lulus. Dialog About, Privacy, dan Terms di workspace terbuka dan dapat ditutup, dengan fokus kembali ke pemicu. Ada satu H1 utama, skip link, alt text pada screenshot produk, label input, dan status hasil demo. `prefers-reduced-motion` menghasilkan gulir tanpa animasi dalam uji Chromium. |
| Aksesibilitas otomatis | axe 4.14.1 menemukan perbedaan nama CTA navbar. Sebagian teks pada visual bertumpuk perlu pemeriksaan kontras manual. Teks deskripsi hero terukur **7,25:1** dan CTA utama **6,29:1**. |
| Lighthouse publik | Lighthouse 13.5.0, satu simulasi mobile. Performance **99**, Accessibility **100**, Best Practices **100**, SEO **100**, dan Agentic Browsing **100**. Pengukuran lab mencatat LCP **2,0 s**, CLS **0**, dan TBT **50 ms**. Hasil ini melengkapi uji interaksi dan axe. INP serta Core Web Vitals pengguna nyata belum terukur. |
| Pemeriksaan kode | `npm run lint` lulus dengan empat warning `no-unused-vars` di `.github/modernize/.runtime/agent-hooks/guardModernizeDelegation.mjs`. `npm run build` dan `npm run typecheck` gagal pada footer. Repository tidak menyediakan skrip `test`. |

PRD dan dokumen GTM tidak ditemukan di workspace. Kesesuaian tujuan konversi dengan GTM serta pemahaman copy oleh mahasiswa target masih perlu divalidasi. Pengujian ini memakai browser desktop dan emulasi mobile. Perangkat fisik, screen reader, serta zoom browser 200% belum diuji. Setelah perbaikan dan deployment, ulangi pemeriksaan CTA hero dan navbar, urutan fokus menu, demo, serta URL `/#demo` dari sesi baru sebelum mencantumkan URL di TXT resmi.
