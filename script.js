// =========================================================================
// 1. HAND-CRAFTED CARTOON CAT ARTWORK (NON-AI SKETCH & INK ILLUSTRATION)
// =========================================================================
function createHandCraftedCatTile(themeKey) {
    const tile = document.createElement('canvas');
    tile.width = 460;
    tile.height = 460;
    const ctx = tile.getContext('2d');
    ctx.clearRect(0, 0, 460, 460);

    const INK = '#3b2419';

    if (themeKey === 'appleKitty') {
    ctx.fillStyle = 'rgba(255, 255, 255, 0.32)';
    [ [90, 90, 68], [360, 120, 72], [230, 240, 78], [115, 365, 68], [355, 365, 70] ].forEach(([x, y, r]) => {
        ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
    });
    } else if (themeKey === 'peachSketch') {
    ctx.strokeStyle = 'rgba(180, 100, 60, 0.22)';
    ctx.lineWidth = 1.6;
    for (let g = 0; g <= 460; g += 57.5) {
        ctx.beginPath(); ctx.moveTo(g, 0); ctx.lineTo(g, 460); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(0, g); ctx.lineTo(460, g); ctx.stroke();
    }
    } else if (themeKey === 'berryPolka') {
    ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
    for (let y = 32; y < 460; y += 76) {
        for (let x = 32; x < 460; x += 76) {
        ctx.beginPath();
        ctx.arc(x + ((Math.round(y / 76) % 2) * 28), y, 7, 0, Math.PI * 2);
        ctx.fill();
        }
    }
    } else if (themeKey === 'creamConstellation') {
    ctx.strokeStyle = 'rgba(180, 120, 30, 0.32)';
    ctx.setLineDash([5, 6]);
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(65, 75); ctx.lineTo(185, 130); ctx.lineTo(315, 85); ctx.lineTo(395, 195);
    ctx.moveTo(95, 325); ctx.lineTo(225, 285); ctx.lineTo(355, 355);
    ctx.stroke();
    ctx.setLineDash([]);
    } else if (themeKey === 'matchaBotanical') {
    ctx.strokeStyle = 'rgba(45, 106, 79, 0.35)';
    ctx.fillStyle = 'rgba(82, 183, 136, 0.32)';
    ctx.lineWidth = 2;
    [ [55, 140, -0.4], [405, 105, 0.5], [60, 290, 0.35], [400, 315, -0.45], [230, 425, 0.1] ].forEach(([lx, ly, lr]) => {
        ctx.save(); ctx.translate(lx, ly); ctx.rotate(lr);
        ctx.beginPath(); ctx.ellipse(0, 0, 22, 8.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(-20, 0); ctx.lineTo(20, 0); ctx.stroke();
        ctx.restore();
    });
    } else if (themeKey === 'sodaRibbon') {
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.62)';
    ctx.lineWidth = 2.6;
    for (let wy = 55; wy < 460; wy += 100) {
        ctx.beginPath();
        for (let wx = 0; wx <= 460; wx += 20) {
        const py = wy + Math.sin((wx / 460) * Math.PI * 4) * 8;
        if (wx === 0) ctx.moveTo(wx, py);
        else ctx.lineTo(wx, py);
        }
        ctx.stroke();
    }
    } else if (themeKey === 'lavenderRetro') {
    ctx.strokeStyle = 'rgba(126, 34, 206, 0.24)';
    ctx.lineWidth = 2;
    ctx.strokeRect(16, 16, 428, 428);
    ctx.strokeRect(24, 24, 412, 412);
    }

    function drawCartoonCat(x, y, scale, rot, opts = {}) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.scale(scale, scale);

    const fur = opts.fur || '#fffdf9';
    const patch = opts.patch || '#8d7b68';
    const pose = opts.pose || 'walk';

    ctx.save();
    ctx.translate(opts.tailX || 30, opts.tailY || -8);
    ctx.rotate(opts.tailRot || -0.45);
    ctx.fillStyle = opts.tailColor || patch;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.roundRect(-6, -28, 12, 32, 6);
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    ctx.fillStyle = fur;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.6;
    if (pose === 'sit') {
        ctx.beginPath();
        ctx.ellipse(2, 10, 24, 26, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
    } else {
        ctx.beginPath();
        ctx.ellipse(0, 12, 32, 19, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
    }

    if (opts.patchBody) {
        ctx.fillStyle = patch;
        ctx.beginPath();
        ctx.ellipse(11, 10, 13, 11, 0.25, 0, Math.PI * 2);
        ctx.fill();
    }

    if (opts.stripes) {
        ctx.strokeStyle = opts.stripeColor || '#b5651d';
        ctx.lineWidth = 2.6;
        ctx.lineCap = 'round';
        [-9, 0, 9, 17].forEach(sx => {
        ctx.beginPath();
        ctx.moveTo(sx, -2);
        ctx.lineTo(sx - 2, 14);
        ctx.stroke();
        });
    }

    ctx.fillStyle = fur;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.3;
    const pawList = pose === 'sit' ? [-10, 10] : [-17, -7, 11, 20];
    pawList.forEach(px => {
        ctx.beginPath();
        ctx.roundRect(px - 4.5, 22, 9, 12, 4.5);
        ctx.fill();
        ctx.stroke();
    });

    ctx.save();
    ctx.translate(opts.headX || -14, opts.headY || -10);

    ctx.fillStyle = opts.leftEar || fur;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(-19, -8); ctx.lineTo(-23, -27); ctx.lineTo(-6, -18); ctx.closePath();
    ctx.fill(); ctx.stroke();

    ctx.fillStyle = opts.rightEar || fur;
    ctx.beginPath();
    ctx.moveTo(19, -8); ctx.lineTo(23, -27); ctx.lineTo(6, -18); ctx.closePath();
    ctx.fill(); ctx.stroke();

    ctx.fillStyle = '#ff9ebb';
    ctx.beginPath();
    ctx.moveTo(-17, -11); ctx.lineTo(-20, -22); ctx.lineTo(-9, -17); ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(17, -11); ctx.lineTo(20, -22); ctx.lineTo(9, -17); ctx.closePath();
    ctx.fill();

    ctx.fillStyle = fur;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.ellipse(0, 0, 24, 19, 0, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();

    if (opts.earPatch) {
        ctx.fillStyle = patch;
        ctx.beginPath();
        ctx.ellipse(-12, -5, 10, 11, -0.3, 0, Math.PI * 2);
        ctx.fill();
    }

    ctx.fillStyle = opts.eyeColor || '#2f6f4e';
    ctx.beginPath();
    ctx.arc(-8.5, 0.5, 3.6, 0, Math.PI * 2);
    ctx.arc(8.5, 0.5, 3.6, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#141414';
    ctx.beginPath();
    ctx.arc(-8.5, 0.5, 1.8, 0, Math.PI * 2);
    ctx.arc(8.5, 0.5, 1.8, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(-9.5, -0.8, 1.2, 0, Math.PI * 2);
    ctx.arc(7.5, -0.8, 1.2, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(-18, 2); ctx.lineTo(-27, 0);
    ctx.moveTo(-18, 6); ctx.lineTo(-27, 8);
    ctx.moveTo(18, 2); ctx.lineTo(27, 0);
    ctx.moveTo(18, 6); ctx.lineTo(27, 8);
    ctx.stroke();

    ctx.fillStyle = '#e63946';
    ctx.beginPath();
    ctx.arc(0, 5, 2.1, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.7;
    ctx.beginPath();
    ctx.moveTo(-4, 8.5); ctx.quadraticCurveTo(-2, 11, 0, 8); ctx.quadraticCurveTo(2, 11, 4, 8.5);
    ctx.stroke();

    ctx.restore();

    if (opts.bow) {
        ctx.save();
        ctx.translate(opts.bow.x, opts.bow.y);
        ctx.rotate(opts.bow.rot || 0);
        ctx.fillStyle = opts.bow.color;
        ctx.strokeStyle = INK;
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(0, 0); ctx.lineTo(-10, -5.5); ctx.lineTo(-10, 5.5); ctx.closePath();
        ctx.fill(); ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(0, 0); ctx.lineTo(10, -5.5); ctx.lineTo(10, 5.5); ctx.closePath();
        ctx.fill(); ctx.stroke();
        ctx.beginPath();
        ctx.arc(0, 0, 3.2, 0, Math.PI * 2);
        ctx.fill(); ctx.stroke();
        ctx.restore();
    }

    ctx.restore();
    }

    drawCartoonCat(145, 78, 0.84, -0.18, { fur: '#fffdf9', patch: '#5c534e', patchBody: true, earPatch: true, pose: 'stretch' });
    drawCartoonCat(338, 115, 0.82, 0.1, { fur: '#e0b084', stripeColor: '#8d5524', stripes: true, tailColor: '#b57c4c', pose: 'walk' });
    drawCartoonCat(115, 198, 0.82, -0.06, { fur: '#fffdf9', patch: '#7c8594', stripeColor: '#6c757d', stripes: true, earPatch: true, bow: { x: -4, y: 9, color: '#3a86ff' }, pose: 'walk' });
    drawCartoonCat(248, 245, 0.86, 0.04, { fur: '#fffdf9', stripeColor: '#f48c06', stripes: true, tailColor: '#f48c06', pose: 'sit' });
    drawCartoonCat(110, 355, 0.8, 0.12, { fur: '#adb5bd', patch: '#6c757d', patchBody: true, bow: { x: 10, y: -2, rot: -0.15, color: '#8338ec' }, pose: 'walk' });
    drawCartoonCat(338, 365, 0.84, -0.05, { fur: '#fffdf9', patch: '#6b705c', stripeColor: '#556b2f', stripes: true, patchBody: true, bow: { x: -5, y: 10, color: '#ff5c8a' }, pose: 'sit' });

    if (themeKey === 'appleKitty') {
    [ [80, 62, -0.2, true], [355, 58, 0.15, false], [92, 278, 0.2, false], [385, 265, -0.15, true] ].forEach(([ax, ay, ar, half]) => {
        ctx.save(); ctx.translate(ax, ay); ctx.rotate(ar); ctx.scale(0.8, 0.8);
        ctx.fillStyle = '#ef476f'; ctx.strokeStyle = INK; ctx.lineWidth = 2.2;
        ctx.beginPath(); ctx.arc(-6.5, -2, 12, 0, Math.PI * 2); ctx.arc(6.5, -2, 12, 0, Math.PI * 2); ctx.ellipse(0, 5, 15, 13, 0, 0, Math.PI * 2);
        ctx.fill(); ctx.stroke();
        if (half) {
        ctx.fillStyle = '#fff5dc';
        ctx.beginPath(); ctx.ellipse(0, 2, 11, 12.5, 0, 0, Math.PI * 2); ctx.fill();
        }
        ctx.fillStyle = '#52b788';
        ctx.beginPath(); ctx.ellipse(4, -17, 5.5, 2.8, -0.25, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
    });
    } else {
    [ [80, 62, 11], [355, 58, 10], [92, 278, 11], [385, 265, 10], [225, 145, 9], [235, 330, 10] ].forEach(([sx, sy, sr], idx) => {
        ctx.save(); ctx.translate(sx, sy);
        ctx.fillStyle = idx % 2 === 0 ? '#ffd166' : '#ffffff';
        ctx.strokeStyle = INK; ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(0, -sr); ctx.quadraticCurveTo(0, 0, sr, 0); ctx.quadraticCurveTo(0, 0, 0, sr); ctx.quadraticCurveTo(0, 0, -sr, 0); ctx.quadraticCurveTo(0, 0, 0, -sr);
        ctx.fill(); ctx.stroke();
        ctx.restore();
    });
    }

    return tile.toDataURL('image/png');
}

// =========================================================================
// 2. BUILT-IN RICH TOPOGRAPHIC TERRAIN OVERLAY
// =========================================================================
function buildBuiltInTerrainSvg(containerId) {
    const el = document.getElementById(containerId);
    if (!el) return;
    el.innerHTML = `
    <svg viewBox="0 0 600 500" preserveAspectRatio="none" width="100%" height="100%">
        <rect width="600" height="500" fill="#d8f0e2"/>
        <path d="M0 0 L340 0 L290 120 L140 165 L0 120 Z" fill="#b7e4c7" opacity="0.72"/>
        <path d="M340 0 L600 0 L600 185 L430 160 L290 120 Z" fill="#a9dec0" opacity="0.68"/>
        <path d="M0 240 L240 210 L260 500 L0 500 Z" fill="#cdebd9" opacity="0.65"/>
        <path d="M360 220 L600 200 L600 500 L340 500 Z" fill="#c3e6d2" opacity="0.62"/>
        <path d="M25 65 Q120 35 215 72 T390 60" stroke="#8ecae6" stroke-width="1.4" fill="none" opacity="0.55"/>
        <path d="M40 105 Q150 75 250 110 T460 95" stroke="#74c69d" stroke-width="1.5" fill="none" opacity="0.5"/>
        <path d="M320 155 Q430 130 560 168" stroke="#74c69d" stroke-width="1.5" fill="none" opacity="0.5"/>
        <path d="M35 320 Q140 290 250 330 T480 315" stroke="#8ecae6" stroke-width="1.4" fill="none" opacity="0.5"/>
        <path d="M50 385 Q180 355 300 395 T540 380" stroke="#74c69d" stroke-width="1.4" fill="none" opacity="0.45"/>
        <ellipse cx="325" cy="112" rx="22" ry="12" fill="#90e0ef" stroke="#4ea8de" stroke-width="1.5"/>
        <ellipse cx="458" cy="136" rx="16" ry="9" fill="#90e0ef" stroke="#4ea8de" stroke-width="1.5"/>
        <path d="M180 140 Q215 210 195 290 T235 450" stroke="#64dfdf" stroke-width="3" fill="none" opacity="0.65"/>
        <path d="M310 124 Q335 195 315 280 T355 445" stroke="#64dfdf" stroke-width="2.5" fill="none" opacity="0.55"/>
        <path d="M0 190 L165 205 L330 230 L600 220" stroke="#ffffff" stroke-width="3.2" fill="none" opacity="0.8"/>
        <path d="M155 0 L175 180 L190 500" stroke="#ffffff" stroke-width="3" fill="none" opacity="0.78"/>
        <path d="M395 0 L410 195 L425 500" stroke="#ffffff" stroke-width="2.8" fill="none" opacity="0.75"/>
        <path d="M0 350 L220 345 L450 360 L600 355" stroke="#ffffff" stroke-width="2.8" fill="none" opacity="0.75"/>
        <g stroke="#52796f" stroke-width="0.7" opacity="0.16">
        <line x1="120" y1="0" x2="120" y2="500"/>
        <line x1="240" y1="0" x2="240" y2="500"/>
        <line x1="360" y1="0" x2="360" y2="500"/>
        <line x1="480" y1="0" x2="480" y2="500"/>
        <line x1="0" y1="125" x2="600" y2="125"/>
        <line x1="0" y1="250" x2="600" y2="250"/>
        <line x1="0" y1="375" x2="600" y2="375"/>
        </g>
    </svg>
    `;
}

// =========================================================================
// 3. CAT AVATAR PORTRAITS
// =========================================================================
const REAL_CAT_PHOTOS = [
    {
    name: 'น้องส้มจี๊ด',
    url: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=400&q=80',
    fallback: createRealisticCatPortrait('#ffb703', '#fb8500')
    },
    {
    name: 'น้องสามสี',
    url: 'https://images.unsplash.com/photo-1573865526739-10659fec78a5?auto=format&fit=crop&w=400&q=80',
    fallback: createRealisticCatPortrait('#ffd6a5', '#e07a5f')
    },
    {
    name: 'น้องกะทิ',
    url: 'https://images.unsplash.com/photo-1495360010541-f48722b34f7d?auto=format&fit=crop&w=400&q=80',
    fallback: createRealisticCatPortrait('#f8edeb', '#d4a373')
    },
    {
    name: 'น้องโอริโอ้',
    url: 'https://images.unsplash.com/photo-1533738363-b7f9aef128ce?auto=format&fit=crop&w=400&q=80',
    fallback: createRealisticCatPortrait('#bde0fe', '#457b9d')
    },
    {
    name: 'น้องชาไทย',
    url: 'https://images.unsplash.com/photo-1526336024174-e58f5cdd8e13?auto=format&fit=crop&w=400&q=80',
    fallback: createRealisticCatPortrait('#ffcad4', '#f4978e')
    },
    {
    name: 'น้องวิเชียร',
    url: 'https://images.unsplash.com/photo-1519052537078-e6302a4968d4?auto=format&fit=crop&w=400&q=80',
    fallback: createRealisticCatPortrait('#cdb4db', '#6d597a')
    }
];

function createRealisticCatPortrait(bg1, bg2) {
    const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 200 200">
        <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="${bg1}"/>
            <stop offset="100%" stop-color="${bg2}"/>
        </linearGradient>
        </defs>
        <rect width="200" height="200" fill="url(#g)"/>
        <path d="M48 82 L36 32 L80 58 Q100 52 120 58 L164 32 L152 82 Q166 104 166 128 C166 164 136 184 100 184 C64 184 34 164 34 128 Q34 104 48 82 Z" fill="#fff8f0" stroke="#3b2419" stroke-width="4"/>
        <path d="M52 68 L44 42 L70 56" fill="#ff8fab"/>
        <path d="M148 68 L156 42 L130 56" fill="#ff8fab"/>
        <circle cx="76" cy="116" r="10" fill="#2b1d12"/>
        <circle cx="124" cy="116" r="10" fill="#2b1d12"/>
        <circle cx="73" cy="112" r="3.5" fill="#fff"/>
        <circle cx="121" cy="112" r="3.5" fill="#fff"/>
        <ellipse cx="60" cy="134" rx="12" ry="7" fill="#ff758f" opacity="0.65"/>
        <ellipse cx="140" cy="134" rx="12" ry="7" fill="#ff758f" opacity="0.65"/>
        <path d="M93 130 L100 137 L107 130" stroke="#3b2419" stroke-width="4" stroke-linecap="round" fill="none"/>
        <path d="M84 144 Q92 152 100 142 Q108 152 116 144" stroke="#3b2419" stroke-width="3.5" stroke-linecap="round" fill="none"/>
    </svg>
    `;
    return 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg);
}

function applyCatImageWithFallback(imgEl, catObj) {
    if (!imgEl || !catObj) return;
    imgEl.src = catObj.url;
    imgEl.onerror = function () {
    this.onerror = null;
    this.src = catObj.fallback;
    };
}

// =========================================================================
// 4. DATA: 6 LOCATIONS & EXACT ORIGINAL WIGGLY ROAD COORDINATES
// =========================================================================
const PLACES = [
    {
    id: 1,
    code: '01',
    letter: 'A',
    name: 'ปางสีดา',
    district: 'อ.เมืองสระแก้ว จ.สระแก้ว',
    catPart: 'หูซ้ายน้องแมว (จุด A)',
    tip: 'ป่าต้นน้ำและน้ำตกท่ามกลางธรรมชาติ',
    hours: '08:00 – 16:30 น.',
    highlight: 'จุดชมผีเสื้อและน้ำตกปางสีดาที่เป็นจุดเริ่มต้นของหูซ้ายน้องแมวบนแผนที่',
    prep: 'รองเท้ากันลื่น กล้องถ่ายรูป และน้ำดื่ม',
    lat: 13.9980,
    lng: 102.2150,
    catIndex: 0,
    sampleSvg: createScenicSvg('#2ec4b6', '#1b4332', '#ffca3a', 'น้ำตกปางสีดา 🌿💦', 'Pang Sida National Park')
    },
    {
    id: 2,
    code: '02',
    letter: 'B',
    name: 'อ่างเก็บน้ำพระปรง',
    district: 'อ.วัฒนานคร จ.สระแก้ว',
    catPart: 'หูขวาน้องแมว (จุด B)',
    tip: 'จุดชมวิวสันเขื่อนและผืนน้ำกว้าง',
    hours: '06:00 – 18:00 น.',
    highlight: 'แนวสันเขื่อนโค้งรับผืนน้ำสีฟ้าใส เชื่อมเส้นทางถนนขึ้นเป็นยอดหูขวาของน้องแมว',
    prep: 'หมวกกันแดด แว่นกันแดด และกล้องมุมกว้าง',
    lat: 14.0180,
    lng: 102.4050,
    catIndex: 1,
    sampleSvg: createScenicSvg('#4cc9f0', '#3a86ff', '#ffca3a', 'อ่างเก็บน้ำพระปรง 🏞️☀️', 'Phra Prong Reservoir')
    },
    {
    id: 3,
    code: '03',
    letter: 'C',
    name: 'ละลุ',
    district: 'อ.ตาพระยา จ.สระแก้ว',
    catPart: 'ปลายหูขวาแมว (จุด C)',
    tip: 'เสาดินธรรมชาติอันซีนสระแก้ว',
    hours: '06:00 – 17:30 น.',
    highlight: 'ประติมากรรมเสาดินที่เกิดจากน้ำฝนและลมกัดเซาะ โดดเด่นในช่วงแสงเช้าและเย็น',
    prep: 'ครีมกันแดด รองเท้าผ้าใบ และแบตเตอรี่สำรอง',
    lat: 14.0620,
    lng: 102.5380,
    catIndex: 2,
    sampleSvg: createScenicSvg('#ff8c42', '#d62828', '#ffca3a', 'ละลุ สระแก้ว 🏜️✨', 'Lalu Amazing Earth Pillars')
    },
    {
    id: 4,
    code: '04',
    letter: 'D',
    name: 'สด๊กก็อกธม',
    district: 'อ.โคกสูง จ.สระแก้ว',
    catPart: 'จมูกน้องแมว (จุด D)',
    tip: 'ปราสาทหินโบราณฝั่งตะวันออก',
    hours: '08:00 – 16:30 น.',
    highlight: 'โบราณสถานขอมที่ใหญ่ที่สุดในภาคตะวันออก ตั้งอยู่ตรงปลายจมูกของเส้นทางน้องแมว',
    prep: 'เสื้อผ้าระบายอากาศดี และหมวกปีกกว้าง',
    lat: 13.8680,
    lng: 102.6750,
    catIndex: 3,
    sampleSvg: createScenicSvg('#ffca3a', '#e36414', '#ffffff', 'ปราสาทสด๊กก็อกธม 🏛️🧡', 'Sadok Kok Thom Historical Park')
    },
    {
    id: 5,
    code: '05',
    letter: 'E',
    name: 'ตลาดโรงเกลือ',
    district: 'อ.อรัญประเทศ จ.สระแก้ว',
    catPart: 'คางและลำตัวล่าง (จุด E)',
    tip: 'แหล่งช้อปปิ้งชายแดนอรัญประเทศ',
    hours: '07:00 – 17:00 น.',
    highlight: 'ตลาดการค้าชายแดนขนาดใหญ่ที่มีสินค้าหลากหลาย เป็นส่วนคางและแนวลำตัวล่างของน้องแมว',
    prep: 'กระเป๋าผ้าใบใหญ่ พัดลมพกพา และรองเท้าเดินสบาย',
    lat: 13.6880,
    lng: 102.5150,
    catIndex: 4,
    sampleSvg: createScenicSvg('#ff5c8a', '#a4134c', '#ffd6e0', 'ตลาดโรงเกลือ 🛍️🎈', 'Rong Kluea Market')
    },
    {
    id: 6,
    code: '06',
    letter: 'F',
    name: 'วัดถ้ำเขาฉกรรจ์',
    district: 'อ.เขาฉกรรจ์ จ.สระแก้ว',
    catPart: 'หาง / ขาหลังแมว (จุด F)',
    tip: 'ภูเขาหินปูนคู่และจุดชมวิวเมือง',
    hours: '06:00 – 18:00 น.',
    highlight: 'ภูเขาหินปูนตั้งตระหง่านสวยงาม ปิดท้ายเส้นทางส่วนหางและขาหลังของน้องแมวครบสมบูรณ์',
    prep: 'น้ำดื่มสำหรับเดินขึ้นบันไดชมวิว',
    lat: 13.6850,
    lng: 102.1100,
    catIndex: 5,
    sampleSvg: createScenicSvg('#8338ec', '#3a86ff', '#ffca3a', 'วัดถ้ำเขาฉกรรจ์ ⛰️🙏', 'Wat Tham Khao Chakan')
    }
];

const REAL_CAT_ROUTE = [
    [13.9980, 102.2150], [13.9820, 102.2380], [13.9720, 102.2650], [13.9680, 102.2950],
    [13.9520, 102.3250], [13.9420, 102.3580], [13.9460, 102.3920], [13.9820, 102.4000],
    [14.0180, 102.4050], [13.9820, 102.4000], [13.9460, 102.3920], [13.9400, 102.4250],
    [13.9480, 102.4520], [13.9720, 102.4780], [13.9700, 102.5050], [13.9820, 102.5320],
    [14.0120, 102.5380], [14.0350, 102.5480], [14.0620, 102.5380], [14.0350, 102.5480],
    [14.0120, 102.5420], [14.0020, 102.5780], [14.0060, 102.6150], [13.9920, 102.6350],
    [13.9580, 102.6320], [13.9380, 102.6520], [13.9280, 102.6820], [13.8950, 102.6880],
    [13.8680, 102.6750], [13.8620, 102.6320], [13.8680, 102.5920], [13.8450, 102.5550],
    [13.8180, 102.5250], [13.7820, 102.5080], [13.7420, 102.5020], [13.7150, 102.4950],
    [13.6880, 102.5150], [13.6850, 102.4780], [13.6980, 102.4450], [13.6820, 102.4120],
    [13.6720, 102.3820], [13.6920, 102.3520], [13.7020, 102.3220], [13.6820, 102.2920],
    [13.6750, 102.2580], [13.6820, 102.2150], [13.6780, 102.1650], [13.6850, 102.1100],
    [13.7350, 102.1150], [13.7850, 102.1220], [13.8220, 102.1080], [13.8580, 102.1180],
    [13.8950, 102.1180], [13.9280, 102.1420], [13.9550, 102.1780], [13.9980, 102.2150]
];

const ALT_SAKAEO_1 = [
    [13.7850, 102.1220], [13.7850, 102.1850], [13.8180, 102.1850],
    [13.8450, 102.1650], [13.8850, 102.1720], [13.9350, 102.1980], [13.9980, 102.2150]
];

const ALT_SAKAEO_2 = [
    [13.8150, 102.1120], [13.8150, 102.1620], [13.8480, 102.1680],
    [13.8750, 102.2020], [13.9350, 102.2150], [13.9980, 102.2150]
];

const PARK_PANGSIDA = [
    [14.16, 102.00], [14.16, 102.45], [14.02, 102.44], [13.98, 102.32], [14.01, 102.15], [13.95, 102.00]
];

const PARK_TAPHRAYA = [
    [14.16, 102.45], [14.16, 102.80], [13.94, 102.80], [13.92, 102.62], [14.04, 102.52]
];

const RESERVOIR_PHRAPRONG = [
    [14.025, 102.388], [14.042, 102.405], [14.035, 102.425], [14.012, 102.418], [14.008, 102.395]
];

const RESERVOIR_EAST = [
    [13.995, 102.575], [14.015, 102.592], [14.005, 102.615], [13.988, 102.595]
];

const BORDER_CAMBODIA = [
    [13.92, 102.78], [13.88, 102.69], [13.83, 102.63], [13.79, 102.57],
    [13.74, 102.55], [13.68, 102.52], [13.64, 102.44], [13.62, 102.35],
    [13.58, 102.33], [13.55, 102.40]
];

const POSTCARD_THEMES = {
    appleKitty: {
    label: 'ชมพูแอปเปิลคิตตี้',
    bgGrad: 'linear-gradient(145deg, #f9c2cf 0%, #ffd6e0 55%, #f7b2c4 100%)',
    borderAccent: '#e64974',
    borderSoft: '#ff8fab',
    polaroidBorder: '#ffa8bf',
    polaroidRadius: '14px',
    badgeBg: '#e64974',
    bannerBg: '#fff9db',
    bannerRadius: '999px',
    titlePrimary: '#2b7a0b',
    titleSecondary: '#d62828',
    washi1: 'rgba(230, 73, 116, 0.62)',
    washi2: 'rgba(244, 162, 97, 0.72)',
    mapFrameRadius: '28px',
    extraStickers: [
        { emoji: '🍎', top: '14px', left: '302px', rot: '-10deg', size: '24px' },
        { emoji: '🍓', bottom: '56px', left: '286px', rot: '-12deg', size: '24px' }
    ]
    },
    peachSketch: {
    label: 'พีชสเก็ตช์ตาราง',
    bgGrad: 'linear-gradient(145deg, #ffd8be 0%, #ffe8d6 55%, #fec89a 100%)',
    borderAccent: '#e85d04',
    borderSoft: '#f4a261',
    polaroidBorder: '#ffbe8b',
    polaroidRadius: '8px',
    badgeBg: '#e85d04',
    bannerBg: '#ffffff',
    bannerRadius: '14px',
    titlePrimary: '#c92a2a',
    titleSecondary: '#e85d04',
    washi1: 'rgba(232, 93, 4, 0.58)',
    washi2: 'rgba(64, 145, 108, 0.55)',
    mapFrameRadius: '16px',
    extraStickers: [
        { emoji: '✏️', top: '14px', left: '302px', rot: '-18deg', size: '24px' },
        { emoji: '🧡', bottom: '56px', right: '286px', rot: '12deg', size: '24px' }
    ]
    },
    berryPolka: {
    label: 'เบอร์รีจุดโพลก้า',
    bgGrad: 'linear-gradient(145deg, #f497b6 0%, #f8bbd0 55%, #f06292 100%)',
    borderAccent: '#9c174d',
    borderSoft: '#f48fb1',
    polaroidBorder: '#f48fb1',
    polaroidRadius: '20px',
    badgeBg: '#9c174d',
    bannerBg: '#fff0f5',
    bannerRadius: '999px',
    titlePrimary: '#1b4332',
    titleSecondary: '#880e4f',
    washi1: 'rgba(156, 23, 77, 0.58)',
    washi2: 'rgba(255, 209, 102, 0.78)',
    mapFrameRadius: '34px',
    extraStickers: [
        { emoji: '🍒', top: '14px', right: '302px', rot: '12deg', size: '24px' },
        { emoji: '💗', bottom: '56px', left: '286px', rot: '-10deg', size: '24px' }
    ]
    },
    creamConstellation: {
    label: 'ครีมกลุ่มดาวเหมียว',
    bgGrad: 'linear-gradient(145deg, #fff3b0 0%, #fff9db 55%, #ffe599 100%)',
    borderAccent: '#d97706',
    borderSoft: '#f59e0b',
    polaroidBorder: '#fcd34d',
    polaroidRadius: '12px',
    badgeBg: '#d97706',
    bannerBg: '#ffffff',
    bannerRadius: '18px',
    titlePrimary: '#0f766e',
    titleSecondary: '#dc2626',
    washi1: 'rgba(217, 119, 6, 0.58)',
    washi2: 'rgba(15, 118, 110, 0.52)',
    mapFrameRadius: '24px',
    extraStickers: [
        { emoji: '🌙', top: '14px', left: '302px', rot: '-14deg', size: '24px' },
        { emoji: '⭐', bottom: '56px', right: '286px', rot: '14deg', size: '24px' }
    ]
    },
    matchaBotanical: {
    label: 'มัทฉะใบไม้ & เหมียว',
    bgGrad: 'linear-gradient(145deg, #b7e4c7 0%, #d8f3dc 55%, #95d5b2 100%)',
    borderAccent: '#2d6a4f',
    borderSoft: '#52b788',
    polaroidBorder: '#74c69d',
    polaroidRadius: '16px',
    badgeBg: '#2d6a4f',
    bannerBg: '#fff9db',
    bannerRadius: '999px',
    titlePrimary: '#1b4332',
    titleSecondary: '#d62828',
    washi1: 'rgba(45, 106, 79, 0.55)',
    washi2: 'rgba(244, 162, 97, 0.72)',
    mapFrameRadius: '28px',
    extraStickers: [
        { emoji: '🍃', top: '14px', right: '302px', rot: '15deg', size: '24px' },
        { emoji: '🍵', bottom: '56px', left: '286px', rot: '-8deg', size: '24px' }
    ]
    },
    sodaRibbon: {
    label: 'ฟ้าโซดาโบว์เหมียว',
    bgGrad: 'linear-gradient(145deg, #bde0fe 0%, #caf0f8 55%, #a2d2ff 100%)',
    borderAccent: '#0077b6',
    borderSoft: '#48cae4',
    polaroidBorder: '#90e0ef',
    polaroidRadius: '18px',
    badgeBg: '#0077b6',
    bannerBg: '#ffffff',
    bannerRadius: '999px',
    titlePrimary: '#023e8a',
    titleSecondary: '#e63946',
    washi1: 'rgba(0, 119, 182, 0.52)',
    washi2: 'rgba(255, 209, 102, 0.75)',
    mapFrameRadius: '30px',
    extraStickers: [
        { emoji: '🫧', top: '14px', left: '302px', rot: '-8deg', size: '24px' },
        { emoji: '🎀', bottom: '56px', right: '286px', rot: '12deg', size: '24px' }
    ]
    },
    lavenderRetro: {
    label: 'ม่วงเรโทรกรอบคู่',
    bgGrad: 'linear-gradient(145deg, #e2cfea 0%, #f3e8ff 55%, #d8b4fe 100%)',
    borderAccent: '#7e22ce',
    borderSoft: '#c084fc',
    polaroidBorder: '#d8b4fe',
    polaroidRadius: '10px',
    badgeBg: '#7e22ce',
    bannerBg: '#fff9db',
    bannerRadius: '16px',
    titlePrimary: '#4c1d95',
    titleSecondary: '#db2777',
    washi1: 'rgba(126, 34, 206, 0.52)',
    washi2: 'rgba(255, 209, 102, 0.72)',
    mapFrameRadius: '20px',
    extraStickers: [
        { emoji: '💜', top: '14px', right: '302px', rot: '10deg', size: '24px' },
        { emoji: '✨', bottom: '56px', left: '286px', rot: '-12deg', size: '24px' }
    ]
    }
};

const STICKER_PACKS = {
    kitty: [
    { emoji: '🐾', top: '122px', left: '262px', rot: '-12deg', size: '22px' },
    { emoji: '💖', top: '122px', right: '262px', rot: '12deg', size: '22px' },
    { emoji: '🐱', bottom: '56px', right: '286px', rot: '10deg', size: '23px' }
    ],
    sparkle: [
    { emoji: '✨', top: '122px', left: '262px', rot: '-10deg', size: '22px' },
    { emoji: '🌟', top: '122px', right: '262px', rot: '10deg', size: '22px' },
    { emoji: '🌸', bottom: '56px', right: '286px', rot: '12deg', size: '23px' }
    ],
    clean: []
};

// Always start clean with NO pre-populated photos
let uploadedPhotos = {};
let currentPostcardTheme = 'appleKitty';
let currentStickerPack = 'kitty';
let realMap = null;
const patternCache = {};

function getThemePatternUrl(themeKey) {
    if (!patternCache[themeKey]) {
    patternCache[themeKey] = createHandCraftedCatTile(themeKey);
    }
    return patternCache[themeKey];
}

// Matched 16:10 aspect ratio (480x300) so sample photos fit frames cleanly without distortion
function createScenicSvg(c1, c2, sunColor, titleTh, subtitleEn) {
    const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="480" height="300" viewBox="0 0 480 300">
        <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="${c1}"/>
            <stop offset="100%" stop-color="${c2}"/>
        </linearGradient>
        </defs>
        <rect width="480" height="300" fill="url(#bg)"/>
        <circle cx="395" cy="64" r="34" fill="${sunColor}" opacity="0.95"/>
        <path d="M0 215 Q120 150 245 212 T480 188 L480 300 L0 300 Z" fill="rgba(255,255,255,0.26)"/>
        <path d="M0 248 Q150 188 300 242 T480 224 L480 300 L0 300 Z" fill="rgba(0,0,0,0.18)"/>
        <rect x="30" y="96" width="420" height="108" rx="20" fill="rgba(255,255,255,0.95)"/>
        <text x="240" y="142" font-family="sans-serif" font-size="24" font-weight="bold" fill="#3d291a" text-anchor="middle">${titleTh}</text>
        <text x="240" y="176" font-family="sans-serif" font-size="14" fill="#7a5c46" text-anchor="middle">${subtitleEn}</text>
    </svg>
    `;
    return 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg);
}

// =========================================================================
// 5. INITIALIZATION (NO AUTO-POPULATED PHOTOS ON LOAD)
// =========================================================================
window.addEventListener('DOMContentLoaded', () => {
    const todayIso = new Date().toISOString().split('T')[0];
    document.getElementById('splashTripDate').value = todayIso;
    document.getElementById('tripDateInput').value = todayIso;

    buildBuiltInTerrainSvg('mainBuiltInTerrain');
    buildBuiltInTerrainSvg('postcardBuiltInTerrain');
    populateRealCatPhotos();
    loadPreferencesOnly();
    applyPostcardThemeVars(currentPostcardTheme);
    renderPostcardStickers(currentStickerPack);
    renderPostcardExactRouteMap();
    initMainRealMap();
    renderRouteAnatomyCards();
    renderMissionCards();
    renderPostcardPolaroids();
    syncTripInfo();
    updateProgressAndLockGate(false);

    window.addEventListener('resize', () => {
    recenterAllMaps();
    });
});

function openWelcomeSplash() {
    document.getElementById('splashTripName').value = document.getElementById('tripNameInput').value;
    document.getElementById('splashTripDate').value = document.getElementById('tripDateInput').value;
    document.getElementById('welcomeSplash').classList.remove('hidden');
}

function startJourneyFromSplash() {
    const sName = document.getElementById('splashTripName').value.trim();
    const sDate = document.getElementById('splashTripDate').value;

    if (sName) document.getElementById('tripNameInput').value = sName;
    if (sDate) document.getElementById('tripDateInput').value = sDate;

    syncTripInfo();
    document.getElementById('welcomeSplash').classList.add('hidden');
    showToast('🐾 เริ่มต้นการเดินทางตามหาน้องแมวสระแก้วแล้ว!');

    setTimeout(() => {
    recenterAllMaps();
    }, 250);
}

function getCompletedPlacesCount() {
    return PLACES.filter(p => Boolean(uploadedPhotos[p.id])).length;
}

function populateRealCatPhotos() {
    applyCatImageWithFallback(document.getElementById('heroCatImg'), REAL_CAT_PHOTOS[0]);
    applyCatImageWithFallback(document.getElementById('catWalkerImg'), REAL_CAT_PHOTOS[1]);

    applyCatImageWithFallback(document.getElementById('pcMedallion2'), REAL_CAT_PHOTOS[1]);
    applyCatImageWithFallback(document.getElementById('pcMedallion3'), REAL_CAT_PHOTOS[2]);
    applyCatImageWithFallback(document.getElementById('pcMedallion4'), REAL_CAT_PHOTOS[3]);
    applyCatImageWithFallback(document.getElementById('pcStampLeftImg'), REAL_CAT_PHOTOS[4]);
    applyCatImageWithFallback(document.getElementById('pcStampRightImg'), REAL_CAT_PHOTOS[5]);
    applyCatImageWithFallback(document.getElementById('pcMascotPillImg'), REAL_CAT_PHOTOS[0]);

    const squadChips = document.getElementById('catSquadChips');
    squadChips.innerHTML = '';
    REAL_CAT_PHOTOS.forEach(cat => {
    const chip = document.createElement('div');
    chip.className = 'cat-squad-chip';
    const img = document.createElement('img');
    img.alt = cat.name;
    applyCatImageWithFallback(img, cat);
    const span = document.createElement('span');
    span.textContent = cat.name;
    chip.appendChild(img);
    chip.appendChild(span);
    squadChips.appendChild(chip);
    });

    const modalTrio = document.getElementById('modalCatTrio');
    if (modalTrio) {
    modalTrio.innerHTML = '';
    REAL_CAT_PHOTOS.slice(0, 3).forEach(cat => {
        const img = document.createElement('img');
        img.alt = cat.name;
        applyCatImageWithFallback(img, cat);
        modalTrio.appendChild(img);
    });
    }
}

const PC_MAP_BOUNDS = {
    minLat: 13.575,
    maxLat: 14.125,
    minLng: 102.005,
    maxLng: 102.755
};

function projectLatLngToPercent(lat, lng) {
    const xPct = ((lng - PC_MAP_BOUNDS.minLng) / (PC_MAP_BOUNDS.maxLng - PC_MAP_BOUNDS.minLng)) * 100;
    const yPct = ((PC_MAP_BOUNDS.maxLat - lat) / (PC_MAP_BOUNDS.maxLat - PC_MAP_BOUNDS.minLat)) * 100;
    return { x: xPct, y: yPct };
}

function coordsToSvgPoints(latLngList) {
    return latLngList
    .map(([lat, lng]) => {
        const pt = projectLatLngToPercent(lat, lng);
        const sx = (pt.x / 100) * 600;
        const sy = (pt.y / 100) * 500;
        return `${sx.toFixed(1)},${sy.toFixed(1)}`;
    })
    .join(' ');
}

function renderPostcardExactRouteMap() {
    const container = document.getElementById('postcardExactRouteLayer');
    if (!container) return;

    const svgHtml = `
    <svg viewBox="0 0 600 500" preserveAspectRatio="none" width="100%" height="100%" style="position:absolute;inset:0;width:100%;height:100%;">
        <polygon points="${coordsToSvgPoints(PARK_PANGSIDA)}" fill="#74c69d" fill-opacity="0.38"/>
        <polygon points="${coordsToSvgPoints(PARK_TAPHRAYA)}" fill="#52b788" fill-opacity="0.38"/>
        <polygon points="${coordsToSvgPoints(RESERVOIR_PHRAPRONG)}" fill="#90e0ef" fill-opacity="0.88" stroke="#4ea8de" stroke-width="1.5"/>
        <polygon points="${coordsToSvgPoints(RESERVOIR_EAST)}" fill="#90e0ef" fill-opacity="0.88" stroke="#4ea8de" stroke-width="1.5"/>
        <polyline points="${coordsToSvgPoints(BORDER_CAMBODIA)}" fill="none" stroke="#5c677d" stroke-width="2.5" opacity="0.85"/>
        <polyline points="${coordsToSvgPoints(ALT_SAKAEO_1)}" fill="none" stroke="#6ea8fe" stroke-width="5.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.94"/>
        <polyline points="${coordsToSvgPoints(ALT_SAKAEO_2)}" fill="none" stroke="#74c0fc" stroke-width="4.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
        <polyline points="${coordsToSvgPoints(REAL_CAT_ROUTE)}" fill="none" stroke="#121266" stroke-width="9.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.96"/>
        <polyline points="${coordsToSvgPoints(REAL_CAT_ROUTE)}" fill="none" stroke="#3633ff" stroke-width="5.2" stroke-linejoin="round" stroke-linecap="round"/>
    </svg>
    `;

    const townPt = projectLatLngToPercent(13.812, 102.255);
    const shields = [
    { lat: 13.892, lng: 102.045, text: '33' },
    { lat: 13.952, lng: 102.532, text: '3395' },
    { lat: 13.732, lng: 102.575, text: '58' },
    { lat: 13.608, lng: 102.380, text: '59' },
    { lat: 13.608, lng: 102.168, text: '317' }
    ];

    let labelsHtml = `
    <div class="gm-town-label" style="position:absolute;left:${townPt.x}%;top:${townPt.y}%;transform:translate(-50%,-50%);">สระแก้ว</div>
    `;

    shields.forEach(s => {
    const p = projectLatLngToPercent(s.lat, s.lng);
    labelsHtml += `
        <div class="gm-hwy-badge" style="position:absolute;left:${p.x}%;top:${p.y}%;transform:translate(-50%,-50%);">${s.text}</div>
    `;
    });

    const t1 = projectLatLngToPercent(13.842, 102.245);
    const t2 = projectLatLngToPercent(13.775, 102.265);
    const t3 = projectLatLngToPercent(13.652, 102.202);

    labelsHtml += `
    <div class="gm-white-time-pill" style="position:absolute;left:${t1.x}%;top:${t1.y}%;transform:translate(-50%,-50%);">55 นาที</div>
    <div class="gm-white-time-pill" style="position:absolute;left:${t2.x}%;top:${t2.y}%;transform:translate(-50%,-50%);">50 นาที</div>
    <div class="gm-blue-time-pill" style="position:absolute;left:${t3.x}%;top:${t3.y}%;transform:translate(-50%,-50%);">49 นาที 🍃</div>
    `;

    let pinsHtml = '';
    PLACES.forEach(place => {
    const p = projectLatLngToPercent(place.lat, place.lng);
    const isChecked = Boolean(uploadedPhotos[place.id]);
    const innerPin =
        place.letter === 'A'
        ? `<div class="gm-pin-a-stack">
                <div class="gm-red-teardrop"><div class="gm-red-teardrop-core"></div></div>
                <div class="gm-circle-pin ${isChecked ? 'checked' : ''}" id="pcPin_${place.id}">A</div>
            </div>`
        : `<div class="gm-circle-pin ${isChecked ? 'checked' : ''}" id="pcPin_${place.id}">${place.letter}</div>`;

    pinsHtml += `
        <div class="pc-map-pin-btn" style="left:${p.x}%;top:${p.y}%;" onclick="triggerUpload(${place.id})">
        ${innerPin}
        </div>
    `;
    });

    container.innerHTML = svgHtml + labelsHtml + pinsHtml;
}

function initMainRealMap() {
    const catBounds = L.latLngBounds([13.58, 102.00], [14.13, 102.75]);

    realMap = L.map('realCatMap', {
    center: [13.86, 102.38],
    zoom: 10,
    zoomControl: true,
    attributionControl: false
    });

    const osmLayer = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 18,
    opacity: 0.72,
    crossOrigin: true
    });
    osmLayer.on('tileerror', () => {});
    osmLayer.addTo(realMap);

    drawGoogleStyleCatRoute(realMap);
    realMap.fitBounds(catBounds, { padding: [16, 16] });
}

function drawGoogleStyleCatRoute(mapObj) {
    L.polygon(PARK_PANGSIDA, { color: 'transparent', fillColor: '#74c69d', fillOpacity: 0.36 }).addTo(mapObj);
    L.polygon(PARK_TAPHRAYA, { color: 'transparent', fillColor: '#52b788', fillOpacity: 0.36 }).addTo(mapObj);
    L.polygon(RESERVOIR_PHRAPRONG, { color: '#4ea8de', weight: 1.5, fillColor: '#90e0ef', fillOpacity: 0.85 }).addTo(mapObj);
    L.polygon(RESERVOIR_EAST, { color: '#4ea8de', weight: 1.5, fillColor: '#90e0ef', fillOpacity: 0.85 }).addTo(mapObj);
    L.polyline(BORDER_CAMBODIA, { color: '#5c677d', weight: 2.5, opacity: 0.8 }).addTo(mapObj);

    L.polyline(ALT_SAKAEO_1, { color: '#6ea8fe', weight: 6, opacity: 0.94, lineJoin: 'round' }).addTo(mapObj);
    L.polyline(ALT_SAKAEO_2, { color: '#74c0fc', weight: 5, opacity: 0.9, lineJoin: 'round' }).addTo(mapObj);

    L.polyline(REAL_CAT_ROUTE, {
    color: '#121266',
    weight: 11,
    opacity: 0.96,
    lineJoin: 'round',
    lineCap: 'round'
    }).addTo(mapObj);

    L.polyline(REAL_CAT_ROUTE, {
    color: '#3633ff',
    weight: 6,
    opacity: 1,
    lineJoin: 'round',
    lineCap: 'round'
    }).addTo(mapObj);

    L.marker([13.812, 102.255], {
    interactive: false,
    icon: L.divIcon({
        className: '',
        html: `<div class="gm-town-label">สระแก้ว</div>`,
        iconSize: [70, 20],
        iconAnchor: [35, 10]
    })
    }).addTo(mapObj);

    const shields = [
    { lat: 13.892, lng: 102.045, text: '33' },
    { lat: 13.952, lng: 102.532, text: '3395' },
    { lat: 13.732, lng: 102.575, text: '58' },
    { lat: 13.608, lng: 102.380, text: '59' },
    { lat: 13.608, lng: 102.168, text: '317' }
    ];

    shields.forEach(s => {
    L.marker([s.lat, s.lng], {
        interactive: false,
        icon: L.divIcon({
        className: '',
        html: `<div class="gm-hwy-badge">${s.text}</div>`,
        iconSize: [38, 22],
        iconAnchor: [19, 11]
        })
    }).addTo(mapObj);
    });

    L.marker([13.842, 102.245], {
    interactive: false,
    icon: L.divIcon({
        className: '',
        html: `<div class="gm-white-time-pill">55 นาที</div>`,
        iconSize: [68, 24],
        iconAnchor: [34, 12]
    })
    }).addTo(mapObj);

    L.marker([13.775, 102.265], {
    interactive: false,
    icon: L.divIcon({
        className: '',
        html: `<div class="gm-white-time-pill">50 นาที</div>`,
        iconSize: [68, 24],
        iconAnchor: [34, 12]
    })
    }).addTo(mapObj);

    L.marker([13.652, 102.202], {
    interactive: false,
    icon: L.divIcon({
        className: '',
        html: `<div class="gm-blue-time-pill">49 นาที 🍃</div>`,
        iconSize: [88, 26],
        iconAnchor: [44, 13]
    })
    }).addTo(mapObj);

    PLACES.forEach(place => {
    const isChecked = Boolean(uploadedPhotos[place.id]);
    const pinHtml =
        place.letter === 'A'
        ? `<div class="gm-pin-a-stack">
                <div class="gm-red-teardrop"><div class="gm-red-teardrop-core"></div></div>
                <div class="gm-circle-pin ${isChecked ? 'checked' : ''}" id="mainPin_${place.id}">A</div>
            </div>`
        : `<div class="gm-circle-pin ${isChecked ? 'checked' : ''}" id="mainPin_${place.id}">${place.letter}</div>`;

    const marker = L.marker([place.lat, place.lng], {
        icon: L.divIcon({
        className: '',
        html: pinHtml,
        iconSize: place.letter === 'A' ? [32, 54] : [32, 32],
        iconAnchor: place.letter === 'A' ? [16, 38] : [16, 16]
        })
    }).addTo(mapObj);

    marker.on('click', () => triggerUpload(place.id));
    });
}

function recenterAllMaps() {
    const catBounds = L.latLngBounds([13.58, 102.00], [14.13, 102.75]);
    if (realMap) {
    realMap.invalidateSize();
    realMap.fitBounds(catBounds, { padding: [16, 16] });
    }
    renderPostcardExactRouteMap();
}

// =========================================================================
// 6. ROUTE ANATOMY CARDS, PLACE DETAIL MODAL & MISSION CARDS
// =========================================================================
function renderRouteAnatomyCards() {
    const grid = document.getElementById('routeAnatomyGrid');
    if (!grid) return;
    grid.innerHTML = '';

    PLACES.forEach(place => {
    const isDone = Boolean(uploadedPhotos[place.id]);
    const card = document.createElement('div');
    card.className = `anatomy-pill-card ${isDone ? 'active-done' : ''}`;
    card.innerHTML = `
        <div onclick="triggerUpload(${place.id})">
        <div class="anatomy-letter-row">
            <span class="anatomy-letter-badge">จุด ${place.letter} (${place.code})</span>
            <span style="font-size: 0.76rem; font-weight: 700; color: ${isDone ? '#0b7a5c' : '#a8154b'};">${isDone ? '✅ ครบ' : '📷 รอรูป'}</span>
        </div>
        <div class="anatomy-place-name">${place.name}</div>
        <div class="anatomy-cat-part">${place.catPart}</div>
        <div class="anatomy-tip-text">${place.tip}</div>
        </div>
        <button type="button" class="anatomy-detail-btn" onclick="openPlaceDetailModal(${place.id})">
        📖 ดูข้อมูลจุดแวะพัก
        </button>
    `;
    grid.appendChild(card);
    });
}

function openPlaceDetailModal(placeId) {
    const place = PLACES.find(p => p.id === placeId);
    if (!place) return;
    const catObj = REAL_CAT_PHOTOS[place.catIndex];

    const catBox = document.getElementById('detailModalCatBox');
    catBox.innerHTML = '';
    const img = document.createElement('img');
    img.alt = catObj.name;
    applyCatImageWithFallback(img, catObj);
    catBox.appendChild(img);

    document.getElementById('detailModalTitle').textContent = `จุด ${place.letter}: ${place.name}`;
    document.getElementById('detailModalSub').textContent = `${place.district} • ${place.catPart}`;
    document.getElementById('detailModalContent').innerHTML = `
    <p><strong>🕒 เวลาเปิด-ปิดแนะนำ:</strong> ${place.hours}</p>
    <p><strong>✨ ไฮไลต์บนเส้นทางน้องแมว:</strong> ${place.highlight}</p>
    <p><strong>🎒 สิ่งที่ควรเตรียม:</strong> ${place.prep}</p>
    <p><strong>📍 พิกัดบนแผนที่:</strong> ${place.lat.toFixed(4)}, ${place.lng.toFixed(4)}</p>
    `;

    const upBtn = document.getElementById('detailModalUploadBtn');
    upBtn.onclick = () => {
    closePlaceDetailModal();
    triggerUpload(place.id);
    };

    document.getElementById('placeDetailModal').classList.remove('hidden');
}

function closePlaceDetailModal() {
    document.getElementById('placeDetailModal').classList.add('hidden');
}

function renderMissionCards() {
    const grid = document.getElementById('missionsGrid');
    grid.innerHTML = '';

    PLACES.forEach(place => {
    const photoUrl = uploadedPhotos[place.id];
    const isDone = Boolean(photoUrl);
    const catObj = REAL_CAT_PHOTOS[place.catIndex];

    const card = document.createElement('div');
    card.className = `mission-card ${isDone ? 'completed' : ''}`;
    card.innerHTML = `
        <div>
        <div class="mission-top">
            <span class="mission-tag">
            <img class="mission-cat-avatar" id="missionCatAvatar_${place.id}" src="" alt="${catObj.name}" />
            <span>จุด ${place.code} (${place.letter})</span>
            </span>
            <span class="mission-status-pill">${isDone ? '✅ เช็กอินแล้ว' : '⏳ รอถ่ายรูป'}</span>
        </div>
        <div class="mission-name">${place.name}</div>
        <div class="mission-sub">📍 ${place.catPart}</div>
        </div>

        <div>
        <div class="mission-upload-box" onclick="triggerUpload(${place.id})">
            ${
            isDone
                ? `<img src="${photoUrl}" alt="${place.name}" />`
                : `<div class="upload-placeholder">
                    <span>📷</span>
                    แตะเพื่อถ่ายรูป / อัปโหลด<br/><strong>${place.name}</strong>
                </div>`
            }
        </div>
        <input type="file" id="fileInput_${place.id}" accept="image/*" style="display:none;" onchange="handleFileSelect(event, ${place.id})" />
        <div class="mission-btn-row">
            <button type="button" class="btn-mini btn-mini-upload" onclick="triggerUpload(${place.id})">
            📸 ถ่ายรูป / เลือกรูป
            </button>
            <button type="button" class="btn-mini btn-mini-sample" onclick="useSamplePhoto(${place.id})">
            ✨ รูปตัวอย่าง
            </button>
        </div>
        </div>
    `;
    grid.appendChild(card);
    applyCatImageWithFallback(document.getElementById(`missionCatAvatar_${place.id}`), catObj);
    });
}

function triggerUpload(placeId) {
    const input = document.getElementById(`fileInput_${placeId}`);
    if (input) input.click();
}

// Center-crop any uploaded photo to 16:10 (800x500) so it matches postcard frames cleanly without stretching
function cropImageToRatio(dataUrl, targetWidth = 800, targetHeight = 500) {
    return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = function () {
        const canvas = document.createElement('canvas');
        canvas.width = targetWidth;
        canvas.height = targetHeight;
        const ctx = canvas.getContext('2d');

        const srcRatio = img.width / img.height;
        const dstRatio = targetWidth / targetHeight;

        let sx = 0, sy = 0, sw = img.width, sh = img.height;

        if (srcRatio > dstRatio) {
        sw = img.height * dstRatio;
        sx = (img.width - sw) / 2;
        } else {
        sh = img.width / dstRatio;
        sy = (img.height - sh) / 2;
        }

        ctx.drawImage(img, sx, sy, sw, sh, 0, 0, targetWidth, targetHeight);
        resolve(canvas.toDataURL('image/jpeg', 0.92));
    };
    img.onerror = () => resolve(dataUrl);
    img.src = dataUrl;
    });
}

function handleFileSelect(event, placeId) {
    const file = event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async function (e) {
    const fittedPhoto = await cropImageToRatio(e.target.result, 800, 500);
    setPlacePhoto(placeId, fittedPhoto);
    };
    reader.readAsDataURL(file);
}

function useSamplePhoto(placeId) {
    const place = PLACES.find(p => p.id === placeId);
    if (place) setPlacePhoto(placeId, place.sampleSvg);
}

function fillAllSamplePhotos() {
    const wasLocked = getCompletedPlacesCount() < 6;
    const nextPhotos = { ...uploadedPhotos };
    PLACES.forEach(place => {
    nextPhotos[place.id] = place.sampleSvg;
    });
    uploadedPhotos = nextPhotos;
    refreshAllViews(wasLocked);
    showToast('🎉 เติมรูปตัวอย่างครบ 6/6 สถานที่แล้ว! ปลดล็อกโปสการ์ดเรียบร้อย');
}

function setPlacePhoto(placeId, dataUrl) {
    const wasLocked = getCompletedPlacesCount() < 6;
    uploadedPhotos = {
    ...uploadedPhotos,
    [placeId]: dataUrl
    };
    refreshAllViews(wasLocked);

    const place = PLACES.find(p => p.id === placeId);
    const nowCount = getCompletedPlacesCount();
    if (nowCount === 6 && wasLocked) {
    showToast('🎉 เช็กอินครบทั้ง 6 จุดแล้ว! โปสการ์ดแมวน้อยปลดล็อกแล้ว!');
    } else {
    showToast(`🐾 เช็กอิน "${place.name}" สำเร็จ! (${nowCount}/6 จุด)`);
    }
}

function refreshAllViews(wasLockedBefore = false) {
    renderRouteAnatomyCards();
    renderMissionCards();
    renderPostcardPolaroids();
    renderPostcardExactRouteMap();
    updateMapPinColors();
    updateProgressAndLockGate(wasLockedBefore);
}

function updateMapPinColors() {
    PLACES.forEach(place => {
    const isChecked = Boolean(uploadedPhotos[place.id]);
    const mainEl = document.getElementById(`mainPin_${place.id}`);
    const pcEl = document.getElementById(`pcPin_${place.id}`);
    if (mainEl) mainEl.classList.toggle('checked', isChecked);
    if (pcEl) pcEl.classList.toggle('checked', isChecked);
    });
}

function updateProgressAndLockGate(wasLockedBefore) {
    const count = getCompletedPlacesCount();
    const remaining = Math.max(0, 6 - count);
    const pct = Math.round((count / 6) * 100);
    const isUnlocked = count >= 6;

    document.getElementById('progressText').textContent =
    isUnlocked
        ? '🎉 ปลดล็อกโปสการ์ดแล้ว (6 / 6 สถานที่)'
        : `เช็กอินแล้ว ${count} / 6 สถานที่`;

    document.getElementById('catTrackFill').style.width = `${pct}%`;
    const walkerPos = Math.min(97, Math.max(3, pct));
    document.getElementById('catWalkerBox').style.left = `${walkerPos}%`;

    const gate = document.getElementById('postcardGate');
    const remPill = document.getElementById('lockCounterPill');
    const dlBtn = document.getElementById('downloadPostcardBtn');
    const hintEl = document.getElementById('postcardStatusHint');

    if (isUnlocked) {
    gate.classList.remove('locked');
    dlBtn.textContent = '⬇️ ดาวน์โหลดโปสการ์ด (PNG)';
    hintEl.textContent = '🎉 ปลดล็อกโปสการ์ดแมวน้อยเรียบร้อยแล้ว! ลองเปลี่ยนธีมไม่ซ้ำกันหรือเลือกสติกเกอร์ด้านล่างได้เลย';
    if (wasLockedBefore) {
        if (typeof confetti === 'function') {
        confetti({ particleCount: 140, spread: 85, origin: { y: 0.65 } });
        }
        setTimeout(() => {
        recenterAllMaps();
        document.getElementById('postcardSection').scrollIntoView({ behavior: 'smooth' });
        }, 350);
    }
    } else {
    gate.classList.add('locked');
    remPill.textContent = `🐾 เหลืออีก ${remaining} จุดเช็กอิน`;
    dlBtn.textContent = `🔒 เหลืออีก ${remaining} จุดเพื่อปลดล็อก`;
    hintEl.textContent = 'สะสมรูปเช็กอินครบทั้ง 6 สถานที่เพื่อปลดล็อกโปสการ์ดแมวน้อยและดาวน์โหลดเป็นไฟล์ PNG!';
    }
}

// =========================================================================
// 7. UNIQUE PER-THEME STYLING & SAFE-ZONE STICKER RENDERER
// =========================================================================
function applyPostcardThemeVars(themeKey) {
    const cfg = POSTCARD_THEMES[themeKey] || POSTCARD_THEMES.appleKitty;
    const root = document.documentElement;
    root.style.setProperty('--pc-bg-grad', cfg.bgGrad);
    root.style.setProperty('--pc-border-accent', cfg.borderAccent);
    root.style.setProperty('--pc-border-soft', cfg.borderSoft);
    root.style.setProperty('--pc-polaroid-border', cfg.polaroidBorder);
    root.style.setProperty('--pc-polaroid-radius', cfg.polaroidRadius);
    root.style.setProperty('--pc-badge-bg', cfg.badgeBg);
    root.style.setProperty('--pc-banner-bg', cfg.bannerBg);
    root.style.setProperty('--pc-banner-radius', cfg.bannerRadius);
    root.style.setProperty('--pc-title-primary', cfg.titlePrimary);
    root.style.setProperty('--pc-title-secondary', cfg.titleSecondary);
    root.style.setProperty('--pc-washi-1', cfg.washi1);
    root.style.setProperty('--pc-washi-2', cfg.washi2);
    root.style.setProperty('--pc-map-frame-radius', cfg.mapFrameRadius);

    const patternUrl = getThemePatternUrl(themeKey);
    document.getElementById('pcPatternOverlay').style.backgroundImage = `url("${patternUrl}")`;
    document.getElementById('fullScreenKittyWallpaper').style.backgroundImage = `url("${patternUrl}")`;
    document.getElementById('fullScreenKittyWallpaperOffset').style.backgroundImage = `url("${patternUrl}")`;

    document.querySelectorAll('.theme-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.theme === themeKey);
    });

    renderPostcardStickers(currentStickerPack);
}

function setPostcardTheme(themeName) {
    currentPostcardTheme = themeName;
    applyPostcardThemeVars(themeName);
    savePreferencesOnly();
    const cfg = POSTCARD_THEMES[themeName] || POSTCARD_THEMES.appleKitty;
    showToast(`🎨 เปลี่ยนเป็นธีม "${cfg.label}" เรียบร้อย!`);
}

function renderPostcardStickers(packKey) {
    const box = document.getElementById('pcScrapbookStickers');
    if (!box) return;
    box.innerHTML = '';

    const cfg = POSTCARD_THEMES[currentPostcardTheme] || POSTCARD_THEMES.appleKitty;
    const packItems = STICKER_PACKS[packKey] || [];
    const extraItems = packKey === 'clean' ? [] : (cfg.extraStickers || []);
    const combined = [...packItems, ...extraItems];

    combined.forEach(item => {
    const span = document.createElement('span');
    span.className = 'pc-sticker-item';
    span.textContent = item.emoji;
    if (item.top) span.style.top = item.top;
    if (item.bottom) span.style.bottom = item.bottom;
    if (item.left) span.style.left = item.left;
    if (item.right) span.style.right = item.right;
    span.style.transform = `rotate(${item.rot || '0deg'})`;
    span.style.fontSize = item.size || '22px';
    box.appendChild(span);
    });

    document.querySelectorAll('.sticker-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.sticker === packKey);
    });
}

function setPostcardStickerPack(packName) {
    currentStickerPack = packName;
    renderPostcardStickers(packName);
    savePreferencesOnly();
    showToast('✨ เปลี่ยนชุดสติกเกอร์ตกแต่งโปสการ์ดแล้ว!');
}

function updatePostcardGreeting() {
    const val = document.getElementById('pcGreetingInput').value.trim() || '6 จุดเช็กอิน • 1 ความทรงจำสุดน่ารัก จังหวัดสระแก้ว';
    document.getElementById('pcSubtitleText').textContent = val;
    savePreferencesOnly();
}

// =========================================================================
// 8. POSTCARD POLAROID RENDERING & PROPORTIONAL PNG EXPORT
// =========================================================================
function renderPostcardPolaroids() {
    const leftCol = document.getElementById('pcLeftCol');
    const rightCol = document.getElementById('pcRightCol');
    leftCol.innerHTML = '';
    rightCol.innerHTML = '';

    const leftRotations = ['rot-l1', 'rot-l2', 'rot-l3'];
    const rightRotations = ['rot-r1', 'rot-r2', 'rot-r3'];

    PLACES.slice(0, 3).forEach((place, idx) => {
    leftCol.appendChild(createPolaroidCard(place, leftRotations[idx]));
    });

    PLACES.slice(3, 6).forEach((place, idx) => {
    rightCol.appendChild(createPolaroidCard(place, rightRotations[idx]));
    });
}

function createPolaroidCard(place, rotClass) {
    const photoUrl = uploadedPhotos[place.id];
    const catObj = REAL_CAT_PHOTOS[place.catIndex];
    const div = document.createElement('div');
    div.className = `pc-polaroid-card ${rotClass}`;
    div.innerHTML = `
    <div class="pc-washi-tape"></div>
    <div class="pc-polaroid-cat-corner">
        <img id="pcCornerCat_${place.id}" src="" alt="${catObj.name}" />
    </div>
    <div class="pc-polaroid-photo-frame">
        ${
        photoUrl
            ? `<img src="${photoUrl}" alt="${place.name}" />`
            : `<div class="pc-polaroid-empty">🐾<br/>รอภาพเช็กอิน<br/>${place.name}</div>`
        }
    </div>
    <div class="pc-polaroid-label">
        <span class="pc-label-badge">${place.code}</span>
        <span>${place.name}</span>
        <span>🐾</span>
    </div>
    `;

    setTimeout(() => {
    applyCatImageWithFallback(document.getElementById(`pcCornerCat_${place.id}`), catObj);
    }, 0);

    return div;
}

function syncTripInfo() {
    const nameVal = document.getElementById('tripNameInput').value.trim() || 'นักท่องเที่ยวสระแก้ว';
    const dateVal = document.getElementById('tripDateInput').value;

    document.getElementById('pcTripNameDisplay').textContent = nameVal;
    document.getElementById('pcTripDateDisplay').textContent = formatThaiDate(dateVal);
    savePreferencesOnly();
}

function formatThaiDate(isoStr) {
    if (!isoStr) return '1 ธันวาคม 2569';
    const thaiMonths = [
    'มกราคม', 'กุมภาพันธ์', 'มีนาคม', 'เมษายน', 'พฤษภาคม', 'มิถุนายน',
    'กรกฎาคม', 'สิงหาคม', 'กันยายน', 'ตุลาคม', 'พฤศจิกายน', 'ธันวาคม'
    ];
    const parts = isoStr.split('-');
    if (parts.length !== 3) return isoStr;
    const yearBe = parseInt(parts[0], 10) + 543;
    const monthName = thaiMonths[parseInt(parts[1], 10) - 1] || '';
    const day = parseInt(parts[2], 10);
    return `${day} ${monthName} ${yearBe}`;
}

async function downloadPostcardPNG() {
    const count = getCompletedPlacesCount();
    if (count < 6) {
    showToast(`🔒 ยังปลดล็อกไม่ได้ เหลืออีก ${6 - count} จุดเช็กอินครับ!`);
    document.getElementById('postcardSection').scrollIntoView({ behavior: 'smooth' });
    return;
    }

    const postcardEl = document.getElementById('postcardCanvas');
    const scrollWrapper = document.getElementById('postcardScrollWrapper');
    const prevScrollLeft = scrollWrapper.scrollLeft;
    scrollWrapper.scrollLeft = 0;

    showToast('🎨 กำลังสร้างไฟล์โปสการ์ดขนาดปกติไม่ยืดเบี้ยว...');

    try {
    const canvas = await html2canvas(postcardEl, {
        width: 1160,
        height: 810,
        windowWidth: 1280,
        windowHeight: 960,
        scrollX: 0,
        scrollY: 0,
        scale: 2,
        useCORS: true,
        allowTaint: true,
        backgroundColor: null,
        onclone: (clonedDoc) => {
        const clonedCard = clonedDoc.getElementById('postcardCanvas');
        if (clonedCard) {
            clonedCard.style.width = '1160px';
            clonedCard.style.height = '810px';
            clonedCard.style.transform = 'none';
            clonedCard.style.margin = '0';
        }
        }
    });

    scrollWrapper.scrollLeft = prevScrollLeft;

    const link = document.createElement('a');
    const tripName = (document.getElementById('tripNameInput').value.trim() || 'SaKaeo-Cat-Trail')
        .replace(/\s+/g, '_');
    link.download = `Postcard_${tripName}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();

    showToast('✅ ดาวน์โหลดโปสการ์ดเรียบร้อยแล้ว!');
    } catch (err) {
    scrollWrapper.scrollLeft = prevScrollLeft;
    console.error(err);
    showToast('⚠️ กรุณารอสักครู่แล้วกดดาวน์โหลดอีกครั้ง');
    }
}

function savePreferencesOnly() {
    try {
    const payload = {
        tripName: document.getElementById('tripNameInput').value,
        tripDate: document.getElementById('tripDateInput').value,
        greeting: document.getElementById('pcGreetingInput').value,
        theme: currentPostcardTheme,
        stickerPack: currentStickerPack
    };
    localStorage.setItem('sakaeo_cat_trail_prefs_v6', JSON.stringify(payload));
    } catch (e) {}
}

function loadPreferencesOnly() {
    try {
    const raw = localStorage.getItem('sakaeo_cat_trail_prefs_v6');
    if (!raw) return;
    const data = JSON.parse(raw);
    if (data.tripName) {
        document.getElementById('tripNameInput').value = data.tripName;
        document.getElementById('splashTripName').value = data.tripName;
    }
    if (data.tripDate) {
        document.getElementById('tripDateInput').value = data.tripDate;
        document.getElementById('splashTripDate').value = data.tripDate;
    }
    if (data.greeting) {
        document.getElementById('pcGreetingInput').value = data.greeting;
        document.getElementById('pcSubtitleText').textContent = data.greeting;
    }
    if (data.theme && POSTCARD_THEMES[data.theme]) {
        currentPostcardTheme = data.theme;
    }
    if (data.stickerPack && STICKER_PACKS[data.stickerPack] !== undefined) {
        currentStickerPack = data.stickerPack;
    }
    } catch (e) {}
}

function resetAllData() {
    uploadedPhotos = {};
    localStorage.removeItem('sakaeo_cat_trail_prefs_v6');
    refreshAllViews(false);
    showToast('🔄 รีเซ็ตรูปและล็อกโปสการ์ดเรียบร้อย');
}

let toastTimer = null;
function showToast(msg) {
    const el = document.getElementById('toastBanner');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
    el.classList.remove('show');
    }, 3200);
}
