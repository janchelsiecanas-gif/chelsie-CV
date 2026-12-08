/* =====================================================
   1. THINGS YOU CAN EDIT (names, prices, Facebook page)
   ===================================================== */

// Your Facebook page username (the part after facebook.com/)
const facebookPage = 'JNCrafties18';

// Bouquets in the catalog (prices are temporary)
const bouquets = [
  { name: 'Classic Red Rose',   price: 350, image: 'images/bouquets/classic-red-rose.jpg' },
  { name: 'Blue Tulip Bloom',   price: 199, image: 'images/bouquets/blue-tulip-bloom.jpg' },
  { name: 'Purple Tulip Dream', price: 199, image: 'images/bouquets/purple-tulip-dream.jpg' },
  { name: 'Bunny Pink Garden',  price: 329, image: 'images/bouquets/bunny-pink-garden.jpg' },
  { name: 'Thumbelina Bouquets',     price: 749, image: 'images/bouquets/rainbow-garden.jpg' },
  { name: 'Red Lotus',         price: 199, image: 'images/bouquets/red-cosmos.jpg' },
  { name: 'Blue Lotus',        price: 199, image: 'images/bouquets/blue-cosmos.jpg' },
  { name: 'Pink Rose Dream',    price: 199, image: 'images/bouquets/pink-rose-dream.jpg' },
  { name: 'Mini thumbelina Bouquets',   price: 549, image: 'images/bouquets/wildflower-kraft.jpg' },
  { name: 'Pink Gerbera',       price: 129, image: 'images/bouquets/pink-gerbera.jpg' },
  { name: 'Purple Lily tulips',        price: 129, image: 'images/bouquets/purple-lily.jpg' }
];

// Money bouquet: the customer types how much money it is worth and picks the bills.
// Our work fee = base fee + an extra fee for every 10 bills.
// (The money itself is provided by the customer.)
// Example: 10 bills = ₱200, 20 bills = ₱300, 30 bills = ₱400, 40 bills = ₱500
const moneyBaseFee = 100;
const moneyFeePer10Bills = 100;

// The bills the customer can choose from
const moneyBills = [20, 50, 100, 200, 500, 1000];

// Everything on the Customize page. The photo is found by the name:
// "Tiger Lily" -> images/flowers/tiger-lily.jpg
const flowerGroups = {
  'Flowers': [
    { name: 'Lily', price: 55 },
    { name: 'Tiger Lily', price: 60 },
    { name: 'Daisy', price: 60 },
    { name: 'Sunflower', price: 60 },
    { name: 'Hibiscus', price: 60 },
    { name: 'Gerbera', price: 60 },
    { name: 'Rose', price: 80 },
    { name: 'Carnation', price: 80 },
    { name: 'Cosmos', price: 50 },
    { name: 'Poppy', price: 60 },
    { name: 'Tulip', price: 45 },
    { name: 'Thistle', price: 70 }
  ],
  'Premium fillers': [
    { name: 'Stargazer', price: 120 },
    { name: 'Lotus', price: 100 },
    { name: 'Peony', price: 120 },
    { name: 'Sundrop', price: 120 },
    { name: 'Daffodil', price: 100 },
    { name: 'Lavender', price: 20 }
  ],
  'Leaves and small fillers': [
    { name: 'Spiral', price: 5 },
    { name: 'Leaf 1', price: 20 },
    { name: 'Leaf 2', price: 15 },
    { name: 'Leaf 3', price: 15 },
    { name: 'Leaf 4', price: 15 },
    { name: 'Leaf 5', price: 35 },
    { name: 'Leaf 6', price: 35 },
    { name: 'Eucalyptus', price: 25 },
    { name: 'Gypsophila', price: 20 },
    { name: 'Forget Me Not', price: 30 },
    { name: 'Lily of the Valley', price: 40 },
    { name: 'Mini Daisy', price: 35 }
  ],
  'Wrappers (2-tone)': [
    { name: 'Pink', price: 35, folder: 'wrappers' },
    { name: 'Purple', price: 35, folder: 'wrappers' },
    { name: 'Red', price: 35, folder: 'wrappers' },
    { name: 'Yellow', price: 35, folder: 'wrappers' },
    { name: 'Blue', price: 35, folder: 'wrappers' },
    { name: 'Green', price: 35, folder: 'wrappers' }
  ]
};

// Fuzzy wire colors (the hex code is just the little color dot)
const colors = [
  { name: 'Red Ice Purple', hex: '#b53fb5' },
  { name: 'Taro Purple', hex: '#a98be0' },
  { name: 'Light Purple', hex: '#d6c3ee' },
  { name: 'Rose Red Pink', hex: '#ff3d77' },
  { name: 'Deep Pink', hex: '#ff6fb0' },
  { name: 'Jade Pink', hex: '#f4b3c0' },
  { name: 'Wine Red', hex: '#7a1030' },
  { name: 'Burgundy Red', hex: '#8e1a2b' },
  { name: 'Big Red', hex: '#e0141e' },
  { name: 'Royal Blue', hex: '#2038c8' },
  { name: 'Deep Lack Blue', hex: '#1fa0e8' },
  { name: 'Light Blue', hex: '#a9d4f5' },
  { name: 'Moss Green', hex: '#1e5a2a' },
  { name: 'Army Green', hex: '#2f6b30' },
  { name: 'Light Army Green', hex: '#8cb83a' },
  { name: 'Deep Coffee', hex: '#4a2418' },
  { name: 'Orange Yellow', hex: '#ffa81c' },
  { name: 'Deep Yellow', hex: '#f4d000' },
  { name: 'White', hex: '#ffffff' }
];

// Ribbon colors (2 cm). Change the price if you want to charge for them.
const ribbons = [
  { name: 'Pink', price: 0 },
  { name: 'Purple', price: 0 },
  { name: 'Red', price: 0 },
  { name: 'Yellow', price: 0 },
  { name: 'Blue', price: 0 },
  { name: 'Green', price: 0 },
  { name: 'Fishtail ribbon', price: 0 }
];


/* =====================================================
   2. VARIABLES
   ===================================================== */

// The cart is saved in the browser, so it stays after a refresh
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Tabs on the Customize page: Money Bouquet first, then the flower groups
const tabNames = ['Money Bouquet', ...Object.keys(flowerGroups)];
let currentTab = 1; // which tab is open (1 = Flowers, 0 = Money Bouquet)


/* =====================================================
   3. SMALL HELPER FUNCTIONS
   ===================================================== */

// "Tiger Lily" -> "tiger-lily"
function makeSlug(name) {
  return name.toLowerCase().replaceAll(' ', '-');
}

function saveCart() {
  localStorage.setItem('cart', JSON.stringify(cart));
}

// Little message that pops up at the bottom
function showToast(message) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.add('show');

  setTimeout(() => {
    toast.classList.remove('show');
  }, 1800);
}

// The + and - buttons next to a quantity box
function changeInput(inputId, amount) {
  const input = document.getElementById(inputId);
  let newValue = Number(input.value) + amount;

  if (newValue < 1) {
    newValue = 1;
  }

  input.value = newValue;
}

function quantityHtml(inputId) {
  return `
    <div class="quantity">
      <button onclick="changeInput('${inputId}', -1)">−</button>
      <input id="${inputId}" type="number" min="1" value="1">
      <button onclick="changeInput('${inputId}', 1)">+</button>
    </div>
  `;
}


/* =====================================================
   4. SHOW ONE PAGE AT A TIME
   ===================================================== */

function showPage() {
  // The page name comes from the link, for example #catalog
  let pageName = location.hash.replace('#', '') || 'home';

  if (!document.getElementById(pageName)) {
    pageName = 'home';
  }

  document.querySelectorAll('.page').forEach((page) => {
    page.classList.remove('show');
  });

  document.getElementById(pageName).classList.add('show');
  window.scrollTo(0, 0);
}


/* =====================================================
   5. CATALOG PAGE
   ===================================================== */

function renderCatalog() {
  let html = '';

  bouquets.forEach((bouquet, index) => {
    html += `
      <div class="card">
        <img class="bouquet-photo" src="${bouquet.image}" alt="${bouquet.name}">
        <h3>${bouquet.name}</h3>
        <div class="price">₱${bouquet.price}</div>
        ${quantityHtml('bouquet-qty-' + index)}
        <button class="button button-small" onclick="addBouquet(${index})">Add to cart</button>
      </div>
    `;
  });

  document.getElementById('catalog-grid').innerHTML = html;
}

function addBouquet(index) {
  const bouquet = bouquets[index];
  const quantity = Number(document.getElementById('bouquet-qty-' + index).value) || 1;
  addToCart(bouquet.name, bouquet.price, quantity, '');
}


/* =====================================================
   6. CUSTOMIZE PAGE
   ===================================================== */

function renderTabs() {
  let html = '';

  tabNames.forEach((name, index) => {
    const activeClass = index === currentTab ? 'active' : '';
    const label = name === 'Money Bouquet' ? '💵 Money Bouquet' : name;
    html += `<button class="tab ${activeClass}" onclick="changeTab(${index})">${label}</button>`;
  });

  document.getElementById('tabs').innerHTML = html;
}

function changeTab(index) {
  currentTab = index;
  renderTabs();
  renderCustomize();
}

// Shows the money bouquet form or the flowers, depending on the open tab
function renderCustomize() {
  if (tabNames[currentTab] === 'Money Bouquet') {
    renderMoneyForm();
  } else {
    renderFlowers();
  }
}


// ----- Money bouquet -----

// Our work fee for a number of bills (rounded up to the next 10 bills)
function moneyFee(bills) {
  return moneyBaseFee + moneyFeePer10Bills * Math.ceil(bills / 10);
}

function renderMoneyForm() {
  let options = '';
  moneyBills.forEach((bill) => {
    options += `<option value="${bill}">₱${bill.toLocaleString()} bills</option>`;
  });

  document.getElementById('flower-grid').innerHTML = `
    <div class="money-box">
      <img class="money-photo" src="images/bouquets/money-bouquet2.jpg" alt="Money bouquet">
      <div class="money-form">
        <h3>Money Bouquet</h3>
        <label>How much money should the bouquet be worth?
          <input id="money-amount" type="number" min="20" placeholder="ex. 10000" oninput="updateMoneyInfo()">
        </label>
        <label>Choose the bills
          <select id="money-bill" onchange="updateMoneyInfo()">${options}</select>
        </label>
        <label>Special request (optional)
          <input id="money-note" type="text" placeholder="ex. new bills only">
        </label>
        <div class="note" id="money-info"></div>
        <button class="button button-small" onclick="addMoneyBouquet()">Add to cart</button>
        <div class="small-text">Want flowers in your money bouquet? Add them from the other tabs.</div>
      </div>
    </div>
  `;

  updateMoneyInfo();
}

// Works out how many bills and our fee. Gives back nothing if the amount does not work.
function getMoneyOrder() {
  const amount = Number(document.getElementById('money-amount').value);
  const bill = Number(document.getElementById('money-bill').value);

  if (!amount || amount < bill || amount % bill !== 0) {
    return null;
  }

  const bills = amount / bill;
  return { amount: amount, bill: bill, bills: bills, fee: moneyFee(bills) };
}

function updateMoneyInfo() {
  const info = document.getElementById('money-info');
  const amount = Number(document.getElementById('money-amount').value);
  const bill = Number(document.getElementById('money-bill').value);

  if (!amount) {
    info.textContent = 'Type how much money you want in the bouquet.';
    return;
  }

  const order = getMoneyOrder();

  if (!order) {
    const lower = Math.max(bill, Math.floor(amount / bill) * bill);
    const higher = lower + bill;
    info.textContent = `₱${amount.toLocaleString()} cannot be made with ₱${bill.toLocaleString()} bills only. Try ₱${lower.toLocaleString()} or ₱${higher.toLocaleString()}, or choose other bills.`;
    return;
  }

  let text = `₱${order.amount.toLocaleString()} = <b>${order.bills} bills</b> of ₱${order.bill.toLocaleString()}.<br>
    Our work fee: <b>₱${order.fee.toLocaleString()}</b>. The money is provided by you.`;

  if (order.bills > 100) {
    text += '<br><small>That is a lot of bills! We will confirm the final price on Messenger.</small>';
  }

  info.innerHTML = text;
}

function addMoneyBouquet() {
  const order = getMoneyOrder();

  if (!order) {
    showToast('Please check the amount and the bills');
    return;
  }

  const special = document.getElementById('money-note').value.trim();
  const name = `Money Bouquet (₱${order.amount.toLocaleString()} in ₱${order.bill.toLocaleString()} bills)`;

  let note = `${order.bills} bills · the money is provided by the customer`;
  if (special) {
    note += ' · ' + special;
  }

  addToCart(name, order.fee, 1, note);
}


// ----- Flowers and wrappers -----

function renderFlowers() {
  const groupName = tabNames[currentTab];
  const items = flowerGroups[groupName];
  let html = '';

  items.forEach((item, index) => {
    const folder = item.folder || 'flowers';
    const isWrapper = folder === 'wrappers';
    const photo = `images/${folder}/${makeSlug(item.name)}.jpg`;

    // Wrappers only need a photo. Flowers also need a color choice.
    let title = item.name;
    let priceText = 'per stem';
    let colorHtml = '';

    if (isWrapper) {
      title = item.name + ' wrapper';
      priceText = 'each';
    } else {
      let options = '';
      colors.forEach((color) => {
        options += `<option value="${color.name}">${color.name}</option>`;
      });

      colorHtml = `
        <div><span class="swatch" id="swatch-${index}"></span><span class="small-text">Available colors</span></div>
        <select id="color-${index}" onchange="updateSwatch(${index})">${options}</select>
      `;
    }

    html += `
      <div class="card">
        <img class="flower-photo" src="${photo}" alt="${item.name}">
        <h3>${title}</h3>
        <div class="price">₱${item.price} <span class="small-text">${priceText}</span></div>
        ${colorHtml}
        ${quantityHtml('flower-qty-' + index)}
        <button class="button button-small" onclick="addFlower(${index})">Add to cart</button>
      </div>
    `;
  });

  document.getElementById('flower-grid').innerHTML = html;

  // Show the first color dot
  items.forEach((item, index) => {
    if (document.getElementById('color-' + index)) {
      updateSwatch(index);
    }
  });
}

// Change the little color dot when a color is picked
function updateSwatch(index) {
  const colorName = document.getElementById('color-' + index).value;
  const color = colors.find((c) => c.name === colorName);
  document.getElementById('swatch-' + index).style.backgroundColor = color.hex;
}

function addFlower(index) {
  const item = flowerGroups[tabNames[currentTab]][index];
  const quantity = Number(document.getElementById('flower-qty-' + index).value) || 1;

  if (item.folder === 'wrappers') {
    addToCart(item.name + ' wrapper (2-tone)', item.price, quantity, '');
  } else {
    const color = document.getElementById('color-' + index).value;
    addToCart(`${item.name} (${color})`, item.price, quantity, '');
  }
}


/* =====================================================
   7. THE CART
   ===================================================== */

function addToCart(name, price, quantity, note) {
  // If the same item is already in the cart, just add to its quantity
  const sameItem = cart.find((item) => item.name === name && item.note === note);

  if (sameItem) {
    sameItem.quantity += quantity;
  } else {
    cart.push({ name: name, price: price, quantity: quantity, note: note });
  }

  saveCart();
  renderCart();
  showToast('Added to cart 🛒');
}

function changeQuantity(index, amount) {
  cart[index].quantity += amount;

  // Remove the item when the quantity goes to 0
  if (cart[index].quantity < 1) {
    cart.splice(index, 1);
  }

  saveCart();
  renderCart();
}

function removeItem(index) {
  cart.splice(index, 1);
  saveCart();
  renderCart();
}

function getTotal() {
  let total = 0;

  cart.forEach((item) => {
    total += item.price * item.quantity;
  });

  // Add the ribbon price (if any)
  if (cart.length > 0) {
    const ribbonName = document.getElementById('ribbon').value;
    const ribbon = ribbons.find((r) => r.name === ribbonName);
    total += ribbon.price;
  }

  return total;
}

function renderCart() {
  // Number on the cart icon
  let count = 0;
  cart.forEach((item) => {
    count += item.quantity;
  });
  document.getElementById('cart-count').textContent = count;

  // List of items
  let html = '';

  if (cart.length === 0) {
    html = `<p class="note">Your cart is empty. Browse the <a href="#catalog">catalog</a> or <a href="#customize">customize</a> your own bouquet.</p>`;
  }

  cart.forEach((item, index) => {
    const noteHtml = item.note ? `<br><small>${item.note}</small>` : '';

    html += `
      <div class="cart-row">
        <div>
          <b>${item.name}</b>${noteHtml}
          <br><small>₱${item.price} each</small>
        </div>
        <div class="quantity">
          <button onclick="changeQuantity(${index}, -1)">−</button>
          <b>${item.quantity}</b>
          <button onclick="changeQuantity(${index}, 1)">+</button>
          <button onclick="removeItem(${index})">✕</button>
        </div>
      </div>
    `;
  });

  document.getElementById('cart-list').innerHTML = html;

  // Total and order text
  document.getElementById('total').textContent = cart.length > 0 ? 'Total: ₱' + getTotal() : '';
  document.getElementById('order-text').value = makeOrderText();
}

function renderRibbonOptions() {
  let html = '';

  ribbons.forEach((ribbon) => {
    const priceText = ribbon.price > 0 ? ` (+₱${ribbon.price})` : '';
    html += `<option value="${ribbon.name}">${ribbon.name}${priceText}</option>`;
  });

  document.getElementById('ribbon').innerHTML = html;
}


/* =====================================================
   8. SEND THE ORDER TO MESSENGER
   ===================================================== */

function makeOrderText() {
  if (cart.length === 0) {
    return '';
  }

  let text = 'Hi JNCrafties! I would like to order:\n\n';

  cart.forEach((item) => {
    const note = item.note ? ' — ' + item.note : '';
    text += `• ${item.quantity} × ${item.name}${note} — ₱${item.price * item.quantity}\n`;
  });

  text += '\nRibbon: ' + document.getElementById('ribbon').value;

  const message = document.getElementById('message').value.trim();
  if (message) {
    text += '\nCard message: ' + message;
  }

  text += '\n\nTotal: ₱' + getTotal();

  const name = document.getElementById('customer-name').value.trim();
  if (name) {
    text += '\nName: ' + name;
  }

  const contact = document.getElementById('customer-contact').value.trim();
  if (contact) {
    text += '\nContact: ' + contact;
  }

  return text;
}

// Copy text to the clipboard
function copyText(text) {
  if (navigator.clipboard) {
    return navigator.clipboard.writeText(text);
  }

  // Older way, in case the first one is not allowed
  const box = document.getElementById('order-text');
  box.select();
  document.execCommand('copy');
  return Promise.resolve();
}

function copyOrder() {
  copyText(document.getElementById('order-text').value)
    .then(() => showToast('Copied!'))
    .catch(() => showToast('Press and hold the text to copy'));
}

function sendOrder() {
  if (cart.length === 0) {
    showToast('Your cart is empty');
    return;
  }

  copyText(makeOrderText())
    .then(() => showToast('Order copied. Paste it in Messenger!'))
    .catch(() => showToast('Copy the order text below'));

  // Opens your Facebook page chat
  window.open('https://m.me/' + facebookPage, '_blank');
}


/* =====================================================
   9. START EVERYTHING
   ===================================================== */

window.addEventListener('hashchange', showPage);

renderRibbonOptions();
renderCatalog();
renderTabs();
renderCustomize();
renderCart();
showPage();
