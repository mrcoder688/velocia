// Velocia - Main JavaScript
// Supercars & Luxury Experience

document.addEventListener('DOMContentLoaded', () => {
    // Custom Cursor
    const cursor = document.getElementById('cursor');
    const cursorDot = document.getElementById('cursorDot');
    
    if (cursor && cursorDot && window.matchMedia('(pointer: fine)').matches) {
        let mouseX = 0, mouseY = 0;
        let cursorX = 0, cursorY = 0;
        let dotX = 0, dotY = 0;
        
        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
        });
        
        function animateCursor() {
            cursorX += (mouseX - cursorX) * 0.1;
            cursorY += (mouseY - cursorY) * 0.1;
            dotX += (mouseX - dotX) * 0.3;
            dotY += (mouseY - dotY) * 0.3;
            
            cursor.style.left = cursorX - 20 + 'px';
            cursor.style.top = cursorY - 20 + 'px';
            cursorDot.style.left = dotX - 3 + 'px';
            cursorDot.style.top = dotY - 3 + 'px';
            
            requestAnimationFrame(animateCursor);
        }
        animateCursor();
        
        // Hover effect on interactive elements
        const interactiveElements = document.querySelectorAll('a, button, .car-card, .brand-card, .btn-view');
        interactiveElements.forEach(el => {
            el.addEventListener('mouseenter', () => cursor.classList.add('hover'));
            el.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
        });
    }

    // Navigation scroll effect
    const nav = document.getElementById('nav');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    });

    // Mobile menu toggle
    const navToggle = document.getElementById('navToggle');
    const mobileMenu = document.getElementById('mobileMenu');
    
    if (navToggle && mobileMenu) {
        navToggle.addEventListener('click', () => {
            mobileMenu.classList.toggle('active');
            const spans = navToggle.querySelectorAll('span');
            if (mobileMenu.classList.contains('active')) {
                spans[0].style.transform = 'rotate(45deg) translateY(7px)';
                spans[1].style.transform = 'rotate(-45deg) translateY(-7px)';
                spans[2].style.opacity = '0';
            } else {
                spans[0].style.transform = '';
                spans[1].style.transform = '';
                spans[2].style.opacity = '1';
            }
        });

        mobileMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.remove('active');
                const spans = navToggle.querySelectorAll('span');
                spans[0].style.transform = '';
                spans[1].style.transform = '';
                spans[2].style.opacity = '1';
            });
        });
    }

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    // GSAP Scroll Animations
    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
        gsap.registerPlugin(ScrollTrigger);

        // Car cards animation
        const carCards = document.querySelectorAll('.car-card');
        carCards.forEach((card, index) => {
            ScrollTrigger.create({
                trigger: card,
                start: 'top 90%',
                onEnter: () => {
                    card.classList.add('visible');
                    card.style.transitionDelay = `${index * 0.1}s`;
                },
                once: true
            });
        });

        // Brand cards animation
        const brandCards = document.querySelectorAll('.brand-card');
        brandCards.forEach((card, index) => {
            ScrollTrigger.create({
                trigger: card,
                start: 'top 90%',
                onEnter: () => {
                    card.classList.add('visible');
                    card.style.transitionDelay = `${index * 0.1}s`;
                },
                once: true
            });
        });

        // Section headers
        const sectionHeaders = document.querySelectorAll('.section-header');
        sectionHeaders.forEach(header => {
            gsap.from(header, {
                scrollTrigger: {
                    trigger: header,
                    start: 'top 85%',
                    toggleActions: 'play none none reverse'
                },
                opacity: 0,
                y: 40,
                duration: 1,
                ease: 'power3.out'
            });
        });
    }

    // ========================================
    // CAR FILTER SYSTEM
    // ========================================
    const filterBrand = document.getElementById('filterBrand');
    const filterType = document.getElementById('filterType');
    const filterPrice = document.getElementById('filterPrice');
    const filterSort = document.getElementById('filterSort');
    const btnFilter = document.getElementById('btnFilter');
    const carsGrid = document.getElementById('carsGrid');

    function filterCars() {
        const brand = filterBrand ? filterBrand.value : '';
        const type = filterType ? filterType.value : '';
        const price = filterPrice ? parseInt(filterPrice.value) || Infinity : Infinity;
        const sort = filterSort ? filterSort.value : 'relevance';

        const cards = Array.from(document.querySelectorAll('.car-card'));
        
        // Filter
        let filtered = cards.filter(card => {
            const cardBrand = card.dataset.brand || '';
            const cardType = card.dataset.type || '';
            const cardPrice = parseInt(card.dataset.price) || 0;

            const matchBrand = !brand || cardBrand === brand;
            const matchType = !type || cardType === type;
            const matchPrice = cardPrice <= price;

            return matchBrand && matchType && matchPrice;
        });

        // Sort
        if (sort === 'price-asc') {
            filtered.sort((a, b) => parseInt(a.dataset.price) - parseInt(b.dataset.price));
        } else if (sort === 'price-desc') {
            filtered.sort((a, b) => parseInt(b.dataset.price) - parseInt(a.dataset.price));
        } else if (sort === 'power') {
            filtered.sort((a, b) => parseInt(b.dataset.power) - parseInt(a.dataset.power));
        } else if (sort === 'year') {
            filtered.sort((a, b) => parseInt(b.dataset.year) - parseInt(a.dataset.year));
        }

        // Show/hide
        cards.forEach(card => {
            card.style.display = 'none';
            card.style.opacity = '0';
        });

        filtered.forEach((card, index) => {
            card.style.display = '';
            setTimeout(() => {
                card.style.transition = 'all 0.6s cubic-bezier(0.16, 1, 0.3, 1)';
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, index * 100);
        });

        // No results
        const existingNoResults = document.querySelector('.no-results');
        if (existingNoResults) existingNoResults.remove();

        if (filtered.length === 0) {
            const noResults = document.createElement('div');
            noResults.className = 'no-results';
            noResults.style.cssText = 'grid-column: 1 / -1; text-align: center; padding: 4rem 2rem; color: var(--text-muted);';
            noResults.innerHTML = `
                <p style="font-family: var(--font-display); font-size: 1.5rem; margin-bottom: 1rem;">No se encontraron coches</p>
                <p style="font-size: 0.9rem;">Prueba a ajustar los filtros de búsqueda</p>
            `;
            carsGrid.appendChild(noResults);
        }
    }

    if (btnFilter) {
        btnFilter.addEventListener('click', filterCars);
    }

    // Auto-filter on select change
    [filterBrand, filterType, filterPrice, filterSort].forEach(filter => {
        if (filter) {
            filter.addEventListener('change', filterCars);
        }
    });

    // ========================================
    // CAR DETAIL MODAL
    // ========================================
    const carModal = document.getElementById('carModal');
    const modalClose = document.getElementById('modalClose');
    const modalBody = document.getElementById('modalBody');

    const carData = {
        sf90: {
            name: 'Ferrari SF90 Stradale',
            brand: 'Ferrari',
            image: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=1200&q=80',
            price: '550.000 €',
            power: '1.000 CV',
            acceleration: '2.5s',
            speed: '340 km/h',
            engine: 'V8 4.0L biturbo + 3 motores eléctricos',
            torque: '800 Nm',
            weight: '1.570 kg',
            transmission: 'Automática de 8 velocidades',
            traction: 'Total (eAWD)',
            description: 'El SF90 Stradale es el primer superdeportivo híbrido enchufable de Ferrari. Con 1.000 CV de potencia, establece un nuevo estándar en rendimiento y eficiencia.'
        },
        revuelto: {
            name: 'Lamborghini Revuelto',
            brand: 'Lamborghini',
            image: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=1200&q=80',
            price: '650.000 €',
            power: '1.015 CV',
            acceleration: '2.5s',
            speed: '350 km/h',
            engine: 'V12 6.5L + 3 motores eléctricos',
            torque: '725 Nm',
            weight: '1.772 kg',
            transmission: 'Automática de doble embrague',
            traction: 'Total (e-AWD)',
            description: 'El Revuelto representa una nueva era para Lamborghini. El primer superdeportivo híbrido enchufable de la marca con V12 y tecnología de vanguardia.'
        },
        gt3rs: {
            name: 'Porsche 911 GT3 RS',
            brand: 'Porsche',
            image: 'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?w=1200&q=80',
            price: '320.000 €',
            power: '525 CV',
            acceleration: '3.2s',
            speed: '296 km/h',
            engine: 'Bóxer 6 cilindros 4.0L atmosférico',
            torque: '465 Nm',
            weight: '1.450 kg',
            transmission: 'PDK de 7 velocidades',
            traction: 'Trasera',
            description: 'El 911 GT3 RS es la máxima expresión de la ingeniería de Porsche para circuito. Diseñado para el rendimiento extremo con aerodinámica activa.'
        },
        '750s': {
            name: 'McLaren 750S',
            brand: 'McLaren',
            image: 'https://images.unsplash.com/photo-1626668893632-6f3d4466d22f?w=1200&q=80',
            price: '380.000 €',
            power: '750 CV',
            acceleration: '2.8s',
            speed: '332 km/h',
            engine: 'V8 4.0L biturbo',
            torque: '800 Nm',
            weight: '1.389 kg',
            transmission: 'Automática de doble embrague',
            traction: 'Trasera',
            description: 'El 750S representa el pináculo de la ingeniería de McLaren. Ligero, potente y con una conducción pura que conecta al piloto con la carretera.'
        },
        vantage: {
            name: 'Aston Martin Vantage',
            brand: 'Aston Martin',
            image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=1200&q=80',
            price: '280.000 €',
            power: '665 CV',
            acceleration: '3.4s',
            speed: '325 km/h',
            engine: 'V8 4.0L biturbo',
            torque: '800 Nm',
            weight: '1.625 kg',
            transmission: 'Automática de 8 velocidades',
            traction: 'Trasera',
            description: 'El nuevo Vantage es el modelo más potente de su historia. Diseño elegante, interior refinado y un rendimiento que emociona en cada curva.'
        },
        chiron: {
            name: 'Bugatti Chiron Super Sport',
            brand: 'Bugatti',
            image: 'https://images.unsplash.com/photo-1566008885218-90abf9200ddb?w=1200&q=80',
            price: '3.000.000 €',
            power: '1.600 CV',
            acceleration: '2.4s',
            speed: '440 km/h',
            engine: 'W16 8.0L cuádruple turbo',
            torque: '1.600 Nm',
            weight: '1.995 kg',
            transmission: 'Automática de doble embrague',
            traction: 'Total',
            description: 'El Chiron Super Sport es la máxima expresión de la ingeniería automotriz. Con 1.600 CV, es uno de los coches de producción más rápidos del mundo.'
        },
        spectre: {
            name: 'Rolls-Royce Spectre',
            brand: 'Rolls-Royce',
            image: 'https://images.unsplash.com/photo-1631295868223-63265b40d9e4?w=1200&q=80',
            price: '450.000 €',
            power: '585 CV',
            acceleration: '4.5s',
            speed: '250 km/h',
            engine: 'Eléctrico (doble motor)',
            torque: '900 Nm',
            weight: '2.890 kg',
            transmission: 'Automática de 1 velocidad',
            traction: 'Total',
            description: 'El Spectre es el primer Rolls-Royce completamente eléctrico. Lujo absoluto combinado con la suavidad y silencio de la propulsión eléctrica.'
        },
        continental: {
            name: 'Bentley Continental GT Speed',
            brand: 'Bentley',
            image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=1200&q=80',
            price: '280.000 €',
            power: '659 CV',
            acceleration: '3.5s',
            speed: '335 km/h',
            engine: 'W12 6.0L biturbo',
            torque: '900 Nm',
            weight: '2.273 kg',
            transmission: 'Automática de doble embrague',
            traction: 'Total',
            description: 'El Continental GT Speed combina el lujo británico con un rendimiento excepcional. El gran turismo definitivo para viajar con estilo y velocidad.'
        },
        mc20: {
            name: 'Maserati MC20',
            brand: 'Maserati',
            image: 'https://images.unsplash.com/photo-1617788138017-80ad40651399?w=1200&q=80',
            price: '260.000 €',
            power: '630 CV',
            acceleration: '2.9s',
            speed: '325 km/h',
            engine: 'V6 3.0L biturbo (Nettuno)',
            torque: '730 Nm',
            weight: '1.500 kg',
            transmission: 'Automática de doble embrague',
            traction: 'Trasera',
            description: 'El MC20 marca el regreso de Maserati a los superdeportivos. Con su motor Nettuno de tecnología F1, ofrece un rendimiento puro y emocionante.'
        }
    };

    document.querySelectorAll('.btn-view').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const carId = btn.dataset.car;
            const car = carData[carId];
            
            if (car && modalBody) {
                modalBody.innerHTML = `
                    <div class="modal-car">
                        <div class="modal-image">
                            <img src="${car.image}" alt="${car.name}">
                        </div>
                        <div class="modal-info">
                            <span class="modal-brand">${car.brand}</span>
                            <h2>${car.name}</h2>
                            <p class="modal-price">${car.price}</p>
                            <p class="modal-desc">${car.description}</p>
                            <div class="modal-specs">
                                <div class="spec-item">
                                    <span class="spec-label">Potencia</span>
                                    <span class="spec-value">${car.power}</span>
                                </div>
                                <div class="spec-item">
                                    <span class="spec-label">Aceleración</span>
                                    <span class="spec-value">${car.acceleration}</span>
                                </div>
                                <div class="spec-item">
                                    <span class="spec-label">Velocidad</span>
                                    <span class="spec-value">${car.speed}</span>
                                </div>
                                <div class="spec-item">
                                    <span class="spec-label">Motor</span>
                                    <span class="spec-value">${car.engine}</span>
                                </div>
                                <div class="spec-item">
                                    <span class="spec-label">Par</span>
                                    <span class="spec-value">${car.torque}</span>
                                </div>
                                <div class="spec-item">
                                    <span class="spec-label">Peso</span>
                                    <span class="spec-value">${car.weight}</span>
                                </div>
                                <div class="spec-item">
                                    <span class="spec-label">Transmisión</span>
                                    <span class="spec-value">${car.transmission}</span>
                                </div>
                                <div class="spec-item">
                                    <span class="spec-label">Tracción</span>
                                    <span class="spec-value">${car.traction}</span>
                                </div>
                            </div>
                            <a href="#contact" class="btn-primary modal-cta" onclick="document.getElementById('carModal').classList.remove('active')">
                                Solicitar información
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                    <path d="M5 12h14M12 5l7 7-7 7"/>
                                </svg>
                            </a>
                        </div>
                    </div>
                `;
                
                carModal.classList.add('active');
                document.body.style.overflow = 'hidden';
            }
        });
    });

    if (modalClose) {
        modalClose.addEventListener('click', () => {
            carModal.classList.remove('active');
            document.body.style.overflow = '';
        });
    }

    if (carModal) {
        carModal.addEventListener('click', (e) => {
            if (e.target === carModal) {
                carModal.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    }

    // ========================================
    // CAR COMPARISON
    // ========================================
    let compareSlot1 = null;
    let compareSlot2 = null;
    const slot1 = document.getElementById('slot1');
    const slot2 = document.getElementById('slot2');
    const compareResults = document.getElementById('compareResults');

    function updateCompareSlot(slot, carId) {
        const car = carData[carId];
        if (!car || !slot) return;

        slot.innerHTML = `
            <div class="compare-car">
                <img src="${car.image}" alt="${car.name}">
                <h4>${car.name}</h4>
                <span>${car.price}</span>
            </div>
        `;
        slot.classList.add('filled');
        slot.dataset.carId = carId;

        // Update comparison table
        if (compareSlot1 && compareSlot2) {
            const car1 = carData[compareSlot1];
            const car2 = carData[compareSlot2];
            
            document.getElementById('compareName1').textContent = car1.name;
            document.getElementById('compareName2').textContent = car2.name;
            document.getElementById('comparePower1').textContent = car1.power;
            document.getElementById('comparePower2').textContent = car2.power;
            document.getElementById('compareAccel1').textContent = car1.acceleration;
            document.getElementById('compareAccel2').textContent = car2.acceleration;
            document.getElementById('compareSpeed1').textContent = car1.speed;
            document.getElementById('compareSpeed2').textContent = car2.speed;
            document.getElementById('comparePrice1').textContent = car1.price;
            document.getElementById('comparePrice2').textContent = car2.price;
            
            compareResults.style.display = 'block';
        }
    }

    // Add compare functionality to car cards
    document.querySelectorAll('.car-card').forEach(card => {
        card.addEventListener('click', () => {
            const carId = card.querySelector('.btn-view')?.dataset.car;
            if (!carId) return;

            if (!compareSlot1) {
                compareSlot1 = carId;
                updateCompareSlot(slot1, carId);
            } else if (!compareSlot2 && compareSlot1 !== carId) {
                compareSlot2 = carId;
                updateCompareSlot(slot2, carId);
            } else if (compareSlot1 === carId) {
                compareSlot1 = null;
                if (slot1) {
                    slot1.innerHTML = `
                        <div class="slot-placeholder">
                            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1">
                                <path d="M14 16H9m10 0h3v-3.15a1 1 0 00-.84-.99L16 11l-2.7-3.6a1 1 0 00-.8-.4H5.24a2 2 0 00-1.8 1.1l-.8 1.63A6 6 0 002 12.42V16h2"/>
                                <circle cx="6.5" cy="16.5" r="2.5"/>
                                <circle cx="16.5" cy="16.5" r="2.5"/>
                            </svg>
                            <span>Selecciona coche 1</span>
                        </div>
                    `;
                    slot1.classList.remove('filled');
                }
                compareResults.style.display = 'none';
            } else if (compareSlot2 === carId) {
                compareSlot2 = null;
                if (slot2) {
                    slot2.innerHTML = `
                        <div class="slot-placeholder">
                            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1">
                                <path d="M14 16H9m10 0h3v-3.15a1 1 0 00-.84-.99L16 11l-2.7-3.6a1 1 0 00-.8-.4H5.24a2 2 0 00-1.8 1.1l-.8 1.63A6 6 0 002 12.42V16h2"/>
                                <circle cx="6.5" cy="16.5" r="2.5"/>
                                <circle cx="16.5" cy="16.5" r="2.5"/>
                            </svg>
                            <span>Selecciona coche 2</span>
                        </div>
                    `;
                    slot2.classList.remove('filled');
                }
                compareResults.style.display = 'none';
            }
        });
    });

    // ========================================
    // CONTACT FORM
    // ========================================
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const submitBtn = contactForm.querySelector('.btn-submit');
            const originalText = submitBtn.innerHTML;
            
            submitBtn.innerHTML = `
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M20 6L9 17l-5-5"/>
                </svg>
                ¡Solicitud enviada!
            `;
            submitBtn.style.background = '#25D366';
            
            setTimeout(() => {
                submitBtn.innerHTML = originalText;
                submitBtn.style.background = '';
                contactForm.reset();
            }, 3000);
        });
    }

    // ========================================
    // BRAND FILTER
    // ========================================
    document.querySelectorAll('.brand-card').forEach(card => {
        card.addEventListener('click', () => {
            const brand = card.dataset.brand;
            if (filterBrand) {
                filterBrand.value = brand;
                filterCars();
                document.getElementById('showroom').scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // ========================================
    // LAZY LOADING
    // ========================================
    const lazyImages = document.querySelectorAll('img[loading="lazy"]');
    
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.classList.add('loaded');
                    imageObserver.unobserve(img);
                }
            });
        }, { rootMargin: '50px 0px' });

        lazyImages.forEach(img => imageObserver.observe(img));
    }

    // ========================================
    // PARALLAX HERO
    // ========================================
    const heroVideo = document.querySelector('.hero-video');
    
    if (heroVideo && !window.matchMedia('(pointer: coarse)').matches) {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const rate = scrolled * 0.3;
            
            if (rate < window.innerHeight) {
                heroVideo.style.transform = `translateY(${rate}px) scale(1.1)`;
            }
        });
    }
});
