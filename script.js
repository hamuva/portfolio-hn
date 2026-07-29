document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================================================
       DARK / LIGHT THEME TOGGLE
       ========================================================================== */
    const themeToggleBtn = document.getElementById('theme-toggle');
    const htmlElement = document.documentElement;

    // Check localStorage or default system preference
    const savedTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

    if (savedTheme) {
        htmlElement.setAttribute('data-theme', savedTheme);
    } else {
        htmlElement.setAttribute('data-theme', systemPrefersDark ? 'dark' : 'light');
    }

    themeToggleBtn.addEventListener('click', () => {
        const currentTheme = htmlElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        htmlElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
    });

    /* ==========================================================================
       STICKY HEADER & SCROLL SPY
       ========================================================================== */
    const header = document.querySelector('.header');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section');

    const handleScrollEffects = () => {
        // Sticky nav
        if (window.scrollY > 50) {
            header.classList.add('sticky');
        } else {
            header.classList.remove('sticky');
        }

        // Active nav link highlight based on scroll position (Scroll Spy)
        let currentSectionId = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 150;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    };

    window.addEventListener('scroll', handleScrollEffects);
    handleScrollEffects(); // Run on init in case user lands mid-page

    /* ==========================================================================
       MOBILE HAMBURGER MENU
       ========================================================================== */
    const hamburgerBtn = document.getElementById('hamburger-menu');
    const navMenu = document.getElementById('nav-menu');
    const mobileLinks = document.querySelectorAll('.nav-link');

    const toggleMobileMenu = () => {
        hamburgerBtn.classList.toggle('active');
        navMenu.classList.toggle('active');
    };

    const closeMobileMenu = () => {
        hamburgerBtn.classList.remove('active');
        navMenu.classList.remove('active');
    };

    hamburgerBtn.addEventListener('click', toggleMobileMenu);

    mobileLinks.forEach(link => {
        link.addEventListener('click', closeMobileMenu);
    });

    /* ==========================================================================
       TYPING EFFECT (HERO SECTION)
       ========================================================================== */
    const typingSpan = document.getElementById('typing-text');
    const words = [
        'BTEC HND Software Engineering Student',
        'IT Instructor',
        'Aspiring Software Engineer',
        'Passionate Developer'
    ];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    const typeEffect = () => {
        const currentWord = words[wordIndex];
        
        if (isDeleting) {
            // Erase characters
            typingSpan.textContent = currentWord.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 50; // Faster deleting speed
        } else {
            // Write characters
            typingSpan.textContent = currentWord.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 100; // Normal typing speed
        }

        // Handle states
        if (!isDeleting && charIndex === currentWord.length) {
            // Finished typing word, pause
            isDeleting = true;
            typingSpeed = 1500; // Pause at the end of word
        } else if (isDeleting && charIndex === 0) {
            // Finished deleting word, move to next
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            typingSpeed = 500; // Pause before starting next word
        }

        setTimeout(typeEffect, typingSpeed);
    };

    // Initialize typing loop
    if (typingSpan) {
        setTimeout(typeEffect, 1000);
    }

    /* ==========================================================================
       SKILLS SECTION TABS
       ========================================================================== */
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active classes
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));

            // Add active to current
            button.classList.add('active');
            const targetId = button.getAttribute('data-target');
            const targetContent = document.querySelector(targetId);
            if (targetContent) {
                targetContent.classList.add('active');
            }

            // If switching to tech tab, trigger skill bar animation again
            if (targetId === '#languages-skills') {
                animateSkillBars();
            }
        });
    });

    /* ==========================================================================
       ANIMATED SKILL BARS (INTERSECTION OBSERVER)
       ========================================================================== */
    const progressLines = document.querySelectorAll('.progress-line');

    const animateSkillBars = () => {
        progressLines.forEach(line => {
            const bar = line.querySelector('.progress-bar');
            const targetWidth = line.getAttribute('data-percent');
            
            // Only animate if the tab is visible and line is in view
            if (line.offsetParent !== null) {
                bar.style.width = targetWidth;
            }
        });
    };

    const resetSkillBars = () => {
        progressLines.forEach(line => {
            const bar = line.querySelector('.progress-bar');
            bar.style.width = '0';
        });
    };

    // Use intersection observer to trigger animation when skills section is visible
    const skillsSection = document.getElementById('skills');
    if (skillsSection && progressLines.length > 0) {
        const skillsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateSkillBars();
                } else {
                    resetSkillBars(); // Reset when scrolled out, to allow re-triggering
                }
            });
        }, { threshold: 0.15 });

        skillsObserver.observe(skillsSection);
    }

    /* ==========================================================================
       SCROLL REVEAL ANIMATIONS (INTERSECTION OBSERVER)
       ========================================================================== */
    const revealElements = document.querySelectorAll('.scroll-reveal');

    if (revealElements.length > 0) {
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                    // Once animated, we don't need to observe it anymore
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

        revealElements.forEach(element => {
            revealObserver.observe(element);
        });
    }

    /* ==========================================================================
       BACK TO TOP BUTTON
       ========================================================================== */
    const backToTopBtn = document.getElementById('back-to-top');

    const toggleBackToTopBtn = () => {
        if (window.scrollY > 300) {
            backToTopBtn.classList.add('active');
        } else {
            backToTopBtn.classList.remove('active');
        }
    };

    window.addEventListener('scroll', toggleBackToTopBtn);

    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    /* ==========================================================================
       CONTACT FORM VALIDATION
       ========================================================================== */
    const contactForm = document.getElementById('contact-form');
    const formFeedback = document.getElementById('form-feedback');

    // Validation patterns
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    const validateInput = (input, validationFn) => {
        const formGroup = input.parentElement;
        const isValid = validationFn(input.value.trim());

        if (isValid) {
            formGroup.classList.remove('invalid');
            return true;
        } else {
            formGroup.classList.add('invalid');
            return false;
        }
    };

    // Live validation setup
    const nameInput = document.getElementById('user-name');
    const emailInput = document.getElementById('user-email');
    const subjectInput = document.getElementById('form-subject');
    const messageInput = document.getElementById('form-message');

    if (contactForm) {
        nameInput.addEventListener('input', () => {
            validateInput(nameInput, (val) => val.length >= 2);
        });

        emailInput.addEventListener('input', () => {
            validateInput(emailInput, (val) => emailRegex.test(val));
        });

        subjectInput.addEventListener('input', () => {
            validateInput(subjectInput, (val) => val.length >= 3);
        });

        messageInput.addEventListener('input', () => {
            validateInput(messageInput, (val) => val.length >= 10);
        });

        // Form Submit
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Run validation on all fields
            const isNameValid = validateInput(nameInput, (val) => val.length >= 2);
            const isEmailValid = validateInput(emailInput, (val) => emailRegex.test(val));
            const isSubjectValid = validateInput(subjectInput, (val) => val.length >= 3);
            const isMessageValid = validateInput(messageInput, (val) => val.length >= 10);

            if (isNameValid && isEmailValid && isSubjectValid && isMessageValid) {
                // Submit Mocking
                const submitBtn = contactForm.querySelector('button[type="submit"]');
                const originalBtnText = submitBtn.innerHTML;
                
                submitBtn.disabled = true;
                submitBtn.innerHTML = 'Sending... <i class="fa-solid fa-spinner fa-spin"></i>';
                
                // Simulate server latency
                setTimeout(() => {
                    formFeedback.className = 'form-feedback success';
                    formFeedback.innerHTML = `<strong>Thank you!</strong> Your message has been sent successfully. I will get back to you shortly.`;
                    
                    // Reset fields
                    contactForm.reset();
                    
                    // Reset button
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = originalBtnText;

                    // Remove any leftover invalid state classes
                    document.querySelectorAll('.form-group').forEach(grp => {
                        grp.classList.remove('invalid');
                    });

                    // Hide message after 5 seconds
                    setTimeout(() => {
                        formFeedback.style.display = 'none';
                    }, 5000);
                }, 1500);
            } else {
                formFeedback.className = 'form-feedback error';
                formFeedback.innerHTML = `<strong>Error:</strong> Please correct the errors in the form before submitting.`;
                formFeedback.style.display = 'block';
            }
        });
    }
});
