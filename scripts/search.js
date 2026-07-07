// search.js
const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbxZhiRuiiZNVh4rbbYz5fjzeAULcmUM2sUv0y2isvklssAtH3rNKil8Q28FYTdTIUVe/exec';

const itemsGrid = document.querySelector('#itemsGrid');
const itemsMessage = document.querySelector('#itemsMessage');
const searchInput = document.querySelector('#searchInput');

let allItems = [];

loadItems();

searchInput.addEventListener('input', () => {
  displayItems(filterItems(searchInput.value));
});

function loadItems() {
  if (SCRIPT_URL.includes('PASTE_YOUR')) {
    itemsMessage.textContent = 'Add your Apps Script web app URL in scripts/search.js first.';
    return;
  }

  const callbackName = 'lostFoundCallback' + Date.now();

  window[callbackName] = (response) => {
    allItems = (response.items || [])
      .filter((item) => {
        return item.item && item.item.trim() !== '';
      })
      .map((item, index) => {
        return {
          ...item,
          rowNumber: item.rowNumber || index + 2
        };
      });

    displayItems(allItems);

    delete window[callbackName];
    script.remove();
  };

  const script = document.createElement('script');
  script.src = `${SCRIPT_URL}?action=getItems&callback=${callbackName}`;

  script.onerror = () => {
    itemsMessage.textContent = 'Could not load items. Check your Apps Script deployment.';
    delete window[callbackName];
  };

  document.body.appendChild(script);
}

function filterItems(searchTerm) {
  const term = searchTerm.toLowerCase().trim();

  if (!term) return allItems;

  return allItems.filter((item) => {
    return [
      item.firstName,
      item.lastName,
      item.item,
      item.description,
      item.contact,
      item.dateLost,
      item.locationLost
    ]
      .join(' ')
      .toLowerCase()
      .includes(term);
  });
}

function displayItems(items) {
  itemsGrid.innerHTML = '';

  if (!items.length) {
    itemsMessage.textContent = 'No items found.';
    return;
  }

  itemsMessage.textContent = `${items.length} item(s) found.`;

  items.forEach((item) => {
    const card = document.createElement('a');
    card.className = 'item-card clickable-card';

    const row = item.rowNumber || '';
    card.href = `item.html?row=${encodeURIComponent(row)}`;

    const imageHtml = item.photoUrl
      ? `<img src="${escapeHtml(item.photoUrl)}" alt="Photo of ${escapeHtml(item.item)}">`
      : `<div class="image-card">No Photo</div>`;

    card.innerHTML = `
      ${imageHtml}
      <div class="item-card-content">
        <h3>${escapeHtml(item.item)}</h3>
        <p class="item-meta"><strong>Name:</strong> ${escapeHtml(item.firstName)} ${escapeHtml(item.lastName)}</p>
        <p class="item-meta"><strong>Date Lost:</strong> ${escapeHtml(item.dateLost)}</p>
        <p class="item-meta"><strong>Location:</strong> ${escapeHtml(item.locationLost)}</p>
        <p class="item-description">${escapeHtml(item.description)}</p>
        <p class="item-meta"><strong>Contact:</strong> ${escapeHtml(item.contact)}</p>
        <p class="view-details-text">Click to view details</p>
      </div>
    `;

    itemsGrid.appendChild(card);
  });
}

function escapeHtml(value) {
  return String(value || '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}