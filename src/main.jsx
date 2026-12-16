import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight, Check, ChevronDown, Copy, Menu, X } from 'lucide-react';
import { createRoot } from 'react-dom/client';
import heroVillage from '../assets/v2/hero-village.webp';
import './styles.css';
import { copy, english } from './copy.js';

// Both pages use the same assets, including when hosted under a project path.
const root = english ? '../' : './';
const asset = path => root + path;

function replaceAnchor(hash) {
  window.history.replaceState(null, '', hash);
  window.dispatchEvent(new Event('anchorchange'));
}

function LanguageLink() {
  const [hash, setHash] = useState(window.location.hash);
  useEffect(() => {
    const sync = () => setHash(window.location.hash);
    window.addEventListener('hashchange', sync);
    window.addEventListener('anchorchange', sync);
    return () => {
      window.removeEventListener('anchorchange', sync);
      window.removeEventListener('hashchange', sync);
    };
  }, []);
  const target = english ? '../' : './en/';
  const lang = english ? 'zh-CN' : 'en';
  return <a className="language-link" lang={lang} hrefLang={lang}
    href={target + window.location.search + hash}>
    {english ? '中文' : 'English'}
  </a>;
}

const services = [
  { id: 'service-tea', title: copy.teaEvents, image: asset('assets/v2/services/tea-gathering-2026.webp'), position: 'center' },
  { id: 'service-flowers', title: copy.flowers, image: asset('assets/v2/services/floristry-2026.webp'), position: '44% center' },
  { id: 'service-craft', title: copy.craft, image: asset('assets/v2/services/heritage-craft-2026.webp'), position: 'center' },
  { id: 'service-booking', title: copy.booking, image: asset('assets/v2/services/space-booking-2026.webp'), position: '62% center' },
];

const navItems = [
  {
    href: '#story',
    label: copy.story,
    children: [
      { href: '#story', label: copy.brand, action: 'story' },
      { href: '#ziye', label: copy.ziye, action: 'bio' },
    ],
  },
  {
    href: '#services',
    label: copy.services,
    children: services.map(({ id, title }) => ({ href: '#' + id, label: title })),
  },
  {
    href: '#products',
    label: copy.products,
    children: [
      { href: '#products-tea', label: copy.tea },
      { href: '#products-agate', label: copy.agate },
      { href: '#products-rose', label: copy.rose },
    ],
  },
  { href: '#space', label: copy.space, children: [] },
  {
    href: '#contact',
    label: copy.contact,
    children: [
      { href: '#contact-xiaohongshu', label: copy.rednote },
      { href: '#contact-douyin', label: copy.douyin },
      { href: '#contact-official', label: copy.official },
      { href: '#contact-wechat', label: copy.wechat },
    ],
  },
];

function HeaderLogo() {
  return <a className="header-logo" href="#top" aria-label={copy.home}>
    <span className="header-logo-symbol" aria-hidden="true"><img src={asset('assets/v2/logo-red.png')} alt="" /></span>
    <span className="header-logo-wordmark"><img src={asset('assets/v2/logo-red.png')} alt={copy.brand} /></span>
  </a>;
}

const productCategories = [
  { id: 'tea', label: copy.tea },
  { id: 'agate', label: copy.agate },
  { id: 'rose', label: copy.rose },
];

const makeAgateImages = (slug) => [1, 2, 3].map((index) => asset(`assets/v2/products/agate/gallery/${slug}-0${index}.webp`));

const agateProducts = [
  { title: copy.doubleEye, slug: 'double-eye', coverIndex: 2 },
  { title: copy.mountainCloud, slug: 'mountain-cloud', coverIndex: 1 },
  { title: copy.zhaonuan, slug: 'zhaonuan', coverIndex: 0 },
  { title: copy.wenxin, slug: 'wenxin-xiangzhao', coverIndex: 2 },
  { title: copy.wenwen, slug: 'wenwen', coverIndex: 0 },
  { title: copy.lanwen, slug: 'lanwen', coverIndex: 0 },
  { title: copy.qingbo, slug: 'qingbo', coverIndex: 0 },
  { title: copy.cangyao, slug: 'cangyao', coverIndex: 2 },
  { title: copy.jiexu, slug: 'jiexu', coverIndex: 0 },
  { title: copy.dieshan, slug: 'dieshan', coverIndex: 2 },
  { title: copy.nuanxing, slug: 'nuanxing', coverIndex: 0 },
  { title: copy.yunji, slug: 'yunji', coverIndex: 0 },
  { title: copy.huxinyan, slug: 'huxinyan', coverIndex: 0 },
  { title: copy.yiyan, slug: 'yiyan-dingxin', coverIndex: 0 },
  { title: copy.yunyan, slug: 'yunyan', coverIndex: 0 },
  { title: copy.guanxiang, slug: 'guanxianghuan', coverIndex: 2 },
  { title: copy.honglun, slug: 'honglun-yinxin', coverIndex: 0 },
  { title: copy.anrantong, slug: 'anrantong', coverIndex: 0 },
  { title: copy.xuanxin, slug: 'xuanxin-yingyue', coverIndex: 0 },
  { title: copy.chiyaoyan, slug: 'chiyaoyan', coverIndex: 2 },
].map((product) => ({ ...product, images: makeAgateImages(product.slug) }));

const teaFrameworkItems = [
  {
    title: copy.leaves,
    description: copy.teaText,
  },
  {
    title: copy.teaware,
    description: copy.wareText,
  },
];

const roseScenes = [
  {
    title: copy.everyday,
    description: copy.everydayText,
    image: asset('assets/v2/products/rose/daily-drink.webp'),
  },
  {
    title: copy.dessert,
    description: copy.dessertText,
    image: asset('assets/v2/products/rose/dessert-pairing.webp'),
  },
  {
    title: copy.gathering,
    description: copy.gatheringText,
    image: asset('assets/v2/products/rose/gathering.webp'),
  },
];

const heroSlides = [
  { src: heroVillage, alt: copy.rain, position: 'center 53%' },
  { src: asset('assets/v2/hero-village-blue.webp'), alt: copy.blue, position: 'center center' },
  { src: asset('assets/v2/hero-village-sunset.webp'), alt: copy.sunset, position: 'center 30%' },
];

const contactChannels = [
  {
    id: 'contact-xiaohongshu',
    title: copy.rednote,
    account: copy.redAccount,
    description: copy.updates,
    image: asset('assets/v2/contact/xiaohongshu.jpg'),
    imageWidth: 891,
    imageHeight: 1908,
    crop: '520 1538 310 310',
  },
  {
    id: 'contact-douyin',
    title: copy.douyin,
    account: copy.douyinAccount,
    description: copy.updates,
    image: asset('assets/v2/contact/douyin.png'),
    imageWidth: 1266,
    imageHeight: 1890,
    crop: '215 250 850 850',
  },
  {
    id: 'contact-official',
    title: copy.official,
    account: copy.officialAccount,
    description: copy.updates,
    image: asset('assets/v2/contact/wechat-official.jpg'),
    imageWidth: 430,
    imageHeight: 430,
    crop: '0 0 430 430',
  },
  {
    id: 'contact-wechat',
    title: copy.wechat,
    account: copy.wechatAccount,
    description: copy.enquiries,
    image: asset('assets/v2/contact/wechat.png'),
    imageWidth: 934,
    imageHeight: 1370,
    crop: '112 355 715 715',
  },
];

function ContactCard({ channel, index }) {
  const cardRef = useRef(null);
  const [loadCode, setLoadCode] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setLoadCode(true);
        observer.disconnect();
      }
    }, { rootMargin: '600px 0px' });
    observer.observe(cardRef.current);
    return () => observer.disconnect();
  }, []);

  const titleId = `${channel.id}-code-title`;

  return (
    <article
      ref={cardRef}
      className="contact-card reveal"
      id={channel.id}
      style={{ '--delay': `${index * 70}ms` }}
    >
      <figure className="contact-card-media">
        <span className="contact-code-frame">
          <svg
            className="contact-code"
            viewBox={channel.crop}
            role="img"
            aria-labelledby={titleId}
          >
            <title id={titleId}>{channel.title}{english ? ' QR code' : '联系码'}</title>
            <image
              href={loadCode ? channel.image : undefined}
              width={channel.imageWidth}
              height={channel.imageHeight}
            />
          </svg>
        </span>
      </figure>
      <div className="contact-card-copy">
        {index > 2 ? <p className="contact-index">0{index + 1}</p> : null}
        <h3>{channel.title}</h3>
        <p>{channel.account}</p>
        <small>{channel.description}</small>
      </div>
    </article>
  );
}

function HeroCarousel({ onRevealNavigation }) {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return undefined;
    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % heroSlides.length);
    }, 3000);
    return () => window.clearInterval(timer);
  }, []);

  return <section className="hero" id="top" aria-label={copy.hero} onClick={onRevealNavigation}>
    <div className="hero-slides" aria-live="off">
      {heroSlides.map((slide, index) => <img
        className={`hero-slide ${index === activeSlide ? 'is-active' : ''}`}
        src={slide.src}
        alt={slide.alt}
        loading={index === 0 ? 'eager' : 'lazy'}
        fetchPriority={index === 0 ? 'high' : 'low'}
        decoding="async"
        style={{ objectPosition: slide.position }}
        aria-hidden={index !== activeSlide}
        key={slide.src}
      />)}
    </div>
    <div className="hero-brand" aria-label={copy.brand}>
      <div className="hero-brand-logo"><img src={asset('assets/v2/logo-white.png')} alt="" /></div>
      <p className="hero-brand-name-pinyin">MINGXIANGXIAOZHU</p>
      <p className="hero-brand-tagline">{copy.tagline}</p>
    </div>
    <a className="hero-next" href="#story" aria-label={copy.scroll}>
      <ChevronDown size={26} strokeWidth={1.25} aria-hidden="true" />
    </a>
  </section>;
}

function SiteHeader({ scrolled, visible, menuOpen, onToggle, toggleRef, onOpenStory, onOpenBio }) {
  const dismissPointerMenu = (event) => {
    event.currentTarget.blur();
    event.currentTarget.closest('.nav-item')?.classList.add('is-clicked');
  };

  const handleChildClick = (event, child) => {
    dismissPointerMenu(event);
    if (!child.action) return;
    event.preventDefault();
    if (child.action === 'story') onOpenStory(event);
    if (child.action === 'bio') onOpenBio(event);
  };

  return <header className={`site-header ${visible ? 'is-visible' : ''} ${scrolled ? 'is-scrolled' : 'is-at-top'}`}>
    <HeaderLogo />
    <nav className="desktop-nav" aria-label={copy.navigation}>{navItems.map((item) => <div className={`nav-item ${item.children.length ? 'has-children' : ''}`} onPointerLeave={(event) => event.currentTarget.classList.remove('is-clicked')} key={item.label}>
      <a className="nav-link" href={item.href} onPointerUp={dismissPointerMenu}>{item.label}</a>
      {item.children.length ? <div className="nav-submenu" aria-label={`${item.label}${english ? ' submenu' : '子菜单'}`}>
        {item.children.map((child) => <a href={child.href} onClick={(event) => handleChildClick(event, child)} key={child.label}>{child.label}</a>)}
      </div> : null}
    </div>)}</nav>
    <button ref={toggleRef} className="menu-toggle" onClick={onToggle} aria-expanded={menuOpen} aria-label={menuOpen ? copy.closeMenu : copy.openMenu}>{menuOpen ? <X /> : <Menu />}</button>
  </header>;
}

function MenuOverlay({ open, onClose, onOpenStory, onOpenBio }) {
  const [expandedItem, setExpandedItem] = useState(null);

  useEffect(() => {
    if (!open) setExpandedItem(null);
  }, [open]);

  const handleChildClick = (event, child) => {
    onClose();
    if (!child.action) return;
    event.preventDefault();
    if (child.action === 'story') onOpenStory(event);
    if (child.action === 'bio') onOpenBio(event);
  };

  return <div className={`menu-overlay ${open ? 'is-open' : ''}`} aria-hidden={!open} inert={!open}>
    <div className="menu-mark"><img src={asset('assets/v2/logo-red.png')} alt="" /></div>
    <nav aria-label={copy.mobileNavigation}>{navItems.map((item, index) => <div className={`mobile-nav-item ${expandedItem === item.label ? 'is-expanded' : ''}`} key={item.label}>
      {item.children.length ? <button className="mobile-primary" type="button" onClick={() => setExpandedItem((current) => current === item.label ? null : item.label)} aria-expanded={expandedItem === item.label}>
        <small>0{index + 1}</small><span>{item.label}</span><ChevronDown size={18} />
      </button> : <a className="mobile-primary" href={item.href} onClick={onClose}><small>0{index + 1}</small><span>{item.label}</span></a>}
      {item.children.length ? <div className="mobile-submenu" inert={expandedItem !== item.label}>{item.children.map((child) => <a href={child.href} onClick={(event) => handleChildClick(event, child)} key={child.label}>{child.label}</a>)}</div> : null}
    </div>)}</nav>
    <p>{copy.address}</p>
  </div>;
}

function ContactPanel({ open, onClose }) {
  const [copied, setCopied] = useState(false);
  const closeButtonRef = useRef(null);
  const message = copy.message;
  useEffect(() => {
    if (open) closeButtonRef.current?.focus();
  }, [open]);
  const copyMessage = async () => {
    await navigator.clipboard.writeText(message);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1500);
  };
  return <div className={`contact-panel ${open ? 'is-open' : ''}`} aria-hidden={!open} inert={!open}>
    <button ref={closeButtonRef} className="panel-close" onClick={onClose} aria-label={copy.closeContact}><X /></button>
    <h2>{copy.come}<br />{copy.sit}</h2>
    <p className="panel-copy">{copy.visit}</p>
    <div className="copy-message">{message}</div>
    <button className="text-action solid" onClick={copyMessage}>{copied ? <Check size={17} /> : <Copy size={17} />}{copied ? copy.copied : copy.copy}</button>
    <p className="panel-note">{copy.address}</p>
  </div>;
}

function BrandStoryPanel({ open, onClose }) {
  const closeButtonRef = useRef(null);

  useEffect(() => {
    if (open) closeButtonRef.current?.focus();
  }, [open]);

  return <section className={`story-panel ${open ? 'is-open' : ''}`} role="dialog" aria-modal="true" aria-labelledby="brand-story-title" aria-hidden={!open} inert={!open}>
    <button ref={closeButtonRef} className="panel-close" onClick={onClose} aria-label={copy.closeStory}><X /></button>
    <h2 id="brand-story-title">{copy.name}<br />{copy.tagline}</h2>
    <div className="brand-story-text">
      <p>{copy.origin}</p>
      <p>{copy.storyText}</p>
      <p><span className="brand-story-slogan">{copy.motto}</span><br />{copy.storyEnd}</p>
    </div>
  </section>;
}

function TeaCollection() {
  return <div className="product-framework product-framework-tea">
    <aside className="product-third-level" aria-label={copy.tea}>
      {teaFrameworkItems.map((item, index) => <button className="is-unnumbered" type="button"
        onClick={() => document.getElementById(`tea-item-${index}`)?.scrollIntoView()} key={item.title}>
        <strong>{item.title}</strong>
      </button>)}
    </aside>
    <div className="product-framework-content">
      {teaFrameworkItems.map((item, index) => <article id={`tea-item-${index}`} className="product-framework-card" key={item.title}>
        <div className="product-framework-copy">
          <h3>{item.title}</h3>
          <p>{item.description}</p>
        </div>
      </article>)}
    </div>
  </div>;
}

function RoseProductPage() {
  return <div className="rose-product-page">
    <section className="rose-product-hero">
      <figure>
        <img src={asset('assets/v2/products/rose/hero.webp')} alt={copy.roseAlt} loading="lazy" decoding="async" />
      </figure>
      <div className="rose-product-hero-copy">
        <p className="rose-product-kicker">{copy.roseOrigin}</p>
        <h3>{copy.oneRose}<br />{copy.daily}</h3>
        <p>{copy.roseText}</p>
      </div>
    </section>

    <section className="rose-product-feature">
      <div className="rose-product-feature-copy">
        <p className="rose-product-kicker">{copy.available}</p>
        <h3>{copy.roseProduct}</h3>
        <p>{copy.roseProductText}</p>
        <p>{copy.roseNote}</p>
        <a className="text-action rose-product-detail-link" href="#contact-wechat">{copy.enquire} <ArrowRight size={17} /></a>
      </div>
      <figure>
        <img src={asset('assets/v2/products/rose/freeze-dried-flower.webp')} alt={copy.jar} loading="lazy" decoding="async" />
      </figure>
    </section>

    <section className="rose-product-scenes">
      <header>
        <p className="rose-product-kicker">{copy.sharing}</p>
        <h3>{copy.roseHeading}</h3>
        <p>{copy.pairings}</p>
      </header>
      <div className="rose-product-scene-grid">
        {roseScenes.map((scene) => <article key={scene.title}>
          <figure><img src={scene.image} alt={scene.title} loading="lazy" decoding="async" /></figure>
          <h4>{scene.title}</h4>
          <p>{scene.description}</p>
        </article>)}
      </div>
    </section>

    <section className="rose-product-contact">
      <p>{copy.roseEnquire}</p>
      <a className="text-action" href="#contact-wechat">{copy.enquire} <ArrowRight size={17} /></a>
    </section>
  </div>;
}

function AgateGalleryModal({ product, activeIndex, onSelect, onClose, onShowWechat }) {
  const closeButtonRef = useRef(null);

  useEffect(() => {
    if (!product) return undefined;
    document.body.classList.add('no-scroll');
    closeButtonRef.current?.focus();
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.classList.remove('no-scroll');
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [product, onClose]);

  if (!product) return null;

  return <div className="agate-gallery-backdrop" onClick={onClose}>
    <section className="agate-gallery-modal" role="dialog" aria-modal="true" aria-labelledby="agate-gallery-title" onClick={(event) => event.stopPropagation()}>
      <button ref={closeButtonRef} className="agate-gallery-close" type="button" onClick={onClose} aria-label={copy.closeGallery}><X /></button>
      <div className="agate-gallery-main">
        <img src={product.images[activeIndex]} alt={english ? `${product.title}, photo ${activeIndex + 1}` : `${product.title}，第 ${activeIndex + 1} 张`} decoding="async" />
      </div>
      <div className="agate-gallery-details">
        <p>{copy.gallery}</p>
        <h2 id="agate-gallery-title">{product.title}</h2>
        <div className="agate-gallery-thumbs" aria-label={english ? `${product.title} gallery` : `${product.title}组图`}>
          {product.images.map((image, index) => <button
            aria-label={english ? `View photo ${index + 1}` : `查看第 ${index + 1} 张照片`}
            aria-pressed={activeIndex === index}
            className={activeIndex === index ? 'is-active' : ''}
            key={image}
            onClick={() => onSelect(index)}
            type="button"
          ><img src={image} alt="" loading="lazy" decoding="async" /></button>)}
        </div>
        <small>{String(activeIndex + 1).padStart(2, '0')} / 03</small>
        <a className="text-action agate-gallery-contact" href="#contact-wechat" onClick={onShowWechat}>
          {english ? 'Contact us on WeChat' : '微信联系方式'} <ArrowRight size={17} />
        </a>
      </div>
    </section>
  </div>;
}

function ProductsSection() {
  const [activeCategory, setActiveCategory] = useState(() => window.location.hash.match(/^#products-(tea|agate|rose)$/)?.[1] || 'agate');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const galleryTriggerRef = useRef(null);

  useEffect(() => {
    const syncCategoryFromHash = () => {
      const match = window.location.hash.match(/^#products-(tea|agate|rose)$/);
      if (match) setActiveCategory(match[1]);
    };
    syncCategoryFromHash();
    window.addEventListener('hashchange', syncCategoryFromHash);
    return () => window.removeEventListener('hashchange', syncCategoryFromHash);
  }, []);

  const selectCategory = (category) => {
    setActiveCategory(category);
    replaceAnchor(`#products-${category}`);
  };

  const openGallery = (product, trigger) => {
    galleryTriggerRef.current = trigger;
    setActiveImageIndex(product.coverIndex);
    setSelectedProduct(product);
  };

  const closeGallery = useCallback(() => {
    setSelectedProduct(null);
    window.requestAnimationFrame(() => galleryTriggerRef.current?.focus());
  }, []);

  const showWechatContact = useCallback((event) => {
    event.preventDefault();
    setSelectedProduct(null);
    window.requestAnimationFrame(() => {
      const contactCard = document.getElementById('contact-wechat');
      if (!contactCard) return;
      replaceAnchor('#contact-wechat');
      contactCard.scrollIntoView({
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
        block: 'center',
      });
    });
  }, []);

  return <section className="products section" id="products">
    <header className="section-heading reveal"><div><h2>{copy.products}</h2></div><p>{copy.collectionText}</p></header>
    <div className="product-category-tabs" role="tablist" aria-label={copy.categories}>
      {productCategories.map((category) => <button
        aria-controls={`product-panel-${category.id}`}
        aria-selected={activeCategory === category.id}
        className={activeCategory === category.id ? 'is-active' : ''}
        id={`products-${category.id}`}
        key={category.id}
        onClick={() => selectCategory(category.id)}
        role="tab"
        type="button"
      >{category.label}</button>)}
    </div>

    <div className="product-category-panel" id={`product-panel-${activeCategory}`} role="tabpanel" aria-labelledby={`products-${activeCategory}`}>
      {activeCategory === 'agate' && <>
        <div className="agate-intro"><p>{copy.agateText}</p><span>{english ? `${agateProducts.length} pieces` : `共 ${agateProducts.length} 件`}</span></div>
        <div className="agate-grid">{agateProducts.map((item) => <article className="agate-item" key={item.title}>
          <button className="agate-item-photo" type="button" onClick={(event) => openGallery(item, event.currentTarget)} aria-label={english ? `View three photos of ${item.title}` : `查看${item.title}三张组图`}>
            <figure><img src={item.images[item.coverIndex]} alt={item.title} loading="lazy" decoding="async" /></figure>
            <span className="agate-item-hint">{copy.view}</span>
          </button>
          <div><h3>{item.title}</h3></div>
        </article>)}</div>
      </>}
      {activeCategory === 'tea' && <TeaCollection />}
      {activeCategory === 'rose' && <RoseProductPage />}
    </div>
    {activeCategory !== 'rose' && <a className="text-action product-link" href="#contact-wechat">{copy.enquire} <ArrowRight size={17} /></a>}
    <AgateGalleryModal product={selectedProduct} activeIndex={activeImageIndex} onSelect={setActiveImageIndex} onClose={closeGallery} onShowWechat={showWechatContact} />
  </section>;
}

// Keep keyboard navigation inside the open photo or reading panel.
function containDialogFocus(event) {
  if (event.key !== 'Tab') return;
  const dialog = document.querySelector('[role="dialog"]:not([aria-hidden="true"])');
  if (!dialog) return;
  const controls = dialog.querySelectorAll('button:not([disabled]), a[href]');
  const first = controls[0];
  const last = controls[controls.length - 1];
  if (event.target === (event.shiftKey ? first : last)) {
    event.preventDefault();
    (event.shiftKey ? last : first).focus();
  }
}

function App() {
  useEffect(() => {
    document.addEventListener('keydown', containDialogFocus);
    return () => document.removeEventListener('keydown', containDialogFocus);
  }, []);

  const [scrolled, setScrolled] = useState(false);
  const [navVisible, setNavVisible] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [storyOpen, setStoryOpen] = useState(false);
  const [bioOpen, setBioOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const menuToggleRef = useRef(null);
  const bioCloseButtonRef = useRef(null);
  const panelTriggerRef = useRef(null);

  const restorePanelFocus = () => {
    window.requestAnimationFrame(() => panelTriggerRef.current?.focus());
  };
  const closePanels = () => {
    setStoryOpen(false);
    setBioOpen(false);
    setContactOpen(false);
    restorePanelFocus();
  };
  const openBio = (event) => {
    panelTriggerRef.current = event.currentTarget;
    setBioOpen(true);
  };
  const openStory = (event) => {
    panelTriggerRef.current = event.currentTarget;
    setStoryOpen(true);
  };
  const closeMenu = () => {
    setMenuOpen(false);
    window.requestAnimationFrame(() => menuToggleRef.current?.focus({ preventScroll: true }));
  };

  useEffect(() => {
    // A direct link can arrive before React has mounted the anchor.
    const initialId = window.location.hash.slice(1);
    if (initialId && document.getElementById(initialId) && !window.scrollY) {
      window.location.replace(window.location.hash);
      document.getElementById(initialId)?.scrollIntoView({ behavior: 'instant' });
    }
    let lastScrollY = window.scrollY;
    let hideTimer;
    const revealNavigation = (temporary = false) => {
      window.clearTimeout(hideTimer);
      setNavVisible(true);
      if (temporary && window.scrollY < 12) hideTimer = window.setTimeout(() => setNavVisible(false), 2600);
    };
    const onPointerMove = (event) => {
      if (event.pointerType === 'mouse' && event.clientY < 115) revealNavigation(true);
    };
    const onWheel = (event) => {
      if (event.deltaY !== 0) revealNavigation(window.scrollY < 12);
    };
    const onScroll = () => {
      const nextScrollY = window.scrollY;
      setScrolled(nextScrollY > 18);
      if (nextScrollY > 18 || nextScrollY < lastScrollY) revealNavigation(false);
      if (nextScrollY < 12 && lastScrollY >= 12) revealNavigation(true);
      lastScrollY = nextScrollY;
    };
    setScrolled(window.scrollY > 18);
    setNavVisible(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('wheel', onWheel, { passive: true });
    return () => {
      window.clearTimeout(hideTimer);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('wheel', onWheel);
    };
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add('is-visible')), { threshold: .1 });
    document.querySelectorAll('.reveal').forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.classList.toggle('no-scroll', menuOpen || storyOpen || bioOpen || contactOpen);
    return () => document.body.classList.remove('no-scroll');
  }, [menuOpen, storyOpen, bioOpen, contactOpen]);

  useEffect(() => {
    if (bioOpen) bioCloseButtonRef.current?.focus();
  }, [bioOpen]);

  useEffect(() => {
    if (!menuOpen && !storyOpen && !bioOpen && !contactOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key !== 'Escape') return;
      if (storyOpen || bioOpen || contactOpen) closePanels();
      else closeMenu();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen, storyOpen, bioOpen, contactOpen]);

  return <>
    <LanguageLink />
    <SiteHeader scrolled={scrolled} visible={navVisible || menuOpen} menuOpen={menuOpen} toggleRef={menuToggleRef} onToggle={() => menuOpen ? closeMenu() : setMenuOpen(true)} onOpenStory={openStory} onOpenBio={openBio} />
    <MenuOverlay open={menuOpen} onClose={closeMenu} onOpenStory={openStory} onOpenBio={openBio} />
    <main inert={menuOpen}>
      <HeroCarousel onRevealNavigation={() => setNavVisible(true)} />

      <section className="story section" id="story">
        <div className="story-visual reveal">
          <figure><img src={asset('assets/v2/village-water.webp')} alt={copy.water} loading="lazy" decoding="async" /></figure>
          <figure><img src={asset('assets/v2/space-wide.webp')} alt={copy.interior} loading="lazy" decoding="async" /></figure>
        </div>
        <div className="section-copy reveal">
          <h2>{copy.story}</h2>
          <p className="lead">{copy.intro}</p>
          <p className="brief">{copy.introText}</p>
          <button className="text-action" type="button" onClick={openStory}>{copy.readStory} <ArrowRight size={17} /></button>
        </div>
      </section>

      <section className="about" id="ziye">
        <div className="about-copy reveal">
          <h2>{copy.about}</h2>
          <ul><li>{copy.founder}</li><li>{copy.host}</li><li>{copy.roles}</li><li>{copy.heritage}</li><li>{copy.educator}</li></ul>
          <button className="text-action" onClick={openBio}>{copy.meet} <ArrowRight size={17} /></button>
        </div>
        <figure className="about-photo reveal"><img src={asset('assets/v2/about/ziye-portrait-cleaned-20260828.webp')} alt={copy.portrait} loading="lazy" decoding="async" /></figure>
      </section>

      <section className="services section" id="services">
        <header className="section-heading reveal"><div><h2>{copy.services}</h2></div><p>{copy.invitation}</p></header>
        <div className="service-grid">{services.map((item, index) => <article id={item.id} className="service-item reveal" style={{ '--delay': `${index * 70}ms` }} key={item.title}><figure><img src={item.image} alt={item.title} loading="lazy" decoding="async" style={{ objectPosition: item.position }} /></figure><h3>{item.title}</h3></article>)}</div>
      </section>

      <ProductsSection />

      <section className="space section" id="space">
        <header className="section-heading reveal"><div><h2>{copy.space}</h2></div><p>{copy.place}</p></header>
        <figure className="space-panorama reveal"><img src={asset('assets/v2/village-sunset.webp')} alt={copy.lane} loading="lazy" decoding="async" /></figure>
        <div className="space-strip"><figure className="reveal"><img src={asset('assets/v2/space-interior-20240508.webp')} alt={copy.interior} loading="lazy" decoding="async" /></figure><figure className="reveal"><img src={asset('assets/v2/space-wide.webp')} alt={copy.room} loading="lazy" decoding="async" /></figure><figure className="reveal"><img src={asset('assets/v2/space-brick.webp')} alt={copy.brick} loading="lazy" decoding="async" /></figure></div>
      </section>

      <section className="contacts section" id="contact">
        <header className="section-heading reveal"><div><h2>{copy.contact}</h2></div><p>{copy.follow}</p></header>
          <div className="contact-grid contact-grid-primary">
            {contactChannels.slice(0, 3).map((channel, index) => (
              <ContactCard channel={channel} index={index} key={channel.id} />
            ))}
          </div>
          <div className="direct-contact">
            <header className="direct-contact-heading reveal">
              <h3>{copy.contactUs}</h3>
            </header>
            <div className="contact-grid contact-grid-direct">
              <ContactCard channel={contactChannels[3]} index={3} />
            </div>
          </div>
      </section>

      <section className="closing" id="closing">
        <div className="closing-content">
          <div className="closing-mark"><img src={asset('assets/v2/logo-red.png')} loading="lazy" alt={copy.brand} /></div>
          <p>{copy.slogan}</p>
        </div>
        <a className="text-action closing-contact-link" href="#contact-wechat">{copy.reserve} <ArrowRight size={17} /></a>
      </section>
    </main>
    <footer className="footer">
      <p>{copy.brand}</p>
      <p>{copy.address}</p>
      <p>{copy.courtyard}</p>
      <a href="https://beian.miit.gov.cn/" target="_blank" rel="noopener noreferrer">粤ICP备2026125683号</a>
    </footer>

    <BrandStoryPanel open={storyOpen} onClose={closePanels} />
    <div role="dialog" aria-modal="true" aria-label={copy.about} className={`bio-panel ${bioOpen ? 'is-open' : ''}`} aria-hidden={!bioOpen} inert={!bioOpen}>
      <button ref={bioCloseButtonRef} className="panel-close" onClick={closePanels} aria-label={copy.closeBio}><X /></button>
      <h2>{copy.ziye}</h2>
      <div className="bio-text">
        <p>{copy.bioEarly}</p>
        <p>{copy.bioTravel}</p>
        <p>{copy.bioStudio}</p>
        <p>{copy.bioToday}</p>
      </div>
      <a className="text-action solid" href="#contact-wechat" onClick={() => setBioOpen(false)}>{copy.contactZiye} <ArrowRight size={17} /></a>
    </div>
    <ContactPanel open={contactOpen} onClose={closePanels} />
    {(storyOpen || bioOpen || contactOpen) && <>
      <button className={`panel-backdrop ${storyOpen || bioOpen ? 'is-brand' : ''}`} aria-label={copy.closePanel} onClick={closePanels}>
        {storyOpen || bioOpen ? <span className="brand-backdrop-mark" aria-hidden="true"><img src={asset('assets/v2/brand/mingxiang-seal-transparent.png')} alt="" /></span> : null}
      </button>
    </>}
  </>;
}

createRoot(document.getElementById('root')).render(<App />);
