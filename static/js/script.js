document.addEventListener("DOMContentLoaded", () => {
    // =========================================
    // 1. Mobile Menu Toggle
    // =========================================
    const menuToggle = document.getElementById("menu-toggle");
    const navbar = document.getElementById("navbar").querySelector("ul");
    const navContainer = document.querySelector("nav");

    menuToggle.addEventListener("click", () => {
        navContainer.classList.toggle("active");
        const icon = menuToggle.querySelector("i");
        if (navContainer.classList.contains("active")) {
            icon.classList.remove("fa-bars");
            icon.classList.add("fa-times");
        } else {
            icon.classList.remove("fa-times");
            icon.classList.add("fa-bars");
        }
    });

    navbar.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            navContainer.classList.remove("active");
            menuToggle.querySelector("i").classList.remove("fa-times");
            menuToggle.querySelector("i").classList.add("fa-bars");
        });
    });

    // =========================================
    // 2. Sticky Header Effect
    // =========================================
    const header = document.querySelector("header");
    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }
    });

    // =========================================
    // 3. Hero Background Slider
    // =========================================
    const slides = document.querySelectorAll(".slide");
    let currentSlide = 0;

    function changeSlide() {
        if(slides.length > 0) {
            slides[currentSlide].classList.remove("active");
            currentSlide = (currentSlide + 1) % slides.length;
            slides[currentSlide].classList.add("active");
        }
    }
    setInterval(changeSlide, 5000);

    // =========================================
    // 4. Scroll Animations (Intersection Observer)
    // =========================================
    const observerOptions = {
        threshold: 0.2, 
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                if (entry.target.querySelector(".stat-number")) {
                    startCounters(entry.target);
                }
                observer.unobserve(entry.target); 
            }
        });
    }, observerOptions);

    const fadeElements = document.querySelectorAll(".fade-in");
    fadeElements.forEach(el => observer.observe(el));

    // =========================================
    // 5. Stats Number Counter Animation
    // =========================================
    function startCounters(section) {
        const counters = section.querySelectorAll(".stat-number");
        counters.forEach(counter => {
            const target = +counter.getAttribute("data-target");
            const speed = 200; 
            
            const updateCount = () => {
                const count = +counter.innerText.replace(/\D/g, ''); // Fix for string parsing
                const inc = target / speed;

                if (count < target) {
                    counter.innerText = Math.ceil(count + inc);
                    setTimeout(updateCount, 20);
                } else {
                    counter.innerText = target + (target === 100 ? "%" : "+"); 
                }
            };
            updateCount();
        });
    }

    // =========================================
    // 6. Dynamic Program Selector
    // =========================================
    window.setProgram = function(programName) {
        const selectBox = document.getElementById("program");
        if(selectBox) {
            selectBox.value = programName;
            selectBox.style.borderColor = "#fbbf24";
            setTimeout(() => selectBox.style.borderColor = "#374151", 2000);
        }
    };
    

    

    // =========================================
    // 8. Moments Gallery Auto-Slider
    // =========================================
    const gallerySlides = document.querySelectorAll(".gallery-slide");
    
    if (gallerySlides.length > 0) {
        let currentGallerySlide = 0;
        const slideInterval = 5000; 

        function nextGallerySlide() {
            gallerySlides[currentGallerySlide].classList.remove("active");
            currentGallerySlide = (currentGallerySlide + 1) % gallerySlides.length;
            gallerySlides[currentGallerySlide].classList.add("active");
        }

        setInterval(nextGallerySlide, slideInterval);
    }
    // =========================================
    // 9. Dynamic Copyright Year
    // =========================================
    const yearSpan = document.getElementById("currentYear");
    if(yearSpan) {
        yearSpan.textContent = new Date().getFullYear(); // Automatically updates to 2024, 2025, etc.
    }

    // =========================================
    // 10. Back to Top Button Logic
    // =========================================
    const backToTopBtn = document.getElementById("backToTop");
    
    if(backToTopBtn) {
        // Show button when scrolling down
        window.addEventListener("scroll", () => {
            if (window.scrollY > 400) {
                backToTopBtn.classList.add("show");
            } else {
                backToTopBtn.classList.remove("show");
            }
        });

        // Scroll to top smoothly when clicked
        backToTopBtn.addEventListener("click", () => {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });
    }
});


