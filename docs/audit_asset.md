# Audit Aset & Lisensi Multimedia — DigiSafe

Dokumen ini memuat daftar lengkap seluruh aset visual, ikon antarmuka, efek suara (SFX), narasi suara, dan tipografi yang digunakan pada aplikasi web interaktif **DigiSafe — Simulasi Literasi Digital & Anti-Phishing** (`index.html`, `edukasi.html`, `simulasi.html`, `tentang.html`, `style.css`, dan `script.js`), beserta bukti tautan sumber dan status lisensi hukumnya.

---

## 1. Aset Ilustrasi & Logo (`assets/img/`)

| No | Nama File | Dipakai di Halaman | Sumber / Pembuat | Bukti Link Sumber | Lisensi Legal | Keterangan Atribusi |
| :-: | :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | `assets/img/logo-digisafe.svg` | `index.html`, `edukasi.html`, `simulasi.html`, `tentang.html` (Navbar) | Pictogrammers — Material Design Icons (`mdi:shield-check`, via Iconify) | https://api.iconify.design/mdi/shield-check.svg?color=%232563EB<br>https://github.com/Templarian/MaterialDesign | [Apache-2.0](https://github.com/Templarian/MaterialDesign/blob/master/LICENSE) | Atribusi dicantumkan di halaman `tentang.html` |
| 2 | `assets/img/hero-digisafe.svg` | `index.html` (Hero kanan) | Microsoft Corporation — Fluent UI System Color Icons (`fluent-color:globe-shield-48`, via Iconify) | https://api.iconify.design/fluent-color/globe-shield-48.svg<br>https://github.com/microsoft/fluentui-system-icons | [MIT License](https://github.com/microsoft/fluentui-system-icons/blob/main/LICENSE) | Atribusi dicantumkan di halaman `tentang.html` |
| 3 | `assets/img/edu-phishing.svg` | `edukasi.html` (Flip Card 1: Phishing & Link Palsu) | Icons8 — Flat Color Icons (`flat-color-icons:broken-link`, via Iconify) | https://api.iconify.design/flat-color-icons/broken-link.svg<br>https://github.com/icons8/flat-color-icons | [MIT License](https://github.com/icons8/flat-color-icons/blob/master/LICENSE) | Atribusi dicantumkan di halaman `tentang.html` |
| 4 | `assets/img/edu-apk.svg` | `edukasi.html` (Flip Card 2: File Berbahaya .APK) | Icons8 — Flat Color Icons (`flat-color-icons:android-os`, via Iconify) | https://api.iconify.design/flat-color-icons/android-os.svg<br>https://github.com/icons8/flat-color-icons | [MIT License](https://github.com/icons8/flat-color-icons/blob/master/LICENSE) | Atribusi dicantumkan di halaman `tentang.html` |
| 5 | `assets/img/edu-password-otp.svg` | `edukasi.html` (Flip Card 3: Keamanan Password & OTP) | Microsoft Corporation — Fluent UI System Color Icons (`fluent-color:lock-shield-48`, via Iconify) | https://api.iconify.design/fluent-color/lock-shield-48.svg<br>https://github.com/microsoft/fluentui-system-icons | [MIT License](https://github.com/microsoft/fluentui-system-icons/blob/main/LICENSE) | Atribusi dicantumkan di halaman `tentang.html` |
| 6 | `assets/img/edu-hoax-wifi.svg` | `edukasi.html` (Flip Card 4: Hoaks & Wi-Fi Publik) | Microsoft Corporation — Fluent UI System Color Icons (`fluent-color:wifi-warning-24`, via Iconify) | https://api.iconify.design/fluent-color/wifi-warning-24.svg<br>https://github.com/microsoft/fluentui-system-icons | [MIT License](https://github.com/microsoft/fluentui-system-icons/blob/main/LICENSE) | Atribusi dicantumkan di halaman `tentang.html` |

---

## 2. Aset Ikon Antarmuka / UI Icons (Inline SVG)

Seluruh ikon antarmuka berukuran kecil ditanam langsung sebagai inline SVG untuk efisiensi performa dan pewarnaan dinamis.

| No | Nama Ikon | Lokasi Penggunaan | Sumber | Bukti Link Sumber | Lisensi Legal |
| :-: | :--- | :--- | :--- | :--- | :--- |
| 1 | `arrow-right` | `index.html` (Tombol Mulai Simulasi & panah alur Anatomi Serangan) | Lucide Icons | https://lucide.dev/icons/arrow-right | [ISC License](https://github.com/lucide-icons/lucide/blob/main/LICENSE) |
| 2 | `play` & `square` | `index.html` (Tombol Narasi Pembuka), `simulasi.html` (Tombol Narasi Hasil Akhir) | Lucide Icons | https://lucide.dev/icons/play<br>https://lucide.dev/icons/square | [ISC License](https://github.com/lucide-icons/lucide/blob/main/LICENSE) |
| 3 | `alert-triangle` | `index.html` (Kartu Fakta 1), `script.js` (Pop-up Modal Feedback status Waspada) | Lucide Icons | https://lucide.dev/icons/triangle-alert | [ISC License](https://github.com/lucide-icons/lucide/blob/main/LICENSE) |
| 4 | `smartphone` | `index.html` (Kartu Fakta 2) | Lucide Icons | https://lucide.dev/icons/smartphone | [ISC License](https://github.com/lucide-icons/lucide/blob/main/LICENSE) |
| 5 | `shield-check` | `index.html` (Kartu Fakta 3) | Lucide Icons | https://lucide.dev/icons/shield-check | [ISC License](https://github.com/lucide-icons/lucide/blob/main/LICENSE) |
| 6 | `chevron-down` | `index.html` (6 item Accordion Kamus Mini Keamanan Digital) | Lucide Icons | https://lucide.dev/icons/chevron-down | [ISC License](https://github.com/lucide-icons/lucide/blob/main/LICENSE) |
| 7 | `check` & `x` | `script.js` (Pop-up Modal Feedback status Aman & Bahaya) | Lucide Icons | https://lucide.dev/icons/check<br>https://lucide.dev/icons/x | [ISC License](https://github.com/lucide-icons/lucide/blob/main/LICENSE) |
| 8 | `book-open`, `users`, `award`, `book` | `tentang.html` (Header 4 kartu informasi SDGs 4, Profil Tim, Kredit Aset, dan Referensi Materi) | Lucide Icons | https://lucide.dev/icons/book-open<br>https://lucide.dev/icons/users<br>https://lucide.dev/icons/award<br>https://lucide.dev/icons/book | [ISC License](https://github.com/lucide-icons/lucide/blob/main/LICENSE) |
| 9 | Score Progress Ring (Geometri Lingkaran SVG) | `simulasi.html` (Indikator skor akhir `0%–100%`) | Original Tim Pengembang (SVG `<circle>` dinamis) | `simulasi.html` & `script.js` | Original Tim |

---

## 3. Aset Audio — Efek Suara / SFX (`assets/audio/`)

Seluruh 8 file efek suara aktif diputar langsung oleh `script.js` (`USE_EXTERNAL_SFX = true`).

| No | Nama File | Pemicu di Aplikasi | Sumber / Pembuat | Bukti Link Sumber | Lisensi Legal |
| :-: | :--- | :--- | :--- | :--- | :--- |
| 1 | `assets/audio/sfx-click.wav` | Klik tab Edukasi, Mini-Lab, segmen URL, preset password, accordion Kamus Mini, & navigasi simulasi | Kenney — Interface Sounds (`click_002.wav`, mirror `.wav` oleh Calinou) | https://kenney.nl/assets/interface-sounds<br>https://raw.githubusercontent.com/Calinou/kenney-interface-sounds/master/addons/kenney_interface_sounds/click_002.wav | [CC0 1.0 Universal](https://creativecommons.org/publicdomain/zero/1.0/) |
| 2 | `assets/audio/sfx-flip.wav` | Membalik 4 kartu Flip Card di `edukasi.html` | Kenney — Interface Sounds (`switch_004.wav`, mirror `.wav` oleh Calinou) | https://kenney.nl/assets/interface-sounds<br>https://raw.githubusercontent.com/Calinou/kenney-interface-sounds/master/addons/kenney_interface_sounds/switch_004.wav | [CC0 1.0 Universal](https://creativecommons.org/publicdomain/zero/1.0/) |
| 3 | `assets/audio/sfx-notify.wav` | Munculnya pesan / skenario masuk (Skenario 1, 2, 4, 5, 6 di `simulasi.html`) | Kenney — Interface Sounds (`glass_001.wav`, mirror `.wav` oleh Calinou) | https://kenney.nl/assets/interface-sounds<br>https://raw.githubusercontent.com/Calinou/kenney-interface-sounds/master/addons/kenney_interface_sounds/glass_001.wav | [CC0 1.0 Universal](https://creativecommons.org/publicdomain/zero/1.0/) |
| 4 | `assets/audio/sfx-ring.wav` | Panggilan telepon masuk CS E-Wallet OTP (Skenario 3 di `simulasi.html`) | Kenney — Interface Sounds (`bong_001.wav`, mirror `.wav` oleh Calinou) | https://kenney.nl/assets/interface-sounds<br>https://raw.githubusercontent.com/Calinou/kenney-interface-sounds/master/addons/kenney_interface_sounds/bong_001.wav | [CC0 1.0 Universal](https://creativecommons.org/publicdomain/zero/1.0/) |
| 5 | `assets/audio/sfx-safe.wav` | Feedback memilih opsi jawaban **Aman** (`+16%` / `+17%`) | Kenney — Interface Sounds (`confirmation_002.wav`, mirror `.wav` oleh Calinou) | https://kenney.nl/assets/interface-sounds<br>https://raw.githubusercontent.com/Calinou/kenney-interface-sounds/master/addons/kenney_interface_sounds/confirmation_002.wav | [CC0 1.0 Universal](https://creativecommons.org/publicdomain/zero/1.0/) |
| 6 | `assets/audio/sfx-warning.wav` | Feedback memilih opsi jawaban **Waspada** (`+8%`) | Kenney — Interface Sounds (`question_002.wav`, mirror `.wav` oleh Calinou) | https://kenney.nl/assets/interface-sounds<br>https://raw.githubusercontent.com/Calinou/kenney-interface-sounds/master/addons/kenney_interface_sounds/question_002.wav | [CC0 1.0 Universal](https://creativecommons.org/publicdomain/zero/1.0/) |
| 7 | `assets/audio/sfx-danger.wav` | Feedback memilih opsi jawaban **Bahaya** (`+0%`) | Kenney — Interface Sounds (`error_006.wav`, mirror `.wav` oleh Calinou) | https://kenney.nl/assets/interface-sounds<br>https://raw.githubusercontent.com/Calinou/kenney-interface-sounds/master/addons/kenney_interface_sounds/error_006.wav | [CC0 1.0 Universal](https://creativecommons.org/publicdomain/zero/1.0/) |
| 8 | `assets/audio/sfx-finish.wav` | Fanfare penyelesaian Skenario 6 dan tampilnya Layar Hasil Akhir | Kenney — Interface Sounds (`confirmation_004.wav`, mirror `.wav` oleh Calinou) | https://kenney.nl/assets/interface-sounds<br>https://raw.githubusercontent.com/Calinou/kenney-interface-sounds/master/addons/kenney_interface_sounds/confirmation_004.wav | [CC0 1.0 Universal](https://creativecommons.org/publicdomain/zero/1.0/) |

---

## 4. Aset Audio — Narasi / Voice-Over (`assets/audio/`)

| No | Nama File | Lokasi Pemutaran | Pembuat | Lisensi | Status |
| :-: | :--- | :--- | :--- | :--- | :--- |
| 1 | `assets/audio/narasi-pembuka.mp3` | Tombol **"Putar Narasi Pembuka"** pada Hero halaman `index.html` | Rekaman Suara Original Tim DigiSafe | Original Tim (Hak Cipta Tim) | Menunggu file rekaman `.mp3` (saat ini menggunakan fallback Web Audio API dengan `USE_EXTERNAL_NARRATION = false`) |
| 2 | `assets/audio/narasi-hasil.mp3` | Tombol **"Putar Narasi Hasil Akhir"** pada Layar Hasil Akhir halaman `simulasi.html` | Rekaman Suara Original Tim DigiSafe | Original Tim (Hak Cipta Tim) | Menunggu file rekaman `.mp3` (saat ini menggunakan fallback Web Audio API dengan `USE_EXTERNAL_NARRATION = false`) |

---

## 5. Tipografi / Font & Aset Eksternal Lainnya

Aplikasi **DigiSafe** dibangun sepenuhnya menggunakan HTML5, CSS3, dan Vanilla JavaScript tanpa pustaka CSS/JS pihak ketiga. Satu-satunya aset eksternal yang dimuat melalui CDN adalah tipografi berikut:

| No | Nama Aset | Dipakai di File | Sumber | Bukti Link Sumber | Lisensi Legal |
| :-: | :--- | :--- | :--- | :--- | :--- |
| 1 | **Plus Jakarta Sans** (Weights: `400, 500, 600, 700, 800`) | `index.html`, `edukasi.html`, `simulasi.html`, `tentang.html`, `style.css` | Google Fonts / Tokotype | https://fonts.google.com/specimen/Plus+Jakarta+Sans<br>https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap | [SIL Open Font License 1.1 (OFL)](https://scripts.sil.org/OFL) |

---

## Ringkasan Struktur Folder `assets/` Aktual

```text
assets/
├── img/
│   ├── logo-digisafe.svg          # Material Design Icons (Apache-2.0)
│   ├── hero-digisafe.svg          # Fluent UI System Color Icons (MIT)
│   ├── edu-phishing.svg           # Flat Color Icons (MIT)
│   ├── edu-apk.svg                # Flat Color Icons (MIT)
│   ├── edu-password-otp.svg       # Fluent UI System Color Icons (MIT)
│   └── edu-hoax-wifi.svg          # Fluent UI System Color Icons (MIT)
└── audio/
    ├── README.txt                 # Daftar referensi file audio
    ├── sfx-click.wav              # Kenney Interface Sounds (CC0 1.0)
    ├── sfx-flip.wav               # Kenney Interface Sounds (CC0 1.0)
    ├── sfx-notify.wav             # Kenney Interface Sounds (CC0 1.0)
    ├── sfx-ring.wav               # Kenney Interface Sounds (CC0 1.0)
    ├── sfx-safe.wav               # Kenney Interface Sounds (CC0 1.0)
    ├── sfx-warning.wav            # Kenney Interface Sounds (CC0 1.0)
    ├── sfx-danger.wav             # Kenney Interface Sounds (CC0 1.0)
    └── sfx-finish.wav             # Kenney Interface Sounds (CC0 1.0)
```
