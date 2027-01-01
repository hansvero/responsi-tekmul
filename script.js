/* ==========================================================================
   DigiSafe — Neo-Brutalism Interactive Prototype
   SPA Navigation | Mini-Lab (URL Detective & Password Tester)
   Realistic Smartphone Mockups | Contextual Web Audio SFX & Narration
   ========================================================================== */

(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     1. DATA 6 SKENARIO (Sesuai docs/02_scenarios_data.md)
     ------------------------------------------------------------------------ */
  const SCENARIOS = [
    {
      id: 1,
      time: '08:15',
      title: 'Pesan WhatsApp Tak Dikenal (Modus .APK)',
      context: 'Skenario 1 • Pesan WhatsApp • Pagi',
      sfxOnEnter: 'notify',
      mockupType: 'wa-apk',
      question:
        'Kamu menerima pesan dari nomor asing berisi file Undangan_Nikah_Resmi.apk dan diminta segera membukanya. Apa tindakanmu?',
      options: [
        {
          letter: 'A',
          text: 'Langsung unduh dan instal file-nya karena penasaran siapa yang menikah',
          score: 0,
          type: 'danger',
          feedback:
            'Bahaya! File .apk dari sumber tak dikenal sering berisi malware pencuri SMS/OTP m-banking.'
        },
        {
          letter: 'B',
          text: 'Balas chat-nya dulu untuk menanyakan siapa pengirimnya',
          score: 8,
          type: 'warning',
          feedback:
            'Lebih aman daripada langsung instal, tapi membalas nomor penipu bisa menandai nomormu sebagai target aktif.'
        },
        {
          letter: 'C',
          text: 'Abaikan, jangan klik file, lalu blokir dan laporkan nomor tersebut',
          score: 17,
          type: 'safe',
          feedback:
            'Tepat! Undangan asli tidak pernah berformat .apk. Blokir dan lapor adalah langkah paling aman.'
        }
      ]
    },
    {
      id: 2,
      time: '12:40',
      title: 'Link Beasiswa Mendesak (Phishing)',
      context: 'Skenario 2 • Grup Chat • Siang',
      sfxOnEnter: 'notify',
      mockupType: 'browser-phish',
      question:
        'Ada pesan berantai berisi link http://beasiswa-kampus-gratis.xyz/login yang meminta NIM dan password portal akademik sebelum jam 15.00. Apa yang kamu lakukan?',
      options: [
        {
          letter: 'A',
          text: 'Langsung login pakai akun kampus biar tidak ketinggalan kuota',
          score: 0,
          type: 'danger',
          feedback:
            'Jebakan phishing! Domain .xyz dan desakan waktu adalah ciri khas situs palsu pencuri akun.'
        },
        {
          letter: 'B',
          text: 'Cek dulu ke teman sekelas apakah link tersebut benar',
          score: 8,
          type: 'warning',
          feedback:
            'Bertanya itu bagus, tapi paling valid tetap mengecek langsung ke situs resmi kampus (.ac.id).'
        },
        {
          letter: 'C',
          text: 'Periksa domain URL, lalu konfirmasi lewat pengumuman resmi website/IG kampus',
          score: 17,
          type: 'safe',
          feedback:
            'Cerdas! Selalu verifikasi domain resmi (.ac.id / .go.id) sebelum memasukkan kredensial apa pun.'
        }
      ]
    },
    {
      id: 3,
      time: '13:20',
      title: 'Telepon Mengaku CS Bank / E-Wallet (OTP)',
      context: 'Skenario 3 • Telepon Masuk • Siang',
      sfxOnEnter: 'ring',
      mockupType: 'call-otp',
      question:
        'Seseorang mengaku dari pihak e-wallet mengabarkan akunmu akan diblokir dan meminta 6 digit kode OTP yang baru masuk ke SMS-mu. Tindakanmu?',
      options: [
        {
          letter: 'A',
          text: 'Sebutkan kode OTP tersebut agar akun tidak jadi diblokir',
          score: 0,
          type: 'danger',
          feedback:
            'Fatal! Kode OTP adalah kunci rahasia akunmu. Pihak resmi tidak pernah meminta OTP dengan alasan apa pun.'
        },
        {
          letter: 'B',
          text: 'Minta penelepon menunggu sambil mengecek saldo di aplikasi',
          score: 8,
          type: 'warning',
          feedback:
            'Mengecek aplikasi itu baik, tapi jangan pernah meladeni percakapan yang mengarah pada permintaan OTP.'
        },
        {
          letter: 'C',
          text: 'Langsung tutup telepon dan hubungi call center resmi yang ada di aplikasi',
          score: 17,
          type: 'safe',
          feedback:
            'Sempurna! Memutus kontak dan mengecek lewat kanal resmi adalah cara terbaik melawan social engineering.'
        }
      ]
    },
    {
      id: 4,
      time: '16:10',
      title: 'Wi-Fi Gratis di Kafe (Jaringan Publik)',
      context: 'Skenario 4 • Kafe • Sore',
      sfxOnEnter: 'notify',
      mockupType: 'wifi-bank',
      question:
        'Kamu sedang nugas di kafe menggunakan Wi-Fi publik tanpa password, lalu tiba-tiba perlu transfer uang lewat mobile banking. Apa pilihanmu?',
      options: [
        {
          letter: 'A',
          text: 'Langsung buka m-banking dan transfer pakai Wi-Fi kafe tersebut',
          score: 0,
          type: 'danger',
          feedback:
            'Berisiko tinggi! Jaringan Wi-Fi publik terbuka rentan terhadap penyadapan data (Man-in-the-Middle Attack).'
        },
        {
          letter: 'B',
          text: 'Tetap pakai Wi-Fi kafe tapi membuka lewat mode Incognito browser',
          score: 8,
          type: 'warning',
          feedback:
            'Mode Incognito hanya menyembunyikan riwayat di perangkatmu, tidak mengenkripsi lalu lintas Wi-Fi publik.'
        },
        {
          letter: 'C',
          text: 'Matikan Wi-Fi sementara dan gunakan paket data seluler pribadi untuk transaksi',
          score: 17,
          type: 'safe',
          feedback:
            'Benar! Selalu gunakan jaringan seluler pribadi saat melakukan transaksi keuangan atau login akun penting.'
        }
      ]
    },
    {
      id: 5,
      time: '17:45',
      title: 'Berita Viral di Grup Keluarga (Hoaks)',
      context: 'Skenario 5 • Grup Keluarga • Sore',
      sfxOnEnter: 'notify',
      mockupType: 'wa-hoax',
      question:
        'Seorang kerabat meneruskan pesan viral tentang "aturan baru pemerintah yang merugikan" tanpa sumber jelas, dengan tulisan Sebarkan ke 5 grup!. Sikapmu?',
      options: [
        {
          letter: 'A',
          text: 'Langsung teruskan ke grup teman biar mereka juga tahu duluan',
          score: 0,
          type: 'danger',
          feedback:
            'Hati-hati, meneruskan info tanpa cek fakta membuatmu ikut menyebarkan disinformasi/hoaks.'
        },
        {
          letter: 'B',
          text: 'Diamkan saja tanpa mengecek kebenarannya',
          score: 8,
          type: 'warning',
          feedback:
            'Tidak ikut menyebar sudah cukup baik, tapi lebih bagus lagi jika membantu meluruskan secara sopan.'
        },
        {
          letter: 'C',
          text: 'Cek kebenarannya di situs pemeriksa fakta/media terpercaya, lalu beri klarifikasi sopan',
          score: 16,
          type: 'safe',
          feedback:
            'Keren! Kebiasaan saring sebelum sharing adalah inti dari literasi digital yang sehat.'
        }
      ]
    },
    {
      id: 6,
      time: '21:05',
      title: 'Membuat Password Akun Baru (Keamanan Akun)',
      context: 'Skenario 6 • Kost • Malam',
      sfxOnEnter: 'notify',
      mockupType: 'signup-pw',
      question:
        'Kamu mendaftar di sebuah platform kursus online baru dan diminta membuat password. Mana yang kamu pilih?',
      options: [
        {
          letter: 'A',
          text: 'Pakai tanggal lahir atau 12345678 yang sama dengan akun email agar mudah diingat',
          score: 0,
          type: 'danger',
          feedback:
            'Sangat lemah! Password pendek dan dipakai berulang di banyak akun sangat mudah dibobol (credential stuffing).'
        },
        {
          letter: 'B',
          text: 'Pakai nama sendiri ditambah angka tahun sekarang',
          score: 8,
          type: 'warning',
          feedback:
            'Sedikit lebih baik, tapi kombinasi nama dan tahun masih tergolong mudah ditebak oleh sistem otomatis.'
        },
        {
          letter: 'C',
          text: 'Kombinasi unik huruf besar-kecil, angka, simbol (min. 12 karakter) + aktifkan 2FA',
          score: 16,
          type: 'safe',
          feedback:
            'Terbaik! Password unik yang kuat ditambah Two-Factor Authentication (2FA) melindungi akunmu secara maksimal.'
        }
      ]
    }
  ];

  /* ------------------------------------------------------------------------
     2. DATA MINI-LAB DETEKTIF LINK PHISHING
     ------------------------------------------------------------------------ */
  const URL_INSPECT_DATA = {
    protocol: {
      code: 'http://',
      badge: 'RISIKO TINGGI',
      chipClass: 'chip--red',
      title: 'Tidak Terenkripsi (Bukan HTTPS)',
      body: 'Protokol http:// mengirim data secara terbuka tanpa enkripsi. Situs resmi kampus atau perbankan selalu memakai https:// dengan ikon gembok valid.',
      safe: 'Bandingkan dengan domain resmi: https://beasiswa.kampus.ac.id'
    },
    domain: {
      code: 'beasiswa-kampus-gratis',
      badge: 'NAMA MEMANCING',
      chipClass: 'chip--yellow',
      title: 'Kata Kunci Iming-iming & Bukan Nama Kampus',
      body: 'Penipu sering memakai nama generik seperti "beasiswa-kampus-gratis" agar bisa dipakai menipu mahasiswa dari berbagai universitas sekaligus.',
      safe: 'Domain resmi selalu memuat nama institusi asli (misal: ui.ac.id, itb.ac.id).'
    },
    tld: {
      code: '.xyz',
      badge: 'DOMAIN MENCURIGAKAN',
      chipClass: 'chip--red',
      title: 'Ekstensi Domain Murah Bukan Resmi (.ac.id)',
      body: 'Ekstensi .xyz sangat murah dan bebas dibeli siapa saja. Situs resmi perguruan tinggi Indonesia wajib menggunakan .ac.id dan pemerintah menggunakan .go.id.',
      safe: 'Waspadai ekstensi asing (.xyz, .top, .click) untuk urusan akademik/finansial.'
    },
    path: {
      code: '/login',
      badge: 'JEBAKAN KREDENSIAL',
      chipClass: 'chip--red',
      title: 'Halaman Pemancing NIM & Password',
      body: 'Begitu kamu memasukkan NIM dan password di halaman /login palsu ini, datamu langsung terkirim ke server pelaku untuk membajak akun portal atau email kampusmu.',
      safe: 'Jangan pernah login lewat tautan berantai; ketik alamat situs resmi secara manual.'
    }
  };

  /* ------------------------------------------------------------------------
     3. AUDIO MANAGER (SFX Kontekstual + Narasi Pembuka & Narasi Hasil)
     ------------------------------------------------------------------------ */
  const AUDIO_FILES = {
    narrationHome: 'assets/audio/narasi-pembuka.mp3',
    narrationResult: 'assets/audio/narasi-hasil.mp3',
    click: 'assets/audio/sfx-click.wav',
    flip: 'assets/audio/sfx-flip.wav',
    notify: 'assets/audio/sfx-notify.wav',
    ring: 'assets/audio/sfx-ring.wav',
    safe: 'assets/audio/sfx-safe.wav',
    warning: 'assets/audio/sfx-warning.wav',
    danger: 'assets/audio/sfx-danger.wav',
    finish: 'assets/audio/sfx-finish.wav'
  };

  // SFX eksternal (Kenney Interface Sounds CC0) sudah aktif di assets/audio/.
  const USE_EXTERNAL_SFX = true;
  // Ubah ke true setelah rekaman narasi-pembuka.mp3 & narasi-hasil.mp3 dimasukkan ke assets/audio/.
  const USE_EXTERNAL_NARRATION = false;

  class AudioManager {
    constructor() {
      this.enabled = true;
      this.ctx = null;
      this.activeHtmlAudio = null;
      this.activeNarrationKey = null; // 'home' | 'result' | null
      this.narrationTimer = null;
      this.onNarrationChange = null;
    }

    ensureContext() {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx) this.ctx = new AudioCtx();
      }
      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      return this.ctx;
    }

    setEnabled(val) {
      this.enabled = Boolean(val);
      if (!this.enabled) this.stopNarration();
    }

    playSfx(type) {
      if (!this.enabled) return;

      if (USE_EXTERNAL_SFX && AUDIO_FILES[type]) {
        const audio = new Audio(AUDIO_FILES[type]);
        audio.volume = 0.72;
        audio.play().catch(() => this.playFallbackSfx(type));
        return;
      }

      this.playFallbackSfx(type);
    }

    toggleNarration(key) {
      if (this.activeNarrationKey === key) {
        this.stopNarration();
        return 'stopped';
      }

      this.stopNarration();

      if (!this.enabled) return 'muted';

      this.activeNarrationKey = key;
      const fileKey = key === 'home' ? 'narrationHome' : 'narrationResult';
      const fileName = key === 'home' ? 'narasi-pembuka.mp3' : 'narasi-hasil.mp3';

      if (this.onNarrationChange) {
        this.onNarrationChange(key, true, `Memutar ${fileName}...`);
      }

      if (USE_EXTERNAL_NARRATION && AUDIO_FILES[fileKey]) {
        const audio = new Audio(AUDIO_FILES[fileKey]);
        this.activeHtmlAudio = audio;
        audio.onended = () => this.stopNarration();
        audio.onerror = () => this.playFallbackNarration(key, fileName);
        audio.play().catch(() => this.playFallbackNarration(key, fileName));
      } else {
        this.playFallbackNarration(key, fileName);
      }

      return 'playing';
    }

    stopNarration() {
      const prevKey = this.activeNarrationKey;
      if (this.activeHtmlAudio) {
        this.activeHtmlAudio.pause();
        this.activeHtmlAudio.currentTime = 0;
        this.activeHtmlAudio = null;
      }
      if (this.narrationTimer) {
        clearTimeout(this.narrationTimer);
        this.narrationTimer = null;
      }
      this.activeNarrationKey = null;
      if (prevKey && this.onNarrationChange) {
        this.onNarrationChange(prevKey, false, '');
      }
    }

    playFallbackSfx(type) {
      const ctx = this.ensureContext();
      if (!ctx) return;

      const now = ctx.currentTime;
      const tone = (freq, offset, dur, wave = 'sine', peak = 0.08, endFreq = null) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = wave;
        osc.frequency.setValueAtTime(freq, now + offset);
        if (endFreq) {
          osc.frequency.exponentialRampToValueAtTime(endFreq, now + offset + dur);
        }
        gain.gain.setValueAtTime(0.0001, now + offset);
        gain.gain.exponentialRampToValueAtTime(peak, now + offset + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + offset + dur);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + offset);
        osc.stop(now + offset + dur + 0.02);
      };

      switch (type) {
        case 'click':
          // Klik tombol tegas (Neo-Brutalism tactile click)
          tone(420, 0, 0.045, 'square', 0.04, 240);
          break;
        case 'flip':
          // Efek kartu dibalik (swoosh naik singkat)
          tone(280, 0, 0.09, 'triangle', 0.07, 620);
          break;
        case 'notify':
          // Notifikasi chat masuk (double ping)
          tone(740, 0, 0.09, 'sine', 0.08);
          tone(988, 0.09, 0.14, 'sine', 0.09);
          break;
        case 'ring':
          // Dering telepon masuk singkat
          tone(660, 0, 0.12, 'triangle', 0.08);
          tone(880, 0.13, 0.12, 'triangle', 0.08);
          tone(660, 0.3, 0.12, 'triangle', 0.08);
          tone(880, 0.43, 0.14, 'triangle', 0.08);
          break;
        case 'safe':
          // Sukses cerah (major arpeggio)
          tone(523.25, 0, 0.12, 'triangle', 0.09);
          tone(659.25, 0.09, 0.12, 'triangle', 0.09);
          tone(783.99, 0.18, 0.22, 'triangle', 0.1);
          break;
        case 'warning':
          // Peringatan sedang (dua nada datar-turun)
          tone(440, 0, 0.12, 'triangle', 0.08);
          tone(370, 0.13, 0.18, 'triangle', 0.08);
          break;
        case 'danger':
          // Buzzer bahaya tegas
          tone(185, 0, 0.17, 'sawtooth', 0.06, 155);
          tone(145, 0.18, 0.24, 'sawtooth', 0.06, 120);
          break;
        case 'finish':
          // Fanfare hasil akhir
          tone(523.25, 0, 0.11, 'triangle', 0.09);
          tone(659.25, 0.1, 0.11, 'triangle', 0.09);
          tone(783.99, 0.2, 0.12, 'triangle', 0.09);
          tone(1046.5, 0.32, 0.32, 'triangle', 0.1);
          break;
        default:
          tone(480, 0, 0.06, 'sine', 0.05);
      }
    }

    playFallbackNarration(key, fileName) {
      const ctx = this.ensureContext();
      if (!ctx) {
        this.stopNarration();
        return;
      }

      const melody =
        key === 'home'
          ? [
              [392.0, 0.0, 0.22],
              [493.88, 0.22, 0.22],
              [587.33, 0.44, 0.26],
              [783.99, 0.72, 0.4],
              [659.25, 1.16, 0.24],
              [783.99, 1.44, 0.55]
            ]
          : [
              [523.25, 0.0, 0.2],
              [659.25, 0.22, 0.2],
              [783.99, 0.44, 0.24],
              [1046.5, 0.7, 0.45],
              [783.99, 1.2, 0.22],
              [1046.5, 1.46, 0.55]
            ];

      const now = ctx.currentTime;
      melody.forEach(([freq, offset, dur]) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now + offset);
        gain.gain.setValueAtTime(0.0001, now + offset);
        gain.gain.exponentialRampToValueAtTime(0.075, now + offset + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + offset + dur);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + offset);
        osc.stop(now + offset + dur + 0.03);
      });

      if (this.onNarrationChange) {
        this.onNarrationChange(
          key,
          true,
          `Memutar fallback Web Audio API (siap diganti assets/audio/${fileName}).`
        );
      }

      this.narrationTimer = setTimeout(() => this.stopNarration(), 2200);
    }
  }

  /* ------------------------------------------------------------------------
     4. STATE & DOM REFERENCES
     ------------------------------------------------------------------------ */
  const isAudioEnabled = true;
  const audioManager = new AudioManager();
  audioManager.setEnabled(isAudioEnabled);

  const state = {
    scenarioIndex: 0,
    score: 0,
    history: [],
    typingTimer: null,
    checkedUrlSegments: new Set(['protocol'])
  };

  const dom = {
    // Beranda
    btnNarration: document.getElementById('btn-narration'),
    narrationLabel: document.getElementById('narration-label'),
    narrationIconPlay: document.getElementById('narration-icon-play'),
    narrationIconStop: document.getElementById('narration-icon-stop'),
    narrationStatus: document.getElementById('narration-status'),
    // Edukasi & Mini-Lab
    eduTabs: document.querySelectorAll('.edu-tab'),
    eduPanels: document.querySelectorAll('.edu-panel'),
    eduJumpBtns: document.querySelectorAll('[data-jump-tab]'),
    flipCards: document.querySelectorAll('.flip-card'),
    urlSegBtns: document.querySelectorAll('.url-seg'),
    urlInspectCount: document.getElementById('url-inspect-count'),
    inspectBadge: document.getElementById('inspect-badge'),
    inspectPart: document.getElementById('inspect-part'),
    inspectTitle: document.getElementById('inspect-title'),
    inspectBody: document.getElementById('inspect-body'),
    inspectSafe: document.getElementById('inspect-safe'),
    inspectChecklist: document.getElementById('inspect-checklist'),
    pwInput: document.getElementById('pw-tester-input'),
    pwToggleVis: document.getElementById('pw-toggle-vis'),
    pwPresetBtns: document.querySelectorAll('.preset-btn'),
    pwStrengthLabel: document.getElementById('pw-strength-label'),
    pwBarFill: document.getElementById('pw-bar-fill'),
    pwCrackTime: document.getElementById('pw-crack-time'),
    chkLen: document.getElementById('chk-len'),
    chkUpper: document.getElementById('chk-upper'),
    chkNum: document.getElementById('chk-num'),
    chkSym: document.getElementById('chk-sym'),
    // Simulasi
    simPlayView: document.getElementById('sim-play-view'),
    simResultView: document.getElementById('sim-result-view'),
    simContextBadge: document.getElementById('sim-context-badge'),
    simCounterPill: document.getElementById('sim-counter-pill'),
    phoneTime: document.getElementById('phone-time'),
    phoneScreen: document.getElementById('phone-screen'),
    scoreValue: document.getElementById('score-value'),
    scoreBarFill: document.getElementById('score-bar-fill'),
    scoreProgressbar: document.getElementById('score-progressbar'),
    scoreStatusHint: document.getElementById('score-status-hint'),
    simStepLabel: document.getElementById('sim-step-label'),
    simTitle: document.getElementById('sim-title'),
    simQuestion: document.getElementById('sim-question'),
    simOptions: document.getElementById('sim-options'),
    simDots: document.getElementById('sim-dots'),
    // Modal
    modal: document.getElementById('feedback-modal'),
    modalIcon: document.getElementById('modal-icon'),
    modalDelta: document.getElementById('modal-score-delta'),
    modalTitle: document.getElementById('modal-title'),
    modalDesc: document.getElementById('modal-desc'),
    btnNextScenario: document.getElementById('btn-next-scenario'),
    // Hasil Akhir
    resultRingProgress: document.getElementById('result-ring-progress'),
    resultScoreNumber: document.getElementById('result-score-number'),
    resultBadge: document.getElementById('result-badge'),
    resultDesc: document.getElementById('result-desc'),
    resultRecommendations: document.getElementById('result-recommendations'),
    resultSummaryPills: document.getElementById('result-summary-pills'),
    btnRestartSim: document.getElementById('btn-restart-sim'),
    btnResultNarration: document.getElementById('btn-result-narration'),
    resNarrationPlay: document.getElementById('res-narration-play'),
    resNarrationStop: document.getElementById('res-narration-stop'),
    resNarrationLabel: document.getElementById('res-narration-label'),
    resNarrationStatus: document.getElementById('res-narration-status')
  };

  /* ------------------------------------------------------------------------
     5. AUDIO NARASI CONTROLS (MULTI-PAGE SAFE)
     ------------------------------------------------------------------------ */
  audioManager.onNarrationChange = (key, isPlaying, message) => {
    if (key === 'home' && dom.btnNarration) {
      dom.btnNarration.classList.toggle('is-playing', isPlaying);
      if (dom.narrationIconPlay) dom.narrationIconPlay.classList.toggle('is-hidden', isPlaying);
      if (dom.narrationIconStop) dom.narrationIconStop.classList.toggle('is-hidden', !isPlaying);
      if (dom.narrationLabel) dom.narrationLabel.textContent = isPlaying ? 'Hentikan Narasi' : 'Putar Narasi Pembuka';
      if (dom.narrationStatus) dom.narrationStatus.textContent = message;
    } else if (key === 'result' && dom.btnResultNarration) {
      dom.btnResultNarration.classList.toggle('is-playing', isPlaying);
      if (dom.resNarrationPlay) dom.resNarrationPlay.classList.toggle('is-hidden', isPlaying);
      if (dom.resNarrationStop) dom.resNarrationStop.classList.toggle('is-hidden', !isPlaying);
      if (dom.resNarrationLabel) dom.resNarrationLabel.textContent = isPlaying ? 'Hentikan Narasi Hasil' : 'Putar Narasi Hasil Akhir';
      if (dom.resNarrationStatus) dom.resNarrationStatus.textContent = message;
    }
  };

  if (dom.btnNarration) {
    dom.btnNarration.addEventListener('click', () => {
      audioManager.toggleNarration('home');
    });
  }

  if (dom.btnResultNarration) {
    dom.btnResultNarration.addEventListener('click', () => {
      audioManager.toggleNarration('result');
    });
  }

  /* ------------------------------------------------------------------------
     6. EDUKASI: SUB-TABS, FLIP CARDS & 2 MINI-LAB INTERAKTIF
     ------------------------------------------------------------------------ */
  function switchEduTab(tabId) {
    dom.eduTabs.forEach((tab) => {
      const active = tab.dataset.eduTab === tabId;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
    });
    dom.eduPanels.forEach((panel) => {
      panel.classList.toggle('is-active', panel.id === `edu-panel-${tabId}`);
    });
  }

  dom.eduTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      audioManager.playSfx('click');
      switchEduTab(tab.dataset.eduTab);
    });
  });

  dom.eduJumpBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      audioManager.playSfx('click');
      switchEduTab(btn.dataset.jumpTab);
    });
  });

  // Flip Cards dengan SFX flip khusus
  dom.flipCards.forEach((card) => {
    const toggleFlip = () => {
      const flipped = card.classList.toggle('is-flipped');
      card.setAttribute('aria-pressed', String(flipped));
      audioManager.playSfx('flip');
    };
    card.addEventListener('click', toggleFlip);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggleFlip();
      }
    });
  });

  // Mini-Lab A: Detektif Link Phishing
  function inspectUrlSegment(segKey, playSound = true) {
    const info = URL_INSPECT_DATA[segKey];
    if (!info) return;

    state.checkedUrlSegments.add(segKey);
    if (playSound) audioManager.playSfx('click');

    dom.urlSegBtns.forEach((btn) => {
      const key = btn.dataset.seg;
      btn.classList.toggle('is-selected', key === segKey);
      btn.classList.toggle('is-checked', state.checkedUrlSegments.has(key));
    });

    dom.inspectBadge.className = `card-chip ${info.chipClass}`;
    dom.inspectBadge.textContent = info.badge;
    dom.inspectPart.textContent = info.code;
    dom.inspectTitle.textContent = info.title;
    dom.inspectBody.textContent = info.body;
    dom.inspectSafe.innerHTML = `<strong>Tips Verifikasi:</strong> ${info.safe}`;

    const totalChecked = state.checkedUrlSegments.size;
    dom.urlInspectCount.textContent = `${totalChecked} / 4 Segmen Diperiksa`;

    dom.inspectChecklist.querySelectorAll('li').forEach((li) => {
      const done = state.checkedUrlSegments.has(li.dataset.check);
      li.classList.toggle('is-done', done);
      li.querySelector('.chk-box').textContent = done ? '☑' : '☐';
    });
  }

  if (dom.urlSegBtns.length && dom.inspectBadge) {
    dom.urlSegBtns.forEach((btn) => {
      btn.addEventListener('click', () => inspectUrlSegment(btn.dataset.seg, true));
    });
    inspectUrlSegment('protocol', false);
  }

  // Mini-Lab B: Uji Kekuatan Password (Live Tester)
  function evaluatePassword(pw) {
    const hasLen = pw.length >= 12;
    const hasUpper = /[A-Z]/.test(pw);
    const hasLower = /[a-z]/.test(pw);
    const hasNum = /[0-9]/.test(pw);
    const hasSym = /[^A-Za-z0-9]/.test(pw);

    const setCheck = (el, pass) => {
      el.classList.toggle('is-pass', pass);
      el.querySelector('.pw-chk-icon').textContent = pass ? '✓' : '✕';
    };

    setCheck(dom.chkLen, hasLen);
    setCheck(dom.chkUpper, hasUpper);
    setCheck(dom.chkNum, hasNum);
    setCheck(dom.chkSym, hasSym);

    if (!pw) {
      dom.pwStrengthLabel.className = 'pw-badge pw-badge--empty';
      dom.pwStrengthLabel.textContent = 'BELUM DIISI';
      dom.pwBarFill.style.width = '0%';
      dom.pwCrackTime.textContent = '—';
      return;
    }

    // Hitung skor syarat (0–4)
    let passed = 0;
    if (hasLen) passed++;
    if (hasUpper) passed++;
    if (hasNum) passed++;
    if (hasSym) passed++;

    // Estimasi kombinasi brute-force (asumsi 10^10 percobaan/detik GPU modern)
    let pool = 0;
    if (hasLower) pool += 26;
    if (hasUpper) pool += 26;
    if (hasNum) pool += 10;
    if (hasSym) pool += 32;
    if (pool === 0) pool = 10;

    const combinations = Math.pow(pool, pw.length);
    const seconds = combinations / 1e10;

    let crackText = 'Instan (< 1 detik)';
    if (pw.length < 6 || /^(123456|password|qwerty)/i.test(pw)) {
      crackText = 'Instan (< 1 detik — sangat umum!)';
    } else if (seconds < 1) {
      crackText = 'Kurang dari 1 detik';
    } else if (seconds < 60) {
      crackText = `${Math.round(seconds)} detik`;
    } else if (seconds < 3600) {
      crackText = `${Math.round(seconds / 60)} menit`;
    } else if (seconds < 86400) {
      crackText = `${Math.round(seconds / 3600)} jam`;
    } else if (seconds < 86400 * 365) {
      crackText = `${Math.round(seconds / 86400)} hari`;
    } else if (seconds < 86400 * 365 * 1000) {
      crackText = `${Math.round(seconds / (86400 * 365))} tahun`;
    } else {
      crackText = 'Berabad-abad (1.000+ tahun)';
    }

    dom.pwCrackTime.textContent = crackText;

    if (passed <= 1 || pw.length < 8) {
      dom.pwStrengthLabel.className = 'pw-badge pw-badge--weak';
      dom.pwStrengthLabel.textContent = 'LEMAH';
      dom.pwBarFill.style.width = '30%';
      dom.pwBarFill.style.backgroundColor = '#EF4444';
    } else if (passed < 4) {
      dom.pwStrengthLabel.className = 'pw-badge pw-badge--medium';
      dom.pwStrengthLabel.textContent = 'SEDANG';
      dom.pwBarFill.style.width = '65%';
      dom.pwBarFill.style.backgroundColor = '#F59E0B';
    } else {
      dom.pwStrengthLabel.className = 'pw-badge pw-badge--strong';
      dom.pwStrengthLabel.textContent = 'KUAT';
      dom.pwBarFill.style.width = '100%';
      dom.pwBarFill.style.backgroundColor = '#10B981';
    }
  }

  if (dom.pwInput) {
    dom.pwInput.addEventListener('input', (e) => evaluatePassword(e.target.value));
  }

  if (dom.pwToggleVis && dom.pwInput) {
    dom.pwToggleVis.addEventListener('click', () => {
      audioManager.playSfx('click');
      const isText = dom.pwInput.type === 'text';
      dom.pwInput.type = isText ? 'password' : 'text';
      dom.pwToggleVis.textContent = isText ? 'Tampilkan' : 'Sembunyikan';
    });
  }

  if (dom.pwPresetBtns.length && dom.pwInput) {
    dom.pwPresetBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        audioManager.playSfx('click');
        dom.pwInput.value = btn.dataset.pw;
        evaluatePassword(btn.dataset.pw);
      });
    });
  }

  /* ------------------------------------------------------------------------
     7. SIMULASI: MOCKUP SMARTPHONE REALISTIS PER SKENARIO
     ------------------------------------------------------------------------ */
  function renderPhoneMockup(scenario, triggerAudio) {
    if (state.typingTimer) {
      clearTimeout(state.typingTimer);
      state.typingTimer = null;
    }

    dom.phoneTime.textContent = scenario.time;

    if (scenario.mockupType === 'wa-apk') {
      dom.phoneScreen.innerHTML = `
        <!-- REPLACE WITH assets/img/scenario-1.svg -->
        <div class="wa-header">
          <div class="wa-avatar">?</div>
          <div class="wa-meta">
            <strong>+62 857-XXXX-9102</strong>
            <span id="wa-status-text">sedang mengetik...</span>
          </div>
        </div>
        <div class="wa-body" id="wa-chat-body">
          <div class="typing-bubble" id="wa-typing">
            <span class="typing-dot"></span>
            <span class="typing-dot"></span>
            <span class="typing-dot"></span>
          </div>
        </div>
      `;

      state.typingTimer = setTimeout(() => {
        const body = document.getElementById('wa-chat-body');
        const status = document.getElementById('wa-status-text');
        if (!body) return;
        if (status) status.textContent = 'online';
        body.innerHTML = `
          <div class="chat-bubble">
            <div class="apk-file-card">
              <span class="apk-icon">.APK</span>
              <div class="apk-info">
                <strong>Undangan_Nikah_Resmi.apk</strong>
                <span>4.2 MB • Sumber Tak Dikenal</span>
              </div>
            </div>
            <p class="chat-text">Halo kak, mohon segera dibuka ya undangan pernikahan kami 🙏</p>
          </div>
        `;
        if (triggerAudio) audioManager.playSfx('notify');
      }, 680);
      return;
    }

    if (scenario.mockupType === 'wa-hoax') {
      dom.phoneScreen.innerHTML = `
        <!-- REPLACE WITH assets/img/scenario-5.svg -->
        <div class="wa-header">
          <div class="wa-avatar">GK</div>
          <div class="wa-meta">
            <strong>Grup Keluarga Besar</strong>
            <span id="wa-status-text">Kerabat sedang mengetik...</span>
          </div>
        </div>
        <div class="wa-body" id="wa-chat-body">
          <div class="typing-bubble">
            <span class="typing-dot"></span>
            <span class="typing-dot"></span>
            <span class="typing-dot"></span>
          </div>
        </div>
      `;

      state.typingTimer = setTimeout(() => {
        const body = document.getElementById('wa-chat-body');
        const status = document.getElementById('wa-status-text');
        if (!body) return;
        if (status) status.textContent = '24 anggota';
        body.innerHTML = `
          <div class="chat-bubble">
            <div class="chat-forwarded">↪ Diteruskan berkali-kali</div>
            <p class="chat-text"><strong>DARURAT!!</strong> Aturan baru pemerintah bakal potong saldo warga mulai besok! Tanpa sumber jelas.</p>
            <div class="hoax-banner">SEBARKAN KE 5 GRUP SEKARANG!</div>
          </div>
        `;
        if (triggerAudio) audioManager.playSfx('notify');
      }, 680);
      return;
    }

    if (scenario.mockupType === 'browser-phish') {
      dom.phoneScreen.innerHTML = `
        <!-- REPLACE WITH assets/img/scenario-2.svg -->
        <div class="browser-top">
          <div class="browser-url">⚠ http://beasiswa-kampus-gratis.xyz/login</div>
        </div>
        <div class="browser-body">
          <div class="fake-portal-badge">BEASISWA KILAT • TUTUP JAM 15.00!</div>
          <div class="fake-field">NIM Mahasiswa...</div>
          <div class="fake-field">Password Portal Akademik...</div>
          <div class="fake-submit">LOGIN &amp; KLAIM BEASISWA</div>
        </div>
      `;
      if (triggerAudio) audioManager.playSfx('notify');
      return;
    }

    if (scenario.mockupType === 'call-otp') {
      dom.phoneScreen.innerHTML = `
        <!-- REPLACE WITH assets/img/scenario-3.svg -->
        <div class="call-screen">
          <div class="sms-otp-banner">
            <strong>SMS BARU • E-WALLET</strong>
            <span>Kode OTP: <strong>482910</strong> (RAHASIA! Jangan berikan ke siapa pun)</span>
          </div>
          <div>
            <div class="call-avatar-pulse" style="margin: 0 auto 8px;">CS</div>
            <strong style="display:block; font-size:0.88rem;">"CS E-Wallet Resmi"</strong>
            <span style="font-size:0.72rem; color:#FDE68A;">Panggilan Masuk • Meminta OTP...</span>
          </div>
          <div class="call-actions-row">
            <span class="call-dot call-dot--red">✕</span>
            <span class="call-dot call-dot--green">✓</span>
          </div>
        </div>
      `;
      if (triggerAudio) audioManager.playSfx('ring');
      return;
    }

    if (scenario.mockupType === 'wifi-bank') {
      dom.phoneScreen.innerHTML = `
        <!-- REPLACE WITH assets/img/scenario-4.svg -->
        <div class="wifi-screen">
          <div class="wifi-banner">
            <strong>📶 Terhubung: Free_Cafe_WiFi</strong>
            <span>⚠ Jaringan Publik Terbuka (Tanpa Password)</span>
          </div>
          <div class="mbank-card">
            <div class="mbank-head">
              <span>M-BANKING</span>
              <span>TRANSFER</span>
            </div>
            <div class="mbank-amount">Rp 500.000</div>
            <div class="mbank-warn">Koneksi Wi-Fi tidak aman — rentan penyadapan data!</div>
          </div>
        </div>
      `;
      if (triggerAudio) audioManager.playSfx('notify');
      return;
    }

    if (scenario.mockupType === 'signup-pw') {
      dom.phoneScreen.innerHTML = `
        <!-- REPLACE WITH assets/img/scenario-6.svg -->
        <div class="signup-screen">
          <div class="signup-head">KursusOnline • Daftar Akun</div>
          <div class="fake-field">mahasiswa@kampus.ac.id</div>
          <div class="fake-field" style="color:#111827; font-weight:800;">Password: ••••••••••••</div>
          <div class="signup-2fa">🛡 Opsi: Aktifkan Two-Factor Authentication (2FA)</div>
        </div>
      `;
      if (triggerAudio) audioManager.playSfx('notify');
    }
  }

  /* ------------------------------------------------------------------------
     8. LOGIKA SIMULASI (SKOR, PROGRES, MODAL, HASIL AKHIR)
     ------------------------------------------------------------------------ */
  function updateScoreUI() {
    const score = Math.min(100, Math.max(0, state.score));
    dom.scoreValue.textContent = `${score}%`;
    dom.scoreBarFill.style.width = `${score}%`;
    dom.scoreProgressbar.setAttribute('aria-valuenow', String(score));

    dom.scoreBarFill.classList.remove('is-danger', 'is-warning', 'is-safe');
    if (score >= 80) {
      dom.scoreBarFill.classList.add('is-safe');
      dom.scoreStatusHint.textContent = 'Mantap! Kamu sudah masuk zona CYBER GUARDIAN.';
    } else if (score >= 50) {
      dom.scoreBarFill.classList.add('is-warning');
      dom.scoreStatusHint.textContent = 'Cukup waspada! Pilih opsi teraman agar tembus 80%+.';
    } else if (state.history.length > 0) {
      dom.scoreBarFill.classList.add('is-danger');
      dom.scoreStatusHint.textContent = 'Hati-hati! Cermati ciri phishing, OTP, & file .apk.';
    } else {
      dom.scoreStatusHint.textContent = 'Pilih tindakan paling aman di setiap skenario untuk menaikkan skor.';
    }
  }

  function renderProgressDots() {
    dom.simDots.innerHTML = '';
    SCENARIOS.forEach((sc, idx) => {
      const dot = document.createElement('span');
      dot.className = 'progress-dot';
      const past = state.history[idx];
      if (past) {
        dot.classList.add(`is-${past.type}`);
        dot.title = `Skenario ${sc.id}: +${past.score}%`;
      } else if (idx === state.scenarioIndex) {
        dot.classList.add('is-current');
        dot.title = `Skenario ${sc.id} (Aktif)`;
      } else {
        dot.title = `Skenario ${sc.id}`;
      }
      dom.simDots.appendChild(dot);
    });
  }

  function renderScenario(triggerAudio = false) {
    const scenario = SCENARIOS[state.scenarioIndex];
    if (!scenario) {
      showResultScreen();
      return;
    }

    dom.simPlayView.classList.remove('is-hidden');
    dom.simResultView.classList.add('is-hidden');

    dom.simContextBadge.textContent = scenario.context;
    dom.simCounterPill.textContent = `${state.scenarioIndex + 1} / ${SCENARIOS.length}`;
    dom.simStepLabel.textContent = `SKENARIO ${scenario.id} DARI ${SCENARIOS.length}`;
    dom.simTitle.textContent = scenario.title;
    dom.simQuestion.textContent = scenario.question;

    renderPhoneMockup(scenario, triggerAudio);

    dom.simOptions.innerHTML = '';
    scenario.options.forEach((opt) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'option-btn';
      btn.innerHTML = `
        <span class="opt-letter">${opt.letter}</span>
        <span class="opt-text">${opt.text}</span>
      `;
      btn.addEventListener('click', () => handleOptionSelect(opt));
      dom.simOptions.appendChild(btn);
    });

    updateScoreUI();
    renderProgressDots();
  }

  function getModalIconSvg(type) {
    if (type === 'safe') {
      return `
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round">
          <polyline points="20 6 9 17 4 12"></polyline>
        </svg>`;
    }
    if (type === 'warning') {
      return `
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
          <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path>
          <line x1="12" y1="9" x2="12" y2="13"></line>
          <line x1="12" y1="17" x2="12.01" y2="17"></line>
        </svg>`;
    }
    return `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round">
        <line x1="18" y1="6" x2="6" y2="18"></line>
        <line x1="6" y1="6" x2="18" y2="18"></line>
      </svg>`;
  }

  function handleOptionSelect(opt) {
    dom.simOptions.querySelectorAll('.option-btn').forEach((b) => (b.disabled = true));

    const currentScenario = SCENARIOS[state.scenarioIndex];
    state.score = Math.min(100, state.score + opt.score);
    state.history.push({ id: currentScenario.id, type: opt.type, score: opt.score });

    updateScoreUI();
    renderProgressDots();
    audioManager.playSfx(opt.type);

    dom.modalIcon.className = `modal-icon modal-icon--${opt.type}`;
    dom.modalIcon.innerHTML = getModalIconSvg(opt.type);
    dom.modalDelta.className = `modal-delta modal-delta--${opt.type}`;
    dom.modalDelta.textContent = `+${opt.score}%`;

    const titles = {
      safe: 'Tindakan Sangat Aman!',
      warning: 'Cukup Aman, Tapi Perlu Waspada',
      danger: 'Berbahaya! Risiko Tinggi'
    };
    dom.modalTitle.textContent = titles[opt.type];
    dom.modalDesc.textContent = opt.feedback;

    const isLast = state.scenarioIndex === SCENARIOS.length - 1;
    dom.btnNextScenario.textContent = isLast ? 'Lihat Hasil Akhir →' : 'Lanjut →';

    dom.modal.classList.remove('is-hidden');
    dom.btnNextScenario.focus();
  }

  if (dom.btnNextScenario) {
    dom.btnNextScenario.addEventListener('click', () => {
      audioManager.playSfx('click');
      dom.modal.classList.add('is-hidden');

      if (state.scenarioIndex < SCENARIOS.length - 1) {
        state.scenarioIndex += 1;
        renderScenario(true);
      } else {
        showResultScreen();
      }
    });
  }

  function showResultScreen() {
    dom.simPlayView.classList.add('is-hidden');
    dom.simResultView.classList.remove('is-hidden');
    audioManager.playSfx('finish');

    const total = Math.min(100, state.score);
    dom.resultScoreNumber.textContent = `${total}%`;

    let category = {};
    if (total >= 80) {
      category = {
        label: 'CYBER GUARDIAN',
        tone: 'safe',
        color: '#10B981',
        desc: 'Literasi digitalmu sangat kuat, kamu sulit dijebak penipuan siber.',
        recs: [
          {
            title: 'Pertahankan Kebiasaan Verifikasi',
            text: 'Terus cek domain resmi (.ac.id / .go.id) sebelum login atau membagikan data pribadi.'
          },
          {
            title: 'Edukasi Lingkungan Sekitar',
            text: 'Bantu keluarga dan teman kampus mengenali modus file .apk, OTP palsu, dan hoaks.'
          },
          {
            title: 'Audit Keamanan Akun Berkala',
            text: 'Gunakan password manager dan pastikan 2FA aktif di email, portal kampus, serta m-banking.'
          }
        ]
      };
    } else if (total >= 50) {
      category = {
        label: 'PENGGUNA WASPADA',
        tone: 'warning',
        color: '#F59E0B',
        desc: 'Sudah cukup peka, tapi masih ada beberapa celah yang perlu diperbaiki.',
        recs: [
          {
            title: 'Jangan Tergoda Urgensi Palsu',
            text: 'Selalu konfirmasi pengumuman beasiswa atau ancaman pemblokiran lewat kanal resmi.'
          },
          {
            title: 'Hindari Transaksi di Wi-Fi Publik',
            text: 'Matikan Wi-Fi kafe dan beralih ke paket data seluler pribadi saat membuka m-banking.'
          },
          {
            title: 'Perkuat Password & Aktifkan 2FA',
            text: 'Coba Mini-Lab Password di halaman Edukasi dan gunakan minimal 12 karakter unik + 2FA.'
          }
        ]
      };
    } else {
      category = {
        label: 'RENTAN PENIPUAN',
        tone: 'danger',
        color: '#EF4444',
        desc: 'Hati-hati, kebiasaan digitalmu masih berisiko tinggi terkena phishing dan pencurian data.',
        recs: [
          {
            title: 'Tolak File .APK & Link Asing',
            text: 'Jangan pernah menginstal file .apk dari chat tak dikenal atau login di link mencurigakan.'
          },
          {
            title: 'Rahasiakan Kode OTP Sepenuhnya',
            text: 'Pihak bank/e-wallet resmi tidak pernah meminta OTP lewat telepon atau chat.'
          },
          {
            title: 'Latihan di Halaman Edukasi & Mini-Lab',
            text: 'Buka 4 Flip Card, Detektif Link Phishing, dan Uji Password lalu ulangi simulasi.'
          }
        ]
      };
    }

    const circumference = 2 * Math.PI * 64; // ~402.12
    const offset = circumference - (total / 100) * circumference;
    dom.resultRingProgress.style.stroke = category.color;
    dom.resultRingProgress.style.strokeDashoffset = String(circumference);
    requestAnimationFrame(() => {
      dom.resultRingProgress.style.strokeDashoffset = String(offset);
    });

    dom.resultBadge.className = `result-badge result-badge--${category.tone}`;
    dom.resultBadge.textContent = category.label;
    dom.resultDesc.textContent = category.desc;

    dom.resultRecommendations.innerHTML = category.recs
      .map(
        (rec, idx) => `
          <div class="rec-item">
            <span class="rec-num">${idx + 1}</span>
            <div>
              <h3>${rec.title}</h3>
              <p>${rec.text}</p>
            </div>
          </div>
        `
      )
      .join('');

    dom.resultSummaryPills.innerHTML = state.history
      .map(
        (item) =>
          `<span class="summary-pill summary-pill--${item.type}">S${item.id}: +${item.score}%</span>`
      )
      .join('');
  }

  function resetSimulation() {
    audioManager.stopNarration();
    state.scenarioIndex = 0;
    state.score = 0;
    state.history = [];
    renderScenario(true);
  }

  if (dom.btnRestartSim) {
    dom.btnRestartSim.addEventListener('click', () => {
      audioManager.playSfx('click');
      resetSimulation();
    });
  }

  /* ------------------------------------------------------------------------
     9. KAMUS MINI KEAMANAN DIGITAL (ACCORDION BERANDA)
     ------------------------------------------------------------------------ */
  const accordionTriggers = document.querySelectorAll('.accordion-trigger');
  accordionTriggers.forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const item = trigger.closest('.accordion-item');
      if (!item) return;
      const isOpen = item.classList.toggle('is-open');
      trigger.setAttribute('aria-expanded', String(isOpen));
      audioManager.playSfx('click');
    });
  });

  // Inisialisasi awal hanya jika sedang berada di halaman simulasi.html
  if (dom.simPlayView && dom.simOptions) {
    renderScenario(false);
  }
})();
