// -- Simple Storefront Script (RTL / Arabic) --
const PRODUCTS = [
  {id:'P001', name:'بنطلون سبورت ستريتش', price:650, cat:'بنطلونات', main:'الأزياء الرياضية', img:'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=800&auto=format&fit=crop', desc:'قماش مرن ومريح للتمرين اليومي.'},
  {id:'P002', name:'تيشيرت دراي فت', price:350, cat:'تيشيرتات', main:'الأزياء الرياضية', img:'https://images.unsplash.com/photo-1520975916090-3105956dac38?q=80&w=800&auto=format&fit=crop', desc:'قماش سريع الجفاف، تهوية ممتازة.'},
  {id:'P003', name:'حذاء جري خفيف', price:1200, cat:'كوتشيات', main:'الأزياء الرياضية', img:'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=800&auto=format&fit=crop', desc:'ثبات عالي وراحة في المشي والجري.'},
  {id:'P004', name:'طقم لانجري دانتيل', price:480, cat:'اللانجري', main:'اللانجري', img:'https://images.unsplash.com/photo-1555679423-1f33396c0f49?q=80&w=800&auto=format&fit=crop', desc:'خامة ناعمة وتصميم أنثوي.'},
  {id:'P005', name:'بيجامة قطن صيفي', price:420, cat:'البيجامات', main:'البيجامات', img:'https://images.unsplash.com/photo-1550534791-2677533605a1?q=80&w=800&auto=format&fit=crop', desc:'راحة في النوم وقماش قطن 100%.'},
  {id:'P006', name:'واي بروتين 1 كجم', price:1850, cat:'المكملات الغذائية', main:'المكملات الغذائية', img:'https://images.unsplash.com/photo-1623065425907-ef43f6f2e4f1?q=80&w=800&auto=format&fit=crop', desc:'بروتين عالي الجودة لدعم التعافي العضلي.'},
  {id:'P007', name:'زجاجة مياه رياضية', price:180, cat:'الإكسسوارات', main:'الإكسسوارات', img:'https://images.unsplash.com/photo-1599769354900-9ddf53b65f06?q=80&w=800&auto=format&fit=crop', desc:'مانعة للتسرب وسهلة الحمل.'},
  {id:'P008', name:'مطاط مقاومة (مجموعات)', price:300, cat:'الأدوات الرياضية', main:'الأدوات الرياضية', img:'https://images.unsplash.com/photo-1596357395104-5e7e0c5cf0dd?q=80&w=800&auto=format&fit=crop', desc:'عدة مستويات مقاومة للتمارين المنزلية.'},
  {id:'P009', name:'روج مطفي ثابت', price:250, cat:'مستحضرات التجميل', main:'مستحضرات التجميل', img:'https://images.unsplash.com/photo-1616394584738-fc6e612bdc5b?q=80&w=800&auto=format&fit=crop', desc:'ألوان جذابة وثبات طويل.'},
  {id:'P010', name:'سوار يد أنيق', price:220, cat:'الإكسسوارات', main:'الإكسسوارات', img:'https://images.unsplash.com/photo-1603566234499-76ddc3b96ae8?q=80&w=800&auto=format&fit=crop', desc:'تصميم بسيط يناسب جميع الإطلالات.'},
];

// Helpers
const $ = (s, ctx=document) => ctx.querySelector(s);
const $$ = (s, ctx=document) => Array.from(ctx.querySelectorAll(s));
const fmt = n => n.toLocaleString('ar-EG');
const setYear = () => $('#year') && ($('#year').textContent = new Date().getFullYear());
const getCart = () => JSON.parse(localStorage.getItem('CART') || '[]');
const setCart = c => localStorage.setItem('CART', JSON.stringify(c));
const updateCartUI = () => { const c = getCart(); const el = $('#cartCount'); if(el) el.textContent = c.length; };

function renderProducts(list){
  const grid = $('#productGrid');
  if(!grid) return;
  grid.innerHTML = '';
  list.forEach(p => {
    const card = document.createElement('article');
    card.className = 'product';
    card.innerHTML = `
      <div class="img-wrap" style="position:relative">
        <img src="${p.img}" alt="${p.name}">
        ${p.price < 400 ? '<span class="badge">عرض</span>' : ''}
      </div>
      <div class="body">
        <a class="title" href="product.html?id=${encodeURIComponent(p.id)}">${p.name}</a>
        <div class="meta"><span class="tag">${p.cat}</span></div>
        <div class="price">${fmt(p.price)} ج.م</div>
        <div class="actions">
          <a class="btn" href="product.html?id=${encodeURIComponent(p.id)}">تفاصيل</a>
          <button class="btn-outline" data-add="${p.id}">أضف للسلة</button>
        </div>
      </div>
    `;
    grid.appendChild(card);
  });
}

function filterBy(term){
  const t = term.trim();
  if(!t || t === 'عرض الكل') return PRODUCTS;
  // match either main category or sub cat
  return PRODUCTS.filter(p => p.cat === t || p.main === t);
}

function searchBy(q){
  const s = q.trim().toLowerCase();
  if(!s) return PRODUCTS;
  return PRODUCTS.filter(p =>
    p.name.toLowerCase().includes(s) ||
    p.cat.toLowerCase().includes(s) ||
    p.main.toLowerCase().includes(s)
  );
}

// Home init
function initHome(){
  setYear(); updateCartUI();
  const url = new URL(location.href);
  const initial = url.searchParams.get('cat');
  renderProducts(initial ? filterBy(initial) : PRODUCTS);

  // "عرض الكل"
  $$('[data-action="view-all"]').forEach(b => b.addEventListener('click', () => renderProducts(PRODUCTS)));

  // category quick cards & nav links
  $$('[data-filter]').forEach(el => el.addEventListener('click', (e) => {
    const term = el.getAttribute('data-filter');
    renderProducts(filterBy(term));
  }));

  // add to cart
  $('#productGrid')?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-add]');
    if(!btn) return;
    const id = btn.getAttribute('data-add');
    const prod = PRODUCTS.find(p => p.id === id);
    const cart = getCart();
    cart.push({id: prod.id, name: prod.name, price: prod.price, qty: 1});
    setCart(cart); updateCartUI();
    btn.textContent = 'تمت الإضافة ✓';
    setTimeout(()=> btn.textContent = 'أضف للسلة', 1200);
  });

  // search bar toggle
  const sBtn = $('#searchBtn'), sBar = $('#searchBar'), sClose = $('#searchClose'), sInput = $('#searchInput');
  sBtn?.addEventListener('click', () => sBar?.classList.toggle('show'));
  sClose?.addEventListener('click', () => sBar?.classList.remove('show'));
  sInput?.addEventListener('input', () => renderProducts(searchBy(sInput.value)));

  // mobile nav
  const navToggle = $('#navToggle'), navLinks = $('#navLinks');
  navToggle?.addEventListener('click', () => navLinks?.classList.toggle('show'));
}

// Product page init
function initProduct(){
  setYear(); updateCartUI();
  const url = new URL(location.href);
  const id = url.searchParams.get('id');
  const p = PRODUCTS.find(x => x.id === id);
  if(!p){
    $('.product-page').innerHTML = '<p>لم يتم العثور على المنتج.</p>';
    return;
  }
  $('#prodImg').src = p.img;
  $('#prodName').textContent = p.name;
  $('#prodPrice').textContent = fmt(p.price);
  $('#prodDesc').textContent = p.desc;
  $('#prodCat').textContent = p.cat;
  $('#prodSku').textContent = 'SKU: ' + p.id;
  $('#waOrder').href = `https://wa.me/201000000000?text=اريد%20طلب%20${encodeURIComponent(p.name)}%20(${p.id})%20بسعر%20${p.price}%20جنيه`;

  $('#addToCart').addEventListener('click', () => {
    const cart = getCart();
    cart.push({id:p.id, name:p.name, price:p.price, qty:1});
    setCart(cart); updateCartUI();
    $('#addToCart').textContent = 'تمت الإضافة ✓';
  });
}

// Router
document.addEventListener('DOMContentLoaded', () => {
  if (location.pathname.endsWith('product.html')) initProduct();
  else initHome();
});
