
        // Create floating particles
        function createParticles() {
            const particlesContainer = document.getElementById('particles');
            const particleCount = 50;

            for (let i = 0; i < particleCount; i++) {
                const particle = document.createElement('div');
                particle.classList.add('particle');
                particle.style.left = Math.random() * 100 + '%';
                particle.style.top = Math.random() * 100 + '%';
                particle.style.animationDelay = Math.random() * 6 + 's';
                particle.style.animationDuration = (Math.random() * 4 + 4) + 's';
                particlesContainer.appendChild(particle);
            }
        }

        // Smooth scrolling for navigation links
        function smoothScroll() {
            const links = document.querySelectorAll('a[href^="#"]');
            links.forEach(link => {
                link.addEventListener('click', function(e) {
                    e.preventDefault();
                    const target = document.querySelector(this.getAttribute('href'));
                    if (target) {
                        target.scrollIntoView({
                            behavior: 'smooth',
                            block: 'start'
                        });
                    }
                });
            });
        }

        // Animate skill progress bars
        function animateSkills() {
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const progressBars = entry.target.querySelectorAll('.skill-progress');
                        progressBars.forEach(bar => {
                            const level = bar.getAttribute('data-level');
                            setTimeout(() => {
                                bar.style.width = level + '%';
                            }, 300);
                        });
                    }
                });
            });

            const skillsSection = document.getElementById('skills');
            if (skillsSection) {
                observer.observe(skillsSection);
            }
        }

        // Level up notification
        function showLevelUp() {
            const levelUp = document.getElementById('levelUp');
            levelUp.classList.add('show');
            
            setTimeout(() => {
                levelUp.classList.remove('show');
            }, 2000);
        }

        // Trigger level up on skill hover
        function setupLevelUpTriggers() {
            const skillCards = document.querySelectorAll('.skill-card');
            let triggered = false;
            
            skillCards.forEach(card => {
                card.addEventListener('mouseenter', () => {
                    if (!triggered) {
                        showLevelUp();
                        triggered = true;
                        // Reset after 10 seconds
                        setTimeout(() => {
                            triggered = false;
                        }, 10000);
                    }
                });
            });
        }

        // Project card interactions
        function setupProjectInteractions() {
            const projectCards = document.querySelectorAll('.project-card');
            
            projectCards.forEach(card => {
                card.addEventListener('click', () => {
                    // Add a subtle pulse effect
                    card.style.transform = 'scale(0.98)';
                    setTimeout(() => {
                        card.style.transform = '';
                    }, 150);
                });
            });
        }

        // Initialize everything when DOM is loaded
        document.addEventListener('DOMContentLoaded', function() {
            createParticles();
            smoothScroll();
            animateSkills();
            setupLevelUpTriggers();
            setupProjectInteractions();
            
            // Add entrance animation
            document.body.style.opacity = '0';
            setTimeout(() => {
                document.body.style.transition = 'opacity 1s ease-in-out';
                document.body.style.opacity = '1';
            }, 100);
        });

        // Add scroll effects
        window.addEventListener('scroll', () => {
            const nav = document.querySelector('nav');
            if (window.scrollY > 100) {
                nav.style.background = 'rgba(26, 26, 46, 0.95)';
            } else {
                nav.style.background = 'rgba(26, 26, 46, 0.9)';
            }
        });
