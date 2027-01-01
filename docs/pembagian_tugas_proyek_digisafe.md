# Pembagian Tugas Proyek Multimedia Interaktif — DigiSafe

* **Nama Produk:** DigiSafe (Simulasi Literasi Digital & Anti-Phishing)
* **Tema SDGs:** SDGs 4 — *Quality Education* (Target 4.4 & 4.7: Literasi Digital)
* **Teknologi:** HTML5, CSS3, Vanilla JavaScript (100% Manual / Bebas AI)
* **Deadline Responsi:** 10 Januari 2027

## Anggota Tim

1. **Farhan** — *Frontend Developer (HTML/CSS/JS), Animasi Web, Riset Materi, Pengumpulan Aset Audio/Lisensi & Deployment*
2. **Ridang Bima** — *UI/UX Designer, Ilustrator 2D (Figma), Narasi & Video Editor*

## Matriks Pembagian Tugas

| Kategori Tugas | Farhan (Teknis, Coding, Riset Materi & Aset Audio) | Ridang Bima (Desain Figma, Narasi & Editing) | Output / Bukti Responsi |
| :--- | :--- | :--- | :--- |
| **Desain (UI/UX & Visual)** | Memberikan spesifikasi ukuran & format file aset (`.svg`/`.png`) yang dibutuhkan ke dalam kode. | Membuat desain tampilan & menggambar ulang seluruh ilustrasi 2D secara manual di Figma (Hero, 4 ikon Flip Card, badge hasil), lalu ekspor ke `.svg`/`.png`. | File Figma + folder `assets/img/` |
| **Riset Materi & Pengumpulan Aset** | Mengumpulkan data referensi SDGs 4 & kasus penipuan digital di Indonesia, memfinalisasi naskah 6 skenario & materi web, serta mengumpulkan aset audio SFX berlisensi CC0 (Freesound), ikon (Lucide), font (Google Fonts), dan mencatat lisensinya. | Mengumpulkan referensi gaya visual/ilustrasi 2D agar sesuai dengan materi dan target audiens mahasiswa. | Referensi Materi + Tabel Kredit & Lisensi |
| **Animasi** | Mengerjakan animasi interaktif via CSS & JS (efek 3D *Flip Card*, animasi *typing* chat di mockup HP, *accordion* glosarium, & *progress bar* skor). | — *(fokus ke ilustrasi statis di Figma)* | Interaksi *live* di browser |
| **Coding & Integrasi** | Membangun 4 halaman web (Beranda, Edukasi & Lab, Simulasi, Tentang & Kredit), logika Mini-Lab & skor simulasi, integrasi gambar & audio, serta *deploy* ke GitHub Pages. | Melakukan *testing* web dari sisi pengguna (cek tombol, *typo*, responsivitas, dan kesesuaian tampilan dengan desain). | Repository GitHub + Link web *live* |
| **Narasi (*Voice-Over*)** | Merapikan/memotong file audio narasi & SFX (misal di Audacity) agar volume seimbang dan format `.mp3` siap pakai. | Merekam suara narasi pembuka dan narasi hasil akhir menggunakan HP/mikrofon sesuai naskah dari Farhan. | Folder `assets/audio/` |
| **Editing Video** | Merekam layar (*screen record*) proses coding dan demo fitur interaktif web. | Merekam layar proses desain di Figma, lalu menggabungkan dan mengedit seluruh rekaman menjadi video demo/proses akhir. | File video demo/proses |
| **Laporan & Dokumentasi** | Menulis bab latar belakang & urgensi SDGs 4 (hasil riset materi), bab teknis (arsitektur web, fitur interaktif/animasi, integrasi audio), dan tabel kredit aset. | Menulis bab konsep desain/*storyboard*, dokumentasi aset Figma, serta merapikan *layout* dokumen akhir. | Laporan Responsi (PDF/DOCX) |

## Checklist Aset & Eksekusi

### Untuk Ridang Bima (Desain, Narasi & Video)

* [ ] **Ilustrasi Hero Beranda:** Gambar 2D *smartphone* dengan perisai keamanan (`assets/img/hero-shield.svg`).
* [ ] **4 Ikon Flip Card (Halaman Edukasi):**
  * [ ] Ikon Phishing & Link Palsu (`assets/img/icon-phishing.svg`)
  * [ ] Ikon File Berbahaya `.apk` (`assets/img/icon-apk.svg`)
  * [ ] Ikon Keamanan Password & OTP (`assets/img/icon-password.svg`)
  * [ ] Ikon Hoaks & Wi-Fi Publik (`assets/img/icon-wifi.svg`)
* [ ] **Rekaman Narasi (`.mp3`/`.wav`):**
  * [ ] Narasi pembuka Beranda (durasi ±10–15 detik).
  * [ ] Narasi penutup Hasil Akhir Simulasi (durasi ±5–10 detik).
* [ ] **Rekaman Layar Figma:** Rekam proses menggambar manual di Figma untuk bukti keaslian (bebas AI).
* [ ] **Editing Video Akhir:** Gabungkan rekaman Figma + rekaman coding/demo dari Farhan.

### Untuk Farhan (Coding, Riset Materi, Animasi, Audio & Deploy)

* [ ] **Riset Materi & Naskah:** Kumpulkan referensi resmi SDGs 4 (Target 4.4 & 4.7) serta data kasus *phishing*/penipuan digital untuk laporan, lalu finalisasi naskah 6 skenario & materi Edukasi.
* [ ] **Kumpulkan SFX Berlisensi CC0 (Freesound.org):**
  * [ ] SFX klik tombol (`assets/audio/sfx-click.mp3`)
  * [ ] SFX kartu dibalik / *flip card* (`assets/audio/sfx-flip.mp3`)
  * [ ] SFX notifikasi chat / dering telepon (`assets/audio/sfx-notif.mp3`)
  * [ ] SFX jawaban aman (`assets/audio/sfx-safe.mp3`)
  * [ ] SFX jawaban bahaya (`assets/audio/sfx-danger.mp3`)
* [ ] **Pengolahan Audio:** Rapikan volume narasi dari Ridang Bima & SFX agar seimbang.
* [ ] **Integrasi & Coding Final:** Pasang seluruh aset gambar & audio asli, pastikan tidak ada *error* di console, dan update nama anggota di halaman *Tentang & Kredit*.
* [ ] **Rekaman Layar Coding & Demo:** Rekam proses penulisan kode dan jalannya seluruh fitur web, lalu kirim ke Ridang Bima.
* [ ] **Deployment:** *Upload* proyek ke GitHub Pages dan uji link *live*-nya.

## Rencana Jadwal Singkat (2 – 10 Januari 2027)

| Tanggal | Fokus Pengerjaan |
| :--- | :--- |
| **2 – 4 Jan** | **Farhan:** Riset materi & finalisasi naskah, kumpulkan SFX CC0, finalisasi kode, & rekam proses coding. **Ridang Bima:** Menggambar aset di Figma + rekam narasi & layar Figma. |
| **5 – 6 Jan** | **Integrasi:** Ridang Bima menyerahkan file `.svg`/`.png` & audio narasi ke Farhan. Farhan mengintegrasikan semua aset ke web & *deploy* ke GitHub Pages. |
| **7 – 8 Jan** | **Testing, Video & Laporan:** Uji coba web bersama, Ridang Bima mengedit video demo/proses, keduanya menyusun bagian masing-masing di Laporan Responsi. |
| **9 Jan** | **Finalisasi:** Gabungkan laporan akhir (PDF), cek ulang link *live* & video demo, serta latihan singkat presentasi. |
| **10 Jan** | **Pengumpulan / Responsi Praktikum.** |