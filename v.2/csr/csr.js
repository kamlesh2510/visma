document.addEventListener('DOMContentLoaded', () => {

    // 1. NAV TOGGLE (Mobile)
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');

    if (navToggle) {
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

    // 2. SCROLL REVEAL (Standard)
    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active-reveal');
                obs.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.reveal, .fade-up').forEach(el => observer.observe(el));


    // 3. NUMBER COUNTER ANIMATION
    // Logic: Only start counting when the section is visible
    const counterSection = document.getElementById('counterSection');
    const counters = document.querySelectorAll('.impact-number');
    let hasCounted = false;

    const counterObserver = new IntersectionObserver((entries) => {
        const [entry] = entries;
        if (entry.isIntersecting && !hasCounted) {
            hasCounted = true; // Run only once
            
            counters.forEach(counter => {
                const target = +counter.getAttribute('data-target');
                const duration = 2000; // 2 seconds
                const increment = target / (duration / 16); // 60fps
                
                let current = 0;
                
                const updateCount = () => {
                    current += increment;
                    
                    if (current < target) {
                        // Format numbers (e.g., 50k instead of 50000 if needed, but here simplified)
                        // If number is large, floor it
                        counter.textContent = Math.ceil(current).toLocaleString();
                        requestAnimationFrame(updateCount);
                    } else {
                        counter.textContent = target.toLocaleString() + "+"; // Add plus sign at end
                    }
                };
                
                updateCount();
            });
        }
    }, { threshold: 0.5 });

    if (counterSection) {
        counterObserver.observe(counterSection);
    }

    // 4. FOOTER YEAR
    document.getElementById('year').textContent = new Date().getFullYear();
});