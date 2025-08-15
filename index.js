let count = 0;

const countEl = document.getElementById('count-el');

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
  savedEl.textContent = "Previous entries:"
}

document.getElementById('increment-btn').addEventListener('click', increment);
document.getElementById('decrement-btn').addEventListener('click', decrement);
document.getElementById('reset-btn').addEventListener('click', reset);
document.getElementById('initialize-btn').addEventListener('click', initialize);


const savedEl = document.getElementById('saved-el');

let firstSave = true;

function save() {
  let toSave = count;
  if (firstSave) {
    firstSave = false;
  } else {
    toSave = ' - ' + toSave;
  }
  savedEl.textContent += toSave;
  count = 0;
  countEl.textContent = count;
}
document.getElementById('save-btn').addEventListener('click', save);