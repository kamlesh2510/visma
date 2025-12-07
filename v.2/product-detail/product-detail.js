document.addEventListener('DOMContentLoaded', () => {

    // 1. Navigation Logic (Mobile Toggle)
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');

    if (navToggle) {
        navToggle.addEventListener('click', () => {
            // Simple toggle for mobile menu display
            navMenu.style.display = (navMenu.style.display === 'flex') ? 'none' : 'flex';
            
            // Basic styling if activated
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

    // 2. Scroll Reveal Animations
    // Triggers animations when elements scroll into view
    const observerOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active-reveal');
                obs.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const elementsToAnimate = document.querySelectorAll('.fade-up, .reveal');
    elementsToAnimate.forEach(el => observer.observe(el));


    // 3. Video Modal Logic
    const videoTrigger = document.getElementById('videoTrigger');
    const videoModal = document.getElementById('videoModal');
    const closeModal = document.getElementById('closeModal');

    if (videoTrigger && videoModal) {
        // Open Modal
        videoTrigger.addEventListener('click', () => {
            videoModal.style.display = 'grid';
            // Optional: Auto-play logic would go here if using a real YouTube API
        });

        // Close Modal (Click X)
        closeModal.addEventListener('click', () => {
            videoModal.style.display = 'none';
        });

        // Close Modal (Click Outside)
        videoModal.addEventListener('click', (e) => {
            if (e.target === videoModal) {
                videoModal.style.display = 'none';
            }
        });
    }

    // 4. Brochure Download Simulation
    const downloadBtn = document.getElementById('downloadBrochure');
    if (downloadBtn) {
        downloadBtn.addEventListener('click', (e) => {
            e.preventDefault();
            // Simulate download delay
            const originalText = downloadBtn.innerHTML;
            downloadBtn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> Downloading...`;
            
            setTimeout(() => {
                downloadBtn.innerHTML = `<i class="fa-solid fa-check"></i> Saved`;
                setTimeout(() => {
                    downloadBtn.innerHTML = originalText;
                }, 2000);
            }, 1500);
        });
    }

    // 5. Set Footer Year
    const yearSpan = document.getElementById('year');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }
});