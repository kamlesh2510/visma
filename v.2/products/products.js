// --- 1. PRODUCT DATA ---
const products = [
    {
        id: 1,
        name: "Dangal",
        type: "Pesticide",
        crops: ["Cotton", "Rice"],
        problem: ["Borers", "Mites"],
        purpose: "Controls chewing pests and bollworms instantly.",
        image: "OIP.webp",
        badge: "Bestseller"
    },
    {
        id: 2,
        name: "Black Panther",
        type: "Fungicide",
        crops: ["Wheat", "Vegetables"],
        problem: ["Fungus", "Rot"],
        purpose: "Systemic protection against root rot and rust.",
        image: "OIP.webp", // Using placeholder, replace with actual
        badge: "New"
    },
    {
        id: 3,
        name: "Nano Zinc",
        type: "Micronutrient",
        crops: ["Rice", "Wheat", "Corn"],
        problem: ["Growth"],
        purpose: "Corrects zinc deficiency for lush green leaves.",
        image: "OIP.webp",
        badge: null
    },
    {
        id: 4,
        name: "Eco-Shield",
        type: "Organic",
        crops: ["Vegetables", "Fruits"],
        problem: ["Mites", "Borers"],
        purpose: "100% botanical extract safe for export crops.",
        image: "OIP.webp",
        badge: "Organic"
    },
    {
        id: 5,
        name: "Weed-X",
        type: "Pesticide",
        crops: ["Soybean", "Rice"],
        problem: ["Weeds"],
        purpose: "Selective herbicide for broadleaf weeds.",
        image: "OIP.webp",
        badge: null
    },
    {
        id: 6,
        name: "Root Master",
        type: "Micronutrient",
        crops: ["Vegetables", "Cotton"],
        problem: ["Growth"],
        purpose: "Enhances root development in early stages.",
        image: "OIP.webp",
        badge: null
    }
];

// --- 2. DOM ELEMENTS ---
const productGrid = document.getElementById('productGrid');
const resultCount = document.getElementById('resultCount');
const searchInput = document.getElementById('searchInput');
const emptyState = document.getElementById('emptyState');
const checkboxes = document.querySelectorAll('input[type="checkbox"]');
const clearBtn = document.getElementById('clearFilters');

// --- 3. RENDER FUNCTION ---
function renderProducts(data) {
    productGrid.innerHTML = ''; // Clear current grid

    if (data.length === 0) {
        emptyState.style.display = 'block';
        resultCount.textContent = `Showing 0 products`;
        return;
    }

    emptyState.style.display = 'none';
    resultCount.textContent = `Showing ${data.length} product${data.length !== 1 ? 's' : ''}`;

    data.forEach(product => {
        const card = document.createElement('article');
        card.className = 'product-card fade-in';
        
        // Badge Logic
        const badgeHTML = product.badge ? `<span class="badge ${product.badge === 'Organic' ? 'organic' : ''}">${product.badge}</span>` : '';

        card.innerHTML = `
            <div class="card-img-wrap">
                ${badgeHTML}
                <img src="${product.image}" alt="${product.name}">
            </div>
            <div class="card-info">
                <span class="card-type">${product.type}</span>
                <h4>${product.name}</h4>
                <p class="card-purpose">${product.purpose}</p>
                <button class="card-cta" onclick="alert('Details for ${product.name} coming soon!')">View Details</button>
            </div>
        `;
        productGrid.appendChild(card);
    });
}

// --- 4. FILTER LOGIC ---
function filterProducts() {
    const searchTerm = searchInput.value.toLowerCase();
    
    // Get checked values from each category
    const checkedTypes = Array.from(document.querySelectorAll('input[name="type"]:checked')).map(cb => cb.value);
    const checkedCrops = Array.from(document.querySelectorAll('input[name="crop"]:checked')).map(cb => cb.value);
    const checkedProblems = Array.from(document.querySelectorAll('input[name="problem"]:checked')).map(cb => cb.value);

    const filtered = products.filter(product => {
        // 1. Search Filter
        const matchesSearch = product.name.toLowerCase().includes(searchTerm) || 
                              product.purpose.toLowerCase().includes(searchTerm);

        // 2. Type Filter (OR logic within category)
        const matchesType = checkedTypes.length === 0 || checkedTypes.includes(product.type);

        // 3. Crop Filter (Check if product.crops array contains ANY of the selected crops)
        const matchesCrop = checkedCrops.length === 0 || product.crops.some(c => checkedCrops.includes(c));

        // 4. Problem Filter
        const matchesProblem = checkedProblems.length === 0 || product.problem.some(p => checkedProblems.includes(p));

        return matchesSearch && matchesType && matchesCrop && matchesProblem;
    });

    renderProducts(filtered);
}

// --- 5. EVENT LISTENERS ---
searchInput.addEventListener('input', filterProducts);

checkboxes.forEach(box => {
    box.addEventListener('change', filterProducts);
});

clearBtn.addEventListener('click', () => {
    searchInput.value = '';
    checkboxes.forEach(box => box.checked = false);
    filterProducts();
});

// Mobile Filter Toggle
const mobileFilterBtn = document.getElementById('mobileFilterBtn');
const sidebar = document.getElementById('filterSidebar');
const filterHeader = document.querySelector('.filter-header');

if(mobileFilterBtn) {
    mobileFilterBtn.addEventListener('click', () => {
        sidebar.classList.add('active');
    });
    
    // Quick hack to close sidebar on mobile when clicking "Filters" header (simulating a close button logic for simplicity)
    filterHeader.addEventListener('click', (e) => {
        if(window.innerWidth <= 900) {
            sidebar.classList.remove('active');
        }
    });
}

// Initial Render
document.addEventListener('DOMContentLoaded', () => {
    renderProducts(products);
    
    // Set Year
    document.getElementById('year').textContent = new Date().getFullYear();
    
    // Nav Toggle (reused logic)
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    navToggle.addEventListener('click', () => {
        navMenu.style.display = navMenu.style.display === 'flex' ? 'none' : 'flex';
    });
});