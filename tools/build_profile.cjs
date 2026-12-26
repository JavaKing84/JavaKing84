const fs = require('node:fs');
const path = require('node:path');

const OUT_DIR = path.join(__dirname, '../assets');
fs.mkdirSync(OUT_DIR, { recursive: true });

const ink = '#070e20';
const rule = '#283651';
const white = '#edf5ff';
const muted = '#b8c9e9';
const subText = '#91a2ba';

const fontStack = 'system-ui,Segoe UI,PingFang SC,Microsoft YaHei,Noto Sans CJK SC,sans-serif';

const rect = (x, y, w, h, c, op = '') =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"${op ? ` fill-opacity="${op}"` : ''}/>`;
const draw = (d, c) => `<path fill="${c}" d="${d}"/>`;
const at = (s, x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})">${s}</g>`;
const esc = (s) => s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const text = (x, y, s, size, c = white, b = 500, anchor = '') =>
  `<text x="${x}" y="${y}" fill="${c}" font-family="${fontStack}" font-size="${size}" font-weight="${b}"${anchor ? ` text-anchor="${anchor}"` : ''}>${esc(s)}</text>`;

function writeSvg(name, h, content, defs = '') {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="960" height="${h}" viewBox="0 0 960 ${h}">${defs ? `<defs>${defs}</defs>` : ''}${rect(0, 0, 960, h, ink)}${content}</svg>\n`;
  fs.writeFileSync(path.join(OUT_DIR, `${name}.svg`), svg);
}

// 5x7 bitmap pixel font for section headers and pixel banner
const chars = {
  A: '0e11111f111111',
  B: '1e11111e11111e',
  C: '0f10101010100f',
  D: '1e11111111111e',
  E: '1f10101e10101f',
  F: '1f10101e101010',
  G: '0f10101711110f',
  H: '1111111f111111',
  I: '0e04040404040e',
  J: '0702020212120c',
  K: '11121418141211',
  L: '1010101010101f',
  M: '111b1515111111',
  N: '11191513111111',
  O: '0e11111111110e',
  P: '1e11111e101010',
  Q: '0e11111115120d',
  R: '1e11111e141211',
  S: '0f10100e01011e',
  T: '1f040404040404',
  U: '1111111111110e',
  V: '11111111110a04',
  W: '11111111151b11',
  X: '11110a040a1111',
  Y: '11110a04040404',
  Z: '1f01020408101f',
  '-': '0000001f000000',
  ' ': '00000000000000',
};

function label(s, x, y, color, px = 3, gap = 6) {
  let d = '';
  let cx = x;
  for (const ch of s) {
    const hex = chars[ch] || chars[' '];
    for (let j = 0; j < 7; j++) {
      const bits = parseInt(hex.slice(j * 2, j * 2 + 2), 16);
      for (let k = 0; k < 5; k++) {
        if (bits & (16 >> k)) d += `M${cx + k * px} ${y + j * px}h${px}v${px}h-${px}z`;
      }
    }
    cx += 5 * px + gap;
  }
  return `<path d="${d}" fill="${color}"/>`;
}

function tab(s, x, y) {
  const widthOfLabel = s.length * 21 - 6;
  const lineStart = x + widthOfLabel + 18;
  const lineW = 892 - lineStart;
  return (
    label(s, x, y, '#76e5fc') +
    rect(lineStart, y + 10, lineW, 2, rule) +
    [0, 1, 2].map((i) => rect(904 + i * 7, y + 6, 4, 10, ['#234365', '#397c9e', '#71e5fc'][i])).join('')
  );
}

function sprite(rows, palette) {
  const paths = {};
  rows.forEach((row, y) => {
    [...row].forEach((c, x) => {
      if (c !== '.' && palette[c]) {
        paths[c] = (paths[c] || '') + `M${x} ${y}h1v1h-1z`;
      }
    });
  });
  return Object.entries(paths)
    .map(([c, d]) => draw(d, palette[c]))
    .join('');
}

// ============================================================================
// 1. HEADER BANNER (960 x 164) — Cyberpunk Pixel Skyline + GoLang-King Title
// ============================================================================
function buildHeader() {
  const H = 164;
  let c = '';

  // Subtle top night sky gradient
  const defs = `
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#111838"/>
      <stop offset="65%" stop-color="#0b132b"/>
      <stop offset="100%" stop-color="#070e20"/>
    </linearGradient>
    <linearGradient id="titleGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#e5ffff"/>
      <stop offset="28%" stop-color="#53e3ff"/>
      <stop offset="65%" stop-color="#8c9eff"/>
      <stop offset="100%" stop-color="#ff6b9d"/>
    </linearGradient>
  `;

  c += rect(0, 0, 960, H, 'url(#sky)');

  // Pixel stars & neon rain ticks
  const stars = [
    [48, 18, '#53e3ff'], [116, 30, '#395586'], [190, 16, '#ba94ff'],
    [280, 24, '#395586'], [370, 14, '#76e5fc'], [468, 22, '#395586'],
    [575, 16, '#ff6b9d'], [660, 26, '#395586'], [758, 18, '#53e3ff'],
    [842, 28, '#ba94ff'], [908, 16, '#76e5fc'], [148, 52, '#395586'],
    [814, 48, '#395586'], [66, 60, '#283651'], [892, 62, '#283651'],
  ];
  stars.forEach(([x, y, col]) => {
    c += rect(x, y, 4, 4, col);
  });

  // Pixel cyber moon (right side, subtle retro vibe like Dailen233)
  const moonRows = [
    '....xxxxxx....',
    '..xxxxxxxxxx..',
    '.xxxxxxxxxxxx.',
    '.xxxxxxxxxxxx.',
    'xxxxxxxxxxxxxx',
    'xxxxxxxxxxxxxx',
    'xxxx..xx..xxxx',
    'xxxxxxxxxxxxxx',
    'x..xxxxxxxx..x',
    '.xxxxxxxxxxxx.',
  ];
  c += at(sprite(moonRows, { x: '#ff5d8f' }), 816, 16, 5);

  // Pixel city skyline silhouette along bottom of header
  const buildings = [
    [0, 114, 46, 50, '#0d1936'], [46, 98, 38, 66, '#122146'], [84, 122, 42, 42, '#0b1630'],
    [126, 86, 48, 78, '#101d3e'], [174, 108, 34, 56, '#0d1936'], [208, 126, 52, 38, '#0b152c'],
    [700, 120, 44, 44, '#0c1732'], [744, 92, 50, 72, '#111f42'], [794, 110, 42, 54, '#0d1936'],
    [836, 82, 48, 82, '#132248'], [884, 104, 38, 60, '#0f1b3a'], [922, 118, 38, 46, '#0b152c'],
  ];
  buildings.forEach(([x, y, w, h, col]) => {
    c += rect(x, y, w, h, col);
  });

  // Glowing pixel windows on skyline
  const windows = [
    [54, 108, '#53e3ff'], [64, 108, '#53e3ff'], [54, 122, '#ff6b9d'],
    [136, 98, '#ba94ff'], [150, 98, '#53e3ff'], [136, 112, '#53e3ff'], [150, 126, '#ffd166'],
    [756, 104, '#53e3ff'], [770, 104, '#ff6b9d'], [756, 118, '#ba94ff'],
    [848, 94, '#53e3ff'], [862, 94, '#53e3ff'], [848, 108, '#ff6b9d'], [862, 122, '#76e5fc'],
    [894, 116, '#ffd166'],
  ];
  windows.forEach(([x, y, col]) => {
    c += rect(x, y, 6, 6, col);
  });

  // Neon horizon rail
  c += rect(44, 152, 872, 2, '#1c3358');
  c += rect(44, 152, 120, 2, '#53e3ff');
  c += rect(796, 152, 120, 2, '#ff6b9d');

  // Big pixel-art title: "GOLANG-KING" (11 chars * (5*8 + 10) - 10 = 540px wide, centered at x = 210)
  const titleStr = 'GOLANG-KING';
  const px = 8;
  const gap = 10;
  const totalW = titleStr.length * (5 * px + gap) - gap;
  const tx = Math.round((960 - totalW) / 2);
  const ty = 38;

  // Hard pixel drop shadow / outline
  c += label(titleStr, tx + 4, ty + 4, '#050814', px, gap);
  c += label(titleStr, tx - 2, ty, '#0a1228', px, gap);
  c += label(titleStr, tx + 2, ty, '#0a1228', px, gap);
  c += label(titleStr, tx, ty - 2, '#0a1228', px, gap);
  c += label(titleStr, tx, ty + 2, '#0a1228', px, gap);
  // Gradient fill
  c += label(titleStr, tx, ty, 'url(#titleGrad)', px, gap);

  // Clean subtitle pill below title
  c += text(480, 128, 'AI Agents  ·  Automation Pipelines  ·  Backend Systems', 19, '#b8c9e9', 500, 'middle');

  writeSvg('header', H, c, defs);
}

// ============================================================================
// 2. PROFILE & EQUIPMENT PANEL (960 x 365)
// ============================================================================
function buildProfile() {
  // Original 28x26 pixel portrait inspired by Spike Spiegel / Bebop Noir coder
  const avatarRows = [
    '.........dddddddd...........',
    '.......dddddddddddd.........',
    '......dddccddddddddd........',
    '.....dddccccddddddddd.......',
    '....dddccccccddddcdddb......',
    '....ddccccccccddccdddb......',
    '....ddccddddccccccdddb......',
    '...dddcdssssssccccdddb......',
    '...ddccsssssssscccdbbb......',
    '....dccssssssssssccbb.......',
    '....dcskksssskkssccb........',
    '....dcskwsssskwsscc.........',
    '.....csssssssssssc..........',
    '.....cssssnnsssssc..........',
    '......csssssssssc...........',
    '.......cssmmmmsc............',
    '........csssssc.............',
    '.......yysssyysy............',
    '......yyyyssyyyyy...........',
    '.....bbyyyyyyyybbb..........',
    '....bbbyyyttyyybbbb.........',
    '...bbbbbyytttyybbbbb........',
    '..bbbbbbyytttybbbbbbb.......',
    '..bbbbbbbytttybbbbbbb.......',
    '.bbbbbbbbbyttbbbbbbbbb......',
    '.bbbbbbbbbbybbbbbbbbbb......',
  ];
  const avatarColors = {
    d: '#131d3a',
    c: '#253969',
    b: '#182b52',
    s: '#f1c7a5',
    n: '#d49d7a',
    m: '#9c5b4b',
    k: '#090f21',
    w: '#76e5fc',
    y: '#ffcf63',
    t: '#263866',
  };

  let portrait = rect(0, 0, 30, 30, '#111e3c');
  for (let i = 0; i < 16; i++) {
    portrait += rect(1 + (i * 7) % 28, (i * i + 3) % 25, 1, 1, '#395586');
  }
  avatarRows.forEach((row, y) => {
    [...row].forEach((ch, x) => {
      if (avatarColors[ch]) portrait += rect(x + 1, y + 4, 1, 1, avatarColors[ch]);
    });
  });

  const corner = draw(
    'M0 0h5v.5H.5V5H0ZM30 0h-5v.5h4.5V5h.5ZM0 30h5v-.5H.5V25H0ZM30 30h-5v-.5h4.5V25h.5Z',
    '#728ab8'
  );

  // 21x21 Equipment Sprites
  const staff = sprite(
    [
      '.............yy..yy..',
      '............yg...gyy.',
      '...........yg..b..gyy',
      '...........y..bcb..gy',
      '...........y.bcwcb..y',
      '...........y..bcb..gy',
      '...........gy..b..gy.',
      '..........yygy...yy..',
      '..........gyyyyyyy...',
      '.........ggyyg.......',
      '........ggg..y.......',
      '.......ggg...gy......',
      '......ggg.....gy.....',
      '.....ggg.......y.....',
      '....ggg..............',
      '...ggg...............',
      '..ggg................',
      '.gyg.................',
      'ygy..................',
      'yy...................',
      'y....................',
    ],
    { y: '#ffde73', g: '#bf743f', w: '#ffffff', c: '#88f4ff', b: '#3c98ff' }
  );

  const blade = sprite(
    [
      '...................ww',
      '.................wwwc',
      '................wwwcc',
      '...............wwwccb',
      '..............wwwccbb',
      '.............wwwccbb.',
      '............wwwccbb..',
      '.....g.....wwwccbb...',
      '.....gg...wwwccbb....',
      '.....ggg.wwwccbb.....',
      '......gggwwccbb......',
      '.......gggccbb.......',
      '.......agggbb........',
      '......aagcgg.........',
      '.....aagggggg........',
      '....aag..ggggg.......',
      '...aag......ggg......',
      '.ggag.........g......',
      'gggg.................',
      'ggg..................',
      '.g...................',
    ],
    { w: '#e2ffff', c: '#4cdffc', b: '#3679ec', g: '#ffcf63', a: '#a65c35' }
  );

  const shield = sprite(
    [
      '.......ggggggg.......',
      '.....ggyyyyyyygg.....',
      '....gyyrrrrrrryyg....',
      '...gyrrooooooorryg...',
      '...gyrroowwworryyg...',
      '...gyrrowwwwworryg...',
      '...gyrrowwyyworryg...',
      '...gyrrowwwwworryg...',
      '...gyrroowwworryyg...',
      '...gyrrooooooorryg...',
      '....gyrrrrrrrrryg....',
      '....gyyrrrrrrryyg....',
      '.....gyyrrrrryyg.....',
      '......gyyrrryyg......',
      '.......gyyryyg.......',
      '........gyyyg........',
      '.........gyg.........',
      '..........g..........',
    ],
    { g: '#8f3a32', y: '#ffcf63', r: '#e0533c', o: '#ff985a', w: '#fff4d2' }
  );

  const charm = sprite(
    [
      '....v...........v....',
      '....vv.........vv....',
      '.....vv.......vv.....',
      '......vv.....vv......',
      '.......vv...vv.......',
      '........vy.yv........',
      '.........yyy.........',
      '........yyvyy........',
      '.......yvvpvvy.......',
      '......yvpwwppvy......',
      '.....yvppwwpppvy.....',
      '....yvpppwppppvvy....',
      '....yppppppppvvvy....',
      '.....yppppppvvvy.....',
      '......yppppvvvy......',
      '.......yppvvvy.......',
      '........ypvvy........',
      '.........yvy.........',
      '..........y..........',
      '..........v..........',
    ],
    { v: '#754bcd', p: '#bc93ff', w: '#fff0fe', y: '#ffd07e' }
  );

  function slot(x, y, title, desc, tone, item) {
    const backing = draw('M0 6H6V0H308V6H314V90H308V96H6V90H0Z', '#101e37');
    const gleam = draw('M0 -5h1v4h4v1H1v4H0V0h-4v-1h4Z', tone);
    const content =
      at(item, 17, 13, 3.4) +
      text(108, 42, title, 28, white, 740) +
      text(108, 74, desc, 16, subText, 400);
    return at(backing + content + at(gleam, 289, 21, 1.2), x, y);
  }

  let body = '';
  body += tab('EQUIPMENT', 44, 16) + at(portrait + corner, 44, 65, 6.9);
  body += slot(273, 65, 'Python', 'AI Agents & Automation', '#ffdd71', staff);
  body += slot(602, 65, 'Go', 'Servers & Proxies', '#6eefff', blade);
  body += slot(273, 176, 'Java', 'Backend & Concurrency', '#ffac7a', shield);
  body += slot(602, 176, 'Linux', 'Docker & Deploy', '#c5a5ff', charm);
  body += tab('ACHIEVEMENTS', 44, 319);

  writeSvg('profile', 365, body);
}

// ============================================================================
// 3. SIX PROJECT ACHIEVEMENT CARDS (960 x 127, last one 960 x 180)
// ============================================================================
function buildCards() {
  // 28x28 pixel icons for each of the 6 projects
  const icons = {
    'auto-vedio': (a, b) =>
      // Clapperboard + play triangle
      draw('M2 7h24v2h2v17h-2v2H4v-2H2Z', b) +
      rect(4, 11, 22, 14, ink) +
      draw('M2 5h24v5H2Z', a) +
      draw('M6 5h3v5H6ZM13 5h3v5h-3ZM20 5h3v5h-3Z', ink) +
      draw('M12 14h2v2h2v2h2v2h-2v2h-2v2h-2Z', '#e5ffff'),

    fasthttps: (a, b) =>
      // Shield + lightning bolt
      draw('M3 5h5V3h5V1h6v2h5v2h5v13h-2v4h-3v3h-3v2h-3v2h-4v-2h-3v-2H8v-3H5v-4H3Z', b) +
      draw(
        'M3 5h5V3h5V1h6v2h5v2h5v13h-2v4h-3v3h-3v2h-3v2h-4v-2h-3v-2H8v-3H5v-4H3ZM6 8v9h2v4h3v2h3v2h4v-2h3v-2h3v-4h2V8h-4V6h-4V4h-4v2h-4v2Z',
        a
      ) +
      draw('M15 7h6v2h-2v2h-2v2h6v2h-2v2h-2v2h-2v2h-2v2h-3v-3h2v-4H9v-2h2v-3h2V9h2Z', '#e5fff6'),

    'ai-hr-robot': (a, b) =>
      // Pixel AI robot head
      draw('M13 1h4v4h-4Z', a) +
      draw('M4 6h22v2h2v16h-2v2H4v-2H2V8h2Z', b) +
      rect(5, 9, 20, 14, ink) +
      rect(5, 6, 20, 3, a) +
      rect(8, 13, 4, 4, '#f0e6ff') +
      rect(18, 13, 4, 4, '#f0e6ff') +
      rect(10, 19, 10, 2, a),

    'bid-agent': (a, b) =>
      // Document scroll + verified seal
      draw('M5 2h15v2h2v2h2v20h-2v2H5v-2H3V4h2Z', b) +
      rect(6, 5, 15, 20, ink) +
      draw('M18 2h3v5h3v2h-6Z', a) +
      rect(8, 9, 8, 2, '#fff4cc') +
      rect(8, 13, 11, 2, a) +
      rect(8, 17, 11, 2, a) +
      rect(8, 21, 7, 2, '#fff4cc'),

    techradar: (a, b) =>
      // Radar dish + broadcast waves
      draw('M4 16h2v-4h2V9h3V7h4v2h-2v2h-2v3h-2v4h4v-2h3v-2h2v3h-2v3h-3v2H7v-2H5v-2H4Z', b) +
      draw('M6 15h2v-3h2V9h3v2h-2v3H9v4h4v-2h3v2h-2v2H8v-2H6Z', a) +
      rect(11, 22, 8, 3, a) +
      rect(8, 25, 14, 2, b) +
      draw('M17 5h5v2h2v5h-2V7h-5Z', '#ffe8d6') +
      draw('M17 9h2v2h2v2h-2v-2h-2Z', a),

    jobpulse: (a, b) =>
      // Pulse monitor / heartbeat radar
      draw('M2 5h26v2h2v16h-2v2H2v-2H0V7h2Z', b) +
      rect(3, 8, 24, 14, ink) +
      rect(3, 5, 24, 3, a) +
      draw('M5 15h4v-3h2v-3h2v6h2v3h2v-5h2v2h6v2h-7v-2h-2v5h-2v-3h-2v-6h-2v3h-2v3H5Z', '#ffe4ee') +
      rect(11, 25, 8, 2, a),
  };

  const projects = [
    [
      'card-auto-vedio',
      'auto-vedio',
      'StoryVision (auto_vedio)',
      '把小说拍成短剧，把素材剪成视频的本地优先 AI 导演工作台。',
      '#53e3ff',
      '#12608a',
    ],
    [
      'card-fasthttps',
      'fasthttps',
      'Fast-Https',
      'Go 轻量级 Web 服务器与反向代理，支持自动 HTTPS。',
      '#4be8b0',
      '#156b58',
    ],
    [
      'card-ai-hr-robot',
      'ai-hr-robot',
      'AI-HR Robot',
      '面向企业的 AI 简历筛选与面试邀约自动化闭环系统。',
      '#ba94ff',
      '#6043ae',
    ],
    [
      'card-bid-agent',
      'bid-agent',
      'BidDocument Generator Agent',
      '招标文件解析、评分矩阵匹配与标书自动编制 Agent Skill。',
      '#ffd166',
      '#9e621b',
    ],
    [
      'card-techradar',
      'techradar',
      'TechRadar Digest',
      '科技媒体正文抓取、大模型中文摘要与飞书图文卡片推送。',
      '#ff995e',
      '#a93450',
    ],
    [
      'card-jobpulse',
      'jobpulse',
      'JobPulse',
      'AI 岗位日报机器人：自动抓取、结构化提炼并推送飞书卡片。',
      '#ff6b9d',
      '#8f2551',
    ],
  ];

  const goldBadge =
    draw('M-3 -1h1v-1h1v-1h2v1h1v1h1v2H2v1H1v1h-2V2h-1V1h-1Z', '#ffcf6e') +
    draw('M-2 0h1v1h1V0h1v-1h1v1H1v1H0v1h-1V1h-1Z', ink);

  projects.forEach(([file, iconKey, name, desc, a, b], i) => {
    const isLast = i === projects.length - 1;
    let card = at(icons[iconKey](a, b), 60, 14, 3.1);
    card += at(goldBadge, 159, 92, 4.3);
    card += text(210, 50, name, 30, white, 720);
    card += text(210, 94, desc, 23, muted, 500);
    card += at(draw('M2 0h12v12h-2V4h-2v2H8v2H6v2H4v2H2v2H0v-3h2V9h2V7h2V5h2V3h1V2H2Z', a), 876, 47, 2);
    card += rect(44, 125, 874, 1, rule);

    if (isLast) {
      // Signature 3-segment footer accent bar
      card +=
        rect(438, 151, 28, 4, '#53e3ff') +
        rect(470, 151, 20, 4, '#ba94ff') +
        rect(494, 151, 28, 4, '#ff995e');
    }

    writeSvg(file, isLast ? 180 : 127, card);
  });
}

buildHeader();
buildProfile();
buildCards();
console.log('All profile SVGs built successfully.');
