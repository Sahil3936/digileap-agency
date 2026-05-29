/* ==========================================================================
   DIGIleap PREMIUM AGENCY JAVASCRIPT
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================
    // 1. Mobile Menu Navigation
    // ==========================================
    const mobileToggle = document.getElementById('mobile-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', () => {
            const isOpen = navMenu.classList.toggle('open');
            mobileToggle.classList.toggle('active');
            mobileToggle.setAttribute('aria-expanded', isOpen);
        });

        // Close menu when clicking a link
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('open');
                mobileToggle.classList.remove('active');
                mobileToggle.setAttribute('aria-expanded', 'false');
            });
        });
    }

    // Header sticky scroll effect
    const mainHeader = document.getElementById('main-header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            mainHeader.classList.add('scrolled');
        } else {
            mainHeader.classList.remove('scrolled');
        }
    });

    // ==========================================
    // 2. Scroll-Triggered Reveal Animations
    // ==========================================
    const revealElements = document.querySelectorAll('.reveal-on-scroll');
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });

    // ==========================================
    // 3. Stats Counter Animation
    // ==========================================
    const counterNumbers = document.querySelectorAll('.counter-number');
    let countersStarted = false;

    const startCounters = () => {
        counterNumbers.forEach(counter => {
            const target = parseInt(counter.getAttribute('data-target'), 10);
            const duration = 2000; // Animation duration in ms
            const stepTime = Math.max(Math.floor(duration / target), 15);
            let current = 0;

            const timer = setInterval(() => {
                current += Math.ceil(target / (duration / stepTime));
                if (current >= target) {
                    counter.innerText = target + (counter.innerText.includes('+') || target > 99 ? '+' : '');
                    if (counter.getAttribute('data-target') === '92') counter.innerText = '92%';
                    if (counter.getAttribute('data-target') === '24') counter.innerText = '24.2%';
                    clearInterval(timer);
                } else {
                    counter.innerText = current;
                }
            }, stepTime);
        });
    };

    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !countersStarted) {
                startCounters();
                countersStarted = true;
            }
        });
    }, { threshold: 0.3 });

    const statsPanel = document.querySelector('.stats-panel');
    if (statsPanel) {
        statsObserver.observe(statsPanel);
    }

    // ==========================================
    // 4. Real-time CRM Leads Stream Ticker
    // ==========================================
    const leadsTicker = document.getElementById('crm-leads-ticker');
    
    // Realistic lead notification pool (cities: India, niches matching target audience)
    const mockLeadsData = [
        { name: "Siddharth R.", business: "Singhal Wealth Finserv", location: "Bangalore", service: "Social Media Setup", time: "Just now" },
        { name: "Rohit Verma", business: "Apex Audio & Sound", location: "Mumbai", service: "Meta Ads Audit", time: "2m ago" },
        { name: "Priya S.", business: "Grand Palace Hotel", location: "Delhi NCR", service: "Local Lead Funnel", time: "4m ago" },
        { name: "Rajiv K.", business: "Kraftwood Cabinetry", location: "Pune", service: "Cabinetry Campaigns", time: "7m ago" },
        { name: "Vikram S.", business: "Finserv Growth Group", location: "Hyderabad", service: "Lead Generation", time: "10m ago" },
        { name: "Sneha Patil", business: "Taj Heritage Resort", location: "Chennai", service: "AI Booking Assistant", time: "15m ago" },
        { name: "Ananya M.", business: "Luxe Cabinets Store", location: "Kolkata", service: "Modular Design Leads", time: "18m ago" }
    ];

    const iconsMap = {
        "Social Media Setup": "fa-share-nodes",
        "Meta Ads Audit": "fa-meta",
        "Local Lead Funnel": "fa-bullseye",
        "Cabinetry Campaigns": "fa-hammer",
        "Lead Generation": "fa-coins",
        "AI Booking Assistant": "fa-robot",
        "Modular Design Leads": "fa-hammer"
    };

    const renderLeadItem = (lead) => {
        const item = document.createElement('div');
        item.className = 'ticker-lead-item';
        
        const icon = iconsMap[lead.service] || "fa-user";
        
        item.innerHTML = `
            <div class="lead-left">
                <div class="lead-icon-badge">
                    <i class="fa-solid ${icon}"></i>
                </div>
                <div class="lead-info-text">
                    <h5>${lead.business}</h5>
                    <span>${lead.name} (${lead.location}) requested a ${lead.service}</span>
                </div>
            </div>
            <div class="lead-right-badge">${lead.time}</div>
        `;
        return item;
    };

    // Prepopulate first 4 items
    if (leadsTicker) {
        for (let i = 0; i < 4; i++) {
            leadsTicker.appendChild(renderLeadItem(mockLeadsData[i]));
        }

        // Periodically inject a new mock lead
        let dataIndex = 4;
        setInterval(() => {
            const nextLead = { ...mockLeadsData[dataIndex] };
            nextLead.time = "Just now";
            
            // Age existing items in ticker
            const existingItems = leadsTicker.querySelectorAll('.ticker-lead-item');
            if (existingItems.length > 0) {
                existingItems[0].querySelector('.lead-right-badge').innerText = "1m ago";
                if (existingItems[1]) existingItems[1].querySelector('.lead-right-badge').innerText = "3m ago";
                if (existingItems[2]) existingItems[2].querySelector('.lead-right-badge').innerText = "8m ago";
            }

            // Slide in new item at top
            const newItem = renderLeadItem(nextLead);
            leadsTicker.insertBefore(newItem, leadsTicker.firstChild);

            // Keep ticker clean (max 5 items)
            if (leadsTicker.children.length > 5) {
                leadsTicker.removeChild(leadsTicker.lastChild);
            }

            // Cycle index
            dataIndex = (dataIndex + 1) % mockLeadsData.length;
        }, 8000);
    }

    // ==========================================
    // 5. Canvas ROI Line Chart
    // ==========================================
    const canvas = document.getElementById('roiChart');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        
        // Define data points
        const labels = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'];
        const leadsData = [120, 210, 340, 480, 720, 890, 1150]; // Leads
        const convRateData = [2.1, 2.5, 3.4, 3.1, 4.2, 4.6, 5.2]; // Conversion Rate %

        // Set dimensions (responsive handling)
        const dpr = window.devicePixelRatio || 1;
        const width = canvas.width;
        const height = canvas.height;
        
        // Setup high-DPI display adjustments
        canvas.style.width = width + 'px';
        canvas.style.height = height + 'px';
        canvas.width = width * dpr;
        canvas.height = height * dpr;
        ctx.scale(dpr, dpr);

        const chartPadding = { top: 40, right: 30, bottom: 40, left: 50 };
        const graphWidth = width - chartPadding.left - chartPadding.right;
        const graphHeight = height - chartPadding.top - chartPadding.bottom;

        // Custom chart drawing function with animation progress
        let animProgress = 0;
        
        const drawChart = () => {
            ctx.clearRect(0, 0, width, height);

            // Draw grid lines
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.04)';
            ctx.lineWidth = 1;
            for (let i = 0; i <= 4; i++) {
                const y = chartPadding.top + (graphHeight / 4) * i;
                ctx.beginPath();
                ctx.moveTo(chartPadding.left, y);
                ctx.lineTo(width - chartPadding.right, y);
                ctx.stroke();
            }

            // Draw X-axis Labels
            ctx.fillStyle = '#6b7280';
            ctx.font = '500 11px Inter, sans-serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'top';
            labels.forEach((label, idx) => {
                const x = chartPadding.left + (graphWidth / (labels.length - 1)) * idx;
                ctx.fillText(label, x, height - chartPadding.bottom + 12);
            });

            // Draw Y-axis Labels (Left side - Leads scale)
            ctx.textAlign = 'right';
            ctx.textBaseline = 'middle';
            const maxLeads = 1200;
            for (let i = 0; i <= 4; i++) {
                const val = Math.round((maxLeads / 4) * i);
                const y = height - chartPadding.bottom - (graphHeight / 4) * i;
                ctx.fillText(val, chartPadding.left - 12, y);
            }

            const getX = (idx) => chartPadding.left + (graphWidth / (labels.length - 1)) * idx;
            const getYLeads = (val) => height - chartPadding.bottom - (graphHeight * (val / maxLeads)) * animProgress;
            const getYConv = (val) => height - chartPadding.bottom - (graphHeight * (val / 6.0)) * animProgress; // Max conv scale = 6%

            // 1. Draw Leads Area Gradient & Line
            const leadsPoints = leadsData.map((val, idx) => ({ x: getX(idx), y: getYLeads(val) }));
            
            // Area Fill under Leads Line
            const areaGradient = ctx.createLinearGradient(0, chartPadding.top, 0, height - chartPadding.bottom);
            areaGradient.addColorStop(0, 'rgba(6, 182, 212, 0.15)');
            areaGradient.addColorStop(1, 'rgba(6, 182, 212, 0)');
            
            ctx.beginPath();
            ctx.moveTo(leadsPoints[0].x, height - chartPadding.bottom);
            leadsPoints.forEach(pt => ctx.lineTo(pt.x, pt.y));
            ctx.lineTo(leadsPoints[leadsPoints.length - 1].x, height - chartPadding.bottom);
            ctx.closePath();
            ctx.fillStyle = areaGradient;
            ctx.fill();

            // Leads line
            ctx.beginPath();
            ctx.moveTo(leadsPoints[0].x, leadsPoints[0].y);
            leadsPoints.forEach(pt => ctx.lineTo(pt.x, pt.y));
            ctx.strokeStyle = '#06b6d4';
            ctx.lineWidth = 3.5;
            ctx.stroke();

            // Leads Points
            leadsPoints.forEach(pt => {
                ctx.beginPath();
                ctx.arc(pt.x, pt.y, 5, 0, 2 * Math.PI);
                ctx.fillStyle = '#030712';
                ctx.fill();
                ctx.strokeStyle = '#06b6d4';
                ctx.lineWidth = 3;
                ctx.stroke();
            });

            // 2. Draw Conversion Rate Line (Dashed electric blue)
            const convPoints = convRateData.map((val, idx) => ({ x: getX(idx), y: getYConv(val) }));
            
            ctx.beginPath();
            ctx.setLineDash([6, 4]);
            ctx.moveTo(convPoints[0].x, convPoints[0].y);
            convPoints.forEach(pt => ctx.lineTo(pt.x, pt.y));
            ctx.strokeStyle = '#3b82f6';
            ctx.lineWidth = 2.5;
            ctx.stroke();
            ctx.setLineDash([]); // Reset dash

            // Conv Points
            convPoints.forEach(pt => {
                ctx.beginPath();
                ctx.arc(pt.x, pt.y, 4, 0, 2 * Math.PI);
                ctx.fillStyle = '#030712';
                ctx.fill();
                ctx.strokeStyle = '#3b82f6';
                ctx.lineWidth = 2.5;
                ctx.stroke();
            });
        };

        // Scroll animate hook for chart drawing
        let chartAnimated = false;
        const animateChart = () => {
            const step = () => {
                animProgress += 0.03;
                if (animProgress >= 1) {
                    animProgress = 1;
                    drawChart();
                } else {
                    drawChart();
                    requestAnimationFrame(step);
                }
            };
            requestAnimationFrame(step);
        };

        const chartObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !chartAnimated) {
                    animateChart();
                    chartAnimated = true;
                }
            });
        }, { threshold: 0.2 });

        chartObserver.observe(canvas);
        
        // Initial drawing state
        drawChart();
    }

    // ==========================================
    // 6. Testimonial Slider Carousel
    // ==========================================
    const slides = document.querySelectorAll('.testimonial-slide');
    const prevBtn = document.getElementById('slider-prev');
    const nextBtn = document.getElementById('slider-next');
    const dotsContainer = document.getElementById('slider-dots');
    let currentSlide = 0;
    let slideInterval;

    if (slides.length > 0) {
        // Generate indicator dots
        slides.forEach((_, idx) => {
            const dot = document.createElement('span');
            dot.className = `slider-dot ${idx === 0 ? 'active' : ''}`;
            dot.addEventListener('click', () => {
                goToSlide(idx);
                resetAutoplay();
            });
            dotsContainer.appendChild(dot);
        });

        const dots = document.querySelectorAll('.slider-dot');

        const goToSlide = (n) => {
            slides[currentSlide].classList.remove('active');
            dots[currentSlide].classList.remove('active');
            currentSlide = (n + slides.length) % slides.length;
            slides[currentSlide].classList.add('active');
            dots[currentSlide].classList.add('active');
        };

        const nextSlide = () => {
            goToSlide(currentSlide + 1);
        };

        const prevSlide = () => {
            goToSlide(currentSlide - 1);
        };

        if (nextBtn) nextBtn.addEventListener('click', () => { nextSlide(); resetAutoplay(); });
        if (prevBtn) prevBtn.addEventListener('click', () => { prevSlide(); resetAutoplay(); });

        // Auto play slider
        const startAutoplay = () => {
            slideInterval = setInterval(nextSlide, 6000);
        };

        const resetAutoplay = () => {
            clearInterval(slideInterval);
            startAutoplay();
        };

        startAutoplay();
    }

    // ==========================================
    // 7. Pricing Calculator Toggle
    // ==========================================
    const billingToggle = document.getElementById('billing-toggle');
    const monthlyLabel = document.getElementById('monthly-label');
    const annualLabel = document.getElementById('annual-label');

    const priceStarter = document.getElementById('price-starter');
    const priceGrowth = document.getElementById('price-growth');
    const pricePremium = document.getElementById('price-premium');

    let isAnnual = false;

    const updatePricingDisplay = () => {
        if (!priceStarter || !priceGrowth || !pricePremium) return;

        const animatePriceNumber = (element, target) => {
            const startVal = parseInt(element.innerText.replace(/,/g, ''), 10);
            const duration = 400;
            const startTime = performance.now();

            const updateNumber = (now) => {
                const elapsed = now - startTime;
                const progress = Math.min(elapsed / duration, 1);
                
                // Ease out quad
                const easeProgress = progress * (2 - progress);
                const currentVal = Math.round(startVal + (target - startVal) * easeProgress);
                element.innerText = currentVal.toLocaleString('en-IN');

                if (progress < 1) {
                    requestAnimationFrame(updateNumber);
                }
            };
            requestAnimationFrame(updateNumber);
        };

        const starterTarget = isAnnual ? parseInt(priceStarter.getAttribute('data-annual'), 10) : parseInt(priceStarter.getAttribute('data-monthly'), 10);
        const growthTarget = isAnnual ? parseInt(priceGrowth.getAttribute('data-annual'), 10) : parseInt(priceGrowth.getAttribute('data-monthly'), 10);
        const premiumTarget = isAnnual ? parseInt(pricePremium.getAttribute('data-premium'), 10) || (isAnnual ? 19999 : 24999) : parseInt(pricePremium.getAttribute('data-monthly'), 10);

        animatePriceNumber(priceStarter, starterTarget);
        animatePriceNumber(priceGrowth, growthTarget);
        animatePriceNumber(pricePremium, premiumTarget);

        const periods = document.querySelectorAll('.billing-period');
        periods.forEach(p => {
            p.innerText = isAnnual ? '/month, billed annually' : '/month';
        });
    };

    const toggleBilling = () => {
        isAnnual = !isAnnual;
        billingToggle.classList.toggle('annual', isAnnual);
        
        if (isAnnual) {
            annualLabel.classList.add('active');
            monthlyLabel.classList.remove('active');
        } else {
            monthlyLabel.classList.add('active');
            annualLabel.classList.remove('active');
        }
        
        updatePricingDisplay();
    };

    if (billingToggle) {
        billingToggle.addEventListener('click', toggleBilling);
        if (monthlyLabel) monthlyLabel.addEventListener('click', () => { if (isAnnual) toggleBilling(); });
        if (annualLabel) annualLabel.addEventListener('click', () => { if (!isAnnual) toggleBilling(); });
    }

    // ==========================================
    // 8. Multi-Step Audit Lead Form
    // ==========================================
    const auditForm = document.getElementById('audit-form');
    const formSteps = document.querySelectorAll('.form-step');
    const nextButtons = document.querySelectorAll('.form-next-btn');
    const prevButtons = document.querySelectorAll('.form-prev-btn');
    const successMessage = document.getElementById('form-success-message');
    let activeStepIndex = 0;

    const showStep = (idx) => {
        formSteps.forEach((step, index) => {
            step.classList.toggle('active', index === idx);
        });
        activeStepIndex = idx;
    };

    const validateStepInputs = (stepEl) => {
        const inputs = stepEl.querySelectorAll('input[required], select[required]');
        let isValid = true;
        
        inputs.forEach(input => {
            if (!input.value.trim()) {
                input.style.borderColor = '#ef4444';
                isValid = false;
            } else {
                input.style.borderColor = 'rgba(255, 255, 255, 0.08)';
            }
        });
        return isValid;
    };

    nextButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const currentStepEl = formSteps[activeStepIndex];
            if (validateStepInputs(currentStepEl)) {
                showStep(activeStepIndex + 1);
            }
        });
    });

    prevButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            showStep(activeStepIndex - 1);
        });
    });

    if (auditForm) {
        auditForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const currentStepEl = formSteps[activeStepIndex];
            if (!validateStepInputs(currentStepEl)) return;

            // Form data assembly
            const bizName = document.getElementById('audit-bizname').value;
            const bizType = document.getElementById('audit-biztype').value;
            const name = document.getElementById('audit-name').value;
            const email = document.getElementById('audit-email').value;
            const phone = document.getElementById('audit-phone').value;
            
            // Bottleneck checkbox array
            const bottlenecks = [];
            document.querySelectorAll('input[name="bottleneck"]:checked').forEach(cb => {
                const spanText = cb.parentElement.querySelector('span').innerText;
                bottlenecks.push(spanText);
            });

            // Construct message for WhatsApp
            let text = `Hi DIGIleap! I just completed the Business Audit Form on your website. Here are my details:\n\n`;
            text += `💼 *Business Name*: ${bizName}\n`;
            text += `🏷️ *Industry*: ${bizType}\n`;
            text += `👤 *Owner Name*: ${name}\n`;
            text += `📧 *Email*: ${email}\n`;
            text += `📞 *Phone*: ${phone}\n`;
            text += `🚀 *Bottlenecks*: ${bottlenecks.join(', ')}`;

            const waUrl = `https://wa.me/919325910699?text=${encodeURIComponent(text)}`;

            // Update success window anchor tag redirect links
            const redirectBtn = document.getElementById('audit-whatsapp-redirect');
            if (redirectBtn) {
                redirectBtn.setAttribute('href', waUrl);
                redirectBtn.innerHTML = `<i class="fa-brands fa-whatsapp"></i> Chat on WhatsApp Now`;
            }

            console.log("DIGIleap Lead captured:", { bizName, bizType, name, email, phone, bottlenecks });

            // Open WhatsApp redirect in new window
            window.open(waUrl, '_blank');

            // Hide form steps
            formSteps.forEach(step => step.style.display = 'none');
            
            // Show custom success window
            if (successMessage) {
                successMessage.style.display = 'block';
            }
        });
    }

    // ==========================================
    // 9. General Contact Message Form
    // ==========================================
    const contactForm = document.getElementById('contact-message-form');
    const contactSuccess = document.getElementById('contact-success-msg');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const cName = document.getElementById('contact-name').value;
            const cBiz = document.getElementById('contact-biz').value;
            const cEmail = document.getElementById('contact-email').value;
            const cPhone = document.getElementById('contact-phone').value;
            const cMsg = document.getElementById('contact-message').value;

            // Construct message for WhatsApp
            let text = `Hi DIGIleap! I'm sending a message from the contact form on your website:\n\n`;
            text += `👤 *Name*: ${cName}\n`;
            text += `💼 *Business*: ${cBiz}\n`;
            text += `📧 *Email*: ${cEmail}\n`;
            text += `📞 *Phone*: ${cPhone}\n`;
            text += `💬 *Message*: ${cMsg}`;

            const waUrl = `https://wa.me/919325910699?text=${encodeURIComponent(text)}`;

            console.log("DIGIleap General Message Inbound:", { cName, cBiz, cEmail, cPhone, cMsg });

            // Open WhatsApp redirect in new window
            window.open(waUrl, '_blank');

            // Visual feedback
            if (contactSuccess) {
                contactSuccess.style.display = 'block';
                contactForm.reset();
                setTimeout(() => {
                    contactSuccess.style.display = 'none';
                }, 6000);
            }
        });
    }
});
