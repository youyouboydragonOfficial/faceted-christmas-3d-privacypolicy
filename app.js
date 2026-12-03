'use strict';

(function () {
  // ---- 1. Bilingual JA / EN Content Dictionary ----
  const I18N = {
    ja: {
      brandSub: '公式プライバシーポリシー',
      navOverview: '概要',
      navPolicy: 'ポリシー',
      navFaq: 'FAQ',
      navContact: 'お問い合わせ',
      heroBadge: '◇ ゼロ個人データ収集・オフライン対応',
      heroTitlePre: 'きらめく立体◇の世界を、',
      heroTitleAccent: 'プライバシー優先の安心とともに。',
      heroDesc: 'Windows 向けフルスクリーン・デスクトップインテリア「Faceted Christmas 3D」は、お客様の個人情報や利用履歴を一切収集・送信しません。時計精度を保つための公開時刻サーバー参照のみを行い、オフラインでも全機能が動作します。',
      chipVersionLabel: '対象バージョン',
      chipUpdatedLabel: '最終改定日',
      chipUpdatedVal: '2026年12月3日',
      chipDevLabel: '開発者',
      previewTitle: '◇ リアルタイム3Dプレビュー',
      previewHint: 'ドラッグで回転・配色テーマをクリック',
      pillar1Title: '最小限の時刻同期通信のみ',
      pillar1Desc: '広告・解析・アップデートトラッキング等は一切ありません。正確な時計表示がONの場合のみ公開HTTPSサーバーから時刻を取得し、オフライン時はPC時計で動作します。',
      pillar2Title: '個人情報・テレメトリゼロ',
      pillar2Desc: 'アカウント登録、位置情報、操作ログ、クラッシュレポートなどの個人データ収集は一切ありません。',
      pillar3Title: '端末内設定のみ保存',
      pillar3Desc: 'テーマ・時計表示・マルチモニター設定などは、お使いのPC内の設定ファイルにのみ保存されます。',
      policySectionHeading: 'プライバシーポリシー条項',
      p1Title: '取得する情報について（データ収集ゼロ）',
      p1Body: '本アプリ「Faceted Christmas 3D」は、氏名・メールアドレス・IPアドレス・端末識別子・位置情報・利用統計（テレメトリ）などの個人情報および行動データを一切収集しません。',
      p2Title: '端末内に保存される設定データ',
      p2Body: '快適にご利用いただくため、お客様が変更した表示設定のみをお使いの Windows 端末内に保存します。これらの情報が外部へ送信されることはありません。',
      p2List1: '保存場所：<code>%APPDATA%\\faceted-christmas-3d\\settings.json</code>',
      p2List2: '保存内容：表示シーン（全6種類）、自動切替間隔、配色テーマ、造形（◇ / ■）、時計・外部時刻同期・カウントダウン表示、スリープ抑止、マルチモニター設定',
      p2List3: '削除方法：アプリをアンインストールするか、上記フォルダを削除することで完全に消去できます。',
      p3Title: '外部通信（時刻同期のみ）・広告/解析ゼロ',
      p3Body: '本アプリには広告配信モジュール、アクセス解析（Google Analytics 等）、SNSトラッカー、個人識別情報の外部送信は一切含まれていません。「正確な時刻を自動同期」が有効な場合のみ、現在時刻の誤差補正を目的として公開 HTTPS エンドポイント（Google Edge・Cloudflare Edge・Microsoft Edge・timeapi.io）へ最小限の匿名の時刻照会リクエストを送信します。この設定はいつでも設定画面からOFFにできます。',
      p4Title: 'Windows システム機能の利用範囲',
      p4Body: 'デスクトップインテリアとしての表示機能を実現するため、以下の OS 機能をローカル処理のみに限定して使用します。',
      p4List1: '<strong>時刻の取得と補正</strong>：画面左上および暖炉上の3D ◇時計とクリスマスカウントダウンを表示するため、システム時刻と（設定ON時は）公開時刻サーバーからの補正値を使用します。',
      p4List2: '<strong>ディスプレイ情報の取得</strong>：接続されたマルチモニターの解像度・配置に合わせてフルスクリーン表示するために使用します。',
      p4List3: '<strong>スリープ抑止（任意設定）</strong>：ユーザーが「表示中の画面スリープを抑止」をオンにしている間のみ、モニターの自動消灯を防止します。',
      p5Title: 'サードパーティ製オープンソースライブラリ',
      p5Body: '本アプリの描画および実行基盤には、MIT License で提供されるオープンソースソフトウェア（Electron、Three.js）をローカル同梱して使用しています。これらが外部へ通信を行うことはありません。',
      p6Title: 'お子様のプライバシー・改定・お問い合わせ',
      p6Body: '本アプリは個人情報を一切収集しないため、13歳未満のお子様を含むあらゆる年齢層の方に安全にご利用いただけます。今後機能追加等によりポリシーを改定する場合は、本ページ上で改定日を更新してお知らせします。',
      faqHeading: 'よくあるご質問（FAQ）',
      faq1Q: '本当にインターネットに接続せずに使えますか？',
      faq1A: 'はい。3D描画ライブラリを含めすべてのプログラムがアプリ内に同梱されているため、完全にオフラインの環境でもすべての機能（時計表示・テーマ切替・マルチモニター等）が動作します。',
      faq2Q: 'PCのカメラ・マイク・ファイルにアクセスしますか？',
      faq2A: 'いいえ。カメラ・マイク・位置情報・通知・ユーザー書類フォルダ等へのアクセス権限は一切要求せず、メインプロセス側で権限要求をすべて拒否する設定になっています。',
      faq3Q: '時計の時刻はどこから取得していますか？',
      faq3A: '「正確な時刻を自動同期」がON（初期設定）のときは、無料の公開 HTTPS 時刻サーバー（Cloudflare / Google / Microsoft / timeapi.io）と通信遅延（RTT）を加味して正確な時刻オフセットを算出し表示します。オフライン環境または設定OFF時は Windows PC のシステム時計へ自動フォールバックします。',
      contactTitle: 'お問い合わせ・サポート',
      contactDesc: 'プライバシーポリシーやアプリの動作に関するご質問は、開発者サポート窓口までお気軽にお問い合わせください。',
      btnEmail: 'メールで問い合わせる',
      btnCopy: 'アドレスをコピー',
      copiedText: 'コピーしました ✓',
      footerRight: '© 2026 youyouboydragon_studio — Faceted Christmas 3D'
    },
    en: {
      brandSub: 'Official Privacy Policy',
      navOverview: 'Overview',
      navPolicy: 'Policy',
      navFaq: 'FAQ',
      navContact: 'Contact',
      heroBadge: '◇ Zero Personal Data · Works Offline',
      heroTitlePre: 'Luminous 3D ◇ Crystals, ',
      heroTitleAccent: 'Built on Privacy-First Trust.',
      heroDesc: 'Faceted Christmas 3D is a full-screen Windows desktop interior app that never collects, tracks, or transmits any personal data or usage telemetry. All rendering runs locally on your PC, with optional anonymous HTTPS time synchronization for accurate clock accuracy.',
      chipVersionLabel: 'Target Version',
      chipUpdatedLabel: 'Last Updated',
      chipUpdatedVal: 'December 3, 2026',
      chipDevLabel: 'Developer',
      previewTitle: '◇ Live Interactive 3D Preview',
      previewHint: 'Drag to rotate · Click dots for theme',
      pillar1Title: 'Minimal Time Sync Only',
      pillar1Desc: 'Zero ads, zero analytics, and zero telemetry. When Online Time Sync is enabled, it only checks public HTTPS time servers for clock accuracy—and falls back seamlessly offline.',
      pillar2Title: 'Zero Personal Telemetry',
      pillar2Desc: 'No account login, no IP tracking, no location data, and no behavioral analytics or crash uploads.',
      pillar3Title: 'Local Preferences Only',
      pillar3Desc: 'Your chosen scene, theme, clock visibility, and display settings are stored strictly in a local file on your PC.',
      policySectionHeading: 'Privacy Policy Terms',
      p1Title: 'Information We Collect (None)',
      p1Body: 'Faceted Christmas 3D does not collect, process, or share any personally identifiable information, device identifiers, IP addresses, location data, or usage telemetry.',
      p2Title: 'Local Configuration Storage',
      p2Body: 'To remember your visual preferences between launches, the app saves a local configuration file exclusively on your Windows device. This file never leaves your computer.',
      p2List1: 'Storage Path: <code>%APPDATA%\\faceted-christmas-3d\\settings.json</code>',
      p2List2: 'Stored Items: Scene mode (6 scenes), slideshow interval, color theme, crystal/cube geometry style, clock & online time-sync options, sleep prevention toggle, and multi-monitor layout.',
      p2List3: 'Removal: Uninstalling the app or deleting the folder above removes all saved preferences.',
      p3Title: 'Time Sync Only · Zero Ads or Trackers',
      p3Body: 'The application contains zero advertisements, zero third-party analytics SDKs, and transmits no personal identifiers. Only when "Online Time Sync" is enabled (on by default), the main process sends lightweight anonymous HTTPS requests to public time endpoints (Google Edge, Cloudflare Edge, Microsoft Edge, and timeapi.io) strictly to compute clock offset. You can disable this anytime in Settings.',
      p4Title: 'Use of Local Windows System APIs',
      p4Body: 'To function as a multi-monitor desktop interior, the app accesses the following local OS capabilities without transmitting any information:',
      p4List1: '<strong>Clock & Offset Calculation</strong>: Combines your local system clock with the optional HTTPS time offset to keep the corner widget, 3D ◇ mantel clock, and countdown accurate.',
      p4List2: '<strong>Display Bounds</strong>: Used locally to span or position full-screen windows across your connected monitors.',
      p4List3: '<strong>Display Sleep Prevention (Optional)</strong>: Uses Windows power-save APIs solely when enabled by you to keep the interior display awake.',
      p5Title: 'Bundled Open-Source Software',
      p5Body: 'The application bundles MIT-licensed open-source frameworks (Electron and Three.js) locally inside the installer/package. Neither component performs outbound telemetry.',
      p6Title: 'Children’s Privacy, Updates & Contact',
      p6Body: 'Because no personal information is ever collected, the app is safe for users of all ages, including children under 13. Any future updates to this policy will be published on this page with a revised date.',
      faqHeading: 'Frequently Asked Questions',
      faq1Q: 'Does the app work completely without an internet connection?',
      faq1A: 'Yes. Every 3D engine module and theme asset is packaged locally inside the application, so all features work fully offline.',
      faq2Q: 'Does the app access my camera, microphone, or personal files?',
      faq2A: 'No. The app never requests camera, microphone, geolocation, or user-document permissions, and explicitly denies browser permission requests.',
      faq3Q: 'Where does the clock get the current time?',
      faq3A: 'When "Online Time Sync" is enabled (default), the app queries free public HTTPS time sources (Cloudflare, Google, Microsoft, timeapi.io) and compensates for round-trip latency to stay accurate to the second. When offline or disabled, it automatically falls back to your local Windows system clock.',
      contactTitle: 'Contact & Support',
      contactDesc: 'If you have any questions about this Privacy Policy or Faceted Christmas 3D, please contact our support email.',
      btnEmail: 'Send Email',
      btnCopy: 'Copy Email',
      copiedText: 'Copied ✓',
      footerRight: '© 2026 youyouboydragon_studio — Faceted Christmas 3D'
    }
  };

  let currentLang = new URLSearchParams(window.location.search).get('lang') === 'en' ? 'en' : 'ja';

  function applyLanguage(lang) {
    currentLang = lang === 'en' ? 'en' : 'ja';
    document.documentElement.lang = currentLang;
    const dict = I18N[currentLang];
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (Object.prototype.hasOwnProperty.call(dict, key)) {
        el.innerHTML = dict[key];
      }
    });
    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.lang === currentLang);
    });
  }

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => applyLanguage(btn.dataset.lang));
  });
  applyLanguage(currentLang);

  // ---- 2. Reading Progress Bar & Scroll Reveal ----
  const progressBar = document.getElementById('scroll-progress');
  function updateScrollProgress() {
    const doc = document.documentElement;
    const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
    const pct = Math.min(100, Math.max(0, (window.scrollY / maxScroll) * 100));
    progressBar.style.width = `${pct.toFixed(1)}%`;
  }
  window.addEventListener('scroll', updateScrollProgress, { passive: true });
  updateScrollProgress();

  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );
    reveals.forEach((el, idx) => {
      el.style.transitionDelay = `${Math.min(idx % 3, 2) * 70}ms`;
      observer.observe(el);
    });
  } else {
    reveals.forEach((el) => el.classList.add('visible'));
  }

  // ---- 3. Interactive Spotlight & 3D Tilt on Pillar Cards ----
  document.querySelectorAll('.pillar-card').forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      const rect = card.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;
      card.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
      card.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
      const rx = (0.5 - py) * 7;
      const ry = (px - 0.5) * 9;
      card.style.transform = `perspective(700px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-3px)`;
    });
    card.addEventListener('pointerleave', () => {
      card.style.transform = '';
    });
  });

  // ---- 4. FAQ Accordions & Copy Email ----
  document.querySelectorAll('.faq-q').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const willOpen = !item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach((openItem) => {
        openItem.classList.remove('open');
      });
      if (willOpen) {
        item.classList.add('open');
      }
    });
  });

  const copyBtn = document.getElementById('btn-copy-email');
  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const email = 'youyouboydragon.dev.support@gmail.com';
      try {
        await navigator.clipboard.writeText(email);
      } catch (_err) {
        // Clipboard fallback
        const ta = document.createElement('textarea');
        ta.value = email;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        ta.remove();
      }
      const label = copyBtn.querySelector('[data-i18n="btnCopy"]');
      if (label) {
        label.textContent = I18N[currentLang].copiedText;
        setTimeout(() => {
          label.textContent = I18N[currentLang].btnCopy;
        }, 1800);
      }
    });
  }

  // ---- 5. Helper: Draw Faceted 3D-Shaded ◇ Crystal ----
  function drawFacetedDiamond(ctx, x, y, rx, ry, colors, glowAlpha) {
    if (glowAlpha > 0) {
      ctx.save();
      ctx.globalAlpha = glowAlpha;
      const grad = ctx.createRadialGradient(x, y, 0, x, y, ry * 2.4);
      grad.addColorStop(0, colors.glow);
      grad.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(x, y, ry * 2.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // 4-quadrant crystal facets
    const facets = [
      [[x, y - ry], [x, y], [x - rx, y], colors.tl],
      [[x, y - ry], [x + rx, y], [x, y], colors.tr],
      [[x - rx, y], [x, y], [x, y + ry], colors.bl],
      [[x, y], [x + rx, y], [x, y + ry], colors.br]
    ];
    for (const [p1, p2, p3, fill] of facets) {
      ctx.fillStyle = fill;
      ctx.beginPath();
      ctx.moveTo(p1[0], p1[1]);
      ctx.lineTo(p2[0], p2[1]);
      ctx.lineTo(p3[0], p3[1]);
      ctx.closePath();
      ctx.fill();
    }
  }

  // ---- 6. Fullscreen Interactive ◇ Crystal Snow Backdrop ----
  const bgCanvas = document.getElementById('prism-bg');
  const bgCtx = bgCanvas.getContext('2d');
  let bgW = 0;
  let bgH = 0;
  let mouseNormX = 0;
  let mouseNormY = 0;

  window.addEventListener('pointermove', (e) => {
    mouseNormX = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
    mouseNormY = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
  }, { passive: true });

  const bgParticles = Array.from({ length: 68 }, (_, i) => ({
    x: Math.random(),
    y: Math.random(),
    z: 0.25 + Math.random() * 0.95,
    speed: 0.015 + Math.random() * 0.035,
    sway: Math.random() * Math.PI * 2,
    isAccent: i % 5 === 0,
    accentIdx: i % 3
  }));

  const BG_ACCENTS = [
    { tl: '#99ffea', tr: '#5effd5', bl: '#3bd6ad', br: '#1f9e7d', glow: 'rgba(94,255,213,0.45)' },
    { tl: '#a8ecff', tr: '#45d9ff', bl: '#26a8d9', br: '#1878a8', glow: 'rgba(69,217,255,0.42)' },
    { tl: '#ffeaa8', tr: '#ffd15c', bl: '#e0a434', br: '#ad7818', glow: 'rgba(255,209,92,0.40)' }
  ];
  const BG_SNOW = {
    tl: 'rgba(235, 246, 255, 0.85)',
    tr: 'rgba(185, 220, 255, 0.72)',
    bl: 'rgba(160, 200, 245, 0.65)',
    br: 'rgba(120, 165, 220, 0.55)',
    glow: 'rgba(170, 220, 255, 0.25)'
  };

  function resizeCanvases() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    bgW = window.innerWidth;
    bgH = window.innerHeight;
    bgCanvas.width = Math.round(bgW * dpr);
    bgCanvas.height = Math.round(bgH * dpr);
    bgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const treeCanvas = document.getElementById('hero-tree-canvas');
    if (treeCanvas) {
      const rect = treeCanvas.getBoundingClientRect();
      treeCanvas.width = Math.round(rect.width * dpr);
      treeCanvas.height = Math.round(rect.height * dpr);
      treeCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      treeW = rect.width;
      treeH = rect.height;
    }
  }

  // ---- 7. Live Interactive Rotating 3D ◇ Tree Preview in Hero ----
  const treeCanvas = document.getElementById('hero-tree-canvas');
  const treeCtx = treeCanvas.getContext('2d');
  let treeW = 400;
  let treeH = 310;
  let treeYaw = 0;
  let treeDragging = false;
  let lastTreeX = 0;

  treeCanvas.addEventListener('pointerdown', (e) => {
    treeDragging = true;
    lastTreeX = e.clientX;
  });
  window.addEventListener('pointerup', () => {
    treeDragging = false;
  });
  window.addEventListener('pointermove', (e) => {
    if (!treeDragging) return;
    treeYaw += (e.clientX - lastTreeX) * 0.012;
    lastTreeX = e.clientX;
  });

  const PREVIEW_THEMES = {
    classic: {
      needle: [
        { tl: '#54e89b', tr: '#26b96c', bl: '#1a9152', br: '#0e5e33', glow: 'rgba(38,185,108,0.18)' },
        { tl: '#74f2b1', tr: '#35cc7e', bl: '#22a360', br: '#146e3f', glow: 'rgba(53,204,126,0.18)' }
      ],
      lights: [
        { tl: '#ff96a3', tr: '#ff4b5c', bl: '#d92b3d', br: '#9e1726', glow: 'rgba(255,75,92,0.58)' },
        { tl: '#fff1a8', tr: '#ffd15c', bl: '#e0a426', br: '#a67412', glow: 'rgba(255,209,92,0.58)' },
        { tl: '#9ceeff', tr: '#45d9ff', bl: '#1ca6d6', br: '#0f74a1', glow: 'rgba(69,217,255,0.58)' }
      ],
      star: { tl: '#fffbe0', tr: '#ffe67a', bl: '#f0b83a', br: '#ba8316', glow: 'rgba(255,230,122,0.75)' }
    },
    aurora: {
      needle: [
        { tl: '#7fffe2', tr: '#35d6b8', bl: '#1fa18c', br: '#116b5e', glow: 'rgba(53,214,184,0.22)' },
        { tl: '#b8f7ff', tr: '#58c9e8', bl: '#2c93ba', br: '#186487', glow: 'rgba(88,201,232,0.22)' }
      ],
      lights: [
        { tl: '#b3ffef', tr: '#59ffd7', bl: '#24cfa6', br: '#109474', glow: 'rgba(89,255,215,0.62)' },
        { tl: '#bfe3ff', tr: '#62b6ff', bl: '#2d84db', br: '#175aa3', glow: 'rgba(98,182,255,0.62)' },
        { tl: '#e0d1ff', tr: '#b28dff', bl: '#7c54d9', br: '#502ea6', glow: 'rgba(178,141,255,0.62)' }
      ],
      star: { tl: '#ffffff', tr: '#b8f8ff', bl: '#5ee4ff', br: '#24a5cf', glow: 'rgba(184,248,255,0.82)' }
    },
    gold: {
      needle: [
        { tl: '#6bd69b', tr: '#349963', bl: '#227549', br: '#134d2e', glow: 'rgba(52,153,99,0.18)' },
        { tl: '#f7eac1', tr: '#e6c873', bl: '#b89844', br: '#856a25', glow: 'rgba(230,200,115,0.20)' }
      ],
      lights: [
        { tl: '#fff9d6', tr: '#ffe28a', bl: '#d9ae3b', br: '#9c781c', glow: 'rgba(255,226,138,0.62)' },
        { tl: '#ffffff', tr: '#fff2cc', bl: '#dbc795', br: '#a6915e', glow: 'rgba(255,242,204,0.58)' },
        { tl: '#ffc499', tr: '#ff964f', bl: '#cf6625', br: '#944112', glow: 'rgba(255,150,79,0.58)' }
      ],
      star: { tl: '#ffffff', tr: '#fff1ad', bl: '#f0c44d', br: '#b58a1f', glow: 'rgba(255,241,173,0.82)' }
    },
    midnight: {
      needle: [
        { tl: '#66dec2', tr: '#2bb090', bl: '#1a8067', br: '#0e5241', glow: 'rgba(43,176,144,0.20)' },
        { tl: '#b79eff', tr: '#7b5cd6', bl: '#5438a8', br: '#362175', glow: 'rgba(123,92,214,0.20)' }
      ],
      lights: [
        { tl: '#ffa3c8', tr: '#ff5c9b', bl: '#cc2b6b', br: '#8f1344', glow: 'rgba(255,92,155,0.62)' },
        { tl: '#cdb5ff', tr: '#9c6bff', bl: '#6a38d9', br: '#451ea1', glow: 'rgba(156,107,255,0.62)' },
        { tl: '#a6f4ff', tr: '#54e3ff', bl: '#22a6c9', br: '#117191', glow: 'rgba(84,227,255,0.62)' }
      ],
      star: { tl: '#fff6d6', tr: '#ffe6a3', bl: '#e0b44c', br: '#a67d20', glow: 'rgba(255,230,163,0.78)' }
    }
  };

  let activePreviewTheme = 'classic';
  document.querySelectorAll('.preview-theme-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      activePreviewTheme = btn.dataset.theme;
      document.querySelectorAll('.preview-theme-btn').forEach((b) => {
        b.classList.toggle('active', b === btn);
      });
    });
  });

  // Precompute 3D tree ◇ points
  const treePoints = [];
  for (let i = 0; i < 240; i++) {
    const u = i / 240;
    const y = 1.0 - u * 2.0; // +1 top .. -1 bottom
    const r = (1.0 - Math.pow(1 - u, 0.9)) * 0.92 + 0.04;
    const angle = i * 2.39996;
    const isLight = i % 5 === 0;
    treePoints.push({
      x: Math.cos(angle) * r,
      y: u * 1.95 - 0.95, // -0.95 top .. +1.0 bottom
      z: Math.sin(angle) * r,
      isLight,
      lightIdx: i % 3,
      needleIdx: i % 2,
      phase: i * 0.43,
      size: isLight ? 7.5 : (5.8 + u * 2.2)
    });
  }

  const miniSnow = Array.from({ length: 38 }, (_, i) => ({
    x: (Math.random() - 0.5) * 2.4,
    y: Math.random() * 2.4 - 1.2,
    z: (Math.random() - 0.5) * 2.0,
    speed: 0.25 + Math.random() * 0.35,
    phase: i * 0.7
  }));

  resizeCanvases();
  window.addEventListener('resize', resizeCanvases);

  let lastMs = performance.now();
  function animate(nowMs) {
    requestAnimationFrame(animate);
    const dt = Math.min(0.05, (nowMs - lastMs) / 1000);
    lastMs = nowMs;
    const t = nowMs * 0.001;

    // Draw background ◇ particles
    bgCtx.clearRect(0, 0, bgW, bgH);
    for (const p of bgParticles) {
      p.y += p.speed * p.z * dt;
      if (p.y > 1.06) {
        p.y = -0.06;
        p.x = Math.random();
      }
      const px = (p.x * bgW) + Math.sin(t * 0.9 + p.sway) * 14 * p.z - mouseNormX * 22 * p.z;
      const py = (p.y * bgH) - mouseNormY * 14 * p.z;
      const r = (3.4 + p.z * 4.5);
      const col = p.isAccent ? BG_ACCENTS[p.accentIdx] : BG_SNOW;
      drawFacetedDiamond(bgCtx, px, py, r * 0.74, r * 1.12, col, p.isAccent ? 0.45 : 0.2);
    }

    // Draw 3D rotating ◇ tree preview
    treeCtx.clearRect(0, 0, treeW, treeH);
    if (!treeDragging) {
      treeYaw += dt * 0.52;
    }

    const theme = PREVIEW_THEMES[activePreviewTheme];
    const cx = treeW * 0.5;
    const cy = treeH * 0.53;
    const scale = Math.min(treeW, treeH) * 0.36;
    const cosY = Math.cos(treeYaw);
    const sinY = Math.sin(treeYaw);

    const drawList = [];

    for (const sn of miniSnow) {
      sn.y += sn.speed * dt;
      if (sn.y > 1.25) sn.y = -1.25;
      const sx = sn.x + Math.sin(t * 1.4 + sn.phase) * 0.08;
      const depth = 3.2 - sn.z;
      const persp = 2.6 / depth;
      drawList.push({
        z: sn.z - 0.4,
        x: cx + sx * scale * persp,
        y: cy + sn.y * scale * persp,
        rx: 2.6 * persp,
        ry: 3.9 * persp,
        col: BG_SNOW,
        glow: 0.25
      });
    }

    for (const pt of treePoints) {
      const rx = pt.x * cosY - pt.z * sinY;
      const rz = pt.x * sinY + pt.z * cosY;
      const depth = 3.4 - rz;
      const persp = 2.6 / depth;
      const twinkle = pt.isLight ? (0.75 + 0.4 * Math.sin(t * 3.2 + pt.phase)) : 1.0;
      const sz = pt.size * persp * twinkle;
      drawList.push({
        z: rz,
        x: cx + rx * scale * persp,
        y: cy + pt.y * scale * persp,
        rx: sz * 0.74,
        ry: sz * 1.15,
        col: pt.isLight ? theme.lights[pt.lightIdx] : theme.needle[pt.needleIdx],
        glow: pt.isLight ? (0.4 + 0.35 * Math.sin(t * 3.2 + pt.phase)) : 0
      });
    }

    // Crown star ◇ at apex
    const starPulse = 1 + 0.08 * Math.sin(t * 3);
    drawList.push({
      z: 0.5,
      x: cx,
      y: cy - 1.12 * scale * 0.76,
      rx: 12 * starPulse,
      ry: 17 * starPulse,
      col: theme.star,
      glow: 0.8
    });

    // Painter's algorithm Z-sort back to front
    drawList.sort((a, b) => a.z - b.z);
    for (const item of drawList) {
      drawFacetedDiamond(treeCtx, item.x, item.y, item.rx, item.ry, item.col, item.glow);
    }
  }

  requestAnimationFrame(animate);
})();
