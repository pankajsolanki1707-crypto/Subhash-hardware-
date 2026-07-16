/* ==========================================================================
   Subhash Hardware - Industrial Luxury JS Functionality
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. MOBILE MENU TOGGLE
    const mobileToggle = document.getElementById('mobile-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    if (mobileToggle && navLinks) {
        mobileToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            mobileToggle.classList.toggle('fa-bars');
            mobileToggle.classList.toggle('fa-xmark');
        });
        
        // Close menu on link click
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                mobileToggle.classList.add('fa-bars');
                mobileToggle.classList.remove('fa-xmark');
            });
        });
    }

    // 2. STICKY HEADER SCROLL STATE
    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // 3. BACK TO TOP BUTTON DISPLAY
    const backToTopBtn = document.getElementById('btn-back-to-top');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 400) {
            backToTopBtn.classList.add('show');
        } else {
            backToTopBtn.classList.remove('show');
        }
    });
    
    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // 4. SCROLL REVEAL ANIMATIONS (IntersectionObserver)
    const revealElements = document.querySelectorAll('.reveal');
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Trigger only once
            }
        });
    }, {
        threshold: 0.12,
        rootMargin: '0px 0px -50px 0px'
    });
    
    revealElements.forEach(element => {
        revealObserver.observe(element);
    });

    // 5. ANIMATED TRUST INDICATOR COUNTERS
    const counters = document.querySelectorAll('.counter-number');
    const startCounting = (element) => {
        const target = parseFloat(element.getAttribute('data-target'));
        const isDecimal = target % 1 !== 0;
        const duration = 2000; // ms
        const stepTime = 20;
        const totalSteps = duration / stepTime;
        const stepValue = target / totalSteps;
        let count = 0;
        
        const counterInterval = setInterval(() => {
            count += stepValue;
            if (count >= target) {
                element.innerText = isDecimal ? target.toFixed(1) : Math.round(target) + '+';
                clearInterval(counterInterval);
            } else {
                element.innerText = isDecimal ? count.toFixed(1) : Math.round(count) + '+';
            }
        }, stepTime);
    };

    // Trigger counters when hero comes into view
    const heroSection = document.querySelector('.hero');
    const counterObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                counters.forEach(counter => startCounting(counter));
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.2 });

    if (heroSection) {
        counterObserver.observe(heroSection);
    }

    // 6. GALLERY LIGHTBOX MODAL
    const galleryCards = document.querySelectorAll('.gallery-card');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCaption = document.getElementById('lightbox-caption');
    const lightboxDesc = document.getElementById('lightbox-desc');
    const lightboxClose = document.getElementById('lightbox-close');

    galleryCards.forEach(card => {
        card.addEventListener('click', () => {
            const imgPath = card.getAttribute('data-image');
            const title = card.getAttribute('data-title');
            const description = card.getAttribute('data-desc');

            if (lightboxImg && lightboxCaption && lightboxDesc) {
                lightboxImg.src = imgPath;
                lightboxCaption.innerText = title;
                lightboxDesc.innerText = description;
                lightbox.classList.add('active');
                document.body.style.overflow = 'hidden'; // Stop page scroll
            }
        });
    });

    const closeLightbox = () => {
        if (lightbox) {
            lightbox.classList.remove('active');
            document.body.style.overflow = 'auto'; // Re-enable scroll
        }
    };

    if (lightboxClose) {
        lightboxClose.addEventListener('click', closeLightbox);
    }
    
    if (lightbox) {
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) {
                closeLightbox();
            }
        });
    }

    // Escape key closes Lightbox
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeLightbox();
        }
    });

    // 7. TESTIMONIAL SLIDER CAROUSEL
    const slider = document.getElementById('slider');
    const slides = document.querySelectorAll('.review-slide');
    const dotsContainer = document.getElementById('dots-container');
    let currentSlide = 0;
    const slideCount = slides.length;
    let slideTimer;

    if (slider && slideCount > 0 && dotsContainer) {
        // Create Navigation Dots
        for (let i = 0; i < slideCount; i++) {
            const dot = document.createElement('div');
            dot.classList.add('slider-dot');
            if (i === 0) dot.classList.add('active');
            dot.addEventListener('click', () => {
                goToSlide(i);
                resetSlideTimer();
            });
            dotsContainer.appendChild(dot);
        }

        const dots = document.querySelectorAll('.slider-dot');

        const updateDots = () => {
            dots.forEach((dot, index) => {
                if (index === currentSlide) {
                    dot.classList.add('active');
                } else {
                    dot.classList.remove('active');
                }
            });
        };

        const goToSlide = (slideIndex) => {
            currentSlide = slideIndex;
            slider.style.transform = `translateX(-${currentSlide * 100}%)`;
            updateDots();
        };

        const nextSlide = () => {
            let next = currentSlide + 1;
            if (next >= slideCount) next = 0;
            goToSlide(next);
        };

        const resetSlideTimer = () => {
            clearInterval(slideTimer);
            slideTimer = setInterval(nextSlide, 6000); // Shift every 6 seconds
        };

        // Initialize Timer
        resetSlideTimer();
    }

    // 8. DEALER INQUIRY FORM SUCCESS MOCKUP
    const dealerForm = document.getElementById('dealerForm');
    if (dealerForm) {
        dealerForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const name = document.getElementById('name').value;
            const company = document.getElementById('company').value;
            const phone = document.getElementById('phone').value;
            const email = document.getElementById('email').value;
            const bizType = document.getElementById('bizType').value;
            const requirement = document.getElementById('requirement').value;

            // Simple visual check
            if (!name || !phone || !email || !bizType || !requirement) {
                alert('Please complete all required fields.');
                return;
            }

            // Visual submission feedback
            const container = dealerForm.parentElement;
            container.innerHTML = `
                <div style="text-align: center; padding: 40px 10px; display: flex; flex-direction: column; align-items: center; gap: 20px;">
                    <i class="fa-solid fa-circle-check" style="font-size: 5rem; color: #22c55e;"></i>
                    <h3 style="font-size: 1.8rem; font-family: var(--font-heading);">Inquiry Submitted!</h3>
                    <p style="color: var(--color-text-muted); font-size: 1.05rem; max-width: 450px; line-height: 1.6;">
                        Thank you, <strong>${name}</strong>. Your inquiry for <strong>${requirement}</strong> has been received successfully. 
                        A partnership specialist from Subhash Hardware will contact you at <strong>${phone}</strong> or <strong>${email}</strong> within 2-4 hours.
                    </p>
                    <button class="btn btn-secondary" onclick="window.location.reload();" style="margin-top: 10px;">Send Another Inquiry</button>
                </div>
            `;
        });
    }

    // 9. HIGH LIGHT SCROLL ACTIVE LINK IN NAVIGATION
    const navItems = document.querySelectorAll('.nav-links a');
    const sections = document.querySelectorAll('section[id]');
    
    window.addEventListener('scroll', () => {
        let currentSectionId = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120; // Offset for header height
            if (window.scrollY >= sectionTop) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navItems.forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('href') === `#${currentSectionId}`) {
                item.classList.add('active');
            }
        });
    });
});
