const hamburger = document.getElementById('hamburger');
        const mobileMenu = document.getElementById('mobile-menu');
        
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            mobileMenu.classList.toggle('active');
        });

        // Close mobile menu when clicking on a link
        const mobileLinks = mobileMenu.querySelectorAll('.nav-link');
        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                mobileMenu.classList.remove('active');
            });
        });

        // Active link management
        const allLinks = document.querySelectorAll('.nav-link');
        
        allLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                
                // Remove active from all links
                allLinks.forEach(l => l.classList.remove('active'));
                
                // Add active to clicked link (both desktop and mobile)
                const text = link.textContent;
                document.querySelectorAll('.nav-link').forEach(l => {
                    if (l.textContent === text) {
                        l.classList.add('active');
                    }
                });
            });
        });