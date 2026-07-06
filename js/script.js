/* ==========================================================================
   Global Spice Restaurant - Core Navigation and Layout Script
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Preloader Handler
    const preloader = document.getElementById('preloader');
    if (preloader) {
        window.addEventListener('load', () => {
            preloader.style.opacity = '0';
            preloader.style.visibility = 'hidden';
            setTimeout(() => {
                preloader.remove();
            }, 500);
        });
        
        // Fallback safety if window load takes too long
        setTimeout(() => {
            if (document.body.contains(preloader)) {
                preloader.style.opacity = '0';
                preloader.style.visibility = 'hidden';
                setTimeout(() => preloader.remove(), 500);
            }
        }, 3000);
    }

    // 2. Custom Premium Cursor
    const cursorDot = document.querySelector('.custom-cursor');
    const cursorOutline = document.querySelector('.custom-cursor-outline');
    
    if (cursorDot && cursorOutline) {
        document.addEventListener('mousemove', (e) => {
            cursorDot.style.left = `${e.clientX}px`;
            cursorDot.style.top = `${e.clientY}px`;
            
            // Subtle spring effect for the outer outline
            cursorOutline.animate({
                left: `${e.clientX}px`,
                top: `${e.clientY}px`
            }, { duration: 150, fill: "forwards" });
        });
        
        // Hover state triggers for custom cursor
        const hoverables = document.querySelectorAll('a, button, select, input, textarea, .faq-question, .fav-close, .fav-item-remove, .gallery-filter-btn');
        hoverables.forEach(item => {
            item.addEventListener('mouseenter', () => {
                cursorDot.classList.add('hover');
                cursorOutline.classList.add('hover');
            });
            item.addEventListener('mouseleave', () => {
                cursorDot.classList.remove('hover');
                cursorOutline.classList.remove('hover');
            });
        });
    }

    // 3. Sticky Navigation Header & Active Link Observer
    const navHeader = document.querySelector('.header-nav');
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    window.addEventListener('scroll', () => {
        // Sticky Header scroll trigger
        if (window.scrollY > 50) {
            navHeader.classList.add('sticky');
        } else {
            navHeader.classList.remove('sticky');
        }

        // Active navigation link tracking on scroll (for index.html sections)
        let scrollY = window.pageYOffset;
        sections.forEach(current => {
            const sectionHeight = current.offsetHeight;
            const sectionTop = current.offsetTop - 100;
            const sectionId = current.getAttribute('id');
            
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                document.querySelector(`.nav-menu a[href*="${sectionId}"]`)?.classList.add('active');
            } else {
                document.querySelector(`.nav-menu a[href*="${sectionId}"]`)?.classList.remove('active');
            }
        });
    });

    // Fallback: highlight active link by matching current path URL
    const currentPath = window.location.pathname.split("/").pop();
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPath || (currentPath === '' && href === 'index.html')) {
            navLinks.forEach(nl => nl.classList.remove('active'));
            link.classList.add('active');
        }
    });

    // 4. Scroll Progress Bar
    const progressBar = document.querySelector('.scroll-progress-bar');
    if (progressBar) {
        window.addEventListener('scroll', () => {
            const scrollPercent = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
            progressBar.style.width = `${scrollPercent}%`;
        });
    }

    // 5. Mobile Burger Toggle
    const burger = document.querySelector('.burger-menu');
    const navMenu = document.querySelector('.nav-menu');
    
    if (burger && navMenu) {
        burger.addEventListener('click', () => {
            burger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Close menu on nav link click
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                burger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }

    // 6. Floating Back to Top Button
    const backToTopBtn = document.querySelector('.float-back-to-top');
    if (backToTopBtn) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 400) {
                backToTopBtn.classList.add('active');
            } else {
                backToTopBtn.classList.remove('active');
            }
        });
        backToTopBtn.addEventListener('click', (e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // 7. Scroll Reveal Animations (Intersection Observer API)
    const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');
    if ('IntersectionObserver' in window && revealElements.length > 0) {
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                    // Once animation plays, we can stop observing it
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.15,
            rootMargin: '0px 0px -50px 0px'
        });
        
        revealElements.forEach(el => revealObserver.observe(el));
    } else {
        // Fallback: make all visible directly if observer not supported
        revealElements.forEach(el => el.classList.add('active'));
    }

    // 8. Statistics Counter Animation
    const counterElements = document.querySelectorAll('.stat-count');
    if ('IntersectionObserver' in window && counterElements.length > 0) {
        const counterObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const target = entry.target;
                    const endValue = parseInt(target.getAttribute('data-target'), 10);
                    let startValue = 0;
                    const duration = 2000; // 2 seconds animation
                    const steps = 50;
                    const stepValue = endValue / steps;
                    const stepTime = duration / steps;
                    
                    const timer = setInterval(() => {
                        startValue += stepValue;
                        if (startValue >= endValue) {
                            target.textContent = endValue.toLocaleString();
                            clearInterval(timer);
                        } else {
                            target.textContent = Math.ceil(startValue).toLocaleString();
                        }
                    }, stepTime);
                    
                    observer.unobserve(target);
                }
            });
        }, { threshold: 0.8 });
        
        counterElements.forEach(counter => counterObserver.observe(counter));
    } else {
        // Fallback
        counterElements.forEach(counter => {
            counter.textContent = counter.getAttribute('data-target');
        });
    }

    // 9. Floating Favorites Drawer toggling
    const favToggleBtn = document.getElementById('fav-toggle-btn');
    const favDrawer = document.getElementById('fav-drawer');
    const favCloseBtn = document.getElementById('fav-close-btn');

    if (favDrawer) {
        // Dynamic favorites renderer
        const renderFavorites = () => {
            const favItemsContainer = document.querySelector('.fav-items-container');
            if (!favItemsContainer) return;

            let favIds = JSON.parse(localStorage.getItem('restaurant_favorites') || '[]');
            if (favIds.length === 0) {
                favItemsContainer.innerHTML = '<div class="fav-empty-msg"><i class="fa-regular fa-heart" style="font-size: 2.5rem; margin-bottom: 15px; display: block; color: var(--primary-gold);"></i>Your favorites list is empty.</div>';
                return;
            }

            // Find match in MENU_ITEMS (requires menu-data.js to load first)
            const menuData = window.MENU_ITEMS || [];
            const favItems = menuData.filter(item => favIds.includes(item.id));
            
            favItemsContainer.innerHTML = favItems.map(item => `
                <div class="fav-item" data-id="${item.id}">
                    <img src="${item.image}" alt="${item.name}">
                    <div class="fav-item-info">
                        <div class="fav-item-name">${item.name}</div>
                        <div class="fav-item-price">$${item.price.toFixed(2)}</div>
                    </div>
                    <i class="fa-solid fa-trash-can fav-item-remove" onclick="removeFavoriteFromDrawer(${item.id})"></i>
                </div>
            `).join('');
        };

        // Attach renderer to drawer toggler
        if (favToggleBtn) {
            favToggleBtn.addEventListener('click', (e) => {
                e.preventDefault();
                renderFavorites();
                favDrawer.classList.add('active');
            });
        }

        if (favCloseBtn) {
            favCloseBtn.addEventListener('click', () => {
                favDrawer.classList.remove('active');
            });
        }

        // Global functions for local storage updates
        window.removeFavoriteFromDrawer = (id) => {
            let favIds = JSON.parse(localStorage.getItem('restaurant_favorites') || '[]');
            favIds = favIds.filter(favId => favId !== id);
            localStorage.setItem('restaurant_favorites', JSON.stringify(favIds));
            renderFavorites();
            
            // Sync status badge if we are on menu.html page
            if (typeof window.syncFavoritesBadge === 'function') {
                window.syncFavoritesBadge();
            }
        };
    }

    // 10. Cookie Consent Banner Acceptance
    const cookieBanner = document.getElementById('cookie-banner');
    const acceptCookiesBtn = document.getElementById('accept-cookies-btn');
    const declineCookiesBtn = document.getElementById('decline-cookies-btn');
    
    if (cookieBanner) {
        const consent = localStorage.getItem('cookie_consent_approved');
        if (consent === null) {
            setTimeout(() => {
                cookieBanner.classList.add('active');
            }, 3000);
        }

        if (acceptCookiesBtn) {
            acceptCookiesBtn.addEventListener('click', () => {
                localStorage.setItem('cookie_consent_approved', 'true');
                cookieBanner.classList.remove('active');
            });
        }

        if (declineCookiesBtn) {
            declineCookiesBtn.addEventListener('click', () => {
                localStorage.setItem('cookie_consent_approved', 'false');
                cookieBanner.classList.remove('active');
            });
        }
    }

    // 11. Custom Button Ripple Effect
    const rippleButtons = document.querySelectorAll('.btn-ripple');
    rippleButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            const x = e.clientX - e.target.getBoundingClientRect().left;
            const y = e.clientY - e.target.getBoundingClientRect().top;
            
            const ripple = document.createElement('span');
            ripple.classList.add('ripple');
            ripple.style.left = `${x}px`;
            ripple.style.top = `${y}px`;
            
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });

    // 12. Newsletter Form Validation & Success Display
    const newsletterSubmit = document.querySelector('.newsletter-form');
    if (newsletterSubmit) {
        newsletterSubmit.addEventListener('submit', (e) => {
            e.preventDefault();
            const emailInput = newsletterSubmit.querySelector('input[type="email"]');
            if (emailInput && typeof window.validateEmail === 'function') {
                if (window.validateEmail(emailInput.value)) {
                    // Mocks a success response
                    const originalHTML = newsletterSubmit.innerHTML;
                    newsletterSubmit.innerHTML = `<span style="color: var(--primary-gold); font-size: 0.9rem; padding: 10px 15px;"><i class="fa-solid fa-circle-check"></i> Subscribed successfully!</span>`;
                    setTimeout(() => {
                        newsletterSubmit.innerHTML = originalHTML;
                    }, 5000);
                } else {
                    emailInput.style.borderColor = 'var(--secondary-orange)';
                    emailInput.placeholder = 'Please enter a valid email address';
                    setTimeout(() => {
                        emailInput.style.borderColor = 'var(--border-glass)';
                    }, 3000);
                }
            }
        });
    }

    // 13. Accordion Handler for FAQ (Contact Page)
    const faqQuestions = document.querySelectorAll('.faq-question');
    faqQuestions.forEach(question => {
        question.addEventListener('click', () => {
            const item = question.parentElement;
            const isActive = item.classList.contains('active');
            
            // Close all active faq items
            document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('active'));
            
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });

    // 14. Hero Typing Subtitle Effect (Home Page)
    const typingElement = document.querySelector('.typing-effect');
    if (typingElement) {
        const phrases = ["Savor Cuisines from Across the Globe", "Experience Golden Luxury Dining", "Crafted by Master Culinary Chefs"];
        let phraseIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        let typingSpeed = 100;
        
        function playTyping() {
            const currentPhrase = phrases[phraseIndex];
            if (isDeleting) {
                typingElement.textContent = currentPhrase.substring(0, charIndex - 1);
                charIndex--;
                typingSpeed = 50; // Deletes faster
            } else {
                typingElement.textContent = currentPhrase.substring(0, charIndex + 1);
                charIndex++;
                typingSpeed = 100;
            }
            
            if (!isDeleting && charIndex === currentPhrase.length) {
                isDeleting = true;
                typingSpeed = 2000; // Pause at full word
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                phraseIndex = (phraseIndex + 1) % phrases.length;
                typingSpeed = 500; // Brief pause before typing next
            }
            
            setTimeout(playTyping, typingSpeed);
        }
        
        setTimeout(playTyping, 1000);
    }

    // 15. Dynamic Menu Renderer & Filter Logic (menu.html)
    const menuGrid = document.getElementById('menu-grid-container');
    if (menuGrid) {
        let activeCategory = 'all';
        let activeVeg = 'all'; // 'all', 'veg', 'non-veg'
        let activeSpice = 'all'; // 'all', '0', '1', '2', '3'
        let searchQuery = '';
        let sortBy = 'default'; // 'default', 'price-low', 'price-high', 'rating'
        
        const categoryButtons = document.querySelectorAll('.menu-category-btn');
        const vegSelect = document.getElementById('menu-veg-select');
        const spiceSelect = document.getElementById('menu-spice-select');
        const sortSelect = document.getElementById('menu-sort-select');
        const searchInput = document.getElementById('menu-search-input');
        const favBadge = document.getElementById('fav-count-badge');
        const clearBtn = document.getElementById('clear-filters-btn');

        // Render favorites count badge
        window.syncFavoritesBadge = () => {
            if (!favBadge) return;
            const favIds = JSON.parse(localStorage.getItem('restaurant_favorites') || '[]');
            favBadge.textContent = favIds.length;
            favBadge.style.display = favIds.length > 0 ? 'flex' : 'none';
        };
        
        window.syncFavoritesBadge();

        // Render card lists
        const renderMenu = () => {
            const menuData = window.MENU_ITEMS || [];
            let favIds = JSON.parse(localStorage.getItem('restaurant_favorites') || '[]');

            // Filter
            let filtered = menuData.filter(item => {
                const matchesCategory = activeCategory === 'all' || item.category.toLowerCase() === activeCategory.toLowerCase();
                
                let matchesVeg = true;
                if (activeVeg === 'veg') matchesVeg = item.isVeg === true;
                else if (activeVeg === 'non-veg') matchesVeg = item.isVeg === false;

                let matchesSpice = true;
                if (activeSpice !== 'all') matchesSpice = item.spiceLevel === parseInt(activeSpice, 10);

                const matchesSearch = searchQuery === '' || 
                    item.name.toLowerCase().includes(searchQuery) ||
                    item.description.toLowerCase().includes(searchQuery) ||
                    item.ingredients.some(ing => ing.toLowerCase().includes(searchQuery));

                return matchesCategory && matchesVeg && matchesSpice && matchesSearch;
            });

            // Sort
            if (sortBy === 'price-low') {
                filtered.sort((a, b) => a.price - b.price);
            } else if (sortBy === 'price-high') {
                filtered.sort((a, b) => b.price - a.price);
            } else if (sortBy === 'rating') {
                filtered.sort((a, b) => b.rating - a.rating);
            }

            // Generate HTML
            if (filtered.length === 0) {
                menuGrid.innerHTML = `
                    <div style="grid-column: 1/-1; text-align: center; padding: 60px 0;">
                        <i class="fa-solid fa-utensils" style="font-size: 3rem; color: var(--primary-gold); margin-bottom: 20px; display: block;"></i>
                        <h3>No dishes matched your search</h3>
                        <p style="color: var(--text-muted); margin-top: 10px;">Try adjusting your filters or search keywords.</p>
                    </div>
                `;
                return;
            }

            menuGrid.innerHTML = filtered.map(item => {
                const isFavorite = favIds.includes(item.id);
                const vegClass = item.isVeg ? 'veg' : 'non-veg';
                const vegText = item.isVeg ? 'VEG' : 'NON-VEG';
                const heartIcon = isFavorite ? 'fa-solid fa-heart' : 'fa-regular fa-heart';
                
                // Spice level icons
                let spiceIcons = '';
                for (let i = 0; i < item.spiceLevel; i++) {
                    spiceIcons += '<i class="fa-solid fa-fire text-orange" style="color: var(--secondary-orange); margin-right: 2px;"></i>';
                }
                if (item.spiceLevel === 0) {
                    spiceIcons = '<span style="color: var(--text-muted); font-size: 0.8rem;">Mild</span>';
                }

                return `
                    <div class="menu-card glass-card hover-lift" data-id="${item.id}">
                        <div class="menu-card-image hover-zoom">
                            <img src="${item.image}" alt="${item.name}" loading="lazy">
                            <span class="menu-badge badge-country">${item.country}</span>
                            <span class="menu-badge badge-type ${vegClass}">${vegText}</span>
                            <button class="menu-card-fav-btn" onclick="toggleMenuFavorite(${item.id})">
                                <i class="${heartIcon}"></i>
                            </button>
                        </div>
                        <div class="menu-card-content">
                            <div class="menu-card-header">
                                <h3 class="menu-card-title">${item.name}</h3>
                                <span class="menu-card-price">$${item.price.toFixed(2)}</span>
                            </div>
                            <p class="menu-card-desc">${item.description}</p>
                            <div class="menu-card-ingredients">
                                <strong>Ingredients:</strong> ${item.ingredients.slice(0, 4).join(', ')}${item.ingredients.length > 4 ? '...' : ''}
                            </div>
                            <div class="menu-card-meta">
                                <span class="menu-card-calories"><i class="fa-solid fa-bolt"></i> ${item.calories} kcal</span>
                                <div class="menu-card-spice">
                                    <span>Spice:</span>
                                    <span>${spiceIcons}</span>
                                </div>
                            </div>
                            <div class="menu-card-footer">
                                <div class="menu-card-rating">
                                    <i class="fa-solid fa-star"></i>
                                    <span>${item.rating.toFixed(1)}</span>
                                </div>
                                <span style="font-size: 0.8rem; color: var(--text-muted)">Order Fresh</span>
                            </div>
                        </div>
                    </div>
                `;
            }).join('');
        };

        // Favorite Toggler
        window.toggleMenuFavorite = (id) => {
            let favIds = JSON.parse(localStorage.getItem('restaurant_favorites') || '[]');
            if (favIds.includes(id)) {
                favIds = favIds.filter(favId => favId !== id);
            } else {
                favIds.push(id);
            }
            localStorage.setItem('restaurant_favorites', JSON.stringify(favIds));
            
            // Re-render menu card and badge
            renderMenu();
            window.syncFavoritesBadge();
        };

        // Event listeners
        categoryButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                categoryButtons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                activeCategory = btn.getAttribute('data-category');
                renderMenu();
            });
        });

        if (vegSelect) {
            vegSelect.addEventListener('change', (e) => {
                activeVeg = e.target.value;
                renderMenu();
            });
        }

        if (spiceSelect) {
            spiceSelect.addEventListener('change', (e) => {
                activeSpice = e.target.value;
                renderMenu();
            });
        }

        if (sortSelect) {
            sortSelect.addEventListener('change', (e) => {
                sortBy = e.target.value;
                renderMenu();
            });
        }

        if (searchInput) {
            searchInput.addEventListener('input', (e) => {
                searchQuery = e.target.value.toLowerCase().trim();
                renderMenu();
            });
        }

        if (clearBtn) {
            clearBtn.addEventListener('click', () => {
                activeCategory = 'all';
                activeVeg = 'all';
                activeSpice = 'all';
                searchQuery = '';
                sortBy = 'default';

                categoryButtons.forEach(b => b.classList.remove('active'));
                categoryButtons[0].classList.add('active');

                if (vegSelect) vegSelect.value = 'all';
                if (spiceSelect) spiceSelect.value = 'all';
                if (sortSelect) sortSelect.value = 'default';
                if (searchInput) searchInput.value = '';

                renderMenu();
            });
        }

        // Run initial render
        renderMenu();
    }
});
