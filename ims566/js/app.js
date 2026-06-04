// State Management and Shared Logic for SMFixMobile Portal

// 1. Initialise State with Mock Data
const defaultUsers = [
    { email: "admin@smfixmobile.com", password: "Syafiq123", name: "Syafiq Admin", role: "Admin" },
    { email: "tech@smfixmobile.com", password: "tech123", name: "Alex Rivera", role: "Technician" }
];

const defaultTickets = [
    { id: "TKT-1001", customer: "Sarah Connor", device: "iPhone 13 Pro", issue: "Cracked Screen Replacement", status: "Ready", cost: 180.00, date: "2026-05-28", category: "Mobile Phone", notes: "Screen replaced. Tested multi-touch successfully. Display seal applied.", assignedTo: "Syafiq Admin" },
    { id: "TKT-1002", customer: "John Doe", device: "MacBook Pro 16\" (2021)", issue: "Battery Degradation / No Charge", status: "In Progress", cost: 250.00, date: "2026-06-01", category: "Laptop", notes: "Opened casing. Discharged internal caps. New battery pack is preparing for installation.", assignedTo: "Alex Rivera" },
    { id: "TKT-1003", customer: "Bruce Wayne", device: "iPad Pro 12.9\"", issue: "Charging Port Defective", status: "Diagnosing", cost: 95.00, date: "2026-06-02", category: "Tablet", notes: "Cleaning port didn't work. Testing continuity of charging port assembly board.", assignedTo: "Alex Rivera" },
    { id: "TKT-1004", customer: "Clark Kent", device: "Google Pixel 7", issue: "Rear Camera Glass Shattered", status: "Pending", cost: 75.00, date: "2026-06-02", category: "Mobile Phone", notes: "Waiting for customer approval on parts quotation.", assignedTo: "Syafiq Admin" },
    { id: "TKT-1005", customer: "Diana Prince", device: "Nintendo Switch OLED", issue: "Joycon Drift & Overheating", status: "Picked Up", cost: 120.00, date: "2026-05-25", category: "Gaming Console", notes: "Replaced joysticks. Cleaned fan and replaced dried thermal paste. Client collected.", assignedTo: "Syafiq Admin" },
    { id: "TKT-1006", customer: "Barry Allen", device: "Apple Watch Series 8", issue: "Water Damage / Boot Loop", status: "Diagnosing", cost: 150.00, date: "2026-06-02", category: "Smartwatch", notes: "Opened watch. Corrosion observed near display connector. Cleaning board with isopropyl alcohol.", assignedTo: "Alex Rivera" }
];

const defaultInventory = [
    { id: "INV-001", name: "iPhone 13 LCD Assembly", category: "Screens", quantity: 8, cost: 110.00, status: "In Stock" },
    { id: "INV-002", name: "MacBook A2442 Battery Pack", category: "Batteries", quantity: 2, cost: 80.00, status: "Low Stock" },
    { id: "INV-003", name: "USB-C Port Assembly for iPad", category: "Connectors", quantity: 12, cost: 15.00, status: "In Stock" },
    { id: "INV-004", name: "Nintendo Switch Joycon Joystick", category: "Buttons/Joysticks", quantity: 4, cost: 8.00, status: "Low Stock" },
    { id: "INV-005", name: "Google Pixel 7 Camera Glass", category: "Housing/Glass", quantity: 0, cost: 5.00, status: "Out of Stock" },
    { id: "INV-006", name: "MX-4 Thermal Paste (4g)", category: "Consumables", quantity: 15, cost: 12.00, status: "In Stock" },
    { id: "INV-007", name: "Apple Watch Series 8 Battery", category: "Batteries", quantity: 3, cost: 35.00, status: "Low Stock" },
    { id: "INV-008", name: "Samsung S22 OLED Screen", category: "Screens", quantity: 0, cost: 130.00, status: "Out of Stock" },
    { id: "INV-099", name: "Waterproof Adhesive Seal (INV-099)", category: "Consumables", quantity: 20, cost: 12.00, status: "In Stock" }
];

const defaultActivities = [
    { text: "Ticket TKT-1001 status changed to 'Ready' by Syafiq Admin", time: "2 hours ago" },
    { text: "New ticket TKT-1006 created for Barry Allen by Syafiq Admin", time: "4 hours ago" },
    { text: "Ticket TKT-1005 was picked up and completed", time: "1 day ago" },
    { text: "Inventory item 'Google Pixel 7 Camera Glass' set to Out of Stock", time: "1 day ago" }
];

// Helper functions for storage
function initStorage() {
    if (!localStorage.getItem("users")) {
        localStorage.setItem("users", JSON.stringify(defaultUsers));
    }
    if (!localStorage.getItem("tickets")) {
        localStorage.setItem("tickets", JSON.stringify(defaultTickets));
    }
    if (!localStorage.getItem("inventory")) {
        localStorage.setItem("inventory", JSON.stringify(defaultInventory));
    }
    if (!localStorage.getItem("activities")) {
        localStorage.setItem("activities", JSON.stringify(defaultActivities));
    }
}

// Migration: If old credentials exist in localStorage or custom fields are missing, clear them to re-seed
if (localStorage.getItem("users") && (
    localStorage.getItem("users").includes("@ifixpro.com") || 
    localStorage.getItem("users").includes("admin123") || 
    localStorage.getItem("users").includes("Sarah Jenkins") ||
    !localStorage.getItem("inventory") ||
    !localStorage.getItem("inventory").includes("INV-099") ||
    !localStorage.getItem("tickets") ||
    !localStorage.getItem("tickets").includes("assignedTo")
)) {
    localStorage.removeItem("users");
    localStorage.removeItem("currentUser");
    localStorage.removeItem("tickets");
    localStorage.removeItem("inventory");
    localStorage.removeItem("activities");
}

initStorage();

// Storage utility
const db = {
    get: (key) => JSON.parse(localStorage.getItem(key)),
    set: (key, val) => localStorage.setItem(key, JSON.stringify(val))
};

// Check if user is logged in
function getCurrentUser() {
    return db.get("currentUser");
}

function checkAuth() {
    const user = getCurrentUser();
    const path = window.location.pathname;
    const isLoginPage = path.endsWith("index.html") || path === "/" || path.endsWith("/");
    const isTrackPage = path.endsWith("smfixmobileportal.html");
    
    if (isTrackPage) {
        return; // Bypasses auth checks for the public tracking page
    }
    
    if (!user && !isLoginPage) {
        window.location.href = "index.html";
    } else if (user && isLoginPage) {
        window.location.href = "dashboard.html";
    }
}

// Log out user
function logout() {
    localStorage.removeItem("currentUser");
    window.location.href = "index.html";
}

// Dynamically Inject Navigation & Footer
function injectLayout(activePage) {
    const user = getCurrentUser();
    if (!user) return; // Don't show layout on login page
    
    // 1. Navigation Header
    const headerHtml = `
    <nav class="navbar navbar-expand-lg navbar-dark navbar-custom mb-4">
        <div class="container">
            <a class="navbar-brand" href="dashboard.html">
                <i class="fa-solid fa-screwdriver-wrench me-2"></i>SMFixMobile Portal
            </a>
            <button class="navbar-toggler border-0" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
                <span class="navbar-toggler-icon"></span>
            </button>
            <div class="collapse navbar-collapse" id="navbarNav">
                <ul class="navbar-nav me-auto mb-2 mb-lg-0">
                    <li class="nav-item">
                        <a class="nav-link nav-link-custom ${activePage === 'dashboard' ? 'active' : ''}" href="dashboard.html">
                            <i class="fa-solid fa-chart-line me-1"></i> Dashboard
                        </a>
                    </li>
                    <li class="nav-item">
                        <a class="nav-link nav-link-custom ${activePage === 'tickets' ? 'active' : ''}" href="tickets.html">
                            <i class="fa-solid fa-clipboard-list me-1"></i> Repair Tickets
                        </a>
                    </li>
                    <li class="nav-item">
                        <a class="nav-link nav-link-custom ${activePage === 'inventory' ? 'active' : ''}" href="inventory.html">
                            <i class="fa-solid fa-box-open me-1"></i> Spare Parts Stock
                        </a>
                    </li>
                </ul>
                <div class="d-flex align-items-center gap-3">
                    <div class="text-end d-none d-md-block">
                        <div class="text-light fw-bold">${user.name}</div>
                        <div class="text-muted" style="font-size: 0.75rem;">${user.role}</div>
                    </div>
                    <div class="avatar-circle d-flex align-items-center justify-content-center text-white bg-primary fw-bold" style="width: 40px; height: 40px; border-radius: 50%; font-size: 1rem; border: 2px solid rgba(255,255,255,0.1);">
                        ${user.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <button class="btn btn-dark-custom py-2 px-3" onclick="logout()">
                        <i class="fa-solid fa-right-from-bracket"></i>
                    </button>
                </div>
            </div>
        </div>
    </nav>
    `;
    
    // 2. Footer
    const footerHtml = `
    <footer class="footer-custom mt-auto">
        <div class="container">
            <div class="row align-items-center">
                <div class="col-md-6 text-center text-md-start mb-3 mb-md-0">
                    <h5 class="text-white fw-bold mb-1"><i class="fa-solid fa-screwdriver-wrench me-2"></i>SMFixMobile Portal</h5>
                    <p class="text-muted mb-0" style="font-size: 0.8rem;">Advanced Gadget Repairing Tracking & Analytics System</p>
                </div>
                <div class="col-md-6 text-center text-md-end">
                    <p class="mb-0" style="font-size: 0.8rem;">IMS566 Advanced Web Design & Development - Individual Project</p>
                    <p class="text-muted mb-0" style="font-size: 0.75rem;">&copy; 2026 SMFixMobile. All Rights Reserved. Simulated environment.</p>
                </div>
            </div>
        </div>
    </footer>
    `;
    
    // Inject components
    const body = document.body;
    
    // Header injection: Inject before content wrapper
    const wrapper = document.getElementById("app-wrapper");
    if (wrapper) {
        const headerContainer = document.createElement("div");
        headerContainer.innerHTML = headerHtml.trim();
        body.insertBefore(headerContainer.firstChild, wrapper);
    }
    
    // Footer injection: Append at the end of the body
    const footerContainer = document.createElement("div");
    footerContainer.innerHTML = footerHtml.trim();
    body.appendChild(footerContainer.firstChild);
    
    // Inject command palette globally
    injectCommandPalette();
}

// Log status change activity helper
function logActivity(text) {
    const activities = db.get("activities") || [];
    activities.unshift({ text, time: "Just now" });
    if (activities.length > 15) {
        activities.pop(); // Keep list short
    }
    db.set("activities", activities);
}

// --- Command Palette Integration ---
function injectCommandPalette() {
    // If already exists, return
    if (document.getElementById("commandPalette")) return;

    // Create container
    const paletteBackdrop = document.createElement("div");
    paletteBackdrop.id = "commandPalette";
    paletteBackdrop.className = "command-palette-backdrop d-none";
    paletteBackdrop.innerHTML = `
        <div class="command-palette-card glass-modal">
            <div class="command-palette-search-wrapper">
                <i class="fa-solid fa-magnifying-glass"></i>
                <input type="text" id="commandInput" class="form-control form-control-custom" placeholder="Search tickets, parts or type commands (e.g. 'new ticket', 'add stock')..." autocomplete="off">
                <kbd class="palette-kbd">ESC</kbd>
            </div>
            <div class="command-palette-results" id="paletteResults"></div>
        </div>
    `;

    document.body.appendChild(paletteBackdrop);

    const input = document.getElementById("commandInput");
    const results = document.getElementById("paletteResults");
    let selectedIndex = 0;

    // Global toggle
    window.addEventListener("keydown", (e) => {
        if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
            e.preventDefault();
            togglePalette();
        }
        if (e.key === "Escape" && !paletteBackdrop.classList.contains("d-none")) {
            e.preventDefault();
            closePalette();
        }
    });

    // Close when clicking outside card
    paletteBackdrop.addEventListener("click", (e) => {
        if (e.target === paletteBackdrop) {
            closePalette();
        }
    });

    function togglePalette() {
        paletteBackdrop.classList.toggle("d-none");
        if (!paletteBackdrop.classList.contains("d-none")) {
            input.value = "";
            input.focus();
            renderResults();
        }
    }

    function closePalette() {
        paletteBackdrop.classList.add("d-none");
    }

    // Input listening
    input.addEventListener("input", () => {
        selectedIndex = 0;
        renderResults();
    });

    input.addEventListener("keydown", (e) => {
        const items = results.querySelectorAll(".palette-result-item");
        if (items.length === 0) return;

        if (e.key === "ArrowDown") {
            e.preventDefault();
            selectedIndex = (selectedIndex + 1) % items.length;
            updateSelection(items);
        } else if (e.key === "ArrowUp") {
            e.preventDefault();
            selectedIndex = (selectedIndex - 1 + items.length) % items.length;
            updateSelection(items);
        } else if (e.key === "Enter") {
            e.preventDefault();
            items[selectedIndex].click();
        }
    });

    function updateSelection(items) {
        items.forEach((item, idx) => {
            if (idx === selectedIndex) {
                item.classList.add("selected");
                item.scrollIntoView({ block: "nearest" });
            } else {
                item.classList.remove("selected");
            }
        });
    }

    function renderResults() {
        const query = input.value.trim().toLowerCase();
        results.innerHTML = "";
        selectedIndex = 0;

        const tickets = db.get("tickets") || [];
        const inventory = db.get("inventory") || [];
        
        let matches = [];

        // Commands list
        const commands = [
            { icon: "fa-solid fa-chart-line", title: "Go to Dashboard", desc: "View repairs count, stats and revenue overview", action: () => { window.location.href = "dashboard.html"; } },
            { icon: "fa-solid fa-clipboard-list", title: "Go to Repair Tickets", desc: "View all customer diagnostic tickets", action: () => { window.location.href = "tickets.html"; } },
            { icon: "fa-solid fa-box-open", title: "Go to Spare Parts Stock", desc: "Manage screen and battery inventories", action: () => { window.location.href = "inventory.html"; } },
            { icon: "fa-solid fa-magnifying-glass", title: "Go to Public Tracker", desc: "Search repair tracking states without login", action: () => { window.location.href = "smfixmobileportal.html"; } },
            { icon: "fa-solid fa-plus", title: "Register New Ticket", desc: "Create new diagnostic and repair order (Admin)", action: () => { window.location.href = "tickets.html?action=new"; } },
            { icon: "fa-solid fa-circle-plus", title: "Register New Spare Part", desc: "Add new item in inventory catalog (Admin)", action: () => { window.location.href = "inventory.html?action=new"; } },
            { icon: "fa-solid fa-qrcode", title: "Scan Barcode / QR Code", desc: "Simulate device camera scanning to adjust inventory", action: () => { window.location.href = "inventory.html?scan=true"; } },
            { icon: "fa-solid fa-right-from-bracket", title: "Sign Out", desc: "Safely end current portal session", action: () => { logout(); } }
        ];

        // Filter commands
        commands.forEach(cmd => {
            if (!query || cmd.title.toLowerCase().includes(query) || cmd.desc.toLowerCase().includes(query)) {
                matches.push({ ...cmd, type: "Command" });
            }
        });

        // Filter tickets
        tickets.forEach(t => {
            if (query && (t.id.toLowerCase().includes(query) || t.customer.toLowerCase().includes(query) || t.device.toLowerCase().includes(query))) {
                matches.push({
                    icon: "fa-solid fa-file-invoice",
                    title: `${t.id} - ${t.device}`,
                    desc: `Client: ${t.customer} | Status: ${t.status}`,
                    badge: "Ticket",
                    action: () => {
                        window.location.href = `tickets.html?open=${t.id}`;
                    }
                });
            }
        });

        // Filter inventory
        inventory.forEach(item => {
            if (query && (item.id.toLowerCase().includes(query) || item.name.toLowerCase().includes(query))) {
                matches.push({
                    icon: "fa-solid fa-warehouse",
                    title: `${item.id} - ${item.name}`,
                    desc: `Qty: ${item.quantity} | Cost: RM ${parseFloat(item.cost).toFixed(2)}`,
                    badge: "Inventory",
                    action: () => {
                        window.location.href = `inventory.html?open=${item.id}`;
                    }
                });
            }
        });

        const displayItems = matches.slice(0, 6);
        
        if (displayItems.length === 0) {
            results.innerHTML = `<div class="text-muted text-center py-3">No matching commands, tickets or parts found.</div>`;
            return;
        }

        displayItems.forEach((item, idx) => {
            const div = document.createElement("div");
            div.className = `palette-result-item ${idx === selectedIndex ? 'selected' : ''}`;
            div.innerHTML = `
                <div class="d-flex align-items-center">
                    <i class="${item.icon} text-primary me-3"></i>
                    <div>
                        <div class="palette-result-item-title">${item.title}</div>
                        <div class="palette-result-item-desc">${item.desc}</div>
                    </div>
                </div>
                ${item.badge ? `<span class="palette-result-badge">${item.badge}</span>` : ''}
            `;
            div.addEventListener("click", () => {
                closePalette();
                item.action();
            });
            results.appendChild(div);
        });
    }
}

