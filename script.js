const IMG = {
  sandwich:   'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=400&q=75',
  tikka:      'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=400&q=75',
  fajita:     'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400&q=75',
  club:       'https://images.unsplash.com/photo-1551782450-a2132b4ba21d?w=400&q=75',
  broast:     'https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=400&q=75',
  chestpiece: 'https://images.unsplash.com/photo-1598103442097-8b74394b95c1?w=400&q=75',
  drumstick:  'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=400&q=75',
  fries:      'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400&q=75',
  cheesefries:'https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?w=400&q=75',
  spiral:     'https://images.unsplash.com/photo-1619881590738-a111d176d906?w=400&q=75',
  hotshot:    'https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=400&q=75',
  wings:      'https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=400&q=75',
  pasta:      'https://images.unsplash.com/photo-1612874742237-6526221588e3?w=400&q=75',
  burger:     'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&q=75',
  zingerburg: 'https://images.unsplash.com/photo-1550547660-d9450f859349?w=400&q=75',
  doubeburg:  'https://images.unsplash.com/photo-1561758033-d89a9ad46330?w=400&q=75',
  vegburg:    'https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=400&q=75',
  roll:       'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=400&q=75',
  zingroll:   'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=400&q=75',
  deal:       'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&q=75',
  pizza:      'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&q=75',
  pizzaspec:  'https://images.unsplash.com/photo-1571066811602-716837d681de?w=400&q=75',
  pizzasig:   'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&q=75',
  biryani:    'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400&q=75',
  chicbiryani:'https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=400&q=75',
};

const menuData = {
  sandwich:[
    {name:'Chicken Tikka S',price:'Rs 350',img:IMG.tikka,desc:'Tender chicken tikka with fresh veggies and chutney in a toasted bun.'},
    {name:'Chicken Fajita S',price:'Rs 350',img:IMG.fajita,desc:'Spicy fajita-style chicken with bell peppers and creamy sauce.'},
    {name:'Club Sandwich',price:'Rs 500',img:IMG.club,desc:'Triple-decker classic club with chicken, egg and fresh greens.'},
    {name:'Malai Botti S',price:'Rs 400',img:IMG.sandwich,desc:'Creamy malai botti marinated chicken in a soft sandwich.'},
    {name:'Vegetable S',price:'Rs 250',img:IMG.vegburg,desc:'Crispy veggie-filled sandwich with house sauces.'},
    {name:'Pizza Sandwich',price:'Rs 500',img:IMG.pizzaspec,desc:'Pizza-flavoured loaded sandwich with mozzarella and sauce.'},
    {name:'Special Crunchy S',price:'Rs 500',img:IMG.broast,desc:'Extra crunchy fried chicken sandwich — our best seller.'},
  ],
  broast:[
    {name:'Single Chest Piece',price:'Rs 330',img:IMG.chestpiece,desc:'Juicy single broasted chicken chest piece, crispy outside tender inside.'},
    {name:'QTR Chest Broast',price:'Rs 500',img:IMG.broast,desc:'Quarter chicken chest, perfectly seasoned and broasted golden.'},
    {name:'QTR Leg Broast',price:'Rs 470',img:IMG.drumstick,desc:'Quarter chicken leg broast — crispy skin, juicy meat.'},
    {name:'Mayo QTR Special',price:'Rs 550',img:IMG.broast,desc:'Quarter broast served with signature mayo dip.'},
    {name:'Masala QTR',price:'Rs 550',img:IMG.hotshot,desc:'Spicy masala-coated quarter broast with tangy chutney.'},
    {name:'Drum Stick (2 Piece)',price:'Rs 400',img:IMG.drumstick,desc:'Two perfectly broasted drumsticks with dipping sauce.'},
  ],
  snacks:[
    {name:'Regular Fries',price:'Half Rs 120 / Full Rs 200',img:IMG.fries,desc:'Classic crispy golden fries lightly salted.'},
    {name:'Large Fries',price:'Half Rs 180 / Full Rs 300',img:IMG.fries,desc:'A bigger portion of our signature crispy fries.'},
    {name:'Mayo Fries',price:'Half Rs 180 / Full Rs 300',img:IMG.cheesefries,desc:'Crispy fries drizzled with creamy mayo sauce.'},
    {name:'Masala Special Fries',price:'Half Rs 180 / Full Rs 300',img:IMG.cheesefries,desc:'Fries tossed in our secret masala blend.'},
    {name:'Pizza Special Fries',price:'Half Rs 300 / Full Rs 500',img:IMG.cheesefries,desc:'Fries loaded with pizza sauce and mozzarella.'},
    {name:'Special Matka Fries',price:'Half Rs 300 / Full Rs 550',img:IMG.cheesefries,desc:'Served in a matka pot — fries with special spice mix.'},
    {name:'Cheese Loaded Fries',price:'Half Rs 300 / Full Rs 600',img:IMG.cheesefries,desc:'Generously topped with melted cheddar and jalapeños.'},
    {name:'Spicy Loaded Fries',price:'Half Rs 300 / Full Rs 550',img:IMG.cheesefries,desc:'Fire-hot loaded fries for spice lovers.'},
    {name:'Potato Spiral',price:'Half Rs 150 / Full Rs 600',img:IMG.spiral,desc:'Fun spiral-cut potato on a stick, crispy and seasoned.'},
  ],
  hotshot:[
    {name:'5 Hot Shot',price:'Rs 350',img:IMG.hotshot,desc:'5 pieces of our fiery hot shots — bite-sized crispy chicken bites.'},
    {name:'10 Hot Shot',price:'Rs 650',img:IMG.hotshot,desc:'10 hot shots — perfect for sharing or solo snacking.'},
    {name:'7 Wings',price:'Rs 500',img:IMG.wings,desc:'7 crispy chicken wings, sauced and ready to devour.'},
    {name:'14 Wings',price:'Rs 900',img:IMG.wings,desc:'14 wings — the full platter for a crowd.'},
  ],
  pasta:[
    {name:'Cream Pasta',price:'Half Rs 320 / Full Rs 600',img:IMG.pasta,desc:'Classic creamy white sauce pasta with Italian herbs.'},
    {name:'Malai Botti Pasta',price:'Half Rs 320 / Full Rs 600',img:IMG.pasta,desc:'Pasta tossed with tender malai botti chunks in cream sauce.'},
    {name:'Day & Night Pasta',price:'Half Rs 350 / Full Rs 650',img:IMG.pasta,desc:'Our signature pasta — spicy red &amp; creamy white swirl.'},
  ],
  burgers:[
    {name:'Zinger Burger',price:'Rs 400',img:IMG.zingerburg,desc:'Our legendary crispy zinger fillet in a brioche bun.'},
    {name:'Zinger Cheese',price:'Rs 500',img:IMG.zingerburg,desc:'Zinger fillet topped with melted cheese.'},
    {name:'Zinger Double Decker',price:'Rs 650',img:IMG.doubeburg,desc:'Double the fillets, double the crunch.'},
    {name:'Chicken Double Burger',price:'Rs 650',img:IMG.doubeburg,desc:'Two juicy chicken patties stacked high.'},
    {name:'Chapli Kabab Burger',price:'Rs 330',img:IMG.burger,desc:'Traditional chapli kabab served in a soft bun.'},
    {name:'Vegi Burger',price:'Rs 350',img:IMG.vegburg,desc:'Crispy veggie patty with fresh slaw and sauces.'},
    {name:'Jumbo Zinger',price:'Rs 300',img:IMG.zingerburg,desc:'Jumbo-sized zinger for the big appetite.'},
    {name:'Mayo Garlic Burger',price:'Rs 460',img:IMG.burger,desc:'Chicken patty loaded with garlic mayo — addictively good.'},
  ],
  rolls:[
    {name:'Chicken Chattni Roll',price:'Rs 330',img:IMG.roll,desc:'Tender chicken with tangy green chutney wrapped in paratha.'},
    {name:'Zinger Roll',price:'Rs 400',img:IMG.zingroll,desc:'Crispy zinger fillet rolled with sauces in soft bread.'},
    {name:'Special Karachi Roll',price:'Rs 400',img:IMG.roll,desc:'Street-style Karachi roll — a city favourite.'},
    {name:'Special Chapatha Roll',price:'Rs 450',img:IMG.roll,desc:'Loaded chapatha roll with our special mix.'},
    {name:'Pizza Paratha',price:'Rs 550',img:IMG.pizzaspec,desc:'Pizza-style filling wrapped in a crispy paratha.'},
    {name:'Malai Botti Roll',price:'Rs 450',img:IMG.roll,desc:'Creamy malai botti chicken in a warm roll.'},
    {name:'Chicken Cheese Roll',price:'Rs 450',img:IMG.roll,desc:'Melted cheese and chicken wrapped snugly.'},
    {name:'Mayo Roll',price:'Rs 400',img:IMG.roll,desc:'Chicken roll with generous mayo and crunchy greens.'},
    {name:'Kabab Spring Roll',price:'Rs 400',img:IMG.roll,desc:'Crispy spring roll stuffed with spiced kabab mix.'},
    {name:'Veggie Roll',price:'Rs 300',img:IMG.vegburg,desc:'Fresh vegetables in a crispy roll — light and tasty.'},
  ],
};

const deals = [
  {num:1, items:['1 Zinger Burger','1 Chattni Roll','1 Zinger Roll','345 ml Drink'], price:'Rs 660', img:IMG.deal},
  {num:2, items:['1 Zinger Burger','1 Qtr Chest Broast','345 ml Drink'], price:'Rs 900', img:IMG.broast},
  {num:3, items:['1 Zinger Burger','345 ml Drink'], price:'Rs 1100', img:IMG.zingerburg},
  {num:4, items:['1 Leg Broast or Special Chapatha Roll','1 Zinger Burger','1 Vegetable Burger','1 Zinger Roll','1 Chicken Chattni Roll','345 ml Drink'], price:'Rs 1250', img:IMG.deal},
  {num:5, items:['1 Zinger Burger','1 Qtr Chest Broast','1 Zinger Roll','1 Special Karachi Roll','345 ml Drink'], price:'Rs 1650', img:IMG.broast},
  {num:6, items:['2 Zinger Burger','2 Special Karachi Roll','2 Zinger Roll','345 ml Drink'], price:'Rs 3000', img:IMG.deal},
  {num:7, items:['1 Zinger Burger','1 Vegetable Burger','1 Chicken Burger','1 Zinger Roll','1 Vegetable Zinger Roll','1 Special Chapatha Roll','1 Chicken Chattni Roll'], price:'Rs 1950', img:IMG.deal},
  {num:10,items:['1 Small Pizza','1 Zinger Burger','1 Special Karachi Roll','345 ml Drink'], price:'Rs 850', img:IMG.pizza},
  {num:11,items:['1 Small Pizza','1 Small Pizza','1 Zinger Burger','1 Chattni Roll'], price:'Rs 1150', img:IMG.pizza},
  {num:12,items:['1 Large Pizza','1 Zinger Burger','1 Chattni Roll','345 ml Drink'], price:'Rs 1650', img:IMG.pizzaspec},
  {num:13,items:['1 Small Pizza','1 Medium Pizza','1 Large Pizza','1 Liter Drink'], price:'Rs 2600', img:IMG.pizzasig},
  {num:14,items:['2 Large Pizza','2 Chest Broast','2 Zinger Burger','1 Liter Drink'], price:'Rs 4000', img:IMG.deal},
  {num:16,items:['1 Medium Pizza','1 Qtr Chest Broast','1 Special Karachi Roll','345 ml Drink'], price:'Rs 1700', img:IMG.pizza},
  {num:17,items:['4 Small Pizza','4 Chest Broast','4 Zinger Burger','4 Zinger Roll','1 Liter Drink'], price:'Rs 3500', img:IMG.deal},
  {num:18,items:['4 Large Pizza','4 Zinger Burger','2 Zinger Burger','4 Chest Broast','4 Zinger Roll','4 Chicken Chattni Roll','1 Liter Drink'], price:'Rs 8000', img:IMG.pizzasig},
];

const pizzaData = {
  regular:{label:'Regular Flavour',color:'var(--yellow)',items:[
    {name:'Chicken Tikka',img:IMG.pizza},
    {name:'Chicken Fajita',img:IMG.pizza},
    {name:'Chicken Donut Pizza',img:IMG.pizzaspec},
    {name:'Veggie Lover',img:IMG.vegburg},
  ]},
  special:{label:'Special Pizza',color:'var(--red)',items:[
    {name:'Creamy Pizza',img:IMG.pizza},
    {name:'Supreme Pizza',img:IMG.pizzaspec},
    {name:'Malai Boti Pizza',img:IMG.pizza},
    {name:'Tikka Special Pizza',img:IMG.tikka},
    {name:'Chicken Cheese Loaded',img:IMG.cheesefries},
    {name:'Chicken Achari Pizza',img:IMG.pizza},
  ]},
  signature:{label:'Day & Night Special',color:'var(--gold)',items:[
    {name:'Crown Crust Pizza',prices:{S:600,M:950,L:1500},img:IMG.pizzasig},
    {name:'Kabab Crust Pizza',prices:{S:600,M:950,L:1500},img:IMG.pizzasig},
    {name:'Royal Kabab Pizza',prices:{S:600,M:950,L:1500},img:IMG.pizzasig},
    {name:'Afghani Pizza',prices:{S:600,M:950,L:1500},img:IMG.pizzasig},
    {name:'City Special Pizza',prices:{S:600,M:950,L:1500},img:IMG.pizzasig},
    {name:'Bonfire Pizza',prices:{M:1300,L:1800},img:IMG.pizzasig},
  ]},
};

const biryaniData = [
  {name:'Plain Biryani',img:IMG.biryani,weights:[{g:'250 g',p:'Rs 150'},{g:'500 g',p:'Rs 280'},{g:'1 kg',p:'Rs 550'}]},
  {name:'Chicken Biryani',img:IMG.chicbiryani,weights:[{g:'250 g',p:'Rs 200'},{g:'500 g',p:'Rs 370'},{g:'1 kg',p:'Rs 700'}]},
];

const featured = [
  {name:'Special Crunchy Sandwich',price:'Rs 500',img:IMG.broast},
  {name:'Cheese Loaded Fries',price:'Rs 600',img:IMG.cheesefries},
  {name:'Zinger Double Decker',price:'Rs 650',img:IMG.doubeburg},
  {name:'Chicken Biryani (1kg)',price:'Rs 700',img:IMG.chicbiryani},
  {name:'Crown Crust Pizza (L)',price:'Rs 1500',img:IMG.pizzasig},
  {name:'7 Wings',price:'Rs 500',img:IMG.wings},
  {name:'Day & Night Pasta',price:'Rs 650',img:IMG.pasta},
  {name:'Deal 5',price:'Rs 1650',img:IMG.deal},
];

// ══════════════════════════════════════
//  CART STATE
// ══════════════════════════════════════
let cart = [];
let lbItem = null;
let lbQtyVal = 1;

// ══════════════════════════════════════
//  RENDER FUNCTIONS
// ══════════════════════════════════════
function renderFeatured(){
  const track = document.getElementById('sliderTrack');
  track.innerHTML = featured.map(f=>`
    <div class="feat-card" onclick="openLightboxItem('${esc(f.name)}','${esc(f.price)}','${f.img}','${esc(f.name)} — a fan favourite at Day & Night Fast Food.')">
      <img src="${f.img}" alt="${esc(f.name)}" loading="lazy">
      <div class="feat-overlay">
        <div class="feat-name">${f.name}</div>
        <div class="feat-price">${f.price}</div>
      </div>
      <button class="feat-add" onclick="event.stopPropagation();addToCart('${esc(f.name)}','${esc(f.price)}','${f.img}')">+</button>
    </div>
  `).join('');
}

function renderMenu(){
  const container = document.getElementById('menuCats');
  let html = '';
  for(const [cat, items] of Object.entries(menuData)){
    html += `<div class="menu-category${cat==='sandwich'?' active':''} menu-grid" id="cat-${cat}">`;
    items.forEach((item,i)=>{
      html += `
        <div class="menu-card" style="animation-delay:${i*0.06}s" onclick="openLightboxItem('${esc(item.name)}','${esc(item.price)}','${item.img}','${esc(item.desc)}')">
          <img class="mc-img" src="${item.img}" alt="${esc(item.name)}" loading="lazy">
          <div class="mc-body">
            <div class="mc-top">
              <div>
                <div class="mc-name">${item.name}</div>
                <div class="mc-note">${item.price}</div>
              </div>
              <div class="mc-price">${item.price.replace('Rs ','').split('/')[0].trim().startsWith('H')?'':'Rs '+item.price.replace('Rs ','').split('/')[0].trim()}</div>
            </div>
            <button class="mc-add" onclick="event.stopPropagation();addToCart('${esc(item.name)}','${esc(item.price)}','${item.img}')">+ Add to Order</button>
          </div>
        </div>`;
    });
    html += '</div>';
  }
  container.innerHTML = html;
}

function renderDeals(){
  const g = document.getElementById('dealsGrid');
  g.innerHTML = deals.map((d,i)=>`
    <div class="deal-card" style="animation-delay:${i*0.06}s">
      <img class="deal-img" src="${d.img}" alt="Deal ${d.num}" loading="lazy">
      <div class="deal-body">
        <div class="deal-top">
          <span class="deal-label">Deal ${d.num}</span>
          <span class="deal-price">${d.price}</span>
        </div>
        <ul class="deal-items">${d.items.map(it=>`<li>${it}</li>`).join('')}</ul>
        <button class="deal-add" onclick="addToCart('Deal ${d.num}','${d.price}','${d.img}')">+ Add Deal to Order</button>
      </div>
    </div>
  `).join('');
}

function renderPizza(){
  const c = document.getElementById('pizzaContainer');
  let html = '';
  for(const [key,tier] of Object.entries(pizzaData)){
    html += `<div class="pizza-tier-label" style="color:${tier.color}">${tier.label}</div><div class="pizza-grid">`;
    tier.items.forEach((p,i)=>{
      const prices = p.prices || {S:500,M:850,L:1300};
      const szHtml = Object.entries(prices).map(([sz,pr])=>
        `<div class="size-pill" onclick="addToCart('${esc(p.name)} (${sz})','Rs ${pr}','${p.img}')"><span class="sz">${sz}</span><span class="pr">${pr}</span></div>`
      ).join('');
      html += `
        <div class="pizza-card ${key}" style="animation-delay:${i*0.06}s" onclick="openLightboxItem('${esc(p.name)}','S: Rs ${prices.S||prices.M}','${p.img}','Delicious ${p.name} made fresh with premium ingredients.')">
          <img class="pc-img" src="${p.img}" alt="${esc(p.name)}" loading="lazy">
          <div class="pc-body">
            <div class="pc-name">${p.name}</div>
            <div class="size-row">${szHtml}</div>
            <button class="pc-add" onclick="event.stopPropagation();addToCart('${esc(p.name)}','Rs ${Object.values(prices)[0]}','${p.img}')">+ Add to Order</button>
          </div>
        </div>`;
    });
    html += '</div>';
  }
  c.innerHTML = html;
}

function renderBiryani(){
  const g = document.getElementById('biryaniGrid');
  g.innerHTML = biryaniData.map((b,i)=>`
    <div class="biryani-card" style="animation-delay:${i*0.1}s">
      <img class="bc-img" src="${b.img}" alt="${esc(b.name)}" loading="lazy">
      <div class="bc-body">
        <div class="bc-name">${b.name}</div>
        <div class="weight-row">
          ${b.weights.map(w=>`
            <div class="weight-item" onclick="addToCart('${esc(b.name)} (${w.g})','${w.p}','${b.img}')">
              <span class="wt">${w.g}</span><span class="wp">${w.p}</span>
            </div>`).join('')}
        </div>
      </div>
    </div>
  `).join('');
}

// ══════════════════════════════════════
//  CART
// ══════════════════════════════════════
function addToCart(name, price, img){
  const existing = cart.find(i=>i.name===name);
  if(existing){ existing.qty++; }
  else{ cart.push({name,price,img,qty:1}); }
  updateCartUI();
  showToast(`🛒 ${name} added!`);
}

function removeFromCart(name){
  cart = cart.filter(i=>i.name!==name);
  updateCartUI();
}

function changeQty(name, delta){
  const item = cart.find(i=>i.name===name);
  if(!item) return;
  item.qty += delta;
  if(item.qty <= 0) removeFromCart(name);
  else updateCartUI();
}

function updateCartUI(){
  const total = cart.reduce((s,i)=>s+i.qty,0);
  const countEl = document.getElementById('cartCount');
  countEl.textContent = total;
  countEl.classList.toggle('show', total>0);

  const itemsEl = document.getElementById('cartItems');
  const footerEl = document.getElementById('cartFooter');

  if(cart.length === 0){
    itemsEl.innerHTML = '<div class="cart-empty">🛒<br><span style="font-size:1rem;margin-top:10px;display:block">Your cart is empty</span></div>';
    footerEl.style.display = 'none';
    return;
  }
  footerEl.style.display = 'block';

  let priceTotal = 0;
  itemsEl.innerHTML = cart.map(item=>{
    const numPrice = parseInt((item.price.match(/\d+/)||[0])[0]);
    priceTotal += numPrice * item.qty;
    return `
      <div class="cart-item">
        <img class="ci-img" src="${item.img}" alt="${esc(item.name)}">
        <div class="ci-info">
          <div class="ci-name">${item.name}</div>
          <div class="ci-price">${item.price}</div>
          <div class="ci-qty">
            <button class="qty-btn" onclick="changeQty('${esc(item.name)}',-1)">−</button>
            <span class="qty-num">${item.qty}</span>
            <button class="qty-btn" onclick="changeQty('${esc(item.name)}',1)">+</button>
          </div>
        </div>
        <button class="ci-del" onclick="removeFromCart('${esc(item.name)}')" title="Remove">🗑️</button>
      </div>`;
  }).join('');

  document.getElementById('cartTotal').textContent = `Rs ${priceTotal.toLocaleString()}`;
}

function openCart(){ document.getElementById('cartDrawer').classList.add('open'); document.getElementById('cartOverlay').classList.add('open'); }
function closeCart(){ document.getElementById('cartDrawer').classList.remove('open'); document.getElementById('cartOverlay').classList.remove('open'); }

function checkout(){
  if(cart.length === 0) return;
  const msg = encodeURIComponent('Hello! I would like to order:\n' + cart.map(i=>`• ${i.name} x${i.qty} — ${i.price}`).join('\n'));
  window.open(`https://wa.me/923283459515?text=${msg}`, '_blank');
}

// ══════════════════════════════════════
//  LIGHTBOX
// ══════════════════════════════════════
function openLightboxItem(name, price, img, desc){
  lbItem = {name, price, img, desc};
  lbQtyVal = 1;
  document.getElementById('lbImg').src = img;
  document.getElementById('lbName').textContent = name;
  document.getElementById('lbPrice').textContent = price;
  document.getElementById('lbDesc').innerHTML = desc;
  document.getElementById('lbQtyNum').textContent = 1;
  document.getElementById('lightbox').classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeLightbox(){
  document.getElementById('lightbox').classList.remove('open');
  document.body.style.overflow = '';
}
function lbQty(d){
  lbQtyVal = Math.max(1, lbQtyVal+d);
  document.getElementById('lbQtyNum').textContent = lbQtyVal;
}
function lbAddToCart(){
  if(!lbItem) return;
  for(let i=0;i<lbQtyVal;i++) addToCart(lbItem.name, lbItem.price, lbItem.img);
  closeLightbox();
}
document.getElementById('lightbox').addEventListener('click', e=>{ if(e.target===e.currentTarget) closeLightbox(); });

// ══════════════════════════════════════
//  SEARCH
// ══════════════════════════════════════
const allItems = [];
(()=>{
  for(const [cat,items] of Object.entries(menuData)) items.forEach(i=>allItems.push({...i,cat}));
  featured.forEach(f=>{ if(!allItems.find(a=>a.name===f.name)) allItems.push({name:f.name,price:f.price,img:f.img,desc:'',cat:'featured'}); });
})();

function openSearch(){
  document.getElementById('searchOverlay').classList.add('open');
  setTimeout(()=>document.getElementById('searchInput').focus(),100);
}
function closeSearch(){
  document.getElementById('searchOverlay').classList.remove('open');
  document.getElementById('searchInput').value='';
  document.getElementById('searchResults').innerHTML='';
}
function doSearch(q){
  const res = document.getElementById('searchResults');
  if(!q.trim()){ res.innerHTML=''; return; }
  const hits = allItems.filter(i=>i.name.toLowerCase().includes(q.toLowerCase())).slice(0,8);
  res.innerHTML = hits.length
    ? hits.map(h=>`
        <div class="sr-item" onclick="closeSearch();openLightboxItem('${esc(h.name)}','${esc(h.price)}','${h.img}','${esc(h.desc||h.name+' — fresh and delicious.')}')">
          <img class="sr-img" src="${h.img}" alt="${esc(h.name)}">
          <div>
            <div class="sr-name">${h.name}</div>
            <div class="sr-price">${h.price}</div>
            <div class="sr-cat">${h.cat}</div>
          </div>
        </div>`).join('')
    : '<div style="color:rgba(255,255,255,.35);padding:20px;text-align:center">No results found</div>';
}
document.getElementById('searchOverlay').addEventListener('click',e=>{ if(e.target===e.currentTarget) closeSearch(); });
document.addEventListener('keydown',e=>{ if(e.key==='Escape'){ closeSearch(); closeLightbox(); } });

// ══════════════════════════════════════
//  MENU TABS
// ══════════════════════════════════════
document.getElementById('menuTabs').addEventListener('click',e=>{
  const btn = e.target.closest('.tab-btn');
  if(!btn) return;
  document.querySelectorAll('.tab-btn').forEach(b=>b.classList.remove('active'));
  document.querySelectorAll('.menu-category').forEach(c=>c.classList.remove('active'));
  btn.classList.add('active');
  const cat = document.getElementById('cat-'+btn.dataset.cat);
  if(cat) cat.classList.add('active');
});

// ══════════════════════════════════════
//  SLIDER
// ══════════════════════════════════════
function slide(dir){
  const t = document.getElementById('sliderTrack');
  t.scrollBy({left:dir*280,behavior:'smooth'});
}

// ══════════════════════════════════════
//  TOAST
// ══════════════════════════════════════
let toastTimer;
function showToast(msg){
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(()=>t.classList.remove('show'),2500);
}

// ══════════════════════════════════════
//  NAV & SCROLL
// ══════════════════════════════════════
window.addEventListener('scroll',()=>{
  const y = window.scrollY;
  document.getElementById('mainNav').classList.toggle('scrolled',y>60);
  document.getElementById('btt').classList.toggle('show',y>400);
  // active nav link
  const sections = ['home','menu','deals','pizza','biryani','contact'];
  for(let i=sections.length-1;i>=0;i--){
    const el = document.getElementById(sections[i]);
    if(el && window.scrollY >= el.offsetTop - 120){
      document.querySelectorAll('.nav-links a').forEach(a=>a.classList.remove('active'));
      const link = document.querySelector(`.nav-links a[href="#${sections[i]}"]`);
      if(link) link.classList.add('active');
      break;
    }
  }
});

function toggleMenu(){
  document.getElementById('navLinks').classList.toggle('open');
}
document.querySelectorAll('.nav-links a').forEach(a=>a.addEventListener('click',()=>{
  document.getElementById('navLinks').classList.remove('open');
}));

// ══════════════════════════════════════
//  LOADER
// ══════════════════════════════════════
window.addEventListener('load',()=>{
  renderFeatured();
  renderMenu();
  renderDeals();
  renderPizza();
  renderBiryani();
  setTimeout(()=>document.getElementById('loader').classList.add('out'),1600);
});

// ══════════════════════════════════════
//  UTILITY
// ══════════════════════════════════════
function esc(s){ return String(s).replace(/'/g,"\\'").replace(/"/g,'&quot;'); }

// Scroll reveal
const revealObs = new IntersectionObserver(entries=>{
  entries.forEach(e=>{
    if(e.isIntersecting){
      e.target.querySelectorAll('.menu-card,.deal-card,.pizza-card,.biryani-card,.feat-card').forEach((el,i)=>{
        el.style.animationDelay=(i*0.06)+'s';
        el.style.animationPlayState='running';
      });
    }
  });
},{threshold:0.08});
document.querySelectorAll('section,.featured').forEach(s=>revealObs.observe(s));
