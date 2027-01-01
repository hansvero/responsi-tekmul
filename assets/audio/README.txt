DigiSafe — Status File Audio (Folder: assets/audio/)
====================================================

[A] Efek Suara / SFX (SUDAH TERISI & AKTIF — Kenney Interface Sounds, CC0 1.0)
1. sfx-click.wav        -> click_002.wav (Klik tombol, tab, Mini-Lab, accordion)
2. sfx-flip.wav         -> switch_004.wav (Membalik 4 Flip Card di edukasi.html)
3. sfx-notify.wav       -> glass_001.wav (Notifikasi pesan / skenario masuk)
4. sfx-ring.wav         -> bong_001.wav (Panggilan telepon masuk Skenario 3)
5. sfx-safe.wav         -> confirmation_002.wav (Feedback opsi Aman)
6. sfx-warning.wav      -> question_002.wav (Feedback opsi Waspada)
7. sfx-danger.wav       -> error_006.wav (Feedback opsi Bahaya)
8. sfx-finish.wav       -> confirmation_004.wav (Fanfare Layar Hasil Akhir)

[B] Narasi / Voice-Over (Rekaman Original Tim — Menunggu File)
9.  narasi-pembuka.mp3  -> Diputar saat klik "Putar Narasi Pembuka" di Beranda
10. narasi-hasil.mp3    -> Diputar saat klik "Putar Narasi Hasil Akhir" di Layar Hasil

Catatan Aktivasi Narasi:
Setelah narasi-pembuka.mp3 dan narasi-hasil.mp3 diletakkan di folder ini, buka script.js lalu ubah:
  const USE_EXTERNAL_NARRATION = false;
menjadi:
  const USE_EXTERNAL_NARRATION = true;
