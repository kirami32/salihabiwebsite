import './style.css';

import AOS from 'aos';
import 'aos/dist/aos.css';

import Swiper from 'swiper';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';

// Paketin tamamı yerine yalnızca sayfada kullanılan ikonlar bundle'a girsin
import {
  createIcons,
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  BadgeCheck,
  Bath,
  Building2,
  Calculator,
  Check,
  ChevronDown,
  ClipboardList,
  Clock,
  FileCheck2,
  FlaskConical,
  Grid2x2,
  Handshake,
  HardHat,
  HelpCircle,
  Images,
  Layers,
  LayoutGrid,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  PackageCheck,
  Phone,
  PhoneCall,
  Plus,
  Quote,
  RotateCcw,
  Route,
  Ruler,
  Search,
  Send,
  ShieldCheck,
  Sparkles,
  Star,
  Tag,
  Timer,
  Truck,
  UserCheck,
  Users,
  Wallet,
  Wrench,
  X,
} from 'lucide';

const ICONS = {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  BadgeCheck,
  Bath,
  Building2,
  Calculator,
  Check,
  ChevronDown,
  ClipboardList,
  Clock,
  FileCheck2,
  FlaskConical,
  Grid2x2,
  Handshake,
  HardHat,
  HelpCircle,
  Images,
  Layers,
  LayoutGrid,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  PackageCheck,
  Phone,
  PhoneCall,
  Plus,
  Quote,
  RotateCcw,
  Route,
  Ruler,
  Search,
  Send,
  ShieldCheck,
  Sparkles,
  Star,
  Tag,
  Timer,
  Truck,
  UserCheck,
  Users,
  Wallet,
  Wrench,
  X,
};

const renderIcons = () => createIcons({ icons: ICONS, nameAttr: 'data-lucide' });

import { SITE, waUrl, mapsUrl, MARQUEE_ITEMS } from './site.config.js';

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

/* ------------------------------------------------------------------ *
 * 1. İşletme bilgilerini DOM'a bas
 * ------------------------------------------------------------------ */
function hydrateSiteData() {
  $$('[data-site="phone"]').forEach((el) => (el.textContent = SITE.phone));
  $$('[data-site="whatsapp"]').forEach((el) => (el.textContent = SITE.whatsapp));
  $$('[data-site="email"]').forEach((el) => (el.textContent = SITE.email));

  $$('[data-site="tel-link"]').forEach((el) => (el.href = `tel:+${SITE.phoneRaw}`));
  $$('[data-site="mail-link"]').forEach((el) => (el.href = `mailto:${SITE.email}`));
  $$('[data-site="wa-link"]').forEach((el) => (el.href = waUrl()));
  $$('[data-site="maps-link"]').forEach((el) => (el.href = mapsUrl()));

  const year = $('#year');
  if (year) year.textContent = new Date().getFullYear();
}

/* ------------------------------------------------------------------ *
 * 2. Kayan marka şeridi — kesintisiz döngü için liste iki kez basılır
 * ------------------------------------------------------------------ */
function buildMarquee() {
  const track = $('#marquee');
  if (!track) return;

  const item = (label) => `
    <span class="flex items-center gap-14 text-white/25">
      <span class="font-display text-2xl uppercase tracking-wide transition-colors duration-300 hover:text-brand-500">${label}</span>
      <span class="h-1.5 w-1.5 rounded-full bg-brand-500/60"></span>
    </span>`;

  track.innerHTML = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map(item).join('');
}

/* ------------------------------------------------------------------ *
 * 3. Mobil menü
 * ------------------------------------------------------------------ */
function initMobileMenu() {
  const toggle = $('#menu-toggle');
  const menu = $('#mobile-menu');
  if (!toggle || !menu) return;

  const setOpen = (open) => {
    menu.classList.toggle('grid-rows-[1fr]', open);
    menu.classList.toggle('grid-rows-[0fr]', !open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.innerHTML = `<i data-lucide="${open ? 'x' : 'menu'}" class="h-5 w-5"></i>`;
    renderIcons();
  };

  toggle.addEventListener('click', () =>
    setOpen(toggle.getAttribute('aria-expanded') !== 'true')
  );

  $$('#mobile-menu a').forEach((link) => link.addEventListener('click', () => setOpen(false)));
}

/* ------------------------------------------------------------------ *
 * 4. Scroll: ilerleme çubuğu, header gölgesi, yukarı çık, aktif bölüm
 * ------------------------------------------------------------------ */
function initScrollBehaviour() {
  const progress = $('#scroll-progress');
  const header = $('#site-header');
  const toTop = $('#to-top');
  const links = $$('header .nav-link');
  const sections = links
    .map((l) => $(l.getAttribute('href')))
    .filter(Boolean);

  const onScroll = () => {
    const y = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;

    if (progress) progress.style.width = `${max > 0 ? (y / max) * 100 : 0}%`;

    if (header) header.classList.toggle('shadow-2xl', y > 20);

    if (toTop) {
      const show = y > 500;
      toTop.classList.toggle('opacity-0', !show);
      toTop.classList.toggle('translate-y-20', !show);
      toTop.classList.toggle('pointer-events-none', !show);
    }

    // Görünen bölüme göre menüdeki bağlantıyı işaretle
    let current = '';
    sections.forEach((sec) => {
      if (y >= sec.offsetTop - 140) current = `#${sec.id}`;
    });
    links.forEach((l) => l.classList.toggle('is-active', l.getAttribute('href') === current));
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  toTop?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

/* ------------------------------------------------------------------ *
 * 5. Sayaç animasyonu (görünür olunca bir kez çalışır)
 * ------------------------------------------------------------------ */
function initCounters() {
  const counters = $$('.counter');
  if (!counters.length) return;

  const run = (el) => {
    const target = Number(el.dataset.target) || 0;
    const duration = 1600;
    const start = performance.now();

    const tick = (now) => {
      const p = Math.min((now - start) / duration, 1);
      // easeOutExpo — hızlı başlayıp yumuşak biten sayım
      const eased = p === 1 ? 1 : 1 - Math.pow(2, -10 * p);
      el.textContent = Math.round(target * eased).toLocaleString('tr-TR');
      if (p < 1) requestAnimationFrame(tick);
    };

    requestAnimationFrame(tick);
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        run(entry.target);
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.4 }
  );

  counters.forEach((c) => observer.observe(c));
}

/* ------------------------------------------------------------------ *
 * 6. SSS akordiyonu — aynı anda tek soru açık kalır
 * ------------------------------------------------------------------ */
function initFaq() {
  const items = $$('.faq-item');

  items.forEach((item) => {
    const btn = $('.faq-q', item);
    const panel = $('.faq-a', item);
    const icon = $('.faq-icon', item);

    btn.addEventListener('click', () => {
      const isOpen = btn.getAttribute('aria-expanded') === 'true';

      items.forEach((other) => {
        $('.faq-q', other).setAttribute('aria-expanded', 'false');
        $('.faq-a', other).classList.replace('grid-rows-[1fr]', 'grid-rows-[0fr]');
        $('.faq-icon', other).classList.remove('rotate-45');
        other.classList.remove('border-brand-500/40');
      });

      if (!isOpen) {
        btn.setAttribute('aria-expanded', 'true');
        panel.classList.replace('grid-rows-[0fr]', 'grid-rows-[1fr]');
        icon.classList.add('rotate-45');
        item.classList.add('border-brand-500/40');
      }
    });
  });
}

/* ------------------------------------------------------------------ *
 * 7. Swiper karuselleri
 * ------------------------------------------------------------------ */
function initSwipers() {
  if ($('.projects-swiper')) {
    new Swiper('.projects-swiper', {
      modules: [Navigation, Pagination, Autoplay],
      slidesPerView: 1,
      spaceBetween: 24,
      loop: true,
      grabCursor: true,
      autoplay: { delay: 4200, disableOnInteraction: false, pauseOnMouseEnter: true },
      navigation: { nextEl: '.proj-next', prevEl: '.proj-prev' },
      pagination: { el: '.projects-swiper .swiper-pagination', clickable: true },
      breakpoints: {
        640: { slidesPerView: 2 },
        1024: { slidesPerView: 3 },
      },
    });
  }

  if ($('.reviews-swiper')) {
    new Swiper('.reviews-swiper', {
      modules: [Pagination, Autoplay],
      slidesPerView: 1,
      spaceBetween: 24,
      loop: true,
      autoHeight: false,
      autoplay: { delay: 5200, disableOnInteraction: false, pauseOnMouseEnter: true },
      pagination: { el: '.reviews-swiper .swiper-pagination', clickable: true },
      breakpoints: {
        768: { slidesPerView: 2 },
        1280: { slidesPerView: 3 },
      },
    });
  }
}

/* ------------------------------------------------------------------ *
 * 8. İletişim formu → WhatsApp'a hazır mesaj
 *    (Sunucu tarafı olmadığı için form doğrudan WhatsApp'a yönlendirir.)
 * ------------------------------------------------------------------ */
function initContactForm() {
  const form = $('#contact-form');
  if (!form) return;

  const error = $('#form-error');

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const ad = form.ad.value.trim();
    const tel = form.tel.value.trim();
    const mesaj = form.mesaj.value.trim();
    const konu = form.konu.value;

    if (!ad || !tel || !mesaj) {
      error.classList.remove('hidden');
      error.classList.add('flex');
      form.querySelectorAll('[required]').forEach((f) => {
        f.classList.toggle('!border-brand-500', !f.value.trim());
      });
      return;
    }

    error.classList.add('hidden');
    error.classList.remove('flex');

    const text = [
      `Merhaba, ${SITE.name} sitesinden teklif talebi:`,
      '',
      `Ad Soyad: ${ad}`,
      `Telefon: ${tel}`,
      `Ürün Grubu: ${konu}`,
      '',
      `Mesaj: ${mesaj}`,
    ].join('\n');

    window.open(waUrl(text), '_blank', 'noopener');
    form.reset();
  });

  form.querySelectorAll('[required]').forEach((f) =>
    f.addEventListener('input', () => f.classList.remove('!border-brand-500'))
  );
}

/* ------------------------------------------------------------------ *
 * 9. Açılış ekranını kaldır
 * ------------------------------------------------------------------ */
function hidePreloader() {
  const pre = $('#preloader');
  if (!pre) return;
  pre.classList.add('opacity-0', 'pointer-events-none');
  setTimeout(() => pre.remove(), 700);
}

/* ------------------------------------------------------------------ *
 * Başlat
 * ------------------------------------------------------------------ */
hydrateSiteData();
buildMarquee();
initMobileMenu();
initScrollBehaviour();
initCounters();
initFaq();
initSwipers();
initContactForm();

renderIcons();

AOS.init({
  duration: 750,
  easing: 'ease-out-cubic',
  once: true,
  offset: 60,
  disable: () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
});

// Açılış ekranı sadece arayüz hazır olana kadar durur; uzak görsellerin
// yüklenmesini beklemez, aksi halde yavaş bağlantıda kullanıcı boş ekrana bakar.
setTimeout(hidePreloader, 400);

window.addEventListener('load', () => {
  hidePreloader();
  AOS.refresh();
});
