/* ==========================================================================
   Global Spice Restaurant - Gallery Filtering & Custom Lightbox
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    const filterButtons = document.querySelectorAll('.gallery-filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-card');
    
    // 1. Grid Category Filter
    if (filterButtons.length > 0 && galleryItems.length > 0) {
        filterButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                // Toggle active button styling
                filterButtons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                const filterValue = btn.getAttribute('data-filter');

                // Animate transition show/hide
                galleryItems.forEach(item => {
                    const category = item.getAttribute('data-category');
                    
                    if (filterValue === 'all' || category === filterValue) {
                        item.style.display = 'block';
                        // Trigger micro-scale animation
                        setTimeout(() => {
                            item.style.opacity = '1';
                            item.style.transform = 'scale(1)';
                        }, 50);
                    } else {
                        item.style.opacity = '0';
                        item.style.transform = 'scale(0.8)';
                        setTimeout(() => {
                            item.style.display = 'none';
                        }, 300);
                    }
                });
            });
        });
    }

    // 2. Premium Custom Lightbox Modal
    const lightbox = document.getElementById('gallery-lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCaption = document.getElementById('lightbox-caption');
    const lightboxClose = document.getElementById('lightbox-close');
    const lightboxPrev = document.getElementById('lightbox-prev');
    const lightboxNext = document.getElementById('lightbox-next');
    const lightboxZoom = document.getElementById('lightbox-zoom');

    let currentIndex = 0;
    let activeItems = [];

    // Open Lightbox
    const openLightbox = (index) => {
        // Collect current active (visible) items
        activeItems = Array.from(galleryItems).filter(item => item.style.display !== 'none');
        currentIndex = index;

        const currentEl = activeItems[currentIndex];
        if (!currentEl || !lightbox || !lightboxImg) return;

        const imgEl = currentEl.querySelector('img');
        const titleEl = currentEl.querySelector('.gallery-card-title');
        const descEl = currentEl.querySelector('.gallery-card-desc');

        if (imgEl) {
            lightboxImg.src = imgEl.src;
            lightboxImg.classList.remove('zoomed'); // Reset zoom
        }
        
        if (lightboxCaption && titleEl) {
            lightboxCaption.innerHTML = `<h4>${titleEl.textContent}</h4><p>${descEl ? descEl.textContent : ''}</p>`;
        }

        // Display Modal
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden'; // Stop background scroll
    };

    // Close Lightbox
    const closeLightbox = () => {
        if (!lightbox) return;
        lightbox.classList.remove('active');
        document.body.style.overflow = 'auto';
    };

    // Slide Controls
    const showNext = () => {
        if (activeItems.length === 0) return;
        currentIndex = (currentIndex + 1) % activeItems.length;
        openLightbox(currentIndex);
    };

    const showPrev = () => {
        if (activeItems.length === 0) return;
        currentIndex = (currentIndex - 1 + activeItems.length) % activeItems.length;
        openLightbox(currentIndex);
    };

    // Toggle Zoom State
    const toggleZoom = () => {
        if (lightboxImg) {
            lightboxImg.classList.toggle('zoomed');
        }
    };

    // Attach Event Listeners
    galleryItems.forEach((item, index) => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            // Re-map active indexes
            activeItems = Array.from(galleryItems).filter(i => i.style.display !== 'none');
            const newIndex = activeItems.indexOf(item);
            if (newIndex !== -1) {
                openLightbox(newIndex);
            }
        });
    });

    if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
    if (lightboxNext) lightboxNext.addEventListener('click', showNext);
    if (lightboxPrev) lightboxPrev.addEventListener('click', showPrev);
    if (lightboxZoom) lightboxZoom.addEventListener('click', toggleZoom);

    // Keyboard Hotkeys
    document.addEventListener('keydown', (e) => {
        if (lightbox && lightbox.classList.contains('active')) {
            if (e.key === 'Escape') closeLightbox();
            if (e.key === 'ArrowRight') showNext();
            if (e.key === 'ArrowLeft') showPrev();
        }
    });

    // Close on clicking backdrop
    if (lightbox) {
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) {
                closeLightbox();
            }
        });
    }
});
