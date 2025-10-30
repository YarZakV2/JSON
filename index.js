const bookmarkInput = document.getElementById('bookmarkInput');
const addBookmarkBtn = document.getElementById('addBookmarkBtn');
const bookmarkList = document.getElementById('bookmarkList');

let bookmarks = JSON.parse(localStorage.getItem('bookmarks')) || [];

function renderBookmarks() {
  bookmarkList.innerHTML = '';
  bookmarks.forEach((url, index) => {
    const li = document.createElement('li');
    li.innerHTML = `
      <a href="${url}" target="_blank">${url}</a>
      <div>
        <button onclick="editBookmark(${index})">✏️</button>
        <button class="delete" onclick="deleteBookmark(${index})">🗑️</button>
      </div>
    `;
    bookmarkList.appendChild(li);
  });
}

function saveBookmarks() {
  localStorage.setItem('bookmarks', JSON.stringify(bookmarks));
  renderBookmarks();
}

addBookmarkBtn.addEventListener('click', () => {
  const url = bookmarkInput.value.trim();
  if (url) {
    bookmarks.push(url);
    bookmarkInput.value = '';
    saveBookmarks();
  }
});

function deleteBookmark(index) {
  bookmarks.splice(index, 1);
  saveBookmarks();
}

function editBookmark(index) {
  const newUrl = prompt('Редагувати посилання:', bookmarks[index]);
  if (newUrl) {
    bookmarks[index] = newUrl;
    saveBookmarks();
  }
}

renderBookmarks();

const username = document.getElementById('username');
const password = document.getElementById('password');
const saveBtn = document.getElementById('saveBtn');

username.value = localStorage.getItem('username') || '';
password.value = localStorage.getItem('password') || '';

saveBtn.addEventListener('click', () => {
  localStorage.setItem('username', username.value);
  localStorage.setItem('password', password.value);
  alert('Дані збережено!');
});

const products = [
  { name: 'Ноутбук', price: 1200, description: 'Потужний і швидкий.' },
  { name: 'Мишка', price: 25, description: 'Безпровідна і зручна.' },
  { name: 'Клавіатура', price: 60, description: 'Механічна та приємна.' },
  { name: 'Монітор', price: 200, description: 'Full HD дисплей.' },
  { name: 'Навушники', price: 80, description: 'З гарним звуком.' },
];

const searchInput = document.getElementById('searchInput');
const productList = document.getElementById('productList');

function renderProducts(list) {
  productList.innerHTML = '';
  list.forEach((p) => {
    const li = document.createElement('li');
    li.classList.add('product-item');
    li.innerHTML = `
      <h2>${p.name}</h2>
      <p class="price">Price: ${p.price}$</p>
      <p class="description">${p.description}</p>
    `;
    productList.appendChild(li);
  });
}

renderProducts(products);

searchInput.addEventListener('input', (e) => {
  const search = e.target.value.toLowerCase();
  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(search)
  );
  renderProducts(filtered);
});
