'use strict';

const form = document.querySelector('#bmi-form');
const errorMessage = document.querySelector('#form-error');

form.addEventListener('submit', (event) => {
  const weight = Number(form.elements.weight.value);
  const height = Number(form.elements.height.value);
  if (!Number.isFinite(weight) || !Number.isFinite(height) || weight <= 0 || height <= 0) {
    event.preventDefault();
    errorMessage.textContent = 'Enter both values as numbers greater than zero.';
    return;
  }
  errorMessage.textContent = '';
});
