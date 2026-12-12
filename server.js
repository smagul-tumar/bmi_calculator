'use strict';

const express = require('express');
const path = require('path');

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

function classifyBmi(bmi) {
  if (bmi < 18.5) return { label: 'Underweight', className: 'underweight' };
  if (bmi < 25) return { label: 'Normal weight', className: 'normal' };
  if (bmi < 30) return { label: 'Overweight', className: 'overweight' };
  return { label: 'Obese', className: 'obese' };
}

app.post('/calculate-bmi', (req, res) => {
  const weight = Number(req.body.weight);
  const height = Number(req.body.height);

  if (
    req.body.weight === undefined || req.body.weight.trim() === '' ||
    req.body.height === undefined || req.body.height.trim() === '' ||
    !Number.isFinite(weight) || !Number.isFinite(height) || weight <= 0 || height <= 0
  ) {
    return res.status(400).send(`
      <!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
      <link rel="stylesheet" href="/styles.css"><title>Invalid input | BMI Calculator</title></head>
      <body><main class="shell"><section class="card result-card"><p class="eyebrow">INPUT ERROR</p><h1>Please check your values</h1>
      <p class="result invalid">Enter a weight and height as finite numbers greater than zero.</p>
      <a class="back-link" href="/">← Return to the calculator</a></section></main></body></html>`);
  }

  const bmi = weight / (height * height);
  const category = classifyBmi(bmi);
  return res.status(200).send(`
    <!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
    <link rel="stylesheet" href="/styles.css"><title>Your result | BMI Calculator</title></head>
    <body><main class="shell"><section class="card result-card"><p class="eyebrow">YOUR RESULT</p><h1>Your BMI is</h1>
    <p class="bmi-value">${bmi.toFixed(1)}</p><p class="result ${category.className}">${category.label}</p>
    <p class="note">BMI is a general screening measure and does not diagnose health conditions.</p>
    <a class="back-link" href="/">← Calculate again</a></section></main></body></html>`);
});

app.use((req, res) => {
  res.status(404).sendFile(path.join(__dirname, 'public', '404.html'));
});

app.listen(PORT, () => {
  console.log(`BMI Calculator is running at http://localhost:${PORT}`);
});
