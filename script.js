/* =========================================================
   1. WELCOME SCREEN SAREE CURTAIN (Unchanged Three.js)
   ========================================================= */
const box = document.getElementById('in');
const slow = matchMedia('(prefers-reduced-motion:reduce)').matches;
const src = {
  d: 'images/welcome-desktop.jpg',
  m: 'images/welcome-mobile.jpg'
};
document.body.style.overflow = 'hidden';
let R, go = 0, raf;

function end() {
  cancelAnimationFrame(raf);
  box.remove();
  document.body.style.overflow = '';
  if (R) {
    R.dispose();
    R.forceContextLoss();
  }
}

function openCurtain() {
  if (go) return;
  go = performance.now();
  box.classList.add('go');
  if (!R || slow) {
    box.style.opacity = 0;
    setTimeout(end, 900);
  }
}

box.onclick = openCurtain;
box.onkeydown = e => {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    openCurtain();
  }
};

try {
  R = new THREE.WebGLRenderer({ canvas: box.querySelector('canvas'), alpha: true, antialias: true });
  R.setPixelRatio(Math.min(devicePixelRatio, 2));
  const scene = new THREE.Scene();
  const cam = new THREE.Camera();
  const u = {
    map: { value: null },
    t: { value: 0 },
    p: { value: 0 },
    m: { value: new THREE.Vector2(0.5, 0.5) },
    f: { value: 0 },
    fit: { value: new THREE.Vector2(1, 1) }
  };

  scene.add(new THREE.Mesh(
    new THREE.PlaneGeometry(2, 2, 160, 120),
    new THREE.ShaderMaterial({
      uniforms: u,
      transparent: true,
      side: THREE.DoubleSide,
      vertexShader: `uniform float t,p,f;uniform vec2 m;varying vec2 v;varying float s;
void main(){v=uv;vec3 q=position*vec3(1.07,1.07,1.);
float k=smoothstep(0.,1.,clamp(p*1.3-(1.-uv.y)*.3,0.,1.));
float a=sin(p*3.14159)*(1.15-uv.y);
float w=sin(uv.x*20.+uv.y*4.-t*3.);
float d=distance(uv,m),r=sin(d*30.-t*5.)*exp(-d*7.)*f;
q.x+=w*.022*a+r*.004;q.y+=k*2.5+sin(uv.x*13.+t*2.)*.07*a+r*.006+sin(uv.x*9.+t)*.006;
s=w*a*.35+r*.3+sin(uv.x*11.-t*.8)*.025;gl_Position=vec4(q,1.);}`,
      fragmentShader: `uniform sampler2D map;uniform vec2 fit;varying vec2 v;varying float s;
void main(){vec3 c=texture2D(map,(v-.5)*fit+.5).rgb;gl_FragColor=vec4(c*(1.+s),1.);}`
    })
  ));

  let img, tall;
  function size() {
    const w = innerWidth, h = innerHeight, n = h > w;
    R.setSize(w, h, false);
    const set = () => {
      const a = (w / h) / (img.width / img.height);
      u.fit.value.set(Math.min(a, 1), Math.min(1 / a, 1));
    };
    if (n === tall) {
      if (img) set();
      return;
    }
    tall = n;
    new THREE.TextureLoader().load(n ? src.m : src.d, x => {
      x.minFilter = THREE.LinearFilter;
      x.generateMipmaps = false;
      u.map.value = x;
      img = x.image;
      set();
      R.compile(scene, cam);
      R.render(scene, cam);
      box.classList.add('ready');
    });
  }

  size();
  addEventListener('resize', () => box.isConnected && size());

  let tx = 0.5, ty = 0.5, force = 0;
  box.onpointermove = box.onpointerdown = e => {
    tx = e.clientX / innerWidth;
    ty = 1 - e.clientY / innerHeight;
    force = 1;
  };

  (function loop(now) {
    raf = requestAnimationFrame(loop);
    if (!img) return;
    u.t.value = slow ? 0 : now / 1000;
    u.m.value.x += (tx - u.m.value.x) * 0.08;
    u.m.value.y += (ty - u.m.value.y) * 0.08;
    force *= 0.97;
    u.f.value += ((slow ? 0 : force) - u.f.value) * 0.08;
    if (go && !slow) {
      const x = Math.min(Math.max((now - go) / 2500, 0), 1);
      u.p.value = x * x * (3 - 2 * x);
      if (x === 1) {
        end();
        return;
      }
    }
    R.render(scene, cam);
  })(0);
} catch (e) {
  R = null;
  box.style.background = `url(${src.d}) center/cover`;
  box.classList.add('ready');
}

/* =========================================================
   2. MOCK DATA: 24 ROYAL SAREES (Demo Showcase)
   ========================================================= */
const SAREES = [
  {
    id: 1,
    name: 'Kanchipuram Brocade Silk',
    category: 'Kanchipuram',
    price: 24500,
    colour: 'Crimson Maroon',
    colorHex: '#6b1823',
    fabric: 'Pure Mulberry Kanchipuram Silk with Korvai Zari',
    description: 'Handwoven crimson maroon bridal Kanchipuram featuring temple-inspired antique gold zari borders and rich floral buttis.',
    stock: 4,
    rating: 4.9,
    reviews: 58,
    isNewArrival: true,
    isBestSeller: true,
    image: 'images/saree-kanchipuram.jpg',
    cropSides: true,
    hue: 0
  },
  {
    id: 2,
    name: 'Royal Banarasi Zari Silk',
    category: 'Banarasi',
    price: 28900,
    colour: 'Antique Gold',
    colorHex: '#b98b32',
    fabric: 'Katan Banarasi Silk with Kadhua Gold Brocade',
    description: 'Lustrous mustard gold Banarasi Katan silk woven with intricate Mughal floral jaal and a grand ceremonial pallu.',
    stock: 3,
    rating: 5.0,
    reviews: 100,
    isNewArrival: true,
    isBestSeller: true,
    image: 'images/saree-banarasi.jpg',
    cropSides: false,
    hue: 0
  },
  {
    id: 3,
    name: 'Heritage Handloom Tussar',
    category: 'Tussar',
    price: 19200,
    colour: 'Peacock Teal',
    colorHex: '#155c6e',
    fabric: 'Pure Bhagalpuri Handspun Tussar Silk',
    description: 'Deep peacock teal Tussar silk with subtle woven gold motifs and an artisanal temple-weave pallu.',
    stock: 6,
    rating: 4.8,
    reviews: 50,
    isNewArrival: true,
    isBestSeller: false,
    image: 'images/saree-tussar.jpg',
    cropSides: false,
    hue: 0
  },
  {
    id: 4,
    name: 'Vintage Gadwal Silk',
    category: 'Gadwal',
    price: 21500,
    colour: 'Emerald Green',
    colorHex: '#165a39',
    fabric: 'Pure Gadwal Silk with Kuttu Zari Border',
    description: 'Classic emerald forest green Gadwal drape joined seamlessly with a rani pink and gold zari kuttu border.',
    stock: 5,
    rating: 4.8,
    reviews: 30,
    isNewArrival: true,
    isBestSeller: true,
    image: 'images/saree-gadwal.jpg',
    cropSides: false,
    hue: 0
  },
  {
    id: 5,
    name: 'Ivory Temple Cotton Silk',
    category: 'Handloom Cotton Silk',
    price: 9850,
    colour: 'Ivory Cream',
    colorHex: '#e7dac0',
    fabric: 'Fine Mercery Cotton & Mulberry Silk Blend',
    description: 'Airy ivory cream handloom cotton silk accented with warm terracotta and antique gold zari borders.',
    stock: 9,
    rating: 4.7,
    reviews: 42,
    isNewArrival: true,
    isBestSeller: false,
    image: 'images/saree-cotton-silk.jpg',
    cropSides: false,
    hue: 0
  },
  {
    id: 6,
    name: 'Sindoor Temple Kanchipuram',
    category: 'Kanchipuram',
    price: 31200,
    colour: 'Crimson Maroon',
    colorHex: '#6b1823',
    fabric: 'Three-Ply Mulberry Silk with Silver-Core Zari',
    description: 'Regal temple-border Kanchipuram featuring mythological peacock medallions and dense zari pallu.',
    stock: 2,
    rating: 4.9,
    reviews: 74,
    isNewArrival: false,
    isBestSeller: true,
    image: 'images/saree-base.jpg',
    cropSides: false,
    hue: 0
  },
  {
    id: 7,
    name: 'Rani Bridal Kanchipuram',
    category: 'Kanchipuram',
    price: 27400,
    colour: 'Rani Pink',
    colorHex: '#a5255b',
    fabric: 'Pure Kanchipuram Silk with Rudraksha Border',
    description: 'Vibrant rani magenta silk adorned with delicate gold chakram buttis and traditional korvai craftsmanship.',
    stock: 4,
    rating: 4.9,
    reviews: 63,
    isNewArrival: true,
    isBestSeller: false,
    image: 'images/saree-kanchipuram.jpg',
    cropSides: true,
    hue: -24
  },
  {
    id: 8,
    name: 'Indigo Royal Kanchipuram',
    category: 'Kanchipuram',
    price: 23800,
    colour: 'Royal Indigo',
    colorHex: '#24356b',
    fabric: 'Pure Mulberry Silk with Gold ZariChecks',
    description: 'Deep midnight indigo Kanchipuram woven with fine gold checks and a contrasting antique zari border.',
    stock: 5,
    rating: 4.7,
    reviews: 39,
    isNewArrival: false,
    isBestSeller: false,
    image: 'images/saree-base.jpg',
    cropSides: false,
    hue: 225
  },
  {
    id: 9,
    name: 'Plum Wine Bridal Kanchipuram',
    category: 'Kanchipuram',
    price: 29500,
    colour: 'Plum Wine',
    colorHex: '#5a1e43',
    fabric: 'Heavy Bridal Kanchipuram Silk',
    description: 'Rich plum wine heirloom silk with intricate yali motifs along the border and hand-knotted tassels.',
    stock: 3,
    rating: 4.8,
    reviews: 47,
    isNewArrival: false,
    isBestSeller: true,
    image: 'images/saree-base.jpg',
    cropSides: false,
    hue: 305
  },
  {
    id: 10,
    name: 'Kashi Jangla Banarasi',
    category: 'Banarasi',
    price: 32500,
    colour: 'Crimson Maroon',
    colorHex: '#6b1823',
    fabric: 'Pure Katan Silk with Jangla Gold Weave',
    description: 'Celebrated Varanasi jangla vine pattern woven across deep maroon silk for grand wedding evenings.',
    stock: 2,
    rating: 5.0,
    reviews: 84,
    isNewArrival: false,
    isBestSeller: true,
    image: 'images/saree-banarasi.jpg',
    cropSides: false,
    hue: -38
  },
  {
    id: 11,
    name: 'Chandni Meenakari Banarasi',
    category: 'Banarasi',
    price: 26200,
    colour: 'Rani Pink',
    colorHex: '#a5255b',
    fabric: 'Banarasi Katan Silk with Meenakari Resham',
    description: 'Rose-pink Banarasi drape highlighted with delicate meenakari floral accents and antique zari border.',
    stock: 5,
    rating: 4.8,
    reviews: 51,
    isNewArrival: false,
    isBestSeller: false,
    image: 'images/saree-banarasi.jpg',
    cropSides: false,
    hue: 295
  },
  {
    id: 12,
    name: 'Neelambari Banarasi Brocade',
    category: 'Banarasi',
    price: 25400,
    colour: 'Royal Indigo',
    colorHex: '#24356b',
    fabric: 'Pure Banarasi Silk with Shikargah Motifs',
    description: 'Royal indigo brocade weave featuring fine heritage motifs and a luminous gold-woven pallu.',
    stock: 4,
    rating: 4.7,
    reviews: 28,
    isNewArrival: false,
    isBestSeller: false,
    image: 'images/saree-banarasi.jpg',
    cropSides: false,
    hue: 185
  },
  {
    id: 13,
    name: 'Champagne Zari Banarasi',
    category: 'Banarasi',
    price: 22900,
    colour: 'Ivory Cream',
    colorHex: '#e7dac0',
    fabric: 'Soft Organza-Katan Banarasi Blend',
    description: 'Luminous champagne-ivory Banarasi saree with whisper-light gold floral vines for daytime festivities.',
    stock: 6,
    rating: 4.8,
    reviews: 36,
    isNewArrival: false,
    isBestSeller: false,
    image: 'images/saree-cotton-silk.jpg',
    cropSides: false,
    hue: 12
  },
  {
    id: 14,
    name: 'Sonali Zari Tussar',
    category: 'Tussar',
    price: 17800,
    colour: 'Antique Gold',
    colorHex: '#b98b32',
    fabric: 'Raw Ghicha & Tussar Handloom Silk',
    description: 'Naturally golden raw Tussar silk featuring organic slub texture and handwoven geometric temple borders.',
    stock: 7,
    rating: 4.7,
    reviews: 33,
    isNewArrival: false,
    isBestSeller: false,
    image: 'images/saree-tussar.jpg',
    cropSides: false,
    hue: 195
  },
  {
    id: 15,
    name: 'Aranya Emerald Tussar',
    category: 'Tussar',
    price: 18400,
    colour: 'Emerald Green',
    colorHex: '#165a39',
    fabric: 'Pure Tussar Silk with Kantha-Inspired Border',
    description: 'Forest-emerald Tussar silk with subtle handwoven gold stripes and an earthy heritage finish.',
    stock: 5,
    rating: 4.6,
    reviews: 22,
    isNewArrival: false,
    isBestSeller: false,
    image: 'images/saree-tussar.jpg',
    cropSides: false,
    hue: -45
  },
  {
    id: 16,
    name: 'Jamuni Festive Tussar',
    category: 'Tussar',
    price: 19900,
    colour: 'Plum Wine',
    colorHex: '#5a1e43',
    fabric: 'Handspun Tussar Silk with Zari Pallu',
    description: 'Rich jamun-plum Tussar silk crafted with fine gold coin buttis and a lustrous hand-beaten zari pallu.',
    stock: 4,
    rating: 4.8,
    reviews: 29,
    isNewArrival: false,
    isBestSeller: false,
    image: 'images/saree-tussar.jpg',
    cropSides: false,
    hue: 95
  },
  {
    id: 17,
    name: 'Nizam Kuttu Gadwal',
    category: 'Gadwal',
    price: 20500,
    colour: 'Crimson Maroon',
    colorHex: '#6b1823',
    fabric: 'Pure Gadwal Silk with Interlocked Zari',
    description: 'Heritage Gadwal saree in deep maroon with traditional interlocked temple border and coin motifs.',
    stock: 5,
    rating: 4.8,
    reviews: 44,
    isNewArrival: false,
    isBestSeller: false,
    image: 'images/saree-gadwal.jpg',
    cropSides: false,
    hue: 205
  },
  {
    id: 18,
    name: 'Mayuri Teal Gadwal',
    category: 'Gadwal',
    price: 19600,
    colour: 'Peacock Teal',
    colorHex: '#155c6e',
    fabric: 'Featherlight Gadwal Mulberry Silk',
    description: 'Peacock-teal Gadwal silk with a contrast gold-laced border, effortless to drape from dawn to dusk.',
    stock: 6,
    rating: 4.7,
    reviews: 31,
    isNewArrival: false,
    isBestSeller: false,
    image: 'images/saree-gadwal.jpg',
    cropSides: false,
    hue: 48
  },
  {
    id: 19,
    name: 'Swarna Gadwal Heirloom',
    category: 'Gadwal',
    price: 22400,
    colour: 'Antique Gold',
    colorHex: '#b98b32',
    fabric: 'Pure Gadwal Silk with Rich Zari Pallu',
    description: 'Sunlit antique gold Gadwal weave finished with fine rudraksha borders and classic diamond checks.',
    stock: 3,
    rating: 4.9,
    reviews: 37,
    isNewArrival: false,
    isBestSeller: false,
    image: 'images/saree-banarasi.jpg',
    cropSides: false,
    hue: 12
  },
  {
    id: 20,
    name: 'Gulab Kuttu Gadwal',
    category: 'Gadwal',
    price: 20800,
    colour: 'Rani Pink',
    colorHex: '#a5255b',
    fabric: 'Pure Gadwal Silk with Temple Zari',
    description: 'Festive rani pink Gadwal saree adorned with delicate gold paisley buttis and a regal border.',
    stock: 4,
    rating: 4.8,
    reviews: 26,
    isNewArrival: false,
    isBestSeller: false,
    image: 'images/saree-gadwal.jpg',
    cropSides: false,
    hue: 175
  },
  {
    id: 21,
    name: 'Vana Emerald Cotton Silk',
    category: 'Handloom Cotton Silk',
    price: 11200,
    colour: 'Emerald Green',
    colorHex: '#165a39',
    fabric: 'Handloom Combed Cotton & Mulberry Silk',
    description: 'Breathable emerald green cotton silk with crisp zari selvedge, tailored for daytime celebrations.',
    stock: 8,
    rating: 4.7,
    reviews: 41,
    isNewArrival: false,
    isBestSeller: false,
    image: 'images/saree-cotton-silk.jpg',
    cropSides: false,
    hue: 110
  },
  {
    id: 22,
    name: 'Neela Zari Cotton Silk',
    category: 'Handloom Cotton Silk',
    price: 10600,
    colour: 'Royal Indigo',
    colorHex: '#24356b',
    fabric: 'Handloom Indigo-Dyed Cotton Silk',
    description: 'Deep indigo handloom cotton silk featuring woven golden pinstripes and a minimalist heritage pallu.',
    stock: 7,
    rating: 4.6,
    reviews: 24,
    isNewArrival: false,
    isBestSeller: false,
    image: 'images/saree-cotton-silk.jpg',
    cropSides: false,
    hue: 200
  },
  {
    id: 23,
    name: 'Kumkum Border Cotton Silk',
    category: 'Handloom Cotton Silk',
    price: 11900,
    colour: 'Crimson Maroon',
    colorHex: '#6b1823',
    fabric: 'Handloom Tissue-Zari Cotton Silk',
    description: 'Warm maroon handloom cotton silk woven with a subtle sheen and classic temple-step border.',
    stock: 6,
    rating: 4.8,
    reviews: 35,
    isNewArrival: false,
    isBestSeller: false,
    image: 'images/saree-cotton-silk.jpg',
    cropSides: false,
    hue: -25
  },
  {
    id: 24,
    name: 'Kesar Sunlit Cotton Silk',
    category: 'Handloom Cotton Silk',
    price: 12400,
    colour: 'Antique Gold',
    colorHex: '#b98b32',
    fabric: 'Fine Handloom Cotton & Tussar Silk Blend',
    description: 'Warm saffron-gold cotton silk drape with delicate woven checks and hand-twisted tassels.',
    stock: 5,
    rating: 4.7,
    reviews: 19,
    isNewArrival: false,
    isBestSeller: false,
    image: 'images/saree-cotton-silk.jpg',
    cropSides: false,
    hue: 24
  }
];

const CATEGORIES = [
  {
    key: 'Kanchipuram',
    title: 'Kanchipuram Silk',
    subtitle: 'Traditional rich red & gold zari',
    image: 'images/saree-kanchipuram.jpg'
  },
  {
    key: 'Banarasi',
    title: 'Banarasi Heritage',
    subtitle: 'Intricate brocade & craftsmanship',
    image: 'images/saree-banarasi.jpg'
  },
  {
    key: 'Tussar',
    title: 'Handloom Tussar',
    subtitle: 'Wild golden silk & temple weaves',
    image: 'images/saree-tussar.jpg'
  },
  {
    key: 'Gadwal',
    title: 'Vintage Gadwal',
    subtitle: 'Contrasting kuttu borders & grace',
    image: 'images/saree-gadwal.jpg'
  },
  {
    key: 'Handloom Cotton Silk',
    title: 'Handloom Cotton Silk',
    subtitle: 'Earthy breathable heritage weaves',
    image: 'images/saree-cotton-silk.jpg'
  }
];

/* =========================================================
   3. STATE & PERSISTENCE (Local Demo Storage Only)
   ========================================================= */
const STORAGE_KEY = 'padmasree_demo_state_v1';

const DEFAULT_ORDERS = [
  {
    id: 'PS-2026-1001',
    date: '18 Dec 2026',
    customer: 'Ananya Rao',
    address: '24 Boat Club Road, Chennai 600028',
    payment: 'UPI (Mock)',
    total: 24500,
    status: 'Delivered (Demo)',
    items: [{ id: 1, name: 'Kanchipuram Brocade Silk', qty: 1, price: 24500 }]
  }
];

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        cart: parsed.cart || {},
        wishlist: Array.isArray(parsed.wishlist) ? parsed.wishlist : [2, 4],
        user: parsed.user || null,
        orders: Array.isArray(parsed.orders) && parsed.orders.length ? parsed.orders : DEFAULT_ORDERS
      };
    }
  } catch (e) {}
  return {
    cart: {},
    wishlist: [2, 4],
    user: null,
    orders: DEFAULT_ORDERS
  };
}

const state = loadState();
const filters = {
  search: '',
  category: 'All',
  color: 'All',
  price: 'All',
  sort: 'featured',
  tag: 'all'
};

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {}
}

/* =========================================================
   4. HELPERS & TOAST
   ========================================================= */
const $ = id => document.getElementById(id);
const rs = n => '₹' + Number(n).toLocaleString('en-IN');

let toastTimer;
function toast(msg) {
  const el = $('note');
  el.textContent = msg;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    el.textContent = '';
  }, 2600);
}

function getSaree(id) {
  return SAREES.find(s => s.id === Number(id));
}

function cartCount() {
  return Object.values(state.cart).reduce((sum, n) => sum + n, 0);
}

function cartTotal() {
  return Object.entries(state.cart).reduce((sum, [id, qty]) => {
    const s = getSaree(id);
    return sum + (s ? s.price * qty : 0);
  }, 0);
}

function updateCounters() {
  const c = cartCount();
  const w = state.wishlist.length;
  $('cart-count').textContent = c;
  $('hero-cart-count').textContent = c;
  $('floating-bag-count').textContent = c;
  $('wishlist-count').textContent = w;
  $('hero-wishlist-count').textContent = w;
  $('drawer-wishlist-count').textContent = w;
}

function renderStars(rating) {
  const full = Math.round(rating);
  return '★'.repeat(full) + '☆'.repeat(Math.max(0, 5 - full));
}

function sareeCardHTML(s) {
  const wished = state.wishlist.includes(s.id);
  const badge = s.isNewArrival ? 'New Arrival' : s.isBestSeller ? 'Best Seller' : s.category;
  const imgClass = s.cropSides ? 'crop-sides' : '';
  const filterStyle = s.hue ? `style="filter: hue-rotate(${s.hue}deg) saturate(1.06)"` : '';

  return `
    <article class="saree-card" data-id="${s.id}">
      <div class="card-media" data-open-product="${s.id}">
        <img src="${s.image}" alt="${s.name}" class="${imgClass}" ${filterStyle} loading="lazy">
        <span class="card-badge">${badge}</span>
        <button type="button" class="wish-btn ${wished ? 'active' : ''}" data-toggle-wish="${s.id}" aria-label="${wished ? 'Remove from wishlist' : 'Add to wishlist'}">
          <svg viewBox="0 0 24 24" fill="${wished ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.8"><path d="M12 20.5s-7.5-4.7-9.5-9A5.4 5.4 0 0 1 12 6.4a5.4 5.4 0 0 1 9.5 5.1c-2 4.3-9.5 9-9.5 9Z"/></svg>
        </button>
      </div>
      <div class="card-body">
        <div class="card-weave">${s.category} &bull; ${s.colour}</div>
        <h3 class="card-title" data-open-product="${s.id}">${s.name}</h3>
        <div class="card-price-row">
          <span class="card-price">${rs(s.price)}</span>
          <span class="demo-tag">Demo price</span>
        </div>
        <div class="card-footer">
          <div class="rating-wrap" title="Demo rating">
            <span class="stars">${renderStars(s.rating)}</span>
            <span>(${s.reviews}) Demo</span>
          </div>
          <button type="button" class="pill-btn sm" data-open-product="${s.id}">EXPLORE</button>
        </div>
      </div>
    </article>
  `;
}

/* =========================================================
   5. RENDER SECTIONS & CATALOG
   ========================================================= */
function renderFeaturedSections() {
  const newArrivals = SAREES.filter(s => s.isNewArrival).slice(0, 4);
  $('new-arrivals-grid').innerHTML = newArrivals.map(sareeCardHTML).join('');

  const bestSellers = SAREES.filter(s => s.isBestSeller).slice(0, 4);
  $('best-sellers-grid').innerHTML = bestSellers.map(sareeCardHTML).join('');

  $('categories-grid').innerHTML = CATEGORIES.map(cat => `
    <div class="cat-card" role="button" tabindex="0" data-filter-cat="${cat.key}">
      <img class="cat-arch-img" src="${cat.image}" alt="${cat.title}">
      <h3>${cat.title}</h3>
      <p>${cat.subtitle}</p>
      <span class="pill-btn outline sm">VIEW SAREES &rarr;</span>
    </div>
  `).join('');

  // Populate unique colours for swatches & dropdown
  const colorsMap = new Map();
  SAREES.forEach(s => {
    if (!colorsMap.has(s.colour)) {
      colorsMap.set(s.colour, { hex: s.colorHex, count: 0 });
    }
    colorsMap.get(s.colour).count++;
  });

  const colorSelect = $('filter-color');
  colorsMap.forEach((info, name) => {
    const opt = document.createElement('option');
    opt.value = name;
    opt.textContent = `${name} (${info.count})`;
    colorSelect.appendChild(opt);
  });

  renderColorSwatches(colorsMap);
}

function renderColorSwatches(colorsMap) {
  const entries = Array.from(colorsMap.entries());
  $('color-swatches').innerHTML =
    `<button type="button" class="color-pill ${filters.color === 'All' ? 'active' : ''}" data-filter-color="All">
      <span class="swatch-dot" style="background: conic-gradient(#6b1823, #b98b32, #155c6e, #165a39, #a5255b, #24356b);"></span>
      <span>All Colours (${SAREES.length})</span>
    </button>` +
    entries.map(([name, info]) => `
      <button type="button" class="color-pill ${filters.color === name ? 'active' : ''}" data-filter-color="${name}">
        <span class="swatch-dot" style="background: ${info.hex};"></span>
        <span>${name} (${info.count})</span>
      </button>
    `).join('');
}

function renderCatalog() {
  const q = filters.search.trim().toLowerCase();
  let list = SAREES.filter(s => {
    if (filters.category !== 'All' && s.category !== filters.category) return false;
    if (filters.color !== 'All' && s.colour !== filters.color) return false;
    if (filters.price === 'under15' && s.price >= 15000) return false;
    if (filters.price === '15to25' && (s.price < 15000 || s.price > 25000)) return false;
    if (filters.price === 'above25' && s.price <= 25000) return false;
    if (filters.tag === 'new' && !s.isNewArrival) return false;
    if (filters.tag === 'best' && !s.isBestSeller) return false;
    if (filters.tag === 'instock' && s.stock <= 0) return false;
    if (q) {
      const hay = `${s.name} ${s.category} ${s.colour} ${s.fabric} ${s.description}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  if (filters.sort === 'price-asc') list.sort((a, b) => a.price - b.price);
  else if (filters.sort === 'price-desc') list.sort((a, b) => b.price - a.price);
  else if (filters.sort === 'rating-desc') list.sort((a, b) => b.rating - a.rating || b.reviews - a.reviews);
  else if (filters.sort === 'newest') list.sort((a, b) => Number(b.isNewArrival) - Number(a.isNewArrival) || a.id - b.id);

  $('results-count').textContent = `Showing ${list.length} of ${SAREES.length} sarees`;

  if (!list.length) {
    $('catalog-grid').innerHTML = `
      <div class="empty-state">
        <h3>No matching sarees found</h3>
        <p>Try clearing a filter or searching for another weave such as Kanchipuram or Banarasi.</p>
        <button type="button" class="pill-btn outline" onclick="resetAllFilters()">Reset All Filters</button>
      </div>
    `;
    return;
  }

  $('catalog-grid').innerHTML = list.map(sareeCardHTML).join('');
}

function syncFilterControls() {
  $('search-input').value = filters.search;
  $('filter-category').value = filters.category;
  $('filter-color').value = filters.color;
  $('filter-price').value = filters.price;
  $('sort-select').value = filters.sort;

  document.querySelectorAll('#quick-tags .tag-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.tag === filters.tag);
  });

  document.querySelectorAll('#color-swatches .color-pill').forEach(pill => {
    pill.classList.toggle('active', pill.dataset.filterColor === filters.color);
  });
}

function resetAllFilters() {
  filters.search = '';
  filters.category = 'All';
  filters.color = 'All';
  filters.price = 'All';
  filters.sort = 'featured';
  filters.tag = 'all';
  syncFilterControls();
  renderCatalog();
}

function applyCategoryAndScroll(cat) {
  filters.category = cat;
  filters.tag = 'all';
  syncFilterControls();
  renderCatalog();
  $('catalog').scrollIntoView({ behavior: 'smooth' });
}

function applyColorAndScroll(color) {
  filters.color = color;
  syncFilterControls();
  renderCatalog();
  $('catalog').scrollIntoView({ behavior: 'smooth' });
}

/* =========================================================
   6. DIALOGS / PAGES: Product, Wishlist, Cart, Checkout, Account
   ========================================================= */
const dialog = $('app-dialog');

function showDialog(title, bodyHTML) {
  dialog.innerHTML = `
    <div class="dialog-shell">
      <div class="dialog-head">
        <h3 id="dialog-title">${title}</h3>
        <button type="button" class="close-btn" id="dialog-close" aria-label="Close dialog">&times;</button>
      </div>
      <div class="dialog-body">${bodyHTML}</div>
    </div>
  `;
  $('dialog-close').onclick = () => dialog.close();
  if (!dialog.open) dialog.showModal();
}

dialog.addEventListener('click', e => {
  if (e.target === dialog) dialog.close();
});

function openProduct(id) {
  const s = getSaree(id);
  if (!s) return;
  const wished = state.wishlist.includes(s.id);
  const imgClass = s.cropSides ? 'crop-sides' : '';
  const filterStyle = s.hue ? `style="filter: hue-rotate(${s.hue}deg) saturate(1.06)"` : '';

  showDialog(s.name, `
    <div class="detail-layout">
      <div class="detail-img-wrap">
        <img src="${s.image}" alt="${s.name}" class="${imgClass}" ${filterStyle}>
      </div>
      <div>
        <div class="card-weave">${s.category} &bull; ${s.colour}</div>
        <div class="card-price-row" style="margin-top:6px;">
          <span class="card-price" style="font-size:22px;">${rs(s.price)}</span>
          <span class="demo-tag">Demo price</span>
        </div>
        <div class="rating-wrap" style="margin-bottom:10px;">
          <span class="stars">${renderStars(s.rating)}</span>
          <span>${s.rating} (${s.reviews} Demo reviews)</span>
        </div>
        <p style="margin:0 0 10px;font-size:18px;">${s.description}</p>
        <ul class="detail-specs">
          <li><span>Fabric</span><strong>${s.fabric}</strong></li>
          <li><span>Colour</span><strong>${s.colour}</strong></li>
          <li><span>Length</span><strong>5.5 m + 0.8 m blouse piece</strong></li>
          <li><span>Availability</span><strong>${s.stock > 0 ? `In Stock (${s.stock} demo pieces)` : 'Out of Stock'}</strong></li>
        </ul>
        <div class="detail-actions">
          <button type="button" class="pill-btn" onclick="addToCart(${s.id})">Add to Bag</button>
          <button type="button" class="pill-btn outline" onclick="toggleWishlist(${s.id}, true)">
            ${wished ? 'Saved in Wishlist' : 'Save to Wishlist'}
          </button>
        </div>
      </div>
    </div>
  `);
}

function toggleWishlist(id, reopenProduct = false) {
  const idx = state.wishlist.indexOf(id);
  const s = getSaree(id);
  if (idx >= 0) {
    state.wishlist.splice(idx, 1);
    toast(`Removed ${s ? s.name : 'saree'} from wishlist`);
  } else {
    state.wishlist.push(id);
    toast(`Saved ${s ? s.name : 'saree'} to wishlist`);
  }
  saveState();
  updateCounters();
  renderFeaturedSections();
  renderCatalog();
  if (reopenProduct) openProduct(id);
}

function addToCart(id, openBag = true) {
  const s = getSaree(id);
  if (!s) return;
  const current = state.cart[id] || 0;
  if (current >= s.stock) {
    toast(`Maximum demo stock (${s.stock}) reached for ${s.name}`);
    return;
  }
  state.cart[id] = current + 1;
  saveState();
  updateCounters();
  toast(`Added ${s.name} to bag`);
  if (openBag) openCart();
}

function updateCartQty(id, delta) {
  const s = getSaree(id);
  const next = (state.cart[id] || 0) + delta;
  if (next <= 0) {
    delete state.cart[id];
  } else if (s && next > s.stock) {
    toast(`Only ${s.stock} demo pieces available`);
    return;
  } else {
    state.cart[id] = next;
  }
  saveState();
  updateCounters();
  openCart();
}

function openWishlist() {
  const items = state.wishlist.map(getSaree).filter(Boolean);
  if (!items.length) {
    showDialog('Your Wishlist', `
      <p style="font-size:18px;">Your wishlist is empty. Tap the heart icon on any saree to save it here.</p>
      <button type="button" class="pill-btn" onclick="dialog.close(); document.getElementById('catalog').scrollIntoView({behavior:'smooth'})">Browse Sarees</button>
    `);
    return;
  }

  showDialog(`Your Wishlist (${items.length})`, items.map(s => `
    <div class="cart-item">
      <img src="${s.image}" alt="${s.name}">
      <div>
        <strong style="font-size:17px;">${s.name}</strong><br>
        <span style="color:var(--muted);">${s.category} &bull; ${rs(s.price)} (Demo)</span>
      </div>
      <div style="display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end;">
        <button type="button" class="pill-btn sm" onclick="addToCart(${s.id}, true)">Move to Bag</button>
        <button type="button" class="pill-btn outline sm" onclick="toggleWishlist(${s.id}); openWishlist()">Remove</button>
      </div>
    </div>
  `).join(''));
}

function openCart() {
  const entries = Object.entries(state.cart);
  if (!entries.length) {
    showDialog('Your Shopping Bag', `
      <p style="font-size:18px;">Your shopping bag is currently empty.</p>
      <button type="button" class="pill-btn" onclick="dialog.close(); document.getElementById('catalog').scrollIntoView({behavior:'smooth'})">Explore Collection</button>
    `);
    return;
  }

  const rows = entries.map(([id, qty]) => {
    const s = getSaree(id);
    if (!s) return '';
    return `
      <div class="cart-item">
        <img src="${s.image}" alt="${s.name}">
        <div>
          <strong style="font-size:17px;">${s.name}</strong><br>
          <span style="color:var(--muted);">${s.category} &bull; ${rs(s.price)} each</span>
        </div>
        <div class="qty-controls">
          <button type="button" class="qty-btn" aria-label="Decrease quantity" onclick="updateCartQty(${s.id}, -1)">&minus;</button>
          <strong>${qty}</strong>
          <button type="button" class="qty-btn" aria-label="Increase quantity" onclick="updateCartQty(${s.id}, 1)">+</button>
        </div>
      </div>
    `;
  }).join('');

  showDialog(`Your Shopping Bag (${cartCount()})`, `
    ${rows}
    <div style="display:flex;justify-content:space-between;align-items:center;margin-top:16px;font-size:20px;">
      <span>Demo Subtotal</span>
      <strong>${rs(cartTotal())}</strong>
    </div>
    <p style="margin:4px 0 14px;color:var(--muted);font-size:15px;">Complimentary heritage gift box included (demo). No real payment is taken.</p>
    <div style="display:flex;gap:10px;flex-wrap:wrap;">
      <button type="button" class="pill-btn" onclick="openCheckout()">Proceed to Checkout</button>
      <button type="button" class="pill-btn outline" onclick="dialog.close()">Continue Shopping</button>
    </div>
  `);
}

function openCheckout() {
  if (!cartCount()) {
    openCart();
    return;
  }
  const prefillName = state.user ? state.user.name : '';
  const prefillEmail = state.user ? state.user.email : '';

  showDialog('Demo Checkout', `
    <p style="margin-top:0;color:var(--muted);font-size:16px;">
      <strong>Demo Notice:</strong> Use made-up details. No real payment is processed and nothing is sent anywhere.
    </p>
    <form class="dialog-form" onsubmit="completeMockOrder(event)">
      <label>Full Name</label>
      <input id="chk-name" type="text" required placeholder="e.g. Ananya Rao" value="${prefillName}">
      <label>Email Address</label>
      <input id="chk-email" type="email" required placeholder="e.g. ananya@example.demo" value="${prefillEmail}">
      <label>Mobile Number (10 digits)</label>
      <input id="chk-phone" type="tel" required pattern="[0-9]{10}" inputmode="numeric" placeholder="9876543210" title="Enter 10 digits">
      <label>Delivery Address</label>
      <textarea id="chk-address" rows="2" required placeholder="House / Street, City, PIN Code"></textarea>
      <label>Payment Method (Mock)</label>
      <select id="chk-pay">
        <option value="UPI (Mock)">UPI (Mock)</option>
        <option value="Credit / Debit Card (Mock)">Credit / Debit Card (Mock)</option>
        <option value="Cash on Delivery (Mock)">Cash on Delivery (Mock)</option>
      </select>
      <div style="display:flex;justify-content:space-between;align-items:center;margin:10px 0 14px;font-size:19px;">
        <span>Order Total (Demo)</span>
        <strong>${rs(cartTotal())}</strong>
      </div>
      <button type="submit" class="pill-btn" style="width:100%;">Place Mock Order</button>
    </form>
  `);
}

function completeMockOrder(e) {
  e.preventDefault();
  const items = Object.entries(state.cart).map(([id, qty]) => {
    const s = getSaree(id);
    return { id: s.id, name: s.name, qty, price: s.price };
  });
  const total = cartTotal();
  const order = {
    id: 'PS-2026-' + Math.floor(1002 + Math.random() * 8990),
    date: new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }),
    customer: $('chk-name').value.trim(),
    address: $('chk-address').value.trim(),
    payment: $('chk-pay').value,
    total,
    status: 'Confirmed (Demo)',
    items
  };

  state.orders.unshift(order);
  if (!state.user) {
    state.user = {
      name: order.customer,
      email: $('chk-email').value.trim()
    };
  }
  state.cart = {};
  saveState();
  updateCounters();
  openOrderConfirmation(order);
}

function openOrderConfirmation(order) {
  showDialog('Order Confirmed (Demo)', `
    <div class="order-card">
      <div style="color:var(--maroon);font-weight:700;font-size:19px;">Thank you, ${order.customer}!</div>
      <p style="margin:6px 0;">Order ID: <strong>${order.id}</strong> &bull; ${order.date}</p>
      <p style="margin:6px 0;">Delivery to: ${order.address}</p>
      <p style="margin:6px 0;">Payment: ${order.payment} &bull; <strong>${rs(order.total)}</strong></p>
      <p style="margin:8px 0 0;color:var(--muted);font-size:15px;">Demo order only — no payment was taken and nothing was sent.</p>
    </div>
    <div style="margin:12px 0;">
      <strong>Items Ordered:</strong>
      ${order.items.map(it => `<div style="display:flex;justify-content:space-between;padding:4px 0;"><span>${it.name} &times; ${it.qty}</span><span>${rs(it.price * it.qty)}</span></div>`).join('')}
    </div>
    <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:14px;">
      <button type="button" class="pill-btn" onclick="openAccount()">View My Orders</button>
      <button type="button" class="pill-btn outline" onclick="dialog.close()">Continue Shopping</button>
    </div>
  `);
}

function openAccount() {
  if (!state.user) {
    showDialog('Patron Sign In (Demo)', `
      <p style="margin-top:0;color:var(--muted);font-size:16px;">Sign in locally to view your saved demo orders. Nothing is sent to any server.</p>
      <form class="dialog-form" onsubmit="signInDemo(event)">
        <label>Your Name</label>
        <input id="auth-name" type="text" required placeholder="e.g. Ananya Rao">
        <label>Email</label>
        <input id="auth-email" type="email" required placeholder="e.g. ananya@example.demo">
        <button type="submit" class="pill-btn" style="width:100%;margin-bottom:10px;">Sign In (Demo)</button>
      </form>
      <button type="button" class="pill-btn outline" style="width:100%;" onclick="quickGuestSignIn()">Continue as Demo Guest (Ananya Rao)</button>
    `);
    return;
  }

  const ordersHTML = state.orders.map(o => `
    <div class="order-card">
      <div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;">
        <strong>${o.id}</strong>
        <span class="demo-tag">${o.status}</span>
      </div>
      <div style="font-size:15px;color:var(--muted);margin:4px 0;">${o.date} &bull; ${o.payment}</div>
      ${o.items.map(it => `<div style="font-size:16px;">${it.name} &times; ${it.qty} — ${rs(it.price * it.qty)}</div>`).join('')}
      <div style="margin-top:6px;font-weight:700;">Total: ${rs(o.total)}</div>
    </div>
  `).join('');

  showDialog('My Account & Orders (Demo)', `
    <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;margin-bottom:16px;padding-bottom:12px;border-bottom:1px solid var(--gold-border);">
      <div>
        <strong style="font-size:19px;">${state.user.name}</strong><br>
        <span style="color:var(--muted);">${state.user.email}</span>
      </div>
      <button type="button" class="pill-btn outline sm" onclick="signOutDemo()">Sign Out</button>
    </div>
    <h4 style="margin:0 0 10px;font-family:'Cinzel',serif;color:var(--maroon);">My Demo Orders (${state.orders.length})</h4>
    ${ordersHTML}
  `);
}

function signInDemo(e) {
  e.preventDefault();
  state.user = {
    name: $('auth-name').value.trim(),
    email: $('auth-email').value.trim()
  };
  saveState();
  toast(`Signed in as ${state.user.name}`);
  openAccount();
}

function quickGuestSignIn() {
  state.user = { name: 'Ananya Rao', email: 'ananya@padmasreesilks.demo' };
  saveState();
  toast('Signed in as Demo Guest');
  openAccount();
}

function signOutDemo() {
  state.user = null;
  saveState();
  toast('Signed out');
  openAccount();
}

/* =========================================================
   7. NAVIGATION, STICKY HEADER & EVENT WIRING
   ========================================================= */
function toggleMobileDrawer(open) {
  const drawer = $('mobile-drawer');
  drawer.classList.toggle('open', open);
  drawer.setAttribute('aria-hidden', open ? 'false' : 'true');
}

function updateStickyHeader() {
  const firstScreen = $('first-screen');
  const header = $('sticky-header');
  if (!firstScreen || !header) return;
  const threshold = Math.max(220, firstScreen.offsetHeight * 0.65);
  header.classList.toggle('visible', window.scrollY > threshold);
}

window.addEventListener('scroll', updateStickyHeader, { passive: true });
window.addEventListener('resize', updateStickyHeader);

// First-screen hero buttons
$('hero-explore-btn').onclick = () => {
  $('new-arrivals').scrollIntoView({ behavior: 'smooth' });
};
$('hero-search-btn').onclick = () => {
  $('catalog').scrollIntoView({ behavior: 'smooth' });
  setTimeout(() => $('search-input').focus({ preventScroll: true }), 400);
};
$('hero-wishlist-btn').onclick = openWishlist;
$('hero-account-btn').onclick = openAccount;
$('hero-cart-btn').onclick = openCart;
$('hero-menu-btn').onclick = () => toggleMobileDrawer(true);

// Sticky header & drawer buttons
$('hdr-search').onclick = () => {
  $('catalog').scrollIntoView({ behavior: 'smooth' });
  setTimeout(() => $('search-input').focus({ preventScroll: true }), 350);
};
$('hdr-wishlist').onclick = openWishlist;
$('hdr-account').onclick = openAccount;
$('hdr-cart').onclick = openCart;
$('floating-bag').onclick = openCart;
$('hdr-menu').onclick = () => toggleMobileDrawer(true);
$('close-drawer').onclick = () => toggleMobileDrawer(false);
$('mobile-drawer').addEventListener('click', e => {
  if (e.target === $('mobile-drawer')) toggleMobileDrawer(false);
});
$('drawer-wishlist').onclick = () => {
  toggleMobileDrawer(false);
  openWishlist();
};
$('drawer-account').onclick = () => {
  toggleMobileDrawer(false);
  openAccount();
};
$('ftr-account').onclick = openAccount;
$('ftr-wishlist').onclick = openWishlist;
$('ftr-cart').onclick = openCart;

document.querySelectorAll('.mobile-nav-links a').forEach(a => {
  a.addEventListener('click', () => toggleMobileDrawer(false));
});

// Category dropdown & cards
document.addEventListener('click', e => {
  const openProd = e.target.closest('[data-open-product]');
  if (openProd && !e.target.closest('[data-toggle-wish]')) {
    openProduct(openProd.dataset.openProduct);
    return;
  }

  const wishBtn = e.target.closest('[data-toggle-wish]');
  if (wishBtn) {
    toggleWishlist(Number(wishBtn.dataset.toggleWish));
    return;
  }

  const catBtn = e.target.closest('[data-filter-cat]');
  if (catBtn) {
    applyCategoryAndScroll(catBtn.dataset.filterCat);
    return;
  }

  const colorBtn = e.target.closest('[data-filter-color]');
  if (colorBtn) {
    applyColorAndScroll(colorBtn.dataset.filterColor);
  }
});

// View all new arrivals button
$('btn-view-new').onclick = () => {
  filters.tag = 'new';
  filters.category = 'All';
  filters.color = 'All';
  syncFilterControls();
  renderCatalog();
  $('catalog').scrollIntoView({ behavior: 'smooth' });
};

// Catalog filter controls
$('search-input').addEventListener('input', e => {
  filters.search = e.target.value;
  renderCatalog();
});
$('filter-category').addEventListener('change', e => {
  filters.category = e.target.value;
  renderCatalog();
});
$('filter-color').addEventListener('change', e => {
  filters.color = e.target.value;
  syncFilterControls();
  renderCatalog();
});
$('filter-price').addEventListener('change', e => {
  filters.price = e.target.value;
  renderCatalog();
});
$('sort-select').addEventListener('change', e => {
  filters.sort = e.target.value;
  renderCatalog();
});

$('quick-tags').addEventListener('click', e => {
  const btn = e.target.closest('.tag-btn');
  if (!btn) return;
  filters.tag = btn.dataset.tag;
  syncFilterControls();
  renderCatalog();
});

$('reset-filters').onclick = resetAllFilters;

// Demo contact form
$('contact-form').addEventListener('submit', e => {
  e.preventDefault();
  const name = $('contact-name').value.trim();
  e.target.reset();
  toast(`Thank you, ${name}. Demo inquiry noted (nothing sent).`);
});

// Initial render
renderFeaturedSections();
renderCatalog();
updateCounters();
updateStickyHeader();
