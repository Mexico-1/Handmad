(function() {
  // ═══════ المتغيرات العامة ═══════
  let cart = [];
  let favs = [1, 2, 5, 7];
  let currentScreen = 'home';
  let prevScreen = 'home';
  let currentProduct = null;
  let detFaved = false;
  let toastTimer;

  // ═══════ تهيئة الأيقونات ═══════
  lucide.createIcons();

  // ═══════ دوال الإشعارات ═══════
  window.showToast = function(msg) {
    const t = document.getElementById('toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('show'), 2200);
  };

  // ═══════ دوال التنقل ═══════
  window.goTo = function(screen) {
    if (screen === currentScreen) return;
    prevScreen = currentScreen;
    currentScreen = screen;

    // إخفاء الشاشة الحالية
    document.querySelectorAll('.scr').forEach(el => {
      if (el.classList.contains('active')) {
        el.classList.remove('active');
        el.classList.add('exit-left');
        setTimeout(() => el.classList.remove('exit-left'), 450);
      }
    });

    // إظهار الشاشة المطلوبة
    const target = document.getElementById('scr-' + screen);
    if (target) {
      target.classList.add('active');
      target.scrollTop = 0;
    }

    // تحديث شريط التنقل السفلي
    const navMap = { home: 0, cats: 1, cart: 2, favs: 3, prof: 4 };
    document.querySelectorAll('.bni').forEach((btn, i) => {
      btn.classList.toggle('act', i === navMap[screen]);
    });

    document.getElementById('bottomNav').style.display = (screen === 'detail') ? 'none' : 'flex';

    // تحديث المحتوى الديناميكي
    if (screen === 'cart') renderCart();
    if (screen === 'favs') renderFavs();

    lucide.createIcons();
  };

  window.goBack = function() {
    if (prevScreen === 'detail') prevScreen = 'home';
    goTo(prevScreen);
  };

  // ═══════ دوال عرض المنتجات ═══════
  function productCard(p) {
    return `
      <div class="pc" onclick="openDetail(${p.id})">
        <img src="${p.img}" alt="${p.name}" loading="lazy"/>
        <div class="pb">
          <div class="pnm">${p.name}</div>
          <div class="pp">₹${p.price.toLocaleString()}</div>
          <div class="pv">${p.vendor}</div>
          <div class="prt">★ ${p.rating}</div>
        </div>
      </div>
    `;
  }

  function renderHome() {
    document.getElementById('trendingScroll').innerHTML = products.slice(0, 4).map(productCard).join('');
    document.getElementById('newScroll').innerHTML = products.slice(4).map(productCard).join('');
  }

  function renderCats() {
    // عرض التصنيفات
    document.getElementById('catGrid').innerHTML = categories.map(c => `
      <div class="cgi" onclick="showToast('تصفح ${c.name}')">
        <img src="${c.img}" alt="" loading="lazy"/>
        <div class="cgov"><span>${c.icon} ${c.name}</span></div>
      </div>
    `).join('');

    // عرض الحرفيين المميزين
    document.getElementById('featRow').innerHTML = featuredArtisans.map(v => `
      <div class="fcard" onclick="showToast('عرض ${v.name}')">
        <div style="width:100%;height:60px;background:var(--border);overflow:hidden">
          <img src="${v.img}" style="width:100%;height:100%;object-fit:cover" alt=""/>
        </div>
        <div class="fb">
          <div class="fn">${v.name}</div>
          <div class="fp">⭐ 4.8</div>
        </div>
      </div>
    `).join('');
  }

  // ═══════ دوال المفضلة ═══════
  function renderFavs() {
    const grid = document.getElementById('favsGrid');
    const favProducts = products.filter(p => favs.includes(p.id));

    if (!favProducts.length) {
      grid.innerHTML = `
        <div style="grid-column:1/-1;text-align:center;padding:3rem 0;color:var(--text2)">
          <p style="font-size:2rem;margin-bottom:.5rem">💔</p>
          <p>لا توجد مفضلات بعد</p>
        </div>
      `;
      return;
    }

    grid.innerHTML = favProducts.map(p => `
      <div class="fcard" onclick="openDetail(${p.id})">
        <img src="${p.img}" alt="" loading="lazy"/>
        <div class="fheart" onclick="event.stopPropagation();removeFav(${p.id})">♥</div>
        <div class="fbody">
          <div class="fn">${p.name}</div>
          <div class="fp">₹${p.price.toLocaleString()}</div>
        </div>
      </div>
    `).join('');
  }

  window.removeFav = function(id) {
    favs = favs.filter(f => f !== id);
    renderFavs();
    showToast('تمت الإزالة من المفضلة');
  };

  // ═══════ دوال السلة ═══════
  function renderCart() {
    const container = document.getElementById('cartItems');
    const footer = document.getElementById('cartFoot');
    const count = document.getElementById('cartCount');
    const totalEl = document.getElementById('cartTotal');

    const totalQty = cart.reduce((sum, i) => sum + i.qty, 0);
    count.textContent = totalQty;

    if (!cart.length) {
      container.innerHTML = `
        <div class="empty">
          <p style="font-size:2.5rem;margin-bottom:.5rem;opacity:.3">🛒</p>
          <p>سلة التسوق فارغة</p>
        </div>
      `;
      footer.style.display = 'none';
      return;
    }

    footer.style.display = 'block';
    let total = 0;

    container.innerHTML = cart.map((item, idx) => {
      const p = products.find(pr => pr.id === item.id);
      if (!p) return '';
      total += p.price * item.qty;
      return `
        <div class="ci">
          <img src="${p.img}" alt="" onclick="openDetail(${p.id})" style="cursor:pointer"/>
          <div class="cinfo">
            <h4>${p.name}</h4>
            <div class="cp">₹${p.price.toLocaleString()}</div>
            <div class="cv">${p.vendor}</div>
            <div class="cq">
              <button onclick="changeQty(${idx},-1)">−</button>
              <span>${item.qty}</span>
              <button onclick="changeQty(${idx},1)">+</button>
            </div>
          </div>
          <button class="crm" onclick="removeCart(${idx})">✕</button>
        </div>
      `;
    }).join('');

    totalEl.textContent = '₹' + total.toLocaleString();
    lucide.createIcons();
  }

  window.changeQty = function(index, delta) {
    cart[index].qty += delta;
    if (cart[index].qty <= 0) cart.splice(index, 1);
    renderCart();
  };

  window.removeCart = function(index) {
    cart.splice(index, 1);
    renderCart();
    showToast('تمت إزالة العنصر');
  };

  // ═══════ دوال التفاصيل ═══════
  window.openDetail = function(id) {
    const p = products.find(pr => pr.id === id);
    if (!p) return;

    currentProduct = p;
    detFaved = favs.includes(p.id);

    document.getElementById('detImg').src = p.img;
    document.getElementById('detName').textContent = p.name;
    document.getElementById('detPrice').textContent = '₹' + p.price.toLocaleString();
    document.getElementById('detWas').textContent = '₹' + p.was.toLocaleString();
    document.getElementById('detDisc').textContent = Math.round((1 - p.price / p.was) * 100) + '% OFF';
    document.getElementById('detVendor').textContent = p.vendor;
    document.getElementById('detRating').textContent = p.rating;
    document.getElementById('detDesc').textContent = p.desc;
    document.getElementById('detVImg').src = 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=60&h=60&fit=crop';

    const favBtn = document.getElementById('detFav');
    favBtn.textContent = detFaved ? '♥' : '♡';
    favBtn.classList.toggle('liked', detFaved);

    goTo('detail');
    lucide.createIcons();
  };

  window.toggleDetFav = function() {
    detFaved = !detFaved;
    const btn = document.getElementById('detFav');
    btn.textContent = detFaved ? '♥' : '♡';
    btn.classList.toggle('liked', detFaved);

    if (detFaved && currentProduct) {
      if (!favs.includes(currentProduct.id)) favs.push(currentProduct.id);
      showToast('♥ أضيف إلى المفضلة');
    } else if (currentProduct) {
      favs = favs.filter(f => f !== currentProduct.id);
      showToast('تمت الإزالة من المفضلة');
    }
  };

  window.addToCartFromDetail = function() {
    if (!currentProduct) return;
    const existing = cart.find(c => c.id === currentProduct.id);
    if (existing) existing.qty++;
    else cart.push({ id: currentProduct.id, qty: 1 });
    showToast('🛒 أضيف إلى السلة!');
  };

  // ═══════ تفاعل التصنيفات في الشاشة الرئيسية ═══════
  document.getElementById('homeCats').addEventListener('click', function(e) {
    const cat = e.target.closest('.cti');
    if (!cat) return;
    document.querySelectorAll('#homeCats .cti').forEach(c => c.classList.remove('act'));
    cat.classList.add('act');
  });

  // ═══════ تهيئة الشاشات ═══════
  renderHome();
  renderCats();
  renderCart();
  renderFavs();

  // ═══════ المؤشر التفاعلي ═══════
  let mx = innerWidth / 2,
    my = innerHeight / 2,
    cx = mx,
    cy = my;
  const isMob = innerWidth <= 768;
  const dot = document.getElementById('cDot');
  const ring = document.getElementById('cRing');

  // إنشاء مسارات المؤشر
  const trails = [];
  for (let i = 0; i < 5; i++) {
    const tr = document.createElement('div');
    tr.className = 'cur-trail';
    tr.style.width = tr.style.height = (5 - i * 0.7) + 'px';
    document.body.appendChild(tr);
    trails.push({ el: tr, x: mx, y: my });
  }

  document.addEventListener('mousemove', function(e) {
    mx = e.clientX;
    my = e.clientY;
  });

  function animateCursor() {
    cx += (mx - cx) * 0.12;
    cy += (my - cy) * 0.06;

    if (!isMob) {
      dot.style.left = mx + 'px';
      dot.style.top = my + 'px';
      ring.style.left = cx + 'px';
      ring.style.top = cy + 'px';
    }

    trails.forEach((t, i) => {
      const speed = 0.14 - i * 0.025;
      t.x += (mx - t.x) * speed;
      t.y += (my - t.y) * speed;
      t.el.style.left = t.x + 'px';
      t.el.style.top = t.y + 'px';
      t.el.style.opacity = (0.25 - i * 0.045).toFixed(2);
    });

    requestAnimationFrame(animateCursor);
  }
  animateCursor();

  // ═══════ ردود فعل اللمس ═══════
  const touchRing = document.getElementById('touchRing');
  const touchDot = document.getElementById('touchDot');

  document.addEventListener('touchstart', function(e) {
    if (!isMob) return;
    const touch = e.touches[0];
    touchRing.style.left = touchDot.style.left = touch.clientX + 'px';
    touchRing.style.top = touchDot.style.top = touch.clientY + 'px';
    touchRing.classList.remove('active');
    touchDot.classList.remove('active');
    void touchRing.offsetWidth;
    touchRing.classList.add('active');
    touchDot.classList.add('active');
  }, { passive: true });

  // تكبير المؤشر عند المرور فوق العناصر القابلة للنقر
  document.querySelectorAll('a, button, .cti, .bni, .pc, .cgi, .fcard, .tag, .ri, .smi').forEach(el => {
    el.addEventListener('mouseenter', () => {
      dot.classList.add('h');
      ring.classList.add('h');
    });
    el.addEventListener('mouseleave', () => {
      dot.classList.remove('h');
      ring.classList.remove('h');
    });
  });

  // ═══════ تأثير الإمالة ثلاثي الأبعاد للهاتف ═══════
  const phone = document.getElementById('hp');
  const glow = document.getElementById('pglow');

  if (phone) {
    phone.addEventListener('mousemove', function(e) {
      const rect = phone.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      phone.style.transform = `rotateX(${(centerY - y) / centerY * 15}deg) rotateY(${(x - centerX) / centerX * 15}deg)`;
      glow.style.background = `radial-gradient(ellipse at ${x / rect.width * 100}% ${y / rect.height * 100}%, rgba(245,158,11,.25) 0%, transparent 60%)`;

      // تحريك التلميحات العائمة
      const floatingLabels = [
        { el: document.getElementById('fl1'), d: 25, ox: -60, oy: 30 },
        { el: document.getElementById('fl2'), d: -20, ox: 70, oy: -20 },
        { el: document.getElementById('fl3'), d: 30, ox: -50, oy: -40 },
        { el: document.getElementById('fl4'), d: -25, ox: 60, oy: 30 }
      ];

      floatingLabels.forEach(l => {
        if (l.el) {
          const lx = ((x - centerX) / centerX) * l.d + l.ox;
          const ly = ((y - centerY) / centerY) * l.d + l.oy;
          l.el.style.transform = `translate(${lx}px, ${ly}px)`;
        }
      });
    });

    phone.addEventListener('mouseleave', function() {
      phone.style.transition = 'transform .6s ease';
      phone.style.transform = 'rotateX(0) rotateY(0)';
      glow.style.background = 'radial-gradient(ellipse at 50% 50%, rgba(245,158,11,.08) 0%, transparent 60%)';

      const defaultPositions = [
        { x: -60, y: 30 },
        { x: 70, y: -20 },
        { x: -50, y: -40 },
        { x: 60, y: 30 }
      ];
      ['fl1', 'fl2', 'fl3', 'fl4'].forEach((id, i) => {
        const el = document.getElementById(id);
        if (el) el.style.transform = `translate(${defaultPositions[i].x}px, ${defaultPositions[i].y}px)`;
      });

      setTimeout(() => phone.style.transition = '', 600);
    });

    phone.addEventListener('mouseenter', () => phone.style.transition = 'none');
  }

  // ═══════ شبكة النقاط التفاعلية ═══════
  const canvas = document.getElementById('dotGrid');
  const ctx = canvas.getContext('2d');
  let dots = [];
  const dotSpacing = 40;
  const dotRadius = 1;
  const dotBaseAlpha = 0.08;
  const dotMaxAlpha = 0.6;
  const connectionDist = 100;
  const mouseInfluence = 180;

  function initDots() {
    canvas.width = innerWidth;
    canvas.height = innerHeight;
    dots = [];
    const cols = Math.ceil(canvas.width / dotSpacing) + 1;
    const rows = Math.ceil(canvas.height / dotSpacing) + 1;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        dots.push({
          x: c * dotSpacing,
          y: r * dotSpacing,
          ox: c * dotSpacing,
          oy: r * dotSpacing,
          a: dotBaseAlpha,
          ta: dotBaseAlpha
        });
      }
    }
  }
  initDots();
  window.addEventListener('resize', initDots);

  function drawDots() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (let i = 0; i < dots.length; i++) {
      const d = dots[i];
      const dx = d.x - mx;
      const dy = d.y - my;
      const dist = Math.sqrt(dx * dx + dy * dy);
      const factor = dist < mouseInfluence ? 1 - dist / mouseInfluence : 0;

      // تحديث الشفافية
      const targetAlpha = dotBaseAlpha + (dotMaxAlpha - dotBaseAlpha) * factor;
      d.a += (targetAlpha - d.a) * 0.08;

      // رسم النقطة
      ctx.beginPath();
      ctx.arc(d.ox, d.oy, Math.max(0.5, dotRadius * (0.5 + d.a)), 0, Math.PI * 2);

      // تغيير اللون حسب المسافة
      let hue, r, s, b;
      if (dist < 80) { hue = 38;
        r = 95;
        s = 95;
        b = 55; } else if (dist < 150) { hue = 170;
        r = 80;
        s = 80;
        b = 65; } else { hue = 260;
        r = 50;
        s = 50;
        b = 60; }

      ctx.fillStyle = `hsla(${hue},${r}%,${s}%,${b}%,${(d.a * 0.8).toFixed(3)})`;
      ctx.fill();

      // رسم الخطوط المتصلة
      for (let j = i + 1; j < dots.length; j++) {
        const d2 = dots[j];
        const cdx = d.x - d2.x;
        const cdy = d.y - d2.y;
        const cd = Math.sqrt(cdx * cdx + cdy * cdy);
        if (cd < connectionDist && factor > 0.1) {
          const lineAlpha = (0.15 + factor * 0.25) * (1 - cd / connectionDist);
          ctx.beginPath();
          ctx.moveTo(d.ox, d.oy);
          ctx.lineTo(d2.ox, d2.oy);
          ctx.strokeStyle = `rgba(245,158,11,${lineAlpha.toFixed(3)})`;
          ctx.lineWidth = 0.6;
          ctx.stroke();
        }
      }
    }

    requestAnimationFrame(drawDots);
  }
  drawDots();

  // ═══════ تمرير سلس للروابط ═══════
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    });
  });

})();