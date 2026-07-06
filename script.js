// TheData
let books = JSON.parse(localStorage.getItem('lib_books')) || [
  { id: 1, name: 'JS Part 1', author: 'Mr.Tongsreng Tal', year: 2020, publisher: 'Rean&Rean', pages: 300, copies: 3 },
  { id: 2, name: 'JS Part 2', author: 'Mr.Tongsreng Tal', year: 2021, publisher: 'Rean&Rean', pages: 250, copies: 5 },
  { id: 3, name: 'HTML + CSS', author: 'Mr.Tongsreng Tal', year: 2019, publisher: 'ReanHub', pages: 410, copies: 1 },
  { id: 4, name: 'WebAPI', author: 'Mr.Hout', year: 2024, publisher: 'DevHub', pages: 180, copies: 7 },
];

let visitors = JSON.parse(localStorage.getItem('lib_visitors')) || [
  { id: 1, name: 'KimHeng', phone: '+855 10 364 436' },
  { id: 2, name: 'Lora', phone: '+855 11 243 345' },
  { id: 3, name: 'JonhWick', phone: '+855 12 445 677' },
];

let cards = JSON.parse(localStorage.getItem('lib_cards')) || [
  { id: 1, visitorId: 1, bookId: 1, borrowDate: '12.01.2026', returnDate: '20.01.2026' },
  { id: 2, visitorId: 2, bookId: 2, borrowDate: '15.01.2026', returnDate: null },
];

function saveAll() {
  localStorage.setItem('lib_books', JSON.stringify(books));
  localStorage.setItem('lib_visitors', JSON.stringify(visitors));
  localStorage.setItem('lib_cards', JSON.stringify(cards));
}

//Tab Switching
function restoreDeletedBookOne() {
  if (books.some(b => b.id === 1)) return;

  books.push({
    id: 1,
    name: 'JS Part 1',
    author: 'Mr.Tongsreng Tal',
    year: 2020,
    publisher: 'Rean&Rean',
    pages: 300,
    copies: 3
  });

  books.sort((a, b) => a.id - b.id);
  saveAll();
}

restoreDeletedBookOne();

function showSection(name) {

  document.querySelectorAll('.section').forEach(s => s.classList.add('hidden'));

  document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));

  document.getElementById('section-' + name).classList.remove('hidden');

  document.querySelectorAll('.tab').forEach(t => {
    if (t.getAttribute('onclick').includes(name)) {
      t.classList.add('active');
    }
  });

  if (name === 'books')    renderBooks(books);
  if (name === 'visitors') renderVisitors(visitors);
  if (name === 'cards')    renderCards(cards);
  if (name === 'stats')    renderStats();
}

//BookSection
function renderBooks(list) {
  const container = document.getElementById('books-list');

  if (list.length === 0) {
    container.innerHTML = '<p style="color:#999;padding:20px">No books found.</p>';
    return;
  }

  let rows = list.map(b => `
    <tr>
      <td>${b.id}</td>
      <td>${b.name}</td>
      <td>${b.author}</td>
      <td>${b.year}</td>
      <td>${b.publisher}</td>
      <td>${b.pages}</td>
      <td>${b.copies}</td>
      <td>
        <button class="icon-btn" onclick="openBookModal(${b.id})">Edit</button>
        <button class="icon-btn" onclick="deleteBook(${b.id})">Delete</button>
      </td>
    </tr>
  `).join('');

  container.innerHTML = `
    <table>
      <tr>
        <th>ID</th><th>Name</th><th>Author</th><th>Year</th>
        <th>Publisher</th><th>Pages</th><th>Copies</th><th>Edit</th>
      </tr>
      ${rows}
    </table>
  `;
}

function sortBooks() {
  const by = document.getElementById('book-sort').value;
  const sorted = [...books].sort((a, b) => {
    if (by === 'id') return a.id - b.id;
    if (by === 'copies') return b.copies - a.copies; // biggest first
    return a[by].toString().localeCompare(b[by].toString()); // alphabetical
  });
  renderBooks(sorted);
}

function searchBooks() {
  const term = document.getElementById('book-search').value.toLowerCase();
  const filtered = books.filter(b =>
    b.name.toLowerCase().includes(term) ||
    b.author.toLowerCase().includes(term) ||
    b.publisher.toLowerCase().includes(term)
  );
  renderBooks(filtered);
}

function deleteBook(id) {
  if (!confirm('Delete this book?')) return;
  books = books.filter(b => b.id !== id); 
  saveAll();
  renderBooks(books);
}
function openBookModal(id = null) {
  const book = id ? books.find(b => b.id === id) : null;
  const title = book ? 'Edit book' : 'Add new book';

  document.getElementById('modal-content').innerHTML = `
    <h3 style="margin-bottom:16px">${title}</h3>

    <div class="form-group">
      <label>Name</label>
      <input id="f-name" value="${book ? book.name : ''}" />
      <div class="error-msg" id="err-name"></div>
    </div>

    <div class="form-group">
      <label>Author</label>
      <input id="f-author" value="${book ? book.author : ''}" />
      <div class="error-msg" id="err-author"></div>
    </div>

    <div class="form-group">
      <label>Year</label>
      <input id="f-year" type="number" value="${book ? book.year : ''}" />
      <div class="error-msg" id="err-year"></div>
    </div>

    <div class="form-group">
      <label>Publisher</label>
      <input id="f-publisher" value="${book ? book.publisher : ''}" />
      <div class="error-msg" id="err-publisher"></div>
    </div>

    <div class="form-group">
      <label>Pages</label>
      <input id="f-pages" type="number" value="${book ? book.pages : ''}" />
      <div class="error-msg" id="err-pages"></div>
    </div>

    <div class="form-group">
      <label>Copies in library</label>
      <input id="f-copies" type="number" value="${book ? book.copies : ''}" />
      <div class="error-msg" id="err-copies"></div>
    </div>

    <button class="submit-btn" onclick="saveBook(${id})">Save</button>
  `;

  document.getElementById('modal-overlay').classList.remove('hidden');
}

function saveBook(id) {
  const name      = document.getElementById('f-name').value.trim();
  const author    = document.getElementById('f-author').value.trim();
  const year      = document.getElementById('f-year').value.trim();
  const publisher = document.getElementById('f-publisher').value.trim();
  const pages     = document.getElementById('f-pages').value.trim();
  const copies    = document.getElementById('f-copies').value.trim();

  let valid = true;

  if (!name) { document.getElementById('err-name').textContent = 'Required'; valid = false; }
  else document.getElementById('err-name').textContent = '';

  if (!author) { document.getElementById('err-author').textContent = 'Required'; valid = false; }
  else document.getElementById('err-author').textContent = '';

  if (!year || year < 0) { document.getElementById('err-year').textContent = 'Enter a valid year'; valid = false; }
  else document.getElementById('err-year').textContent = '';

  if (!publisher) { document.getElementById('err-publisher').textContent = 'Required'; valid = false; }
  else document.getElementById('err-publisher').textContent = '';

  if (pages === '' || pages < 0) { document.getElementById('err-pages').textContent = 'Must be 0 or more'; valid = false; }
  else document.getElementById('err-pages').textContent = '';

  if (copies === '' || copies < 0) { document.getElementById('err-copies').textContent = 'Must be 0 or more'; valid = false; }
  else document.getElementById('err-copies').textContent = '';

  if (!valid) return;

  if (id) {
    const book = books.find(b => b.id === id);
    book.name = name; book.author = author; book.year = +year;
    book.publisher = publisher; book.pages = +pages; book.copies = +copies;
  } 
  else {
    const newId = books.length ? Math.max(...books.map(b => b.id)) + 1 : 1;
    books.push({ id: newId, name, author, year: +year, publisher, pages: +pages, copies: +copies });
  }

  saveAll();
  closeModal();
  renderBooks(books);
}

//VisitorSection
function renderVisitors(list) {
  const container = document.getElementById('visitors-list');

  if (list.length === 0) {
    container.innerHTML = '<p style="color:#999;padding:20px">No visitors found.</p>';
    return;
  }

  let rows = list.map(v => `
    <tr>
      <td>${v.id}</td>
      <td>${v.name}</td>
      <td>${v.phone}</td>
      <td>
        <button class="icon-btn" onclick="openVisitorModal(${v.id})">Edit</button>
      </td>
    </tr>
  `).join('');

  container.innerHTML = `
    <table>
      <tr><th>ID</th><th>Name</th><th>Phone</th><th>Edit</th></tr>
      ${rows}
    </table>
  `;
}

function sortVisitors() {
  const by = document.getElementById('visitor-sort').value;
  const sorted = [...visitors].sort((a, b) => {
    if (by === 'id') return a.id - b.id;
    return a.name.localeCompare(b.name);
  });
  renderVisitors(sorted);
}

function searchVisitors() {
  const term = document.getElementById('visitor-search').value.toLowerCase();
  const filtered = visitors.filter(v =>
    v.name.toLowerCase().includes(term) ||
    v.phone.includes(term)
  );
  renderVisitors(filtered);
}

function openVisitorModal(id = null) {
  const visitor = id ? visitors.find(v => v.id === id) : null;
  const title = visitor ? 'Edit visitor' : 'New visitor';

  document.getElementById('modal-content').innerHTML = `
    <h3 style="margin-bottom:16px">${title}</h3>

    <div class="form-group">
      <label>Full name</label>
      <input id="f-vname" value="${visitor ? visitor.name : ''}" />
      <div class="error-msg" id="err-vname"></div>
    </div>

    <div class="form-group">
      <label>Phone number</label>
      <input id="f-vphone" value="${visitor ? visitor.phone : ''}" />
      <div class="error-msg" id="err-vphone"></div>
    </div>

    <button class="submit-btn" onclick="saveVisitor(${id})">Save</button>
  `;

  document.getElementById('modal-overlay').classList.remove('hidden');
}

function saveVisitor(id) {
  const name  = document.getElementById('f-vname').value.trim();
  const phone = document.getElementById('f-vphone').value.trim();
  let valid = true;

  if (!name) { document.getElementById('err-vname').textContent = 'Required'; valid = false; }
  else document.getElementById('err-vname').textContent = '';

  if (!phone || !/^[\d\s-]+$/.test(phone)) {
    document.getElementById('err-vphone').textContent = 'Numbers, spaces and dashes only';
    valid = false;
  } else document.getElementById('err-vphone').textContent = '';

  if (!valid) return;

  if (id) {
    const v = visitors.find(v => v.id === id);
    v.name = name; v.phone = phone;
  } else {
    const newId = visitors.length ? Math.max(...visitors.map(v => v.id)) + 1 : 1;
    visitors.push({ id: newId, name, phone });
  }

  saveAll();
  closeModal();
  renderVisitors(visitors);
}

//CardSection
function renderCards(list) {
  const container = document.getElementById('cards-list');

  if (list.length === 0) {
    container.innerHTML = '<p style="color:#999;padding:20px">No cards yet.</p>';
    return;
  }

  let rows = list.map(c => {
    const visitor = visitors.find(v => v.id === c.visitorId);
    const book    = books.find(b => b.id === c.bookId);
    const returnCell = c.returnDate
      ? c.returnDate
      : `<button class="return-btn" onclick="returnBook(${c.id})" title="Return book">Return</button>`;

    return `
      <tr>
        <td>${c.id}</td>
        <td>${visitor ? visitor.name : 'Unknown'}</td>
        <td>${book ? book.name : 'Unknown'}</td>
        <td>${c.borrowDate}</td>
        <td>${returnCell}</td>
      </tr>
    `;
  }).join('');

  container.innerHTML = `
    <table>
      <tr>
        <th>ID</th><th>Visitor</th><th>Book</th>
        <th>Borrow Date</th><th>Return Date</th>
      </tr>
      ${rows}
    </table>
  `;
}

function sortCards() {
  const by = document.getElementById('card-sort').value;
  const sorted = [...cards].sort((a, b) => {
    if (by === 'id') return a.id - b.id;
    if (!a.returnDate) return 1;
    if (!b.returnDate) return -1;
    return a.returnDate.localeCompare(b.returnDate);
  });
  renderCards(sorted);
}

function searchCards() {
  const term = document.getElementById('card-search').value.toLowerCase();
  const filtered = cards.filter(c => {
    const visitor = visitors.find(v => v.id === c.visitorId);
    const book    = books.find(b => b.id === c.bookId);
    return (
      (visitor && visitor.name.toLowerCase().includes(term)) ||
      (book && book.name.toLowerCase().includes(term))
    );
  });
  renderCards(filtered);
}

function returnBook(cardId) {
  const card = cards.find(c => c.id === cardId);
  if (!card) return;

  const today = new Date();
  card.returnDate = today.toLocaleDateString('en-GB').split('/').join('.');

  const book = books.find(b => b.id === card.bookId);
  if (book) book.copies += 1;

  saveAll();
  renderCards(cards);
}

function openCardModal() {

  const availableBooks = books.filter(b => b.copies > 0);

  if (availableBooks.length === 0) {
    alert('No books available to lend out right now!');
    return;
  }

  const visitorOptions = visitors.map(v =>
    `<option value="${v.id}">${v.name}</option>`
  ).join('');

  const bookOptions = availableBooks.map(b =>
    `<option value="${b.id}">${b.name} (${b.copies} left)</option>`
  ).join('');

  document.getElementById('modal-content').innerHTML = `
    <h3 style="margin-bottom:16px">New card</h3>

    <div class="form-group">
      <label>Visitor</label>
      <select id="f-visitor">${visitorOptions}</select>
      <div class="error-msg" id="err-visitor"></div>
    </div>

    <div class="form-group">
      <label>Book</label>
      <select id="f-book">${bookOptions}</select>
      <div class="error-msg" id="err-book"></div>
    </div>

    <button class="submit-btn" onclick="saveCard()">Save</button>
  `;

  document.getElementById('modal-overlay').classList.remove('hidden');
}

function saveCard() {
  const visitorId = +document.getElementById('f-visitor').value;
  const bookId    = +document.getElementById('f-book').value;

  if (!visitorId) { document.getElementById('err-visitor').textContent = 'Pick a visitor'; return; }
  if (!bookId)    { document.getElementById('err-book').textContent = 'Pick a book'; return; }

  const today = new Date().toLocaleDateString('en-GB').split('/').join('.');

  const newId = cards.length ? Math.max(...cards.map(c => c.id)) + 1 : 1;
  cards.push({ id: newId, visitorId, bookId, borrowDate: today, returnDate: null });

  const book = books.find(b => b.id === bookId);
  if (book) book.copies -= 1;

  saveAll();
  closeModal();
  renderCards(cards);
}

//StatisticSection
function renderStats() {
  const container = document.getElementById('stats-content');

  const bookCounts = {};
  cards.forEach(c => {
    bookCounts[c.bookId] = (bookCounts[c.bookId] || 0) + 1;
  });

  const visitorCounts = {};
  cards.forEach(c => {
    visitorCounts[c.visitorId] = (visitorCounts[c.visitorId] || 0) + 1;
  });

  const topBooks = Object.entries(bookCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([id, count]) => {
      const book = books.find(b => b.id === +id);
      return { name: book ? book.name : 'Unknown', count };
    });

  const topVisitors = Object.entries(visitorCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([id, count]) => {
      const visitor = visitors.find(v => v.id === +id);
      return { name: visitor ? visitor.name : 'Unknown', count };
    });

  container.innerHTML = `
    <div class="stats-grid">

      <div class="stats-block">
        <h3>TOP 5 POPULAR BOOKS</h3>
        ${topBooks.length === 0
          ? '<p style="color:#999;font-size:13px">No data yet</p>'
          : topBooks.map(b => `
              <div class="stats-item">
                <span>${b.name}</span>
                <span>${b.count} borrows</span>
              </div>
            `).join('')
        }
      </div>

      <div class="stats-block">
        <h3>TOP 5 ACTIVE VISITORS</h3>
        ${topVisitors.length === 0
          ? '<p style="color:#999;font-size:13px">No data yet</p>'
          : topVisitors.map(v => `
              <div class="stats-item">
                <span>${v.name}</span>
                <span>${v.count} borrows</span>
              </div>
            `).join('')
        }
      </div>

    </div>
  `;
}

//Modal
function closeModal(event) {
  if (event && event.target !== document.getElementById('modal-overlay')) return;
  document.getElementById('modal-overlay').classList.add('hidden');
}


//StartApp
window.addEventListener('DOMContentLoaded', () => {
  renderBooks(books);
});
