# GATE EE 2027 Online Test Series Platform

A fast, fully static, responsive online examination platform engineered specifically for **GATE 2027 Electrical Engineering (EE)** aspirants.

Designed to be hosted directly on **GitHub Pages** with **zero build dependencies**, zero API servers, and zero databases.

---

## ⚡ Key Features

* **50 Genuinely Unique Full-Length Mocks**: Follows the GATE pattern (65 Questions, 100 Marks, 180 Minutes) with balanced distribution across General Aptitude, Engineering Mathematics, and 10 EE Core subjects.
* **12 Subject-Wise Test Tracks**: Sectional tests for Network Theory, Control Systems, Power Systems, Machines, Analog, Power Electronics, etc.
* **Question Patterns**: Full support for Multiple Choice (MCQ), Multiple Select (MSQ), and Numerical Answer Type (NAT) with numerical error tolerance.
* **Inline SVG Circuit Diagrams**: Vector schematics for Thevenin/Norton circuits, Op-Amps, Control System block diagrams, and single-line power grids.
* **GATE Examination UI**: Question Palette (Visited, Answered, Marked for Review), live countdown timer, and automatic submission.
* **Student Dashboard**: Historical attempts, average score, accuracy metrics, and subject-wise mastery tracking powered by browser `localStorage`.
* **LaTeX Formula Rendering**: Mathematical and engineering equations formatted using MathJax.

---

## 🚀 How to Deploy to GitHub Pages (Under 2 Minutes)

### Step 1: Create a GitHub Repository
1. Log in to [GitHub](https://github.com).
2. Click **New Repository**.
3. Name your repository (e.g., `gate-ee-2027-test-series`).
4. Set the visibility to **Public**.
5. Click **Create repository**.

### Step 2: Upload the Files
Upload the following files directly into the root directory of your repository:
* `index.html`
* `style.css`
* `app.js`
* `questions.js`
* `README.md`

### Step 3: Enable GitHub Pages
1. In your GitHub repository, navigate to the **Settings** tab.
2. In the left sidebar, click **Pages** (under the "Code and automation" section).
3. Under **Build and deployment** → **Source**, select **Deploy from a branch**.
4. Under **Branch**, select `main` (or `master`) and keep folder as `/(root)`.
5. Click **Save**.

Your website will be live in ~30 seconds at:
