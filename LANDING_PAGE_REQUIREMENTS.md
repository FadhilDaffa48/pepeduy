# Landing Page Requirements & UI/UX Guidelines

> Pengelolaan Produk Digital (PPD) — Tugas Kelompok 2, Gasal 2026/2027, Fakultas Ilmu Komputer Universitas Indonesia.
> Dokumen spesifikasi implementasi dan audit landing page. Bobot landing page: 20% dari nilai TK2.

## 1. Scope dan prioritas

Landing page adalah halaman publik yang memperkenalkan produk digital, menjelaskan manfaat dan relevansinya bagi target pengguna, serta mengarahkan pengunjung melakukan tindakan yang sesuai dengan tujuan produk. Fokus tugas adalah landing page sederhana yang berfungsi, bukan membangun seluruh aplikasi produksi.

Gunakan hierarki persyaratan berikut:

- **WAJIB (TK2):** persyaratan eksplisit dokumen tugas; harus dipenuhi.
- **PRINSIP (PPD 12):** konsep UI/UX dari materi kuliah yang mendukung pemenuhan kriteria UI/UX dan brand identity.
- **REKOMENDASI:** keputusan desain, teknis, dan acceptance criteria operasional untuk membantu implementasi; bukan rubrik resmi tambahan.

Jika terjadi konflik, prioritaskan ketentuan TK2, PRD, hasil iterasi prototipe, dan strategi GTM yang sudah disepakati. Jangan mengarang nama produk, fitur, harga, persona, jumlah pengguna, testimoni, atau klaim yang tidak didukung dokumen produk.

## 2. Seluruh ketentuan resmi landing page (WAJIB)

Sumber: TK2-Ganjil 2627-v1-4, Bagian 3, halaman 2.

| ID | Ketentuan resmi (parafrasa) | Bukti pemenuhan yang disarankan |
| --- | --- | --- |
| LP-01 (a) | Kembangkan landing page sederhana untuk produk digital kelompok dan deploy agar dapat diakses publik. | Halaman produk tersedia melalui URL publik. |
| LP-02 (b) | Minimal satu CTA yang jelas, relevan dengan tujuan produk, dan ditempatkan secara strategis untuk mendorong tindakan yang diharapkan. | CTA utama terlihat, berlabel jelas, dan menjalankan tindakan yang benar. |
| LP-03 (c) | Terapkan konsep UI/UX design. | Audit information architecture, interaksi, hierarchy, composition, dan responsivitas. |
| LP-04 (d) | Implementasikan brand identity secara konsisten. | Logo, warna, tipografi, ikon, gaya visual, dan tone of voice selaras. |
| LP-05 (e) | Sampaikan content dan value proposition dengan jelas sehingga pengunjung memahami produk, manfaat, dan relevansinya. | Pengunjung dapat menjelaskan apa produk ini, untuk siapa, dan manfaatnya. |
| LP-06 (f) | Seluruh elemen dan fungsi landing page berjalan dengan baik. | Semua tautan, tombol, menu, formulir (jika ada), dan interaksi diuji. |
| LP-07 (g) | Link dapat diakses via Internet. | URL production diuji dari browser tanpa sesi login pemilik. |
| LP-08 (h) | Cantumkan link landing page dalam file `.txt`. | `[KODE KELOMPOK]_TK2_LANDINGPAGE.txt` berisi URL publik yang benar. |
| REF-01 (i) | Contoh landing page disediakan pada tautan referensi tugas. | [Pawpal](https://pawpal2.netlify.app) — referensi, bukan layout wajib. |

Butir (i) merupakan penyediaan contoh, bukan kewajiban meniru desain tersebut. Contoh tidak ditelaah dalam penyusunan dokumen ini; URL diambil langsung dari hyperlink PDF tugas. Dokumen TK2 tidak menetapkan jumlah section, teknologi, hosting tertentu, jumlah CTA selain minimum satu, maupun subbobot masing-masing kriteria.

## 3. Product understanding dan content strategy

**Dasar:** TK2 Bagian 1–3; PPD 12 slide 6–11. Product-Market Fit Pyramid menghubungkan target customer, underserved needs, value proposition, feature set, dan UX. Landing page perlu merepresentasikan hubungan tersebut, bukan sekadar tampil menarik.

### 3.1 Sumber kebenaran produk (REKOMENDASI)

Sebelum menulis copy atau mengubah desain, periksa PRD TK1, prototipe high-fidelity hasil iterasi, brand assets/design system, serta dokumen GTM. Ambil informasi berikut:

- Nama produk, kategori, persona dan target market.
- Masalah utama dan kebutuhan pengguna yang belum terpenuhi.
- Customer Value Proposition (CVP), positioning, manfaat, dan pembeda produk.
- Fitur yang benar-benar termasuk dalam scope produk.
- Conversion goal dan destination CTA yang sesuai dengan fase peluncuran.
- Pricing atau status ketersediaan hanya jika telah disepakati.

Gunakan positioning dan messaging yang konsisten dengan STP, Customer Buying Journey, serta CVP pada GTM (TK2 Bagian 2). Tidak perlu menampilkan CAC, LTV, atau strategi retensi internal pada landing page hanya karena diwajibkan dalam dokumen GTM.

### 3.2 Value proposition dan UX writing

- Headline menyampaikan outcome utama atau tujuan produk, bukan slogan abstrak semata.
- Subheadline menjelaskan produk, siapa penggunanya, dan bagaimana produk membantu.
- Ubah daftar fitur menjadi manfaat konkret: fitur → cara kerja → manfaat pengguna.
- Tunjukkan pembeda yang dapat dipertanggungjawabkan; hindari superlatif kosong.
- Gunakan bahasa yang dipahami pengguna, bukan jargon industri atau istilah internal (PPD 12 slide 58).
- Teks harus mudah dipindai: heading deskriptif, paragraf pendek, dan label tindakan spesifik.
- Gunakan satu bahasa dan tone yang konsisten dengan target pengguna; jangan gunakan lorem ipsum pada production.
- Jangan membuat social proof palsu, partner logo tanpa dasar, atau klaim fitur yang belum ada. Tandai preview/prototipe secara jujur.

Template copy (isi berdasarkan dokumen produk, bukan sebagai teks final):

```text
Headline: [Manfaat utama untuk target pengguna]
Subheadline: [Nama produk] membantu [target pengguna] melakukan [aktivitas]
             dengan [solusi/pembeda yang tervalidasi].
Primary CTA: [Tindakan spesifik yang tersedia]
```

## 4. UX framework: dari kebutuhan hingga tampilan

**PRINSIP — PPD 12 slide 7–11 dan 24–33.** Great UX menggabungkan manfaat yang bernilai, usability (kemudahan penggunaan dan minim frustrasi), serta delight (pengalaman yang menimbulkan emosi positif).

### 4.1 The Elements of User Experience — Jesse James Garrett

| Lapisan (dari abstrak ke konkret) | Konsep slide 9–10 | Penerapan landing page |
| --- | --- | --- |
| Strategy | User needs dan site objectives | Tentukan kebutuhan persona dan tujuan conversion. |
| Scope | Functional specifications dan content requirements | Tentukan konten, CTA, navigasi, serta fitur yang diperlukan. |
| Structure | Interaction design dan information architecture | Rancang alur pengunjung dan struktur informasi. |
| Skeleton | Interface design, navigation design, information design | Susun wireframe, tombol, menu, dan urutan section. |
| Surface | Visual design | Terapkan brand, typography, layout, warna, dan grafis. |

### 4.2 UX Design Iceberg

Slide 25 menempatkan visual design di permukaan, di atas interaction design, information architecture, dan conceptual design. Jangan mempercantik permukaan sambil mengabaikan kebutuhan atau alur pengguna.

- **Conceptual design:** definisikan apa produk ini, siapa penggunanya, dan alasan solusi relevan.
- **Information architecture:** susun struktur halaman/situs, pengelompokan informasi, sitemap bila diperlukan, serta wireframe untuk tata letak.
- **Interaction design:** tentukan bagaimana pengunjung berinteraksi dengan navigasi, CTA, controls, dan formulir; gunakan user flow/flowchart untuk kondisi bercabang.
- **Visual design:** tentukan tampilan melalui warna, font, grafis, grid, mockup, dan UI specification.

Slide 26 mengelompokkan elemen UX menjadi information architecture, interaction design, dan visual design. Conceptual design juga ditampilkan pada model iceberg sebagai landasan.

## 5. Information architecture dan struktur landing page

**PRINSIP:** PPD 12 slide 26–29, 48, 53–56. **REKOMENDASI:** urutan section di bawah adalah baseline yang dapat diadaptasi; bukan daftar section wajib.

| Section | Isi yang disarankan | Tujuan |
| --- | --- | --- |
| Header / navigation | Logo, link menuju bagian yang relevan, CTA jika sesuai | Orientasi dan akses cepat. |
| Hero / above the fold | Headline, subheadline, primary CTA, visual produk | Memperkenalkan value proposition tanpa perlu scroll. |
| Problem / user needs | Masalah yang familiar bagi persona | Membuat pengunjung memahami relevansi produk. |
| Benefits / key features | Fitur utama yang terhubung ke manfaat | Menjelaskan bagaimana produk menyelesaikan masalah. |
| Product showcase | Screenshot, mockup asli, atau demo yang relevan | Memberikan gambaran penggunaan produk. |
| How it works (opsional) | Langkah singkat menggunakan produk | Mengurangi kebingungan dan hambatan adopsi. |
| Differentiation / trust (opsional) | Pembeda dan bukti yang benar-benar tersedia | Menjawab keraguan pengguna. |
| Pricing / FAQ (opsional) | Informasi harga yang telah disepakati atau pertanyaan umum | Mengurangi ketidakpastian sebelum conversion. |
| Final CTA | Penguatan manfaat dan CTA yang sama atau selaras | Memfasilitasi tindakan setelah membaca konten. |
| Footer | Identitas produk, tautan/kontak yang valid jika tersedia | Penutup dan navigasi tambahan. |

Jangan memasukkan section opsional tanpa tujuan. Gabungkan bagian yang berulang. Gunakan heading berjenjang (satu H1 utama, H2 untuk section, H3 bila diperlukan). Link navigasi harus sesuai dengan section atau halaman yang benar-benar tersedia.

### 5.1 Above the fold

PPD 12 slide 56 membandingkan landing page dengan CTA di atas dan di bawah batas layar awal. Informasi dan aksi penting sebaiknya berada di area yang langsung terlihat tanpa scroll.

- Prioritaskan identitas produk, headline, penjelasan singkat dan CTA utama dalam viewport pertama.
- Visual hero memperjelas produk, bukan mengalahkan pesan utama.
- Jangan menghabiskan seluruh viewport untuk whitespace, navbar, gambar, atau animasi.
- Periksa langsung pada beberapa ukuran layar: fold bergantung pada viewport, bukan tinggi piksel tetap.

### 5.2 User journey (contoh)

```text
Arrival → Understand product → Recognise relevance → Explore benefits/demo
        → Build confidence → Click primary CTA → Destination / confirmation
```

Pengunjung yang sudah yakin juga dapat langsung melakukan CTA dari hero. Tidak semua pengunjung harus melewati seluruh section.

## 6. Interaction design dan CTA

**PRINSIP:** PPD 12 slide 5, 8, 26, 30–33, 56. **WAJIB:** TK2 LP-02 dan LP-06.

### 6.1 CTA strategy

- Minimal satu CTA utama yang relevan dengan tujuan produk.
- Letakkan CTA utama secara strategis, utamanya di hero; pengulangan di akhir halaman diperbolehkan.
- Beri CTA utama prioritas visual melalui posisi, ukuran, dan kontras. CTA sekunder tidak boleh bersaing dengan tujuan utama.
- Gunakan label spesifik, misalnya `Coba Demo`, `Daftar Waitlist`, atau `Mulai Belajar`, hanya jika tindakan tersebut benar-benar tersedia.
- Arah CTA harus sesuai dengan label. Jangan gunakan tautan `#` kosong, tombol palsu, atau pesan sukses yang tidak mencerminkan aksi nyata.
- Jika hanya prototipe tersedia, arahkan ke demo/prototipe dan gunakan label yang jujur; tidak perlu membangun backend penuh untuk menyimulasikan fitur produk.

### 6.2 Behaviour dan states (REKOMENDASI)

- Navigasi internal menuju section yang tepat dan tidak tertutup header.
- Menu mobile dapat dibuka, ditutup, dan digunakan melalui keyboard maupun sentuhan.
- Berikan state default, hover (jika relevan), focus, active, disabled (jika diperlukan), serta loading/success/error untuk operasi asinkron.
- Jika ada form: label eksplisit, validasi input, pesan error yang mudah dimengerti, feedback hasil submit, dan integrasi nyata sebelum mengklaim menerima data.
- Tidak ada dead end: pengguna dapat kembali, menutup dialog, atau memilih langkah lain.
- Animasi bersifat pendukung, tidak menghalangi konten atau aksi; hormati preferensi reduced motion.
- Jangan menambahkan carousel, modal, accordion, atau animasi kompleks bila tidak membantu tujuan pengguna.

## 7. Visual design dan brand identity

**WAJIB:** LP-04. **PRINSIP:** PPD 12 slide 34–50, 52–57.

### 7.1 Color theory dan palette

- Materi mengenalkan RYB, CMYK, RGB, warna warm/cool, dan color wheel. Untuk website, gunakan representasi warna digital (misalnya HEX/RGB).
- Slide 40: setiap kanal RGB bernilai 0–255; HEX merupakan salah satu representasinya.
- Slide 41: tint = hue + putih; shade = hue + hitam; tone = hue + abu-abu.
- Slide 42: tentukan core colors, accent colors, neutral/white, link colors, dan error colors sesuai kebutuhan.
- Gunakan warna brand yang sama pada komponen berulang; bedakan peran primary, surface, text, border, dan feedback.
- Warna harus mendukung hierarki dan keterbacaan, bukan dekorasi tanpa tujuan.

### 7.2 Typography

- Materi slide 43–44 membedakan serif/sans-serif dan proportional/monospace serta penggunaan font untuk heading dan body.
- Definisikan font-family, font-size, font-weight, line-height, dan gaya teks secara konsisten. Gunakan text decoration/style/shadow seperlunya.
- Satu keluarga font dengan beberapa weight atau dua keluarga yang selaras merupakan pilihan implementasi, bukan aturan jumlah font yang wajib.
- Heading lebih menonjol daripada body; body text harus mudah dibaca di mobile dan desktop.
- Hindari terlalu banyak jenis font, ukuran acak, dan paragraf panjang tanpa jeda.

### 7.3 Graphics dan imagery

- Slide 45: pertimbangkan logo primary/secondary, hero image berupa foto atau ilustrasi, fokus pada pengguna atau produk, serta ikon yang sudah dikenal atau baru.
- Gunakan logo dan aset asli produk; jaga proporsi, clear space, dan konsistensi versi logo.
- Pilih hero visual yang membantu pemahaman; screenshot/mockup produk lebih tepat jika menunjukkan manfaat secara nyata.
- Gunakan satu gaya ikon yang konsisten. Ikon asing perlu label yang membantu pemahaman.
- Hindari mockup fitur yang tidak sesuai prototipe, stock image generik yang tidak relevan, dan ornamen berlebihan.

### 7.4 Grid, alignment, spacing

- Slide 46–48 memperlihatkan grid 12 kolom, gutter, dan penggunaan blok dengan lebar bervariasi. Contoh 970 px dengan kolom 68 px dan gutter 14 px adalah ilustrasi, bukan ukuran wajib.
- Gunakan grid/container dan alignment yang konsisten; komposisi dapat berubah sesuai kebutuhan konten.
- Gunakan spacing scale yang berulang dan konsisten. Kelompok yang berhubungan lebih dekat daripada kelompok berbeda.
- Jangan membuat setiap section berupa card grid yang identik jika hierarki konten membutuhkan pola berbeda.
- Dokumentasikan visual tokens dan perilaku komponen melalui mockup/UI spec (slide 49–50).

### 7.5 Gestalt principles (slide 52)

| Prinsip | Makna | Implementasi |
| --- | --- | --- |
| Figure and Ground | Objek utama dapat dibedakan dari latar. | Kontras CTA, text, dan visual terhadap background. |
| Similarity | Elemen serupa dianggap bagian dari kelompok yang sama. | Gaya card, tombol, dan ikon yang konsisten untuk fungsi serupa. |
| Proximity | Elemen berdekatan dipersepsikan saling terkait. | Judul dan deskripsi berdekatan; antar-section memiliki jarak lebih besar. |
| Closure | Pikiran dapat melengkapi bentuk visual yang tidak lengkap. | Gunakan bentuk/ikon sederhana yang tetap mudah dikenali tanpa mengorbankan kejelasan. |

### 7.6 Visual hierarchy (slide 53–56)

Visual hierarchy memengaruhi bagaimana pengguna melakukan scanning dan membaca halaman.

- **Position:** bagian atas cenderung lebih penting; kiri biasanya dipindai lebih awal dalam bahasa left-to-right. Sesuaikan dengan layout dan konteks.
- **Size:** elemen lebih besar cenderung menarik perhatian lebih dahulu.
- **Color & contrast:** elemen dengan kontras lebih tinggi dapat tampil lebih dominan.
- Urutan fokus yang ditargetkan: headline/value proposition → CTA → visual pendukung dan manfaat → informasi tambahan.
- Jangan memberi semua elemen ukuran, warna, atau bobot visual yang sama.

### 7.7 Principles of Composition (slide 57)

| Prinsip | Kriteria desain |
| --- | --- |
| Unity | Halaman terasa sebagai satu kesatuan melalui keselarasan komponen, gaya dan brand. |
| Contrast | Variasi warna, ukuran, posisi, dan susunan memperjelas fokus dan menciptakan ketertarikan. |
| Balance | Bobot visual tersebar secara seimbang; simetri tidak wajib. |
| Use of space | Whitespace cukup agar konten tidak sesak, tetapi tidak menciptakan kekosongan berlebihan. |

### 7.8 Design system (REKOMENDASI)

Ambil tokens dari Figma/prototipe hasil iterasi bila tersedia. Jangan mengganti identitas brand tanpa alasan. Definisikan nilai aktual dalam CSS variables atau konfigurasi styling: brand primary/secondary, accent, background, surface, text, muted, border, feedback colors, typography, spacing, container, radius, shadow, dan focus states. Gunakan komponen yang reusable. Hindari tren visual seperti gradient, glassmorphism, glow, rounded card, atau animasi yang berlebihan apabila tidak sesuai brand.

## 8. Responsive design dan accessibility

**PRINSIP:** PPD 12 slide 58: responsive design, multiple screen sizes, dan mobile-first. Detail berikut adalah **REKOMENDASI** implementasi, bukan angka yang ditetapkan dosen.

- Mulai dari mobile layout, lalu perluas untuk tablet dan desktop.
- Uji setidaknya viewport 360, 390, 768, 1024, dan 1440 px; tidak ada horizontal overflow atau konten terpotong.
- Reflow hero dan feature grid ke satu kolom saat ruang terbatas; jangan sekadar mengecilkan desktop layout.
- Pastikan CTA dan navigasi dapat digunakan pada layar kecil tanpa zoom.
- Gunakan semantic HTML (`header`, `nav`, `main`, `section`, `footer`), heading berurutan, label form, dan alt text untuk gambar informatif.
- Keyboard navigation dan visible focus harus bekerja; gunakan button untuk aksi dan link untuk navigasi.
- Target aksesibilitas yang disarankan: rasio kontras minimal 4.5:1 untuk teks biasa dan 3:1 untuk teks besar; area interaksi sentuh sekitar 44 × 44 CSS px bila memungkinkan.
- Jangan mengandalkan warna saja untuk error atau status. Berikan teks/ikon pendukung.
- Periksa zoom browser 200% dan preferensi reduced motion. Hindari audio autoplay atau animasi yang tidak dapat dihentikan.

## 9. Implementation, functionality, dan deployment

**WAJIB:** LP-01, LP-06, LP-07. Berikut cara implementasi yang disarankan.

- Gunakan tech stack proyek yang sudah ada. Jika proyek memakai Next.js, pertahankan Next.js dan sistem styling yang telah dipilih. TK2 tidak mewajibkan framework tertentu.
- Buat komponen reusable untuk navigation, CTA, section, product visual, dan footer bila diperlukan.
- Optimalkan aset gambar, font, ukuran bundle, serta loading. Hindari dependency baru tanpa kebutuhan nyata.
- Tambahkan page title, meta description, favicon, dan preview sosial yang sesuai brand bila memungkinkan.
- Jangan meletakkan secret/API key di client. Kumpulkan data hanya jika diperlukan; jelaskan tujuan pengumpulan jika menggunakan waitlist/form.
- Build harus berhasil; periksa lint/type-check/test sesuai script yang tersedia pada repository.
- Semua route, anchor, external link, form, dan tombol yang ditampilkan harus berfungsi; tidak ada placeholder aksi atau error yang menghalangi penggunaan.
- Deploy ke platform publik yang sesuai (misalnya Vercel atau Netlify), menggunakan HTTPS jika tersedia. Jangan menganggap localhost sebagai deployment.
- Verifikasi URL production melalui incognito atau perangkat lain tanpa login developer; pastikan aset, CTA, dan deep link tetap berfungsi setelah deployment.
- Bila menggunakan analytics untuk eksperimen GTM, catat event CTA secara proporsional dan jangan menganggap kunjungan atau klik otomatis sebagai sign-up yang berhasil.

## 10. Design dan development workflow

**PRINSIP:** PPD 12 slide 12–22 (Double/Triple Diamond), 27–33 (wireframes dan flowcharts), 60 (wireframing), dan 62–65 (development/QA). Langkah di bawah merupakan adaptasi untuk landing page, bukan deliverable tambahan wajib.

1. **Discover:** pahami masalah pengguna dari PRD dan hasil validasi prototipe.
2. **Define:** prioritaskan fitur yang ditampilkan, CVP, conversion goal, dan content requirements.
3. **Design:** susun information architecture, wireframe, flow, mockup, dan visual tokens.
4. **Implement:** terjemahkan desain menjadi komponen responsif yang berfungsi; gunakan backlog terprioritas dan user story kecil bila diperlukan.
5. **Validate:** lakukan usability testing dan QA manual/otomatis sesuai kebutuhan; uji perubahan agar tidak menimbulkan regresi.
6. **Deploy & verify:** build, deploy, validasi production, dan perbaiki temuan sebelum pengumpulan.

Kolaborasi product/design/development, code review, integration testing, CI/CD dan staging merupakan praktik yang dibahas pada materi development. Tidak ada kewajiban resmi menerapkan Scrum, Kanban, TDD, atau CI/CD pada bagian landing page TK2.

## 11. Acceptance checklist

Checklist ini mengoperasionalkan ketentuan TK2 dan prinsip PPD 12; bukan rubrik nilai resmi. Tandai hanya setelah diperiksa.

### A. Ketentuan resmi TK2

- [ ] LP-01: Landing page produk sudah dibangun dan dideploy publik.
- [ ] LP-02: Ada minimal satu CTA jelas, relevan, strategis dan berfungsi.
- [ ] LP-03: Prinsip UI/UX diterapkan, bukan hanya dekorasi visual.
- [ ] LP-04: Identitas brand konsisten di seluruh halaman.
- [ ] LP-05: Produk, manfaat, dan relevansinya mudah dipahami.
- [ ] LP-06: Semua elemen dan fungsi berjalan baik.
- [ ] LP-07: URL dapat diakses melalui Internet tanpa akses developer.
- [ ] LP-08: URL production dicantumkan pada file TXT dengan penamaan resmi.

### B. Audit UI/UX dan copy

- [ ] User needs dan site objectives jelas dan selaras dengan CVP serta GTM.
- [ ] Pengunjung memahami produk, target pengguna, dan manfaat utama tanpa membaca seluruh halaman.
- [ ] Information architecture logis dan mudah dipindai.
- [ ] Hero memuat informasi utama dan CTA di atas fold pada viewport representatif.
- [ ] CTA memiliki label spesifik, visual hierarchy, dan destination yang sesuai.
- [ ] Tidak ada dead end, pesan error membingungkan, atau tombol yang tidak berfungsi.
- [ ] Figure-ground, similarity, proximity, dan closure diterapkan secara relevan.
- [ ] Position, size, color, dan contrast menciptakan urutan fokus yang jelas.
- [ ] Unity, contrast, balance, dan use of space terjaga.
- [ ] Warna, font, logo, grafis, grid, dan spacing konsisten dengan brand.
- [ ] Screenshot/mockup memperlihatkan produk yang benar; tidak ada klaim atau testimoni rekaan.
- [ ] Copy natural, ringkas, tidak menggunakan jargon yang tidak perlu.
- [ ] Mobile, tablet, dan desktop nyaman digunakan, tanpa overflow.
- [ ] Keyboard, focus, alt text, heading, dan contrast diperiksa.

### C. QA teknis dan usability (rekomendasi)

- [ ] Build dan pemeriksaan kode yang tersedia lulus.
- [ ] Semua tautan, CTA, navigasi dan form (jika ada) diuji manual.
- [ ] States dan feedback sesuai hasil aksi sebenarnya.
- [ ] Tidak ada broken image, placeholder, atau error runtime yang menghambat penggunaan.
- [ ] Uji di setidaknya dua browser/perangkat bila memungkinkan.
- [ ] Mintalah pengunjung yang mewakili persona menjawab: produk ini apa, untuk siapa, manfaatnya apa, dan tindakan berikutnya apa?
- [ ] Uji CTA: pengunjung dapat menemukannya dan menyelesaikan tindakan tanpa bantuan.
- [ ] Catat temuan, perbaiki masalah prioritas, lalu uji ulang.
- [ ] URL production diverifikasi setelah deployment terakhir.

## 12. Pengumpulan resmi

Sumber: TK2 halaman 3.

- Tenggat: **11 Desember 2026, pukul 23.55 WIB**, di SCELE.
- Koordinator kelompok mengumpulkan seluruh dokumen TK2 dalam `[KODE KELOMPOK]_TK2.zip`.
- File landing page: `[KODE KELOMPOK]_TK2_LANDINGPAGE.txt` (contoh `A03_TK2_LANDINGPAGE.txt`).
- Isi file TXT: URL publik landing page yang sudah diverifikasi; bukan localhost atau URL sementara yang tidak bisa diakses penguji.
- Markdown ini merupakan panduan internal codebase, bukan pengganti file TXT resmi. Dokumen iterasi, GTM, dan presentasi tetap merupakan deliverable terpisah dalam ZIP sesuai instruksi tugas.

## 13. Instructions for Codex / AI coding agents

Treat this file as the landing-page specification and audit checklist, not a request to build the entire product.

1. Inspect the existing repository, PRD, product copy, Figma/design assets and available GTM documents before changing the site. Reuse confirmed brand assets and product features.
2. Map every official LP-01–LP-08 requirement to the implementation. Use PPD 12 concepts as design rationale; recommendations are adaptable unless needed to satisfy a mandatory requirement.
3. Implement a coherent, responsive, accessible landing page with a clear value proposition and a working primary CTA. Prioritize clarity and working functionality over decorative complexity.
4. Do not invent content, create dummy conversion flows, or add unverified social proof. If product facts or CTA destinations are missing, explicitly report them and use only honest preview behavior where appropriate.
5. Run available build, lint, type-check, tests and browser checks. Check mobile, tablet, desktop, CTA destinations, keyboard navigation, and deployed URL. If tools or deployment credentials are missing, report the checks as not run; never mark them passed without evidence.
6. Return a concise completion report: files changed, mandatory criteria met/not met, UI/UX improvements, test results, blockers, and public URL if actually deployed. Provide the official TXT file only when the group code and verified URL are available.

## 14. References and traceability

1. **TK2-Ganjil 2627-v1-4(1).pdf**, pp. 1–3. Main authority: Bagian 3 (Landing page, 20%), Bagian 2 (GTM messaging/CVP), and Teknis Pengumpulan Dokumen.
2. **PPD 12 Design Development v3.0(1).pdf**, slide numbers correspond to PDF page numbers:
   - 5–11: Symptoms of Poor UX, Product-Market Fit Pyramid, Usability & Delight, Elements of UX, PRD to Code.
   - 12–23: PRD 1.0, Double/Triple Diamond, UX Design Gap.
   - 24–33: UX Design Iceberg, Information Architecture, Interaction Design, Sitemap, Wireframes, Flowcharts.
   - 34–50: Visual Design, Color Theory, RGB, Tints/Shades/Tones, Color Palette, Fonts, Graphics, Grids, Mockup, UI Spec.
   - 51–58: Gestalt Principles, Visual Hierarchy, Eye Tracking, Above the Fold, Principles of Composition, Responsive Design, UX Copy.
   - 59–65: Wireframing, Product Development, Scrum, Kanban, Agile, Quality Assurance, TDD, CI/CD.
3. [Pawpal — contoh landing page pada dokumen TK2](https://pawpal2.netlify.app). Tautan referensi resmi; isi situs belum diperiksa.

**Batasan:** dokumen tugas tidak menyertakan subrubrik numerik untuk masing-masing kriteria landing page. Section layout, acceptance tests, accessibility targets, dan rekomendasi engineering dalam dokumen ini adalah elaborasi implementasi, bukan persyaratan tambahan dari dosen. PRD, GTM, dan Figma produk tidak diperiksa dalam penyusunan file ini; isi dan tokens spesifik harus diambil dari artefak produk yang sebenarnya saat implementasi.
