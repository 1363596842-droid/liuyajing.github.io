/* ===== 导航：滚动高亮 + 移动端菜单 ===== */
const nav = document.getElementById('nav');
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 20);
});

navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});
navLinks.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => navLinks.classList.remove('open'));
});

/* ===== 进场动画 ===== */
const revealEls = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('in'), (i % 3) * 90);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
revealEls.forEach(el => revealObserver.observe(el));

/* ===== 数字递增动画 ===== */
const stats = document.querySelectorAll('.stat-num');
let counted = false;
const statObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !counted) {
      counted = true;
      stats.forEach(stat => {
        const target = parseInt(stat.dataset.count, 10);
        const suffix = stat.dataset.suffix || '';
        const duration = 1400;
        const start = performance.now();
        function update(now) {
          const p = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - p, 3);
          const val = Math.round(target * eased);
          stat.innerHTML = val + (suffix ? `<span>${suffix}</span>` : '');
          if (p < 1) requestAnimationFrame(update);
        }
        requestAnimationFrame(update);
      });
    }
  });
}, { threshold: 0.5 });
const heroStats = document.querySelector('.hero-stats');
if (heroStats) statObserver.observe(heroStats);

/* ===== 平面作品画廊：分类切换 ===== */
const tabs = document.querySelectorAll('.g-tab');
const gItems = document.querySelectorAll('.g-item');
// 初始只显示第一个分类（方案制作）
gItems.forEach(item => {
  if (item.dataset.cat !== 'plan') item.style.display = 'none';
});
tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    tabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    const cat = tab.dataset.tab;
    gItems.forEach(item => {
      item.style.display = (item.dataset.cat === cat) ? '' : 'none';
    });
  });
});

/* ===== 图片灯箱：点击放大 ===== */
const lightbox = document.getElementById('lightbox');
const lbImg = document.getElementById('lbImg');
const lbClose = document.getElementById('lbClose');

function openLightbox(src) {
  lbImg.src = src;
  lightbox.classList.remove('long');
  // 长图（如公众号排版）判断比例后启用滚动查看完整内容
  const probe = new Image();
  probe.onload = () => {
    if (probe.naturalHeight / probe.naturalWidth > 2.5) lightbox.classList.add('long');
  };
  probe.src = src;
  lightbox.classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeLightbox() {
  lightbox.classList.remove('open');
  document.body.style.overflow = '';
}
// 画廊图片、账号缩略图、案例小图都可点击放大（优先用 data-full 高清版）
document.querySelectorAll('.g-item img, .acc-thumb, .card-shots img').forEach(img => {
  img.style.cursor = 'zoom-in';
  img.addEventListener('click', (e) => {
    e.preventDefault();
    openLightbox(img.dataset.full || img.src);
  });
});
lightbox.addEventListener('click', closeLightbox);
lbClose.addEventListener('click', closeLightbox);
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeLightbox();
});
