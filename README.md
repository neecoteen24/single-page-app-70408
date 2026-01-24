🚀 Single Page Application (SPA) in React – Project Exp1

## 📌 What is a Single Page Application (SPA)?
A Single Page Application (SPA) is a web application that loads **only once** and then **dynamically updates the content** without reloading the entire page.

In **React**, an SPA is achieved by **switching components**, not HTML pages.

👉 **Key idea:** One `index.html`, multiple React views.

In this project (Exp1):
- The browser loads `index.html` once (inside Vite).
- After that, React controls what you see using components and state.

---

## 🧠 Why SPAs Are Used in Industry

SPAs are popular because they provide:

- ✅ Faster user experience
- ✅ No full page reloads
- ✅ Less server load
- ✅ App-like behavior (similar to mobile apps)
- ✅ Better separation of UI (components) and logic (state)

Used by companies like:
- Gmail
- Netflix
- Amazon
- Instagram

---

## 🏗️ SPA vs Traditional Multi-Page Application (MPA)

### 🔴 Traditional Website (MPA)
Flow:
1. Browser sends request to server
2. Server returns a **new HTML file**
3. Browser **reloads the full page**

Every navigation = new HTML + full reload.

### 🟢 React SPA (like this project)
Flow:
1. Browser loads React app once
2. User interacts (clicks Navbar buttons)
3. React updates **components** using **state**
4. **No page reload**, only parts of UI change

---

## 🧩 Core Concepts Behind React SPA (in this project)

### 1️⃣ Components
Components are reusable UI blocks.

In this project (folder `src/`):
- `components/Navbar.jsx` → Navigation bar
- `pages/Home.jsx` → Home screen
- `pages/Details.jsx` → Details screen
- `pages/Contacts.jsx` → Contacts screen
- `App.jsx` → Main controller component

Each "page" in our SPA is **just a React component**, not a separate HTML file.

### 2️⃣ State – The SPA Engine

React uses **state** to decide what to show on the screen.

Example idea:

```jsx
const [page, setPage] = useState("home");
```

- `page` → current screen
- `setPage()` → navigation action

Changing `page` value = changing the visible screen, **without reloading**.

### 3️⃣ Conditional Rendering

React displays components **based on conditions**.

Idea:

```jsx
{page === "home" && <Home />}
{page === "details" && <Details />}
{page === "contacts" && <Contacts />}
```

This is how SPA navigation works internally:
- Navbar updates state (`setPage("details")` etc.)
- `App.jsx` checks the state and renders the correct page component.

---

## 🗂️ Project Folder Structure (Industry-Style)

Your current folder structure (simplified):

```text
src/
 ├── components/         # Reusable UI parts
 │    └── Navbar.jsx
 │
 ├── pages/              # Application screens
 │    ├── Home.jsx
 │    ├── Details.jsx
 │    └── Contacts.jsx
 │
 ├── App.jsx             # Application controller (SPA logic)
 └── main.jsx            # Entry point (React + Vite bootstrap)
```

This matches **industry practice**: group files by **responsibility**, not by HTML pages.

---

## 🧭 Application Flow in This Project

1. `main.jsx`
	 - React entry point
	 - Renders `<App />` into the root DOM element in `index.html`.

2. `App.jsx` – **State Controller**
	 - Holds SPA state (which page to show)
	 - Decides which page component (`Home`, `Details`, `Contacts`) to render

3. `Navbar.jsx`
	 - User clicks on a button (e.g., Home / Details / Contacts)
	 - Triggers a state change function passed from `App.jsx` (e.g., `setPage("home")`)

4. Page Components (`Home.jsx`, `Details.jsx`, `Contacts.jsx`)
	 - Display UI content
	 - **No navigation logic** – they are just screens.

---

## 🧱 Role of Important Files (Exp1)

- `App.jsx`
	- Central controller of the SPA
	- Maintains current page in state
	- Uses conditional rendering to show `Home`, `Details`, or `Contacts`

- `main.jsx`
	- React + Vite entry point
	- Mounts `App` into the DOM

- `components/Navbar.jsx`
	- Holds navigation buttons/links
	- Calls functions from `App` to update state (simulate routing)

- `pages/Home.jsx`, `pages/Details.jsx`, `pages/Contacts.jsx`
	- Represent different screens of the SPA
	- Only responsible for **displaying content**

---

## 🔍 How This React SPA Avoids Page Reload

- ✔ Uses **one HTML file** (`index.html`)
- ✔ Uses **JavaScript events** instead of `<a href>` full-page navigations
- ✔ `useState` + conditional rendering decide which component appears
- ✔ React updates the **Virtual DOM**, then the browser DOM

You can verify this:
- Open DevTools → **Network** tab
- Click between pages using the Navbar
- Observe: **no new HTML file** is fetched on navigation.

---

## ⚠️ What We Are NOT Using Yet

This project currently focuses on **manual SPA logic**. We are **not yet** using:

- ❌ React Router
- ❌ APIs / `useEffect`
- ❌ Redux / Context API
- ❌ Backend integration

First understand manual SPA (state + conditional rendering), then add libraries.

---

## 🧪 Practice Task (Lab Exercise)

🎯 **Task:**

1. Create a new page file: `src/pages/Services.jsx`.
2. Add a "Services" button in `Navbar.jsx`.
3. Update `App.jsx` to render `<Services />` when `page === "services"`.

This will reinforce:
- SPA navigation using **state**
- Adding a new **page/component** without touching `index.html`
- Understanding how **Navbar → State → Conditional rendering** works.

---

## 💬 Interview Questions (SPA + React)

- **What is a Single Page Application?**
	- A web application that loads once and dynamically updates content without full-page reloads.

- **How does React implement SPA?**
	- By using **state** and **conditional rendering** to switch between components instead of loading new HTML pages.

- **Why is SPA faster than traditional websites?**
	- Because only the required components are updated, not the entire HTML document.

- **What role does `useState` play in SPA?**
	- It controls navigation by storing which component (page) should be displayed.

- **Difference between SPA and MPA?**

	| Feature              | SPA                          | MPA                          |
	|----------------------|------------------------------|------------------------------|
	| HTML loads           | One main load                | Multiple HTML loads          |
	| User experience      | Faster, smoother             | Slower (full page reloads)   |
	| Rendering            | Mostly client-side           | Mostly server-side           |
	| Navigation           | State + components           | New HTML per page            |

- **What is one disadvantage of SPA?**
	- SEO complexity, larger initial load, and it requires JavaScript enabled.

---

## 🧠 One-Line Summary (Exam Friendly)

> **React SPA works by changing components using state instead of loading new pages.**

---

## 📘 What Comes Next

- ➡️ React Router (URL-based navigation)
- ➡️ `useEffect` and calling APIs
- ➡️ Real-world dashboards and layouts
- ➡️ Authentication and protected routes

This README is tailored for your **Exp1 React + Vite SPA** project to help you revise concepts quickly and link them directly to your codebase.
