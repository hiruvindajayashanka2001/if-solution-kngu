/* data */
const DATA = {
  products: [
    { id: 1, name: "Spring Snowflake", price: 49, oldPrice: 65, rating: 4, img: "../assets/flower_01.webp", badge: "sale", tag: "sale" },
    { id: 2, name: "Blush Snapdragon", price: 58, oldPrice: null, rating: 5, img: "../assets/flower_02.webp", badge: "new", tag: "best" },
    { id: 3, name: "Scarlet Sage", price: 38, oldPrice: 55, rating: 4, img: "../assets/flower_03.webp", badge: "sale", tag: "sale" },
    { id: 4, name: "Foxglove Flower", price: 72, oldPrice: null, rating: 5, img: "../assets/flower_04.webp", badge: "new", tag: "best" },
    { id: 5, name: "Lily Majesty Palm", price: 29, oldPrice: 42, rating: 3, img: "../assets/flower_05.webp", badge: "sale", tag: "sale" },
    { id: 6, name: "Mini Roses", price: 44, oldPrice: null, rating: 5, img: "../assets/flower_06.webp", badge: null, tag: "best" },
    { id: 7, name: "Lavender Bunch", price: 37, oldPrice: 48, rating: 4, img: "../assets/flower_07.webp", badge: "sale", tag: "sale" },
    { id: 8, name: "Pink Snapdragon", price: 63, oldPrice: null, rating: 5, img: "../assets/flower_08.webp", badge: "new", tag: "best" },
  ],
  hero: [
    { img: "../assets/hero_image_01.webp", eyebrow: "20% Off for New Members", title: "Happy Mother's Day!", desc: "Bouquets your mum will love, crafted with care." },
    { img: "../assets/hero_image_02.webp", eyebrow: "Valentine's Special", title: "Love in Every Petal.", desc: "Express your feelings with our artisan bouquets." },
    { img: "../assets/hero_image_03.webp", eyebrow: "Fresh Every Morning", title: "Farm to Your Door.", desc: "Direct from our partner farms, same-day delivery." },
  ],
  testimonials: [
    { text: "Kngu. made my anniversary unforgettable. The bouquet was breathtaking — fresh, fragrant, and perfectly arranged. I've never seen my partner smile so wide.", name: "Toni", role: "CEO, Florals Inc", avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&auto=format&fit=crop&crop=face" },
    { text: "I've ordered from many florists, but Kngu. stands out. Every arrangement is a piece of art delivered to your door. Truly remarkable service.", name: "Sara", role: "Founder, The Petal Co", avatar: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=80&h=80&auto=format&fit=crop&crop=face" },
    { text: "The customer service is phenomenal and the flowers lasted two full weeks. Will absolutely order again and again — my go-to florist!", name: "James", role: "Creative Director", avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=80&h=80&auto=format&fit=crop&crop=face" },
  ],
  experts: [
    { name: "Manon Alonso", role: "Biologist", img: "https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=200&h=200&auto=format&fit=crop&crop=face" },
    { name: "Shara Fribert", role: "Photographer", img: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=200&h=200&auto=format&fit=crop&crop=face" },
    { name: "Tarvi Green", role: "Founder", img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&h=200&auto=format&fit=crop&crop=face" },
    { name: "Aimee Stamej", role: "Lead Florist", img: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=200&h=200&auto=format&fit=crop&crop=face" },
  ],
  blog: [
    { tag: "Floristry", date: "August 15, 2025", title: "Flower Beauty", img: "../assets/flower_01.webp", excerpt: "Discover how seasonal blooms can transform any space into a living gallery of colour and fragrance." },
    { tag: "Lifestyle", date: "August 12, 2025", title: "Local Florists", img: "../assets/blog_01.webp", excerpt: "Supporting local florists isn't just good for community — it's good for your bouquet's freshness too." },
    { tag: "Wellness", date: "August 10, 2025", title: "Flower Power", img: "../assets/flower_08.webp", excerpt: "Studies show that fresh flowers in the home reduce stress, boost mood, and enhance productivity." },
  ],
};

/* helpers for product rendering */
let cartCount = 0;

function starsHTML(r) {
  return "★".repeat(r) + "☆".repeat(5 - r);
}

function productCardHTML(p) {
  const badge = p.badge ? `<span class="product-badge ${p.badge === "new" ? "badge-new" : ""}">${p.badge.toUpperCase()}</span>` : "";
  const oldPrice = p.oldPrice ? `<span class="price-old">$${p.oldPrice}</span>` : "";
  return `
    <div class="product-card" data-tag="${p.tag}">
      <div class="product-img">
        ${badge}
        <img src="${p.img}" alt="${p.name}" loading="lazy" />
        <div class="product-actions">
          <button class="pa-btn" title="Wishlist"><i class="fa fa-heart"></i></button>
          <button class="pa-btn" title="Quick View"><i class="fa fa-eye"></i></button>
          <button class="pa-btn" title="Compare"><i class="fa fa-code-branch"></i></button>
        </div>
      </div>
      <div class="product-body">
        <div class="stars">${starsHTML(p.rating)} <span>(${p.rating}.0)</span></div>
        <h3>${p.name}</h3>
        <div class="price-row">
          <span class="price">$${p.price}</span>
          ${oldPrice}
        </div>
        <button class="add-to-cart" data-id="${p.id}">Add to Cart</button>
      </div>
    </div>`;
}

function showToast(msg) {
  const t = document.createElement("div");
  t.textContent = msg;
  Object.assign(t.style, {
    position: "fixed", bottom: "80px", right: "28px",
    background: "#111", color: "#fff",
    padding: "13px 22px", borderRadius: "10px",
    fontSize: "14px", zIndex: "300",
    boxShadow: "0 4px 20px rgba(0,0,0,.22)",
    transition: "opacity .4s", fontFamily: "var(--font-body)",
  });
  document.body.appendChild(t);
  setTimeout(() => { t.style.opacity = "0"; setTimeout(() => t.remove(), 400); }, 2200);
}

/* render products */
const newGrid = document.getElementById("new-grid");
const featuredGrid = document.getElementById("featured-grid");

DATA.products.slice(0, 4).forEach(p => newGrid.insertAdjacentHTML("beforeend", productCardHTML(p)));
DATA.products.forEach(p => featuredGrid.insertAdjacentHTML("beforeend", productCardHTML(p)));

// Cart click delegation
document.addEventListener("click", e => {
  const btn = e.target.closest(".add-to-cart");
  if (!btn) return;
  const id = parseInt(btn.dataset.id);
  const product = DATA.products.find(p => p.id === id);
  cartCount++;
  document.getElementById("cart-count").textContent = cartCount;
  showToast(`✓ ${product?.name || "Item"} added to cart`);
});

/* filter tabs by category */
document.getElementById("filter-tabs").addEventListener("click", e => {
  const btn = e.target.closest(".tab");
  if (!btn) return;
  document.querySelectorAll(".tab").forEach(t => t.classList.remove("active"));
  btn.classList.add("active");
  const filter = btn.dataset.filter;
  featuredGrid.querySelectorAll(".product-card").forEach(card => {
    card.style.display =
      filter === "all" || card.dataset.tag === filter ? "" : "none";
  });
});

/* hero slider */
let heroIdx = 0;
const heroImgEl = document.getElementById("hero-img");
const heroEyebrow = document.getElementById("hero-eyebrow");
const heroTitle = document.getElementById("hero-title");
const heroDescEl = document.getElementById("hero-desc");
const heroDotsEl = document.getElementById("hero-dots");

DATA.hero.forEach((_, i) => {
  const d = document.createElement("button");
  d.className = "dot" + (i === 0 ? " active" : "");
  d.setAttribute("aria-label", `Slide ${i + 1}`);
  d.addEventListener("click", () => goHero(i));
  heroDotsEl.appendChild(d);
});

function goHero(i) {
  heroIdx = i;
  const s = DATA.hero[i];
  // Fade out, swap, fade in
  heroImgEl.style.opacity = "0";
  setTimeout(() => {
    heroImgEl.src = s.img;
    heroImgEl.style.opacity = "1";
  }, 300);
  heroEyebrow.textContent = s.eyebrow;
  heroTitle.textContent = s.title;
  heroDescEl.textContent = s.desc;
  document.querySelectorAll("#hero-dots .dot").forEach((d, j) => d.classList.toggle("active", j === i));
}

goHero(0);
document.getElementById("hero-prev").addEventListener("click", () => goHero((heroIdx - 1 + DATA.hero.length) % DATA.hero.length));
document.getElementById("hero-next").addEventListener("click", () => goHero((heroIdx + 1) % DATA.hero.length));

let heroTimer = setInterval(() => goHero((heroIdx + 1) % DATA.hero.length), 5000);
const heroEl = document.getElementById("hero");
heroEl.addEventListener("mouseenter", () => clearInterval(heroTimer));
heroEl.addEventListener("mouseleave", () => { heroTimer = setInterval(() => goHero((heroIdx + 1) % DATA.hero.length), 5000); });

/* experts render */
const expertsGrid = document.getElementById("experts-grid");
DATA.experts.forEach(e => {
  expertsGrid.insertAdjacentHTML("beforeend", `
    <div class="expert-card">
      <div class="expert-img-wrap">
        <img src="${e.img}" alt="${e.name}" loading="lazy" />
      </div>
      <h4>${e.name}</h4>
      <p>${e.role}</p>
    </div>`);
});

/* blog section render */
const blogGrid = document.getElementById("blog-grid");
DATA.blog.forEach(post => {
  blogGrid.insertAdjacentHTML("beforeend", `
    <article class="blog-card">
      <div class="blog-img">
        <img src="${post.img}" alt="${post.title}" loading="lazy" />
      </div>
      <div class="blog-body">
        <div class="blog-meta-top">
          <span class="blog-tag">${post.tag}</span>
          <span class="blog-date">${post.date}</span>
        </div>
        <h3>${post.title}</h3>
        <p>${post.excerpt}</p>
        <a href="#" class="blog-link">Continue Reading <i class="fa fa-arrow-right"></i></a>
        <div class="blog-footer">
          <span><i class="fa fa-comment"></i> 0</span>
          <span><i class="fa fa-heart"></i> 0</span>
        </div>
      </div>
    </article>`);
});

/* reviews slider  */
let testIdx = 0;
const testTextEl = document.getElementById("test-text");
const testNameEl = document.getElementById("test-name");
const testRoleEl = document.getElementById("test-role");
const testAvatar = document.getElementById("test-avatar");
const testDotsEl = document.getElementById("test-dots");

testTextEl.style.transition = "opacity .3s";

DATA.testimonials.forEach((_, i) => {
  const d = document.createElement("button");
  d.className = "dot" + (i === 0 ? " active" : "");
  d.setAttribute("aria-label", `Testimonial ${i + 1}`);
  d.addEventListener("click", () => goTest(i));
  testDotsEl.appendChild(d);
});

function goTest(i) {
  testIdx = i;
  testTextEl.style.opacity = "0";
  setTimeout(() => {
    const t = DATA.testimonials[i];
    testTextEl.textContent = t.text;
    testNameEl.textContent = t.name;
    testRoleEl.textContent = t.role;
    testAvatar.src = t.avatar;
    testTextEl.style.opacity = "1";
  }, 220);
  testDotsEl.querySelectorAll(".dot").forEach((d, j) => d.classList.toggle("active", j === i));
}

goTest(0);
document.getElementById("test-prev").addEventListener("click", () => goTest((testIdx - 1 + DATA.testimonials.length) % DATA.testimonials.length));
document.getElementById("test-next").addEventListener("click", () => goTest((testIdx + 1) % DATA.testimonials.length));
setInterval(() => goTest((testIdx + 1) % DATA.testimonials.length), 6000);

/* nav bar rendering in mobile  */
const navbar = document.getElementById("navbar");
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("nav-links");

window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 40);
  document.getElementById("back-to-top").classList.toggle("visible", window.scrollY > 400);
});

hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("open");
  hamburger.classList.toggle("open");
});

/* announcement bar */
document.querySelector(".close-bar").addEventListener("click", () => {
  document.getElementById("ann-bar").style.display = "none";
});

/* newsletter */
document.getElementById("newsletter-form").addEventListener("submit", function (e) {
  e.preventDefault();
  this.style.display = "none";
  document.getElementById("nl-confirm").style.display = "block";
});

/* back to top */
document.getElementById("back-to-top").addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});