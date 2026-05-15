# 🛡️ Pinnacle Shield Insurance — Quote Builder

A complete, multi-page responsive website for a fictional insurance company built as a capstone project for **Liberty FSE Phase 1 (WA3411)**.

## ⚠️ Deployment Note

This project was completed in **Enterprise GitHub**. The option to publish a **GitHub Page** is not available in this environment.  
I have added the GitHub Actions workflow (`.github/workflows/deploy.yml`) for CI/CD validation and deployment-ready setup.

---

## 🖥️ Run Locally

Use any one of these options from the project root:

1. **Python**
   `python -m http.server 8080`
   Open: `http://localhost:8080`

2. **Node.js**
   `npx serve .`
   Open the URL shown in terminal (usually `http://localhost:3000`)

3. **VS Code Live Server**
   Right-click `index.html` → **Open with Live Server**

## 📋 Project Description

Pinnacle Shield Insurance is an interactive web application that allows users to:

- Browse insurance products (Auto, Home, Life)
- Fill out a dynamic quote form that adapts based on the selected insurance type
- Receive a personalized mock insurance quote with a detailed factor breakdown
- Learn about the fictional company and team
- Search an FAQ page with a filterable accordion

---

## ✅ Features Implemented

### Part 1 — Homepage

- Responsive Bootstrap 5 navbar with hamburger collapse on mobile
- Hero section with headline, tagline, and CTA button linking to quote page
- "Why Choose Us" section with 3 Bootstrap cards and hover effects
- Insurance types section (Auto, Home, Life) with Flexbox layout
- Customer testimonials section
- Shared footer with contact info across all pages
- Custom CSS with reset, media queries (768px, 480px), and hover transitions

### Part 2 — Quote Builder

- Insurance type selector using styled radio buttons (cards)
- Three separate form sections (Auto / Home / Life) that show/hide via JavaScript
- All required form fields per insurance type
- JavaScript form validation (not just HTML `required` attributes)
  - ZIP code regex validation (`/^\d{5}$/`)
  - Range validation for numeric fields
  - Specific error messages displayed near invalid inputs
- Mock quote calculation using multiplier factors for each insurance type
- Results section with summary card + factor breakdown table
- "Get Another Quote" reset button
- All user input inserted into DOM safely using `textContent` (XSS prevention)

### Part 3 — Polish & CI/CD

- About Us page: company overview, leadership team cards, core values
- FAQ page: Bootstrap accordion with 8 questions and realistic answers
- FAQ search/filter that hides non-matching items as you type
- Responsive design tested at 480px, 768px, and 1200px+
- GitHub Actions CI/CD pipeline (`.github/workflows/deploy.yml`)
  - Validates all required HTML, CSS, and JS files exist
  - Validates HTML structure (DOCTYPE, lang attribute)
  - Deploys automatically to GitHub Pages on every push to `main`

---

## 🛠️ Technologies Used

| Technology         | Purpose                                        |
| ------------------ | ---------------------------------------------- |
| HTML5              | Semantic page structure                        |
| CSS3               | Custom styles, flexbox, media queries          |
| Bootstrap 5.3.2    | Responsive layout, components, grid            |
| JavaScript (ES5/6) | DOM manipulation, form validation, quote logic |
| Git & GitHub       | Version control and repository hosting         |
| GitHub Actions     | CI/CD pipeline for validation and deployment   |
| GitHub Pages       | Live site hosting                              |

---

## 📁 Project Structure

```
pinnacle-shield-insurance/
├── index.html          # Homepage
├── quote.html          # Interactive quote builder
├── about.html          # About Us page
├── faq.html            # FAQ with search
├── css/
│   └── styles.css      # Custom stylesheet
├── js/
│   ├── main.js         # Smooth scroll, active nav
│   └── quote.js        # Form switching, validation, calculation
├── .github/
│   └── workflows/
│       └── deploy.yml  # GitHub Actions CI/CD pipeline
└── README.md
```

---

## 👤 Author

**Author:** Balaji Gurumurthy
