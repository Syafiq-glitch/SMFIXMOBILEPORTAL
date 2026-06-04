# SMFixMobile - Gadget Repair Tracking Portal

SMFixMobile Portal is a modern, high-fidelity responsive web application prototype designed for gadget repair shops to diagnose electronics faults, track service ticket processes, and audit spare parts inventory. 

This project is developed as an **Individual Project** submission for the **IMS566 Advanced Web Design Development and Content Management** course. It implements all structural, design, and content guidelines utilizing a modern dark-theme glassmorphic styling system.

---

## 🚀 Live Demo & Repository Links
* **Live Website URL:** [https://user.github.io/ims566/](https://user.github.io/ims566/) (Replace with your actual GitHub pages link)
* **GitHub Repository URL:** [https://github.com/user/ims566](https://github.com/user/ims566) (Replace with your actual GitHub repository link)

---

## 🔑 Instructions to Test Login & Features

### 1. Customer Process Tracking (No Login Required)
Customers do not need credentials to track their repairs:
* Click **"Track Customer Repair Status"** on the home login screen.
* Enter a valid Ticket ID:
  * `TKT-1001` (iPhone 13 - Status: Ready)
  * `TKT-1002` (MacBook Pro - Status: In Progress)
  * `TKT-1003` (iPad Pro - Status: Diagnosing)
* See the **Visual Progress Stepper** automatically progress, showing completed steps (green checks), active steps (glowing blue pulse), estimated cost, and latest technician process notes.
* Name privacy is protected using name masking (e.g. `Sarah Connor` shows as `S**** C*****`).

### 2. Staff Portal Access (Role-Based)
Use the pre-seeded credentials to access the internal management portal:
* **Administrator Access**
  * **Email:** `admin@smfixmobile.com` | **Password:** `Syafiq123`
  * **Privileges:** Access all dashboards, register/delete repair tickets, edit final cost details, register spare parts, and adjust stock quantities.
* **Technician Access**
  * **Email:** `tech@smfixmobile.com` | **Password:** `tech123`
  * **Privileges:** View dashboards, update repair statuses and progress logs, and adjust stock quantities when parts are used (cannot change base costs, cannot register new catalog listings, and cannot delete records).

---

## 🛠️ Key Features Included

### 1. Simulated Authentication & Routing (`index.html`, `js/app.js`)
* Dual-tab **Sign In** & **Register** glassmorphic card interface.
* Redirect bypasses for public tracking page (`smfixmobileportal.html`).
* Client-side form checks and simulated session security guards.

### 2. Interactive Systems Dashboard (`dashboard.html`)
* **Interactive KPI Metrics Cards**:
  * **Total Repairs**: Click to go to `tickets.html` showing all tickets.
  * **Active Repairs**: Click to go to `tickets.html` auto-filtered to show only active states (Pending, Diagnosing, In Progress).
  * **Ready for Pick Up**: Click to go to `tickets.html` auto-filtered to show only "Ready" tickets.
  * **Total Earnings**: Click to open a **Financial Breakdown Modal** displaying earnings categorizations with visual progress fill bars.
* **Chart.js Graphics**: Doughnut and bar representations reflecting `localStorage` contents.
* **Activities & Stock Logs**: Dynamic warnings listing low/empty spare parts and audit entries.

### 3. Service Repair Tickets Manager (`tickets.html`)
* Tabular rows detailing orders with status badges.
* Real-time query matching, tab filters, and URL query parameter detection (handles redirects from the dashboard).
* Diagnostic editor modal allowing technician notes appending.

### 4. Spare Parts Stock Portal (`inventory.html`)
* Color-coded supply thresholds (In Stock, Low Stock &le; 4, Out of Stock = 0).
* Direct adjustment slider modal to increment or decrement stock levels.

---

## 📚 Libraries & Frameworks Used

1. **HTML5 & CSS3**: Custom glassmorphism variables, dark theme background grids, and responsive components.
2. **Bootstrap 5 (v5.3.2)**: Core grid system, modals, buttons, forms, and responsive utilities.
3. **FontAwesome Icons (v6.4.0)**: Icons for cards, nav items, and timelines.
4. **Chart.js (v4.x)**: Premium dynamic data visualizations.
5. **Google Fonts (Outfit)**: Sleek modern font profile.
6. **LocalStorage API**: Simulates persistent database reads, updates, and audit trails.

---

## 📂 Project Directory Structure

```
ims566/
├── index.html         # Staff access / registration page
├── smfixmobileportal.html # Public customer process tracking portal (New)
├── dashboard.html     # Interactive analytics dashboard (Interactive KPIs)
├── tickets.html       # Service tickets management (Dataset 1, URL filtered)
├── inventory.html     # Spare parts stock management (Dataset 2)
├── css/
│   └── style.css      # Custom HSL palettes, glassmorphism, and stepper overrides
├── js/
│   └── app.js         # LocalStorage seed, navigation, and auth guard updates
└── README.md          # Comprehensive Project Documentation
```
