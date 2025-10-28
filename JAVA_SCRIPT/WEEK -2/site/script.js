// Adapted logic from day 2/task1.js
const original = [
  { Name: "saurav", plc: "Ath" },
  { Name: "rupak", plc: "puri" },
  { Name: "bittu", plc: "kndp" },
  "h1",
  13,
  45,
  "good morning",
];

let arr = JSON.parse(JSON.stringify(original)); // deep copy for objects

const elInitial = document.getElementById('initial');
const elAfterPop = document.getElementById('after-pop');
const elAfterShift = document.getElementById('after-shift');
const runBtn = document.getElementById('runBtn');
const resetBtn = document.getElementById('resetBtn');

function render() {
  elInitial.textContent = JSON.stringify(original, null, 2);
  elAfterPop.textContent = JSON.stringify(arrBeforeShift, null, 2);
  elAfterShift.textContent = JSON.stringify(arr, null, 2);
}

// We'll compute the intermediate step: remove last elements until length == 4
let arrBeforeShift = JSON.parse(JSON.stringify(arr));
while (arrBeforeShift.length > 4) {
  arrBeforeShift.pop();
}
// Now arrBeforeShift holds the array after popping to 4 elements

// Now remove first 3 elements from arrBeforeShift to get final arr (matching original file behavior)
arr = JSON.parse(JSON.stringify(arrBeforeShift));
for (let i = 0; i < 3; i++) {
  arr.shift();
}

// Initial render
render();

runBtn.addEventListener('click', () => {
  // recompute from original
  arrBeforeShift = JSON.parse(JSON.stringify(original));
  while (arrBeforeShift.length > 4) arrBeforeShift.pop();
  arr = JSON.parse(JSON.stringify(arrBeforeShift));
  for (let i = 0; i < 3; i++) arr.shift();
  render();
});

resetBtn.addEventListener('click', () => {
  arr = JSON.parse(JSON.stringify(original));
  arrBeforeShift = JSON.parse(JSON.stringify(original));
  render();
});
