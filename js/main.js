/* ============================================================
   ẨM THỰC HỘI AN — MAIN JAVASCRIPT
   Cart · Filter · Animations · Forms
   ============================================================ */

'use strict';

// ── PRODUCTS DATA ────────────────────────────────────────────
const PRODUCTS = [
  {
    id: 1, name: 'Cao Lầu Hội An', category: 'mon-kho',
    price: 85000, originalPrice: 100000,
    img: 'https://picsum.photos/seed/caolau1/400/300',
    desc: 'Đặc sản số 1 Hội An – sợi mì vàng óng làm từ nước giếng Bá Lễ, ăn kèm thịt xá xíu thơm ngon.',
    badge: 'Bán chạy', badgeType: 'badge-red'
  },
  {
    id: 2, name: 'Mì Quảng Tôm Thịt', category: 'mon-kho',
    price: 78000, originalPrice: null,
    img: 'https://picsum.photos/seed/miquang2/400/300',
    desc: 'Mì Quảng trứ danh xứ Quảng Nam với tôm tươi, thịt heo và nước dùng đậm đà.',
    badge: 'Hot', badgeType: 'badge-red'
  },
  {
    id: 3, name: 'Mì Quảng Gà', category: 'mon-kho',
    price: 72000, originalPrice: null,
    img: 'https://picsum.photos/seed/miquangg3/400/300',
    desc: 'Mì Quảng gà thịt mềm, nước dùng vàng ươm sóng sánh, rau sống tươi mát.',
    badge: null, badgeType: null
  },
  {
    id: 4, name: 'Cao Lầu Chay', category: 'mon-kho',
    price: 70000, originalPrice: null,
    img: 'https://picsum.photos/seed/caolaucay4/400/300',
    desc: 'Phiên bản Cao Lầu chay thanh đạm, phù hợp cho người ăn chay trường.',
    badge: 'Mới', badgeType: 'badge-green'
  },
  {
    id: 5, name: 'Hoành Thánh Chiên Giòn', category: 'an-vat',
    price: 58000, originalPrice: 72000,
    img: 'https://picsum.photos/seed/hoanhtatnh5/400/300',
    desc: 'Hoành thánh chiên giòn tan, nhân tôm thịt thơm ngon đặc trưng phố cổ Hội An.',
    badge: null, badgeType: null
  },
  {
    id: 6, name: 'Bánh Đập Hội An', category: 'an-vat',
    price: 52000, originalPrice: null,
    img: 'https://picsum.photos/seed/banhdap6/400/300',
    desc: 'Bánh đập giòn thơm ăn kèm mắm nêm đặc sản chuẩn vị người Hội An.',
    badge: null, badgeType: null
  },
  {
    id: 7, name: 'Bánh Mì Hội An Đóng Hộp', category: 'an-vat',
    price: 62000, originalPrice: null,
    img: 'https://picsum.photos/seed/banhmi7/400/300',
    desc: 'Bánh mì Hội An đóng hộp chân không, bảo quản 12 tháng – ăn là mê.',
    badge: 'Đặc biệt', badgeType: 'badge-gold'
  },
  {
    id: 8, name: 'Gia Vị Cao Lầu', category: 'gia-vi',
    price: 48000, originalPrice: null,
    img: 'https://picsum.photos/seed/giavicl8/400/300',
    desc: 'Gói gia vị Cao Lầu nguyên bản – bí quyết gia truyền, nấu tại nhà cũng ngon như phố cổ.',
    badge: null, badgeType: null
  },
  {
    id: 9, name: 'Gia Vị Mì Quảng', category: 'gia-vi',
    price: 45000, originalPrice: null,
    img: 'https://picsum.photos/seed/giavimq9/400/300',
    desc: 'Gói gia vị Mì Quảng chuẩn vị người bản địa – thơm ngon, tiện lợi.',
    badge: null, badgeType: null
  },
  {
    id: 10, name: 'Tương Đen Hội An', category: 'gia-vi',
    price: 38000, originalPrice: null,
    img: 'https://picsum.photos/seed/tuongden10/400/300',
    desc: 'Tương đen đặc sản Hội An – vị ngọt đậm, không thể thiếu khi ăn Cao Lầu.',
    badge: null, badgeType: null
  },
  {
    id: 11, name: 'Set Quà Tặng Cao Lầu', category: 'qua-tang',
    price: 250000, originalPrice: 300000,
    img: 'https://picsum.photos/seed/setqua11/400/300',
    desc: 'Hộp quà cao cấp: Cao Lầu + Gia vị + Hướng dẫn chế biến – quà tặng ý nghĩa.',
    badge: 'Quà tặng', badgeType: 'badge-gold'
  },
  {
    id: 12, name: 'Set 3 Đặc Sản Hội An', category: 'qua-tang',
    price: 350000, originalPrice: 420000,
    img: 'https://picsum.photos/seed/set3mon12/400/300',
    desc: 'Bộ 3 món: Cao Lầu + Mì Quảng + Hoành Thánh đóng hộp, tiết kiệm 17%.',
    badge: 'Tiết kiệm', badgeType: 'badge-dark'
  },
  {
    id: 13, name: 'Combo Gia Đình 4 Người', category: 'qua-tang',
    price: 480000, originalPrice: 560000,
    img: 'https://picsum.photos/seed/combogd13/400/300',
    desc: 'Combo đủ cho 4 người: 2 hộp Cao Lầu + 2 hộp Mì Quảng, tiết kiệm hơn mua lẻ.',
    badge: 'Combo', badgeType: 'badge-dark'
  },
  {
    id: 14, name: 'Hộp Quà Tết Hội An', category: 'qua-tang',
    price: 680000, originalPrice: 800000,
    img: 'https://picsum.photos/seed/hopquatet14/400/300',
    desc: 'Hộp quà Tết sang trọng: 5 loại đặc sản đóng hộp – tặng người thân, đối tác.',
    badge: 'Cao cấp', badgeType: 'badge-red'
  },
];

// ── NEWS DATA ────────────────────────────────────────────────
const NEWS = [
  {
    id: 1,
    title: 'Cao Lầu – Linh hồn ẩm thực Hội An qua bao thế kỷ',
    category: 'Đặc sản', date: '05/06/2026',
    img: 'https://picsum.photos/seed/news1hoian/800/500',
    excerpt: 'Cao Lầu không chỉ là một món ăn – đó là biểu tượng văn hóa của phố cổ Hội An. Với sợi mì vàng đặc trưng được làm từ nước giếng Bá Lễ và tro củi từ đảo Cù Lao Chàm, Cao Lầu mang hương vị không nơi nào có được.'
  },
  {
    id: 2,
    title: 'Bí quyết Mì Quảng chuẩn vị người Quảng Nam',
    category: 'Công thức', date: '01/06/2026',
    img: 'https://picsum.photos/seed/news2miquang/800/500',
    excerpt: 'Mì Quảng là niềm tự hào của người Quảng Nam. Sợi mì vàng từ gạo ngon, nước dùng sóng sánh với tôm tươi và xương heo ninh nhừ – tất cả tạo nên một bát mì khó quên. Khám phá bí quyết nấu chuẩn vị ngay tại nhà.'
  },
  {
    id: 3,
    title: 'Giao hàng toàn quốc – Mang hương vị Hội An đến cửa nhà bạn',
    category: 'Tin tức', date: '28/05/2026',
    img: 'https://picsum.photos/seed/news3delivery/800/500',
    excerpt: 'Từ nay khách hàng trên khắp 63 tỉnh thành đều có thể thưởng thức đặc sản Hội An ngay tại nhà. Chúng tôi cam kết giao hàng trong 2–5 ngày làm việc, đảm bảo hàng đến tay trong điều kiện tốt nhất.'
  },
  {
    id: 4,
    title: 'Top 5 đặc sản Hội An không thể bỏ lỡ khi đến phố cổ',
    category: 'Review', date: '20/05/2026',
    img: 'https://picsum.photos/seed/news4top5/800/500',
    excerpt: 'Nếu có dịp đến Hội An, đừng bỏ lỡ: Cao Lầu, Mì Quảng, Cơm Gà, Bánh Mì và Hoành Thánh. Mỗi món một câu chuyện, mỗi hương vị một ký ức không phai.'
  },
  {
    id: 5,
    title: 'Cách bảo quản đặc sản đóng hộp đúng cách để giữ trọn hương vị',
    category: 'Mẹo hay', date: '15/05/2026',
    img: 'https://picsum.photos/seed/news5baoquan/800/500',
    excerpt: 'Đặc sản đóng hộp cần được bảo quản đúng cách để duy trì hương vị và đảm bảo an toàn thực phẩm. Dưới đây là những mẹo hữu ích từ các chuyên gia ẩm thực Hội An.'
  },
  {
    id: 6,
    title: 'Hội An lọt top 10 điểm đến ẩm thực hàng đầu châu Á 2026',
    category: 'Tin tức', date: '10/05/2026',
    img: 'https://picsum.photos/seed/news6award/800/500',
    excerpt: 'Tổ chức du lịch ẩm thực thế giới vừa công bố danh sách 10 điểm đến ẩm thực hàng đầu châu Á năm 2026 – Hội An vinh dự góp mặt với điểm số ấn tượng.'
  },
];

// ── PROVINCES LIST ───────────────────────────────────────────
const PROVINCES = [
  'An Giang','Bà Rịa – Vũng Tàu','Bắc Giang','Bắc Kạn','Bạc Liêu',
  'Bắc Ninh','Bến Tre','Bình Định','Bình Dương','Bình Phước','Bình Thuận',
  'Cà Mau','Cần Thơ','Cao Bằng','Đà Nẵng','Đắk Lắk','Đắk Nông',
  'Điện Biên','Đồng Nai','Đồng Tháp','Gia Lai','Hà Giang','Hà Nam',
  'Hà Nội','Hà Tĩnh','Hải Dương','Hải Phòng','Hậu Giang','Hòa Bình',
  'Hồ Chí Minh','Hưng Yên','Khánh Hòa','Kiên Giang','Kon Tum','Lai Châu',
  'Lâm Đồng','Lạng Sơn','Lào Cai','Long An','Nam Định','Nghệ An',
  'Ninh Bình','Ninh Thuận','Phú Thọ','Phú Yên','Quảng Bình','Quảng Nam',
  'Quảng Ngãi','Quảng Ninh','Quảng Trị','Sóc Trăng','Sơn La','Tây Ninh',
  'Thái Bình','Thái Nguyên','Thanh Hóa','Thừa Thiên Huế','Tiền Giang',
  'Trà Vinh','Tuyên Quang','Vĩnh Long','Vĩnh Phúc','Yên Bái'
];

// ── CART STATE ───────────────────────────────────────────────
let cart = [];
try { cart = JSON.parse(localStorage.getItem('hoian_cart') || '[]'); } catch(_) { cart = []; }

function saveCart() {
  try { localStorage.setItem('hoian_cart', JSON.stringify(cart)); } catch(_) {}
}

function addToCart(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;
  const existing = cart.find(item => item.id === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ id: productId, qty: 1 });
  }
  saveCart();
  updateCartBadge();
  showToast(`Đã thêm "<strong>${product.name}</strong>" vào giỏ!`);
}

function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);
  saveCart();
  updateCartBadge();
  renderCartItems();
}

function updateQty(productId, delta) {
  const item = cart.find(i => i.id === productId);
  if (!item) return;
  item.qty = Math.max(1, item.qty + delta);
  saveCart();
  updateCartBadge();
  renderCartItems();
}

function getTotalItems() { return cart.reduce((s, i) => s + i.qty, 0); }

function getTotalPrice() {
  return cart.reduce((sum, item) => {
    const p = PRODUCTS.find(pr => pr.id === item.id);
    return sum + (p ? p.price * item.qty : 0);
  }, 0);
}

function formatPrice(num) { return num.toLocaleString('vi-VN') + 'đ'; }

// ── CART UI ──────────────────────────────────────────────────
function updateCartBadge() {
  const total = getTotalItems();
  document.querySelectorAll('.cart-badge').forEach(el => {
    el.textContent = total;
    el.classList.toggle('hidden', total === 0);
  });
}

function renderCartItems() {
  const container = document.querySelector('.cart-items');
  if (!container) return;

  if (cart.length === 0) {
    container.innerHTML = `
      <div class="cart-empty">
        <i class="fas fa-shopping-basket"></i>
        <div>
          <p style="font-weight:600;color:var(--dark);margin-bottom:6px">Giỏ hàng trống</p>
          <p style="font-size:.84rem">Hãy chọn đặc sản Hội An bạn yêu thích!</p>
        </div>
      </div>`;
    updateCartFooter();
    return;
  }

  container.innerHTML = cart.map(item => {
    const p = PRODUCTS.find(pr => pr.id === item.id);
    if (!p) return '';
    return `
      <div class="cart-item">
        <img class="cart-item-img" src="${p.img}" alt="${p.name}" loading="lazy">
        <div class="cart-item-info">
          <div class="cart-item-name">${p.name}</div>
          <div class="cart-item-price">${formatPrice(p.price)}</div>
          <div class="cart-item-qty">
            <button class="qty-btn" onclick="updateQty(${p.id},-1)" aria-label="Giảm">
              <i class="fas fa-minus"></i>
            </button>
            <span class="qty-num">${item.qty}</span>
            <button class="qty-btn" onclick="updateQty(${p.id},1)" aria-label="Tăng">
              <i class="fas fa-plus"></i>
            </button>
          </div>
        </div>
        <button class="cart-item-remove" onclick="removeFromCart(${p.id})" title="Xóa">
          <i class="fas fa-trash-alt"></i>
        </button>
      </div>`;
  }).join('');

  updateCartFooter();
}

function updateCartFooter() {
  const shippingEl = document.querySelector('.shipping-price');
  const totalEl    = document.querySelector('.cart-grand-total');
  if (!shippingEl || !totalEl) return;
  const total    = getTotalPrice();
  const shipping = total === 0 ? 0 : (total >= 300000 ? 0 : 35000);
  shippingEl.textContent = shipping === 0 ? 'Miễn phí 🎉' : formatPrice(shipping);
  totalEl.textContent    = formatPrice(total + shipping);
}

// ── CART SIDEBAR OPEN / CLOSE ─────────────────────────────────
function openCart() {
  document.querySelector('.cart-sidebar')?.classList.add('open');
  document.querySelector('.cart-overlay')?.classList.add('active');
  document.body.style.overflow = 'hidden';
  renderCartItems();
}

function closeCart() {
  document.querySelector('.cart-sidebar')?.classList.remove('open');
  document.querySelector('.cart-overlay')?.classList.remove('active');
  document.body.style.overflow = '';
}

// ── TOAST ────────────────────────────────────────────────────
function showToast(html) {
  let toast = document.querySelector('.toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.innerHTML = `<i class="fas fa-check-circle"></i> ${html}`;
  toast.classList.add('show');
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => toast.classList.remove('show'), 3200);
}

// ── RENDER: PRODUCT CARD ──────────────────────────────────────
function renderProductCard(p) {
  const discount = p.originalPrice
    ? Math.round((1 - p.price / p.originalPrice) * 100) : null;
  return `
    <div class="product-card animate-on-scroll" data-category="${p.category}">
      <div class="product-img-wrap">
        <a href="product-detail.html?id=${p.id}" style="display:block;height:100%">
          <img src="${p.img}" alt="${p.name}" loading="lazy">
        </a>
        ${p.badge ? `<div class="product-badge"><span class="badge ${p.badgeType}">${p.badge}</span></div>` : ''}
        ${discount ? `<div class="product-badge-2"><span class="badge badge-red">-${discount}%</span></div>` : ''}
        <button class="product-wishlist" onclick="toggleWishlist(this)" title="Yêu thích">
          <i class="far fa-heart"></i>
        </button>
      </div>
      <div class="product-info">
        <a href="product-detail.html?id=${p.id}" style="color:inherit;display:block">
          <h3 class="product-name">${p.name}</h3>
        </a>
        <p class="product-desc">${p.desc}</p>
        <div class="product-footer">
          <div class="product-price">
            <span class="price-current">${formatPrice(p.price)}</span>
            ${p.originalPrice ? `<span class="price-original">${formatPrice(p.originalPrice)}</span>` : ''}
          </div>
          <button class="add-cart-btn" onclick="handleAddToCart(this,${p.id})">
            <i class="fas fa-cart-plus"></i> Thêm
          </button>
        </div>
      </div>
    </div>`;
}

function handleAddToCart(btn, productId) {
  addToCart(productId);
  btn.classList.add('added');
  btn.innerHTML = '<i class="fas fa-check"></i> Đã thêm';
  setTimeout(() => {
    btn.classList.remove('added');
    btn.innerHTML = '<i class="fas fa-cart-plus"></i> Thêm';
  }, 2200);
}

function toggleWishlist(btn) {
  btn.classList.toggle('active');
  const icon = btn.querySelector('i');
  icon.className = btn.classList.contains('active') ? 'fas fa-heart' : 'far fa-heart';
}

// ── RENDER: NEWS CARD ─────────────────────────────────────────
function renderNewsCard(a) {
  return `
    <div class="news-card animate-on-scroll">
      <div class="news-img-wrap">
        <img src="${a.img}" alt="${a.title}" loading="lazy">
      </div>
      <div class="news-info">
        <div class="news-meta">
          <span class="category">${a.category}</span>
          <span><i class="far fa-calendar-alt"></i> ${a.date}</span>
        </div>
        <h3>${a.title}</h3>
        <p>${a.excerpt}</p>
        <a href="news.html" class="read-more">Đọc thêm <i class="fas fa-arrow-right"></i></a>
      </div>
    </div>`;
}

// ── SCROLL & HEADER ───────────────────────────────────────────
function initScrollEffects() {
  const header      = document.querySelector('.header');
  const scrollTopBtn = document.querySelector('.scroll-top');
  window.addEventListener('scroll', () => {
    header?.classList.toggle('scrolled', window.scrollY > 60);
    scrollTopBtn?.classList.toggle('visible', window.scrollY > 400);
  }, { passive: true });
  scrollTopBtn?.addEventListener('click', () =>
    window.scrollTo({ top: 0, behavior: 'smooth' })
  );
}

// ── INTERSECTION OBSERVER (scroll animations) ─────────────────
function initAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('visible'), i * 80);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });
  document.querySelectorAll('.animate-on-scroll').forEach(el => observer.observe(el));
}

// ── MOBILE NAV ────────────────────────────────────────────────
function initMobileNav() {
  const toggle   = document.querySelector('.menu-toggle');
  const mobileNav = document.querySelector('.mobile-nav');
  const overlay  = document.querySelector('.nav-overlay');
  const closeBtn = document.querySelector('.mobile-nav-close');

  const openNav  = () => { mobileNav?.classList.add('open'); overlay?.classList.add('active'); document.body.style.overflow = 'hidden'; };
  const closeNav = () => { mobileNav?.classList.remove('open'); overlay?.classList.remove('active'); document.body.style.overflow = ''; };

  toggle?.addEventListener('click', openNav);
  closeBtn?.addEventListener('click', closeNav);
  overlay?.addEventListener('click', closeNav);
}

// ── ACTIVE NAV ────────────────────────────────────────────────
function setActiveNav() {
  const page = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav a, .mobile-nav a').forEach(a => {
    const href = a.getAttribute('href') || '';
    a.classList.toggle('active',
      href === page || (page === '' && href === 'index.html')
    );
  });
}

// ── STAT COUNTER ANIMATION ────────────────────────────────────
function animateCounters() {
  document.querySelectorAll('[data-count]').forEach(el => {
    const target   = parseInt(el.dataset.count, 10);
    const suffix   = el.dataset.suffix || '';
    const duration = 1800;
    const step     = target / (duration / 16);
    let current    = 0;
    const timer    = setInterval(() => {
      current += step;
      if (current >= target) { current = target; clearInterval(timer); }
      el.textContent = Math.floor(current).toLocaleString('vi-VN') + suffix;
    }, 16);
  });
}

// ── HOME PAGE ─────────────────────────────────────────────────
function initHomePage() {
  const productsGrid = document.querySelector('.products-grid');
  if (productsGrid) {
    productsGrid.innerHTML = PRODUCTS.slice(0, 6).map(renderProductCard).join('');
  }
  const newsGrid = document.querySelector('.news-grid');
  if (newsGrid) {
    newsGrid.innerHTML = NEWS.slice(0, 3).map(renderNewsCard).join('');
  }
  // Counter animation when stats come into view
  const statsEl = document.querySelector('.hero-stats');
  if (statsEl) {
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { animateCounters(); obs.disconnect(); }
    }, { threshold: 0.5 });
    obs.observe(statsEl);
  }
}

// ── PRODUCTS PAGE ─────────────────────────────────────────────
let currentFilter = 'all';
let searchQuery   = '';

function filterProducts() {
  const filtered = PRODUCTS.filter(p => {
    const matchCat    = currentFilter === 'all' || p.category === currentFilter;
    const matchSearch = !searchQuery
      || p.name.toLowerCase().includes(searchQuery)
      || p.desc.toLowerCase().includes(searchQuery);
    return matchCat && matchSearch;
  });
  const grid  = document.querySelector('.products-full-grid');
  const count = document.querySelector('.products-count');
  if (count) count.textContent = `${filtered.length} sản phẩm`;
  if (!grid) return;
  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="no-products">
        <i class="fas fa-search"></i>
        <p>Không tìm thấy sản phẩm phù hợp.<br>
           <a href="#" onclick="clearSearch()" style="color:var(--gold-dark)">Xóa bộ lọc</a></p>
      </div>`;
  } else {
    grid.innerHTML = filtered.map(renderProductCard).join('');
    setTimeout(initAnimations, 80);
  }
}

function clearSearch() {
  searchQuery = '';
  currentFilter = 'all';
  document.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
  document.querySelector('.filter-tab[data-filter="all"]')?.classList.add('active');
  const inp = document.querySelector('.search-input');
  if (inp) inp.value = '';
  filterProducts();
}

function initProductsPage() {
  if (!document.querySelector('.products-full-grid')) return;
  filterProducts();
  document.querySelectorAll('.filter-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      currentFilter = tab.dataset.filter;
      filterProducts();
    });
  });
  const searchInput = document.querySelector('.search-input');
  if (searchInput) {
    searchInput.addEventListener('input', e => {
      searchQuery = e.target.value.toLowerCase().trim();
      filterProducts();
    });
  }
}

// ── NEWS PAGE ─────────────────────────────────────────────────
function initNewsPage() {
  const feat = NEWS[0];
  const featSection = document.querySelector('.news-featured');
  if (featSection && feat) {
    const img = featSection.querySelector('.news-featured-img img');
    if (img) { img.src = feat.img; img.alt = feat.title; }
    const catEl   = featSection.querySelector('.featured-category');
    const dateEl  = featSection.querySelector('.featured-date');
    const titleEl = featSection.querySelector('.featured-title');
    const exEl    = featSection.querySelector('.featured-excerpt');
    if (catEl)   catEl.textContent  = feat.category;
    if (dateEl)  dateEl.textContent = feat.date;
    if (titleEl) titleEl.textContent = feat.title;
    if (exEl)    exEl.textContent   = feat.excerpt;
  }
  const grid = document.querySelector('.news-full-grid');
  if (grid) {
    grid.innerHTML = NEWS.slice(1).map(renderNewsCard).join('');
    setTimeout(initAnimations, 80);
  }
}

// ── CHECKOUT MODAL ────────────────────────────────────────────
function buildProvinceOptions() {
  return PROVINCES.map(p => `<option value="${p}">${p}</option>`).join('');
}

function openCheckout() {
  if (cart.length === 0) { showToast('Giỏ hàng đang trống!'); return; }
  const modal = document.querySelector('.modal-overlay');
  if (!modal) return;
  const total    = getTotalPrice();
  const shipping = total >= 300000 ? 0 : 35000;
  const grandTotal = total + shipping;

  const summaryList = modal.querySelector('.order-summary-list');
  if (summaryList) {
    summaryList.innerHTML = cart.map(item => {
      const p = PRODUCTS.find(pr => pr.id === item.id);
      return p ? `<li>${p.name} x${item.qty} — ${formatPrice(p.price * item.qty)}</li>` : '';
    }).join('');
  }
  const shippingEl = modal.querySelector('.modal-shipping');
  const totalEl    = modal.querySelector('.order-total');
  if (shippingEl) shippingEl.textContent = shipping === 0 ? 'Miễn phí' : formatPrice(shipping);
  if (totalEl)    totalEl.textContent    = formatPrice(grandTotal);

  // Build provinces select
  const provSelect = modal.querySelector('#checkout-province');
  if (provSelect && !provSelect.dataset.built) {
    provSelect.innerHTML = '<option value="">— Chọn tỉnh/thành phố —</option>' + buildProvinceOptions();
    provSelect.dataset.built = '1';
  }

  modal.classList.add('active');
  closeCart();
}

function closeModal() {
  document.querySelector('.modal-overlay')?.classList.remove('active');
}

function confirmOrder(e) {
  e.preventDefault();
  const form = document.querySelector('.checkout-form');
  const btn  = form?.querySelector('.confirm-order-btn');
  if (btn) { btn.disabled = true; btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Đang xử lý...'; }
  setTimeout(() => {
    cart = [];
    saveCart();
    updateCartBadge();
    closeModal();
    showToast('🎉 Đặt hàng thành công! Chúng tôi sẽ liên hệ bạn sớm.');
    if (btn) { btn.disabled = false; btn.innerHTML = '<i class="fas fa-check-circle"></i> Xác nhận đặt hàng'; }
    form?.reset();
  }, 1600);
}

// ── CONTACT PAGE ──────────────────────────────────────────────
function initContactPage() {
  const form = document.querySelector('.contact-form');
  if (!form) return;
  form.addEventListener('submit', e => {
    e.preventDefault();
    const btn = form.querySelector('.form-submit');
    btn.disabled = true;
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Đang gửi...';
    setTimeout(() => {
      btn.disabled = false;
      btn.innerHTML = '<i class="fas fa-paper-plane"></i> Gửi tin nhắn';
      const msg = document.querySelector('.form-msg');
      if (msg) {
        msg.className = 'form-msg success';
        msg.innerHTML = '<i class="fas fa-check-circle"></i> Tin nhắn đã được gửi! Chúng tôi sẽ phản hồi trong 24 giờ.';
        setTimeout(() => { msg.className = 'form-msg'; }, 5500);
      }
      form.reset();
    }, 1600);
  });
}

// ── INIT ──────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  updateCartBadge();
  initScrollEffects();
  initMobileNav();
  setActiveNav();

  // Cart events
  document.querySelectorAll('.cart-btn').forEach(btn =>
    btn.addEventListener('click', openCart)
  );
  document.querySelector('.cart-overlay')?.addEventListener('click', closeCart);
  document.querySelector('.cart-close')?.addEventListener('click', closeCart);
  document.querySelector('.cart-checkout-btn')?.addEventListener('click', openCheckout);

  // Checkout modal events
  document.querySelector('.modal-overlay')?.addEventListener('click', e => {
    if (e.target === e.currentTarget) closeModal();
  });
  document.querySelector('.modal-close')?.addEventListener('click', closeModal);
  document.querySelector('.checkout-form')?.addEventListener('submit', confirmOrder);

  // Page-specific init
  const page = window.location.pathname.split('/').pop() || 'index.html';
  if (page === 'index.html' || page === '')   initHomePage();
  if (page === 'products.html')               initProductsPage();
  if (page === 'news.html')                   initNewsPage();
  if (page === 'contact.html')                initContactPage();

  // Scroll animations for static elements
  setTimeout(initAnimations, 200);
});
