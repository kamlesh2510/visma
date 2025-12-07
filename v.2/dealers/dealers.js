document.addEventListener('DOMContentLoaded', () => {

    // --- 1. MOCK DEALER DATA ---
    // Coordinates are percentage based (Top%, Left%) relative to the India Map Image
    const dealers = [
        { id: 1, name: "Agri Solutions Nashik", city: "Nashik", state: "Maharashtra", phone: "+91 98220 12345", top: 58, left: 28 },
        { id: 2, name: "Punjab Kisan Kendra", city: "Ludhiana", state: "Punjab", phone: "+91 98140 67890", top: 18, left: 28 },
        { id: 3, name: "Green Fields Gujarat", city: "Ahmedabad", state: "Gujarat", phone: "+91 99090 11223", top: 45, left: 20 },
        { id: 4, name: "Deccan Agro", city: "Hyderabad", state: "Telangana", phone: "+91 90000 54321", top: 65, left: 40 },
        { id: 5, name: "Eastern Crops", city: "Kolkata", state: "West Bengal", phone: "+91 98300 99887", top: 50, left: 75 },
        { id: 6, name: "Mysore Planters", city: "Mysore", state: "Karnataka", phone: "+91 94480 33445", top: 80, left: 32 }
    ];

    const dealerListEl = document.getElementById('dealerList');
    const mapStageEl = document.getElementById('mapStage');
    const searchInput = document.getElementById('dealerSearch');

    // --- 2. RENDER FUNCTIONS ---
    
    function renderDealers(data) {
        dealerListEl.innerHTML = '';
        mapStageEl.querySelectorAll('.map-pin').forEach(pin => pin.remove()); // Clear old pins

        if(data.length === 0) {
            dealerListEl.innerHTML = '<div style="padding:1.5rem; color:#888; text-align:center;">No distributors found.</div>';
            return;
        }

        data.forEach(dealer => {
            // 1. Create List Item
            const item = document.createElement('div');
            item.className = 'dealer-item';
            item.setAttribute('data-id', dealer.id);
            item.innerHTML = `
                <h4>${dealer.name}</h4>
                <span class="loc">${dealer.city}, ${dealer.state}</span>
                <span class="phone"><i class="fa-solid fa-phone"></i> ${dealer.phone}</span>
            `;
            
            // Click List Item -> Highlight Pin
            item.addEventListener('click', () => highlightDealer(dealer.id));
            dealerListEl.appendChild(item);

            // 2. Create Map Pin
            const pin = document.createElement('div');
            pin.className = 'map-pin';
            pin.setAttribute('data-id', dealer.id);
            pin.style.top = `${dealer.top}%`;
            pin.style.left = `${dealer.left}%`;
            pin.innerHTML = `<i class="fa-solid fa-location-dot"></i><div class="pin-pulse"></div>`;
            
            // Click Pin -> Highlight List Item
            pin.addEventListener('click', () => {
                highlightDealer(dealer.id);
                // Scroll list to item
                item.scrollIntoView({ behavior: 'smooth', block: 'center' });
            });
            
            mapStageEl.appendChild(pin);
        });
    }

    // --- 3. INTERACTION LOGIC ---

    function highlightDealer(id) {
        // Remove active class from all
        document.querySelectorAll('.dealer-item').forEach(el => el.classList.remove('active'));
        document.querySelectorAll('.map-pin').forEach(el => el.classList.remove('active'));

        // Add to selected
        const activeItem = document.querySelector(`.dealer-item[data-id="${id}"]`);
        const activePin = document.querySelector(`.map-pin[data-id="${id}"]`);

        if(activeItem) activeItem.classList.add('active');
        if(activePin) activePin.classList.add('active');
    }

    // --- 4. SEARCH LOGIC ---
    searchInput.addEventListener('input', (e) => {
        const term = e.target.value.toLowerCase();
        const filtered = dealers.filter(d => 
            d.city.toLowerCase().includes(term) || 
            d.state.toLowerCase().includes(term) ||
            d.name.toLowerCase().includes(term)
        );
        renderDealers(filtered);
    });

    // --- 5. FORM SUBMISSION ---
    document.getElementById('dealershipForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = e.target.querySelector('button');
        const originalText = btn.textContent;
        
        btn.textContent = 'Submitting...';
        btn.disabled = true;

        setTimeout(() => {
            alert("Thank you for your interest! Our network team will contact you shortly.");
            btn.textContent = originalText;
            btn.disabled = false;
            e.target.reset();
        }, 1500);
    });

    // --- 6. INITIALIZATION & NAV ---
    renderDealers(dealers);
    document.getElementById('year').textContent = new Date().getFullYear();

    // Mobile Nav
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    if(navToggle) {
        navToggle.addEventListener('click', () => {
            navMenu.style.display = (navMenu.style.display === 'flex') ? 'none' : 'flex';
            if(navMenu.style.display === 'flex') {
                navMenu.style.flexDirection = 'column';
                navMenu.style.position = 'absolute';
                navMenu.style.top = '70px';
                navMenu.style.left = '0';
                navMenu.style.width = '100%';
                navMenu.style.background = 'white';
                navMenu.style.padding = '2rem';
                navMenu.style.boxShadow = '0 10px 20px rgba(0,0,0,0.1)';
            }
        });
    }

    // Animation Reveal
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if(entry.isIntersecting) {
                entry.target.classList.add('active-reveal');
            }
        });
    }, { threshold: 0.1 });
    
    document.querySelectorAll('.reveal, .fade-up').forEach(el => observer.observe(el));
});