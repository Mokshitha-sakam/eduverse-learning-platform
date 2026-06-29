document.addEventListener("DOMContentLoaded", function () {

    /* ==========================================
       1. MOBILE NAVIGATION MENU
       ========================================== */
    const menuToggle = document.querySelector(".mobile-menu-toggle");
    const nav = document.querySelector("nav");

    if (menuToggle && nav) {
        menuToggle.addEventListener("click", function () {
            menuToggle.classList.toggle("active");
            nav.classList.toggle("active");
        });

        // Close menu when clicking outside or on a link
        document.addEventListener("click", function (e) {
            if (!nav.contains(e.target) && !menuToggle.contains(e.target)) {
                menuToggle.classList.remove("active");
                nav.classList.remove("active");
            }
        });

        nav.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", () => {
                menuToggle.classList.remove("active");
                nav.classList.remove("active");
            });
        });
    }


    /* ==========================================
       2. DYNAMIC COURSE FILTERING & SEARCH
       ========================================== */
    const searchInput = document.querySelector(".search-input");
    const filterButtons = document.querySelectorAll(".filter-btn");
    const courseCards = document.querySelectorAll(".course-card");

    function filterCourses() {
        const query = searchInput ? searchInput.value.toLowerCase().trim() : "";
        let activeFilter = "all";
        
        filterButtons.forEach(btn => {
            if (btn.classList.contains("active")) {
                activeFilter = btn.getAttribute("data-filter");
            }
        });

        courseCards.forEach(card => {
            const title = card.querySelector("h3").innerText.toLowerCase();
            const category = card.getAttribute("data-category");
            const matchesSearch = title.includes(query);
            const matchesFilter = activeFilter === "all" || category === activeFilter;

            if (matchesSearch && matchesFilter) {
                card.style.display = "flex";
                card.style.animation = "fadeInUp 0.4s ease-out forwards";
            } else {
                card.style.display = "none";
            }
        });
    }

    if (searchInput) {
        searchInput.addEventListener("input", filterCourses);
    }

    if (filterButtons.length > 0) {
        filterButtons.forEach(btn => {
            btn.addEventListener("click", function () {
                filterButtons.forEach(b => b.classList.remove("active"));
                btn.classList.add("active");
                filterCourses();
            });
        });
    }


    /* ==========================================
       3. GALLERY MODAL LIGHTBOX
       ========================================== */
    const galleryCards = document.querySelectorAll(".gallery-card");
    
    if (galleryCards.length > 0) {
        // Create lightbox elements dynamically if not already in HTML
        let lightbox = document.querySelector(".lightbox");
        if (!lightbox) {
            lightbox = document.createElement("div");
            lightbox.className = "lightbox";
            lightbox.innerHTML = `
                <button class="lightbox-close">&times;</button>
                <img class="lightbox-content" src="" alt="">
                <div class="lightbox-caption"></div>
            `;
            document.body.appendChild(lightbox);
        }

        const lightboxImg = lightbox.querySelector(".lightbox-content");
        const lightboxCaption = lightbox.querySelector(".lightbox-caption");
        const lightboxClose = lightbox.querySelector(".lightbox-close");

        galleryCards.forEach(card => {
            card.addEventListener("click", function () {
                const img = card.querySelector("img");
                const title = card.querySelector(".gallery-overlay h4") ? card.querySelector(".gallery-overlay h4").innerText : img.alt;
                
                lightboxImg.src = img.src;
                lightboxImg.alt = img.alt;
                lightboxCaption.innerText = title;
                
                lightbox.classList.add("active");
                document.body.style.overflow = "hidden"; // Disable scroll
            });
        });

        const closeLightbox = () => {
            lightbox.classList.remove("active");
            document.body.style.overflow = ""; // Re-enable scroll
        };

        lightboxClose.addEventListener("click", closeLightbox);
        lightbox.addEventListener("click", function (e) {
            if (e.target === lightbox) {
                closeLightbox();
            }
        });

        // Close on ESC key
        document.addEventListener("keydown", function (e) {
            if (e.key === "Escape" && lightbox.classList.contains("active")) {
                closeLightbox();
            }
        });
    }


    /* ==========================================
       4. FORM REAL-TIME VALIDATION & SUCCESS MODAL
       ========================================== */
    const contactForm = document.querySelector(".contact-section form");
    
    if (contactForm) {
        // Create success modal dynamically
        let successModal = document.querySelector(".modal-overlay");
        if (!successModal) {
            successModal = document.createElement("div");
            successModal.className = "modal-overlay";
            successModal.innerHTML = `
                <div class="modal-box">
                    <div class="modal-icon">✓</div>
                    <h3>Academic Inquiry Received</h3>
                    <p>Thank you for contacting the EduVerse Academic Registry. A representative from the registrar's office will review your submission and respond within one business day.</p>
                    <button class="btn btn-primary modal-close">Confirm</button>
                </div>
            `;
            document.body.appendChild(successModal);
        }

        const modalClose = successModal.querySelector(".modal-close");
        const inputs = contactForm.querySelectorAll("input, textarea, select");
        
        // Multi-step elements
        const steps = contactForm.querySelectorAll(".form-step");
        const indicators = contactForm.querySelectorAll(".step-indicator");
        const progressLine = contactForm.querySelector(".step-progress-line");
        const nextButtons = contactForm.querySelectorAll(".next-step");
        const prevButtons = contactForm.querySelectorAll(".prev-step");
        let currentStepIndex = 0;

        // Dynamic summary elements
        const summaryName = document.getElementById("summary-name");
        const summaryEmail = document.getElementById("summary-email");
        const summaryTrack = document.getElementById("summary-track");

        // Sync inputs with Application Summary Card
        const nameInput = document.getElementById("name");
        const emailInput = document.getElementById("email");
        const courseSelect = document.getElementById("course");

        if (nameInput && summaryName) {
            nameInput.addEventListener("input", function() {
                summaryName.innerText = nameInput.value.trim() !== "" ? nameInput.value.trim() : "Not Specified";
            });
        }
        if (emailInput && summaryEmail) {
            emailInput.addEventListener("input", function() {
                summaryEmail.innerText = emailInput.value.trim() !== "" ? emailInput.value.trim() : "Not Specified";
            });
        }
        if (courseSelect && summaryTrack) {
            courseSelect.addEventListener("change", function() {
                const selectedOption = courseSelect.options[courseSelect.selectedIndex].text;
                summaryTrack.innerText = selectedOption;
            });
        }

        // Real-time validation helper
        function validateField(field) {
            const parent = field.closest(".form-group");
            if (!parent) return true;

            let isValid = true;
            let errMsg = "";

            if (field.hasAttribute("required") && field.value.trim() === "") {
                isValid = false;
                errMsg = "This field is required.";
            } else if (field.type === "email" && field.value.trim() !== "") {
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(field.value.trim())) {
                    isValid = false;
                    errMsg = "Please enter a valid email address.";
                }
            }

            if (!isValid) {
                parent.classList.add("error");
                const errLabel = parent.querySelector(".error-message");
                if (errLabel) errLabel.innerText = errMsg;
            } else {
                parent.classList.remove("error");
            }

            return isValid;
        }

        inputs.forEach(input => {
            // Validate on blur
            input.addEventListener("blur", () => validateField(input));
            // Remove error state on input
            input.addEventListener("input", () => {
                const parent = input.closest(".form-group");
                if (parent) parent.classList.remove("error");
            });
        });

        // Navigation controls
        function updateStepView() {
            // Toggle form step visibility
            steps.forEach((step, idx) => {
                if (idx === currentStepIndex) {
                    step.classList.add("active");
                } else {
                    step.classList.remove("active");
                }
            });

            // Update step indicators active/completed states
            indicators.forEach((ind, idx) => {
                if (idx === currentStepIndex) {
                    ind.classList.add("active");
                    ind.classList.remove("completed");
                } else if (idx < currentStepIndex) {
                    ind.classList.remove("active");
                    ind.classList.add("completed");
                } else {
                    ind.classList.remove("active");
                    ind.classList.remove("completed");
                }
            });

            // Update indicator line length (step 1 = 0%, step 2 = 50%, step 3 = 100%)
            const percent = (currentStepIndex / (steps.length - 1)) * 100;
            if (progressLine) {
                progressLine.style.width = percent + "%";
            }
        }

        function validateStepFields(stepIndex) {
            const currentStep = steps[stepIndex];
            const stepInputs = currentStep.querySelectorAll("input, select, textarea");
            let isStepValid = true;

            stepInputs.forEach(input => {
                if (!validateField(input)) {
                    isStepValid = false;
                }
            });

            return isStepValid;
        }

        nextButtons.forEach(btn => {
            btn.addEventListener("click", () => {
                if (validateStepFields(currentStepIndex)) {
                    if (currentStepIndex < steps.length - 1) {
                        currentStepIndex++;
                        updateStepView();
                    }
                } else {
                    // Focus first error field in the current step
                    const firstError = steps[currentStepIndex].querySelector(".form-group.error input, .form-group.error select, .form-group.error textarea");
                    if (firstError) firstError.focus();
                }
            });
        });

        prevButtons.forEach(btn => {
            btn.addEventListener("click", () => {
                if (currentStepIndex > 0) {
                    currentStepIndex--;
                    updateStepView();
                }
            });
        });

        contactForm.addEventListener("submit", function (e) {
            e.preventDefault();

            // Validate the final step fields
            if (validateStepFields(currentStepIndex)) {
                // Show success modal
                successModal.classList.add("active");
                contactForm.reset();
                currentStepIndex = 0;
                updateStepView();
                
                // Reset summary card values
                if (summaryName) summaryName.innerText = "Not Specified";
                if (summaryEmail) summaryEmail.innerText = "Not Specified";
                if (summaryTrack) summaryTrack.innerText = "Not Selected";
            } else {
                const firstError = steps[currentStepIndex].querySelector(".form-group.error textarea");
                if (firstError) firstError.focus();
            }
        });

        modalClose.addEventListener("click", function () {
            successModal.classList.remove("active");
        });

        successModal.addEventListener("click", function (e) {
            if (e.target === successModal) {
                successModal.classList.remove("active");
            }
        });
    }


    /* ==========================================
       5. COURSE ENROLL ENHANCEMENTS
       ========================================== */
    const enrollButtons = document.querySelectorAll(".enroll-btn");

    if (enrollButtons.length > 0) {
        enrollButtons.forEach(btn => {
            btn.addEventListener("click", function () {
                if (btn.classList.contains("enrolled")) {
                    alert("Registration Notice: You are already registered for this curriculum track.");
                    return;
                }
                
                btn.classList.add("enrolled");
                btn.innerText = "Enrolled ✓";
                btn.style.background = "var(--color-success)";
                btn.style.borderColor = "var(--color-success)";
                
                // Show a nice dynamic message
                const courseTitle = btn.closest(".course-card").querySelector("h3").innerText;
                alert(`Registration Confirmed: You have successfully enrolled in ${courseTitle}.`);
            });
        });
    }

    /* ==========================================
       6. MOTION TYPING (TYPEWRITER EFFECT)
       ========================================== */
    const typingSpan = document.querySelector(".typing-text");
    if (typingSpan) {
        const words = ["HTML Basics.", "CSS Styling.", "JavaScript.", "Python.", "EduVerse."];
        let wordIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        let typeSpeed = 100;

        function type() {
            const currentWord = words[wordIndex];
            if (isDeleting) {
                typingSpan.textContent = currentWord.substring(0, charIndex - 1);
                charIndex--;
                typeSpeed = 40; // faster when deleting
            } else {
                typingSpan.textContent = currentWord.substring(0, charIndex + 1);
                charIndex++;
                typeSpeed = 120; // normal speed when typing
            }

            if (!isDeleting && charIndex === currentWord.length) {
                typeSpeed = 1500; // pause at end
                isDeleting = true;
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                wordIndex = (wordIndex + 1) % words.length;
                typeSpeed = 400; // pause before next word
            }

            setTimeout(type, typeSpeed);
        }

        // Start typewriter
        setTimeout(type, 800);
    }

    /* ==========================================
       6.5. FAQ ACCORDION TOGGLE
       ========================================== */
    const faqQuestions = document.querySelectorAll(".faq-question");
    if (faqQuestions.length > 0) {
        faqQuestions.forEach(btn => {
            btn.addEventListener("click", function () {
                const item = btn.closest(".faq-item");
                const isActive = item.classList.contains("active");
                
                // Close all other FAQ items
                document.querySelectorAll(".faq-item").forEach(i => i.classList.remove("active"));
                
                if (!isActive) {
                    item.classList.add("active");
                }
            });
        });
    }

    /* ==========================================
       7. SCROLL-TRIGGERED FADE-IN MOTION
       ========================================== */
    const scrollElements = document.querySelectorAll(".card, .about-box, .course-card, .gallery-card, .contact-info, .contact-section form");

    if (scrollElements.length > 0) {
        // Set initial styles for transition
        scrollElements.forEach(el => {
            el.style.opacity = "0";
            el.style.transform = "translateY(25px)";
            el.style.transition = "opacity 0.6s cubic-bezier(0.25, 1, 0.5, 1), transform 0.6s cubic-bezier(0.25, 1, 0.5, 1)";
        });

        const elementInView = (el, dividend = 1) => {
            const elementTop = el.getBoundingClientRect().top;
            return (
                elementTop <= (window.innerHeight || document.documentElement.clientHeight) / dividend
            );
        };

        const displayScrollElement = (element) => {
            element.style.opacity = "1";
            element.style.transform = "translateY(0)";
        };

        const handleScrollAnimation = () => {
            scrollElements.forEach((el) => {
                if (elementInView(el, 1.1)) {
                    displayScrollElement(el);
                }
            });
        };

        window.addEventListener("scroll", handleScrollAnimation);
        // Trigger once on load
        setTimeout(handleScrollAnimation, 300);
    }

});