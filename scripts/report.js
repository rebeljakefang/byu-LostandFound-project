// Replace this after you publish the Apps Script web app.
const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbxZhiRuiiZNVh4rbbYz5fjzeAULcmUM2sUv0y2isvklssAtH3rNKil8Q28FYTdTIUVe/exec';

const form = document.querySelector('#lostItemForm');
const formMessage = document.querySelector('#formMessage');
const photoInput = document.querySelector('#photo');
const photoPreview = document.querySelector('#photoPreview');

let photoData = '';
let photoName = '';
let photoType = '';

photoInput.addEventListener('change', () => {
  const file = photoInput.files[0];
  photoData = '';
  photoName = '';
  photoType = '';
  photoPreview.hidden = true;

  if (!file) return;

  photoName = file.name;
  photoType = file.type;

  const reader = new FileReader();
  reader.onload = () => {
    photoData = reader.result.split(',')[1];
    photoPreview.src = reader.result;
    photoPreview.hidden = false;
  };
  reader.readAsDataURL(file);
});

form.addEventListener('submit', async (event) => {
  event.preventDefault();

  if (SCRIPT_URL.includes('PASTE_YOUR')) {
    showMessage('Add your Apps Script web app URL in scripts/report.js first.', 'error');
    return;
  }

  showMessage('Submitting item...', '');

  const data = new URLSearchParams();
  data.append('action', 'addItem');
  data.append('firstName', form.firstName.value.trim());
  data.append('lastName', form.lastName.value.trim());
  data.append('item', form.item.value.trim());
  data.append('description', form.description.value.trim());
  data.append('contact', form.contact.value.trim());
  data.append('dateLost', form.dateLost.value);
  data.append('locationLost', form.locationLost.value.trim());
  data.append('photoData', photoData);
  data.append('photoName', photoName);
  data.append('photoType', photoType);

  try {
    await fetch(SCRIPT_URL, {
      method: 'POST',
      mode: 'no-cors',
      body: data
    });

    showMessage('Item submitted successfully. Check the Search Items page after a few seconds.', 'success');
    form.reset();
    photoPreview.hidden = true;
    photoData = '';
    photoName = '';
    photoType = '';
  } catch (error) {
    showMessage('Something went wrong. Check your Apps Script URL and deployment settings.', 'error');
  }
});

function showMessage(message, type) {
  formMessage.textContent = message;
  formMessage.className = `form-message ${type}`;
}
