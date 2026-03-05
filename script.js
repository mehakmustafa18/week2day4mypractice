// DOM Elements 
const billInput     = document.getElementById('bill');
const peopleInput   = document.getElementById('people');
const peopleWrap    = document.getElementById('people-wrap');
const peopleError   = document.getElementById('people-error');
const customTip     = document.getElementById('custom-tip');
const tipButtons    = document.querySelectorAll('.tip-btn');
const tipAmountEl   = document.getElementById('tip-amount');
const totalAmountEl = document.getElementById('total-amount');
const resetBtn      = document.getElementById('reset-btn');

// State
let bill      = 0;
let tipPercent = 0;
let people    = 0;

//  Calculate 
function calculate() {
  // Validate people
  if (people === 0 && bill > 0) {
    peopleError.classList.add('visible');
    peopleWrap.classList.add('error');
    tipAmountEl.textContent  = '$0.00';
    totalAmountEl.textContent = '$0.00';
    return;
  } else {
    peopleError.classList.remove('visible');
    peopleWrap.classList.remove('error');
  }

  if (bill <= 0 || people <= 0 || tipPercent < 0) {
    tipAmountEl.textContent   = '$0.00';
    totalAmountEl.textContent = '$0.00';
    return;
  }

  const tipTotal    = (bill * tipPercent) / 100;
  const tipPerPerson   = tipTotal / people;
  const totalPerPerson = (bill + tipTotal) / people;

  tipAmountEl.textContent   = `$${tipPerPerson.toFixed(2)}`;
  totalAmountEl.textContent = `$${totalPerPerson.toFixed(2)}`;

  // Enable reset if any value entered
  resetBtn.disabled = false;
}

// Bill Input 
billInput.addEventListener('input', () => {
  bill = parseFloat(billInput.value) || 0;
  calculate();
});

// Tip Buttons 
tipButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    // Remove active from all
    tipButtons.forEach(b => b.classList.remove('active'));
    customTip.value = '';

    // Set active
    btn.classList.add('active');
    tipPercent = parseFloat(btn.dataset.tip);
    calculate();
  });
});

// Custom Tip 
customTip.addEventListener('input', () => {
  // Remove active from buttons
  tipButtons.forEach(b => b.classList.remove('active'));
  tipPercent = parseFloat(customTip.value) || 0;
  calculate();
});

// People Input 
peopleInput.addEventListener('input', () => {
  people = parseInt(peopleInput.value) || 0;
  calculate();
});

// Reset 
resetBtn.addEventListener('click', () => {
  // Reset state
  bill       = 0;
  tipPercent = 0;
  people     = 0;

  // Reset inputs
  billInput.value   = '';
  peopleInput.value = '';
  customTip.value   = '';

  // Remove active tip button
  tipButtons.forEach(b => b.classList.remove('active'));

  // Reset results
  tipAmountEl.textContent   = '$0.00';
  totalAmountEl.textContent = '$0.00';

  // Remove error states
  peopleError.classList.remove('visible');
  peopleWrap.classList.remove('error');

  // Disable reset button
  resetBtn.disabled = true;
});