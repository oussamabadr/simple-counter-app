const entriesTextLabel = "Your entries: ";
const lastEditTextLabel = "Last edit: ";


const storageCountKey = 'currentCount';
const storageLastEditDateKey = 'lastEditDate';
const storagePreviousEntriesKey = 'previousEntries';

const entriesEl = document.getElementById('entries-el');
const countEl = document.getElementById('count-el');
const totalEl = document.getElementById('total-el');
const successModal = document.getElementById('success-modal');
const closeModal = document.getElementById('close-success');

let count = localStorage.getItem(storageCountKey) || 0;
let lastEdit = parseInt(localStorage.getItem(storageLastEditDateKey) || null);

const lastEditElement = document.getElementById('last-edit');
lastEditElement.textContent = lastEdit ? lastEditTextLabel + ' ' + new Date(lastEdit).toLocaleString() : '';

entriesEl.textContent = localStorage.getItem(storagePreviousEntriesKey) || entriesTextLabel;

function increment() {
  count++;
  countEl.textContent = count;
}

function decrement() {
  if (count >= 1) {
    count--;
    countEl.textContent = count;
  }
}
function reset() {
  count = 0;
  countEl.textContent = count;
}

function initialize() {
  reset();
  entriesEl.textContent = entriesTextLabel;
}

function save() {
  let toSave = count;
  if (entriesEl.textContent !== entriesTextLabel) {
    toSave = ' - ' + toSave;
  }
  entriesEl.textContent += toSave;
  count = 0;
  countEl.textContent = count;

  saveInStorage();
  totalSum();
}

function totalSum() {
  const entries = entriesEl.textContent;
  let sum = 0;
  if (entries !== entriesTextLabel) {
    const numberEntries = entries.substring(entriesTextLabel.length).split(' - ');
    console.log(numberEntries);

    sum = numberEntries.map(num => parseInt(num)).reduce((a, b) => a + b, 0);
  }

  totalEl.textContent = 'Total is: ' + sum;
}

function saveInStorage() {
  localStorage.setItem(storageCountKey, count);
  localStorage.setItem(storagePreviousEntriesKey, entriesEl.textContent);
  localStorage.setItem(storageLastEditDateKey, new Date().getTime());
  lastEditElement.textContent = lastEditTextLabel + ' ' + new Date().toLocaleString();

  successModal.style.display = 'block';
}

function closeSuccessModal() {
  successModal.style.display = 'none';
}

document.getElementById('close-success').addEventListener('click', closeSuccessModal);
document.getElementById('increment-btn').addEventListener('click', increment);
document.getElementById('decrement-btn').addEventListener('click', decrement);
document.getElementById('reset-btn').addEventListener('click', reset);
document.getElementById('initialize-btn').addEventListener('click', initialize);
document.getElementById('save-btn').addEventListener('click', save);

totalSum();