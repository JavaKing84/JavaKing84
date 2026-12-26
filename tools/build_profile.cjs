const fs = require('node:fs');
const path = require('node:path');

const OUT_DIR = path.join(__dirname, '../assets');
fs.mkdirSync(OUT_DIR, { recursive: true });

// Fight Night Noir / Cinematic Editorial Palette
const C = {
  bg: '#0a0a0c',
  card: '#121318',
  cardHover: '#181a22',
  border: '#22242c',
  rule: '#1e2028',
  ivory: '#f4f4f5',
  zinc: '#a1a1aa',
  muted: '#71717a',
  gold: '#e5a93c',
  crimson: '#e63946',
  amber: '#f59e0b',
  steel: '#94a3b8',
};

const SANS = 'system-ui,-apple-system,Segoe UI,PingFang SC,Microsoft YaHei,Noto Sans CJK SC,sans-serif';
const MONO = 'ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace';

const esc = (s) => s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

const text = (x, y, s, size, color = C.ivory, weight = 500, family = SANS, extra = '') =>
  `<text x="${x}" y="${y}" fill="${color}" font-family="${family}" font-size="${size}" font-weight="${weight}"${extra ? ' ' + extra : ''}>${esc(s)}</text>`;

function writeSvg(name, h, body, defs = '') {
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" width="960" height="${h}" viewBox="0 0 960 ${h}">` +
    (defs ? `<defs>${defs}</defs>` : '') +
    `<rect x="0" y="0" width="960" height="${h}" fill="${C.bg}"/>` +
    body +
    `</svg>\n`;
  fs.writeFileSync(path.join(OUT_DIR, `${name}.svg`), svg);
}

// ============================================================================
// 1. HEADER (960 x 156) — Cinematic Editorial Masthead
// ============================================================================
function buildHeader() {
  const H = 156;
  const defs = `
    <radialGradient id="goldGlow" cx="18%" cy="0%" r="60%">
      <stop offset="0%" stop-color="#e5a93c" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#0a0a0c" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="redGlow" cx="85%" cy="15%" r="50%">
      <stop offset="0%" stop-color="#e63946" stop-opacity="0.10"/>
      <stop offset="100%" stop-color="#0a0a0c" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="accentLine" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#e63946"/>
      <stop offset="35%" stop-color="#e5a93c"/>
      <stop offset="100%" stop-color="#22242c" stop-opacity="0.2"/>
    </linearGradient>
  `;

  let b = '';
  b += `<rect x="0" y="0" width="960" height="${H}" fill="url(#goldGlow)"/>`;
  b += `<rect x="0" y="0" width="960" height="${H}" fill="url(#redGlow)"/>`;

  // Top hairline & status bar
  b += `<rect x="44" y="20" width="872" height="1" fill="${C.rule}"/>`;
  b += `<circle cx="52" cy="39" r="4" fill="${C.crimson}"/>`;
  b += text(64, 43, 'ACTIVE // BUILD · SHIP · PROVE', 12, C.muted, 600, MONO, 'letter-spacing="1.6"');
  b += text(916, 43, 'PYTHON  ·  GO  ·  JAVA', 12, C.gold, 600, MONO, 'text-anchor="end" letter-spacing="1.6"');

  // Main Display Title + Crimson/Gold Slash
  b += `<rect x="44" y="66" width="4" height="44" rx="2" fill="${C.gold}"/>`;
  b += text(64, 102, 'GOLANG-KING', 40, C.ivory, 800, SANS, 'letter-spacing="3"');

  // Right-aligned concise editorial tagline
  b += text(916, 84, 'AI Agents · Automation · Backend Systems', 15, C.zinc, 500, SANS, 'text-anchor="end"');
  b += text(916, 106, '把系统做到可验收，而不是只停留在演示。', 13, C.muted, 400, SANS, 'text-anchor="end"');

  // Bottom cinema frame divider leading seamlessly into hero.gif
  b += `<rect x="44" y="132" width="872" height="2" fill="url(#accentLine)"/>`;
  b += text(44, 150, 'REEL 01 // MINDSET', 11, C.muted, 600, MONO, 'letter-spacing="1.8"');
  b += text(916, 150, '16:9  ·  NOIR', 11, C.muted, 600, MONO, 'text-anchor="end" letter-spacing="1.8"');

  writeSvg('header', H, b, defs);
}

// ============================================================================
// 2. PROFILE / ARSENAL (960 x 268) — 4 Architectural Capability Cards
// ============================================================================
function buildProfile() {
  const H = 268;
  let b = '';

  // Section 01 Header
  b += text(44, 42, '01', 14, C.gold, 700, MONO, 'letter-spacing="1"');
  b += text(70, 42, '/  ARSENAL', 14, C.ivory, 700, MONO, 'letter-spacing="2.2"');
  b += `<rect x="192" y="37" width="626" height="1" fill="${C.rule}"/>`;
  b += text(916, 42, 'CORE STACK', 12, C.muted, 600, MONO, 'text-anchor="end" letter-spacing="1.6"');

  // Minimalist Lucide-style stroke icons (20x20 viewBox)
  const icons = {
    python: (col) =>
      `<g fill="none" stroke="${col}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">` +
      `<path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></g>`,
    go: (col) =>
      `<g fill="none" stroke="${col}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">` +
      `<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></g>`,
    java: (col) =>
      `<g fill="none" stroke="${col}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">` +
      `<rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/>` +
      `<path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"/></g>`,
    infra: (col) =>
      `<g fill="none" stroke="${col}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">` +
      `<polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></g>`,
  };

  const stack = [
    ['Python', 'AI Agents · FastAPI · MCP', C.gold, icons.python],
    ['Go', 'HTTP/2 · Reverse Proxy', C.crimson, icons.go],
    ['Java', 'Spring Boot · Concurrency', C.amber, icons.java],
    ['Infra', 'Linux · Docker · SQLite', C.steel, icons.infra],
  ];

  const cardW = 206;
  const gap = 16;
  stack.forEach(([title, sub, accent, iconFn], i) => {
    const x = 44 + i * (cardW + gap);
    const y = 66;
    const h = 114;
    b += `<rect x="${x}" y="${y}" width="${cardW}" height="${h}" rx="8" fill="${C.card}" stroke="${C.border}" stroke-width="1"/>`;
    // Crisp top accent bar
    b += `<rect x="${x + 16}" y="${y}" width="36" height="2.5" rx="1" fill="${accent}"/>`;
    // Minimalist vector icon
    b += `<g transform="translate(${x + 18} ${y + 20}) scale(0.95)">${iconFn(accent)}</g>`;
    // Index tag top right
    b += text(x + cardW - 18, y + 34, `0${i + 1}`, 11, C.muted, 600, MONO, 'text-anchor="end"');
    // Title & Subtitle
    b += text(x + 18, y + 72, title, 21, C.ivory, 700, SANS);
    b += text(x + 18, y + 96, sub, 12.5, C.zinc, 400, SANS);
  });

  // Section 02 Header
  b += text(44, 236, '02', 14, C.gold, 700, MONO, 'letter-spacing="1"');
  b += text(70, 236, '/  SELECTED WORK', 14, C.ivory, 700, MONO, 'letter-spacing="2.2"');
  b += `<rect x="256" y="231" width="548" height="1" fill="${C.rule}"/>`;
  b += text(916, 236, '06 PROJECTS', 12, C.muted, 600, MONO, 'text-anchor="end" letter-spacing="1.6"');

  writeSvg('profile', H, b);
}

// ============================================================================
// 3. SIX PROJECT CARDS (960 x 114, last one 960 x 176 with editorial footer)
// ============================================================================
function buildCards() {
  const projects = [
    {
      file: 'card-auto-vedio',
      num: '01',
      name: 'StoryVision (auto_vedio)',
      tag: 'PYTHON · AI VIDEO',
      tagW: 136,
      desc: '把小说拍成短剧，把素材剪成视频的本地优先 AI 导演工作台。',
      accent: C.gold,
    },
    {
      file: 'card-fasthttps',
      num: '02',
      name: 'Fast-Https',
      tag: 'GO · WEB SERVER',
      tagW: 126,
      desc: 'Go 轻量级 Web 服务器与反向代理，单二进制支持 HTTP/2 与自动 HTTPS。',
      accent: C.crimson,
    },
    {
      file: 'card-ai-hr-robot',
      num: '03',
      name: 'AI-HR Robot',
      tag: 'PYTHON · AI AGENT',
      tagW: 136,
      desc: '面向企业的 AI 简历筛选与面试邀约自动化闭环系统。',
      accent: C.amber,
    },
    {
      file: 'card-bid-agent',
      num: '04',
      name: 'BidDocument Generator Agent',
      tag: 'PYTHON · AGENT SKILL',
      tagW: 156,
      desc: '招标文件解析、评分矩阵匹配与标书自动编制 Agent Skill。',
      accent: C.gold,
    },
    {
      file: 'card-techradar',
      num: '05',
      name: 'TechRadar Digest',
      tag: 'PYTHON · PIPELINE',
      tagW: 136,
      desc: '科技媒体正文抓取、大模型中文摘要与飞书图文卡片推送。',
      accent: C.crimson,
    },
    {
      file: 'card-jobpulse',
      num: '06',
      name: 'JobPulse',
      tag: 'PYTHON · AUTOMATION',
      tagW: 152,
      desc: 'AI 岗位日报机器人：自动抓取、结构化提炼并推送飞书卡片。',
      accent: C.steel,
    },
  ];

  // Estimate title width so pill badge sits cleanly right beside it
  function approxWidth(str, fontSize) {
    let w = 0;
    for (const ch of str) {
      if (ch === ' ' || ch === '(' || ch === ')' || ch === '-' || ch === '_') w += fontSize * 0.36;
      else if (ch >= 'A' && ch <= 'Z') w += fontSize * 0.68;
      else w += fontSize * 0.56;
    }
    return Math.round(w);
  }

  projects.forEach((p, idx) => {
    const isLast = idx === projects.length - 1;
    const H = isLast ? 176 : 114;
    let b = '';

    // Matte elevated carbon card
    b += `<rect x="44" y="6" width="872" height="98" rx="8" fill="${C.card}" stroke="${C.border}" stroke-width="1"/>`;

    // Crisp left vertical accent bar
    b += `<rect x="44" y="24" width="3.5" height="62" rx="1.5" fill="${p.accent}"/>`;

    // Index number
    b += text(72, 62, p.num, 20, C.muted, 700, MONO);
    b += `<rect x="108" y="28" width="1" height="54" fill="${C.rule}"/>`;

    // Title
    const titleX = 128;
    const titleSize = 23;
    b += text(titleX, 47, p.name, titleSize, C.ivory, 700, SANS);

    // Pill badge right beside title
    const badgeX = titleX + approxWidth(p.name, titleSize) + 16;
    b += `<rect x="${badgeX}" y="27" width="${p.tagW}" height="24" rx="4" fill="#1a1c24" stroke="${C.border}" stroke-width="1"/>`;
    b += text(badgeX + p.tagW / 2, 43, p.tag, 10.5, p.accent, 600, MONO, 'text-anchor="middle" letter-spacing="0.8"');

    // Description
    b += text(titleX, 82, p.desc, 16.5, C.zinc, 400, SANS);

    // Sleek circular arrow button on right
    b += `<circle cx="876" cy="55" r="18" fill="#181a22" stroke="${C.border}" stroke-width="1"/>`;
    b += `<path d="M871 60 L881 50 M873 50 L881 50 L881 58" fill="none" stroke="${p.accent}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`;

    if (isLast) {
      b += `<rect x="44" y="132" width="872" height="1" fill="${C.rule}"/>`;
      b += text(44, 156, 'GOLANG-KING  ·  MAKE IT WORK. PROVE IT WORKS.', 11.5, C.muted, 600, MONO, 'letter-spacing="1.6"');
      b += `<rect x="854" y="150" width="28" height="3" rx="1" fill="${C.gold}"/>`;
      b += `<rect x="888" y="150" width="28" height="3" rx="1" fill="${C.crimson}"/>`;
    }

    writeSvg(p.file, H, b);
  });
}

buildHeader();
buildProfile();
buildCards();
console.log('Fight Night Noir SVGs built successfully.');
