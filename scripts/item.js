// scripts/item.js
const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbxZhiRuiiZNVh4rbbYz5fjzeAULcmUM2sUv0y2isvklssAtH3rNKil8Q28FYTdTIUVe/exec';

const itemMessage = document.querySelector('#itemMessage');
const itemDetail = document.querySelector('#itemDetail');
const detailTitle = document.querySelector('#detailTitle');
const detailTableBody = document.querySelector('#detailTableBody');
const detailPhotoWrap = document.querySelector('#detailPhotoWrap');
const markReturnedButton = document.querySelector('#markReturnedButton');

const params = new URLSearchParams(window.location.search);
const rowNumber = Number(params.get('row'));

let selectedItem = null;

loadItem();
markReturnedButton.addEventListener('click', markItemReturned);

function loadItem() {
  if (!rowNumber) {
    itemMessage.textContent = 'No item was selected. Go back to Search Items and choose an item.';
    return;
  }

  const callbackName = 'lostFoundItemCallback' + Date.now();

  window[callbackName] = (response) => {
    const items = (response.items || []).map((item, index) => {
      return {
        ...item,
        rowNumber: item.rowNumber || index + 2
      };
    });

    selectedItem = items.find((item) => Number(item.rowNumber) === rowNumber);

    if (!selectedItem) {
      itemMessage.textContent = 'This item could not be found. It may have already been returned.';
      itemDetail.hidden = true;
    } else {
      displayItem(selectedItem);
    }

    delete window[callbackName];
    script.remove();
  };

  const script = document.createElement('script');
  script.src = `${SCRIPT_URL}?action=getItems&callback=${callbackName}`;

  script.onerror = () => {
    itemMessage.textContent = 'Could not load item details. Check your Apps Script deployment.';
    delete window[callbackName];
  };

  document.body.appendChild(script);
}

function displayItem(item) {
  itemMessage.textContent = '';
  itemDetail.hidden = false;
  detailTitle.textContent = item.item || 'Item Details';

  detailTableBody.innerHTML = `
    <tr><th>Name</th><td>${escapeHtml(item.item)}</td></tr>
    <tr><th>Description</th><td>${escapeHtml(item.description)}</td></tr>
    <tr><th>Finder</th><td>${escapeHtml(item.firstName)} ${escapeHtml(item.lastName)}</td></tr>
    <tr><th>Contact</th><td>${escapeHtml(item.contact)}</td></tr>
    <tr><th>Date Lost</th><td>${escapeHtml(item.dateLost)}</td></tr>
    <tr><th>Location Lost</th><td>${escapeHtml(item.locationLost)}</td></tr>
    <tr><th>Status</th><td>${escapeHtml(item.status || 'Open')}</td></tr>
  `;

  detailPhotoWrap.innerHTML = item.photoUrl
    ? `<img class="detail-photo" src="${escapeHtml(item.photoUrl)}" alt="Photo of ${escapeHtml(item.item)}">`
    : `<div class="detail-photo no-photo">No Photo Uploaded</div>`;
}

function markItemReturned() {
  if (!selectedItem || !selectedItem.rowNumber) {
    itemMessage.textContent = 'Could not find this item row in the spreadsheet.';
    return;
  }

  const confirmed = confirm('Mark this item as returned to the owner? It will be moved to the Returned_Items sheet.');

  if (!confirmed) return;

  markReturnedButton.disabled = true;
  itemMessage.textContent = 'Moving item to returned items...';

  const callbackName = 'markReturnedCallback' + Date.now();

  window[callbackName] = (response) => {
    if (response && response.success) {
      itemMessage.textContent = 'Item marked as returned. Redirecting back to search...';

      setTimeout(() => {
        window.location.href = 'search.html';
      }, 900);
    } else {
      markReturnedButton.disabled = false;
      itemMessage.textContent = response && response.message
        ? response.message
        : 'Something went wrong while moving the item.';
    }

    delete window[callbackName];
    script.remove();
  };

  const script = document.createElement('script');
  script.src = `${SCRIPT_URL}?action=markReturned&rowNumber=${encodeURIComponent(selectedItem.rowNumber)}&callback=${callbackName}`;

  script.onerror = () => {
    markReturnedButton.disabled = false;
    itemMessage.textContent = 'Could not contact Apps Script.';
    delete window[callbackName];
  };

  document.body.appendChild(script);
}

function escapeHtml(value) {
  return String(value || '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}