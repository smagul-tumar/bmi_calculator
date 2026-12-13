# BMI Calculator with Node.js and Express

A responsive BMI calculator built for **Assignment 1: Server-Side Programming Fundamentals with Node.js**. The page sends weight and height to an Express route, which validates the values, calculates BMI on the server, and returns a result page with a category.

## Student information

- **Name:** Tumar
- **Group:** SE - 2510

## Requirements

- Node.js (LTS recommended)
- npm (included with Node.js)

## Run locally

1. Download or clone this project.
2. Open a terminal in the project folder.
3. Install dependencies with `npm install`.
4. Start the server with `npm start`.
5. Open [http://localhost:3000](http://localhost:3000) in a browser.
6. Enter weight in kilograms and height in metres, then select **Calculate BMI**.

The server uses port `3000` by default. You can set the `PORT` environment variable to use a different port.

## Project structure

```text
.
├── public/
│   ├── 404.html       # Friendly page for unknown routes
│   ├── app.js         # Client-side form validation
│   ├── index.html     # Calculator form
│   └── styles.css     # Responsive layout and result colors
├── screenshots/      # Form, successful result and invalid-input screenshots
├── .gitignore        # Files excluded from Git
├── package.json      # Project metadata, dependency and start script
├── package-lock.json # Locked dependency versions
└── server.js         # Express app, routes, validation and BMI logic
```

## Steps completed

### 1. Initialized the Node.js project

Created `package.json` with project metadata, a `start` script, and Express as the application dependency. `.gitignore` excludes installed packages and local environment files.

### 2. Created the Express server

`server.js` creates the Express application and listens on port 3000 (or the `PORT` environment variable). It enables `express.urlencoded({ extended: true })` so the submitted HTML form is available in `req.body`, and serves the static frontend from `public/`.

### 3. Built the calculator form

`GET /` serves `public/index.html`, which contains fields for weight in kilograms and height in metres. The form submits with `POST` to `/calculate-bmi`.

### 4. Added validation and calculation

The browser provides quick feedback, while the server performs the required authoritative checks: both values must be present, finite numbers greater than zero. The server calculates BMI using `weight / (height * height)` and formats the result to one decimal place.

### 5. Added BMI categories and result pages

The server returns the BMI and one of four categories: underweight (below 18.5), normal weight (18.5 to below 25), overweight (25 to below 30), and obese (30 or above). The category badge has a matching color. Invalid requests receive an HTTP 400 response with an error message.

### 6. Styled the interface

The CSS uses a responsive two-panel layout on larger screens and a stacked layout on smaller screens. Input focus states, a clear action button, and category colors make the page easier to use. A 404 page handles unknown URLs.

### 7. Documented and captured the application screens

The screenshots below show the calculator form, a successful calculation, and the validation message for invalid values. The project can now be pushed to a public GitHub repository and submitted on LMS.

## Screenshots

All three screenshots are saved in `screenshots/` and show the application running locally in a browser.

### Step 1 — Calculator form

![BMI calculator form running in the browser](screenshots/calculator-form.png)

### Step 2 — Successful BMI result

![BMI calculation result showing 16.6 and Underweight](screenshots/bmi-result.png)

### Step 3 — Invalid input feedback

![Form validation message after entering zero as the weight](screenshots/invalid-input.png)

## BMI formula and category boundaries

BMI = weight (kg) / height² (m²)

| BMI | Category |
|---:|---|
| Below 18.5 | Underweight |
| 18.5 to below 25 | Normal weight |
| 25 to below 30 | Overweight |
| 30 or above | Obese |

The intervals are continuous, so values such as 24.95 are assigned consistently. BMI is a general screening measure and is not a medical diagnosis.

## Brief work-process reflection

I organized the project into an Express server and a static frontend. The browser checks the form before submission to make common input errors clear, and the server repeats validation because client-side checks can be bypassed. The server calculates and classifies the BMI, then returns a simple HTML result page. I used responsive CSS and distinct category colors to make the interface understandable on both desktop and mobile screens.
