/**
 * Akash Sen Portfolio - Core Interactive Logic (ES6 JavaScript)
 * Features: Interactive Particle Canvas, Typing Text Effect, Sticky Nav,
 * Scroll Spy, Animated Progress Bars, Skill & Project Filters, Modal, Form Validation, Toasts.
 */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  /* ==========================================================================
     1. AMBIENT PARTICLE CANVAS BACKGROUND
     ========================================================================== */
  const initParticleCanvas = () => {
    const canvas = document.getElementById('particle-canvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    let particles = [];
    const particleCount = Math.min(Math.floor(width / 18), 75);
    const mouse = { x: null, y: null, radius: 140 };

    class Particle {
      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.size = Math.random() * 2 + 1;
        this.speedX = (Math.random() - 0.5) * 0.8;
        this.speedY = (Math.random() - 0.5) * 0.8;
        this.color = Math.random() > 0.5 ? 'rgba(0, 242, 254, ' : 'rgba(121, 40, 202, ';
        this.alpha = Math.random() * 0.5 + 0.2;
      }

      update() {
        this.x += this.speedX;
        this.y += this.speedY;

        // Bounce on boundaries
        if (this.x < 0 || this.x > width) this.speedX *= -1;
        if (this.y < 0 || this.y > height) this.speedY *= -1;

        // Mouse interaction
        if (mouse.x && mouse.y) {
          const dx = mouse.x - this.x;
          const dy = mouse.y - this.y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          if (distance < mouse.radius) {
            const force = (mouse.radius - distance) / mouse.radius;
            const directionX = dx / distance;
            const directionY = dy / distance;
            this.x -= directionX * force * 2;
            this.y -= directionY * force * 2;
          }
        }
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = this.color + this.alpha + ')';
        ctx.fill();
      }
    }

    const createParticles = () => {
      particles = [];
      for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
      }
    };

    const connectParticles = () => {
      const maxDistance = 120;
      for (let a = 0; a < particles.length; a++) {
        for (let b = a; b < particles.length; b++) {
          const dx = particles[a].x - particles[b].x;
          const dy = particles[a].y - particles[b].y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < maxDistance) {
            const opacity = 1 - distance / maxDistance;
            ctx.strokeStyle = `rgba(0, 242, 254, ${opacity * 0.15})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(particles[a].x, particles[a].y);
            ctx.lineTo(particles[b].x, particles[b].y);
            ctx.stroke();
          }
        }
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, width, height);
      particles.forEach((particle) => {
        particle.update();
        particle.draw();
      });
      connectParticles();
      requestAnimationFrame(animate);
    };

    createParticles();
    animate();

    window.addEventListener('resize', () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      createParticles();
    });

    window.addEventListener('mousemove', (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    });

    window.addEventListener('mouseleave', () => {
      mouse.x = null;
      mouse.y = null;
    });
  };

  /* ==========================================================================
     2. CUSTOM CURSOR GLOW (DESKTOP)
     ========================================================================== */
  const initCursorGlow = () => {
    const glow = document.getElementById('cursor-glow');
    if (!glow || window.innerWidth <= 768) return;

    window.addEventListener('mousemove', (e) => {
      glow.style.left = `${e.clientX}px`;
      glow.style.top = `${e.clientY}px`;
    });
  };

  /* ==========================================================================
     3. DYNAMIC TYPING TEXT ANIMATION
     ========================================================================== */
  const initTypingEffect = () => {
    const typingElement = document.getElementById('typing-text');
    if (!typingElement) return;

    const phrases = [
      'B.Tech CST Student',
      'Software Developer',
      'AI & ML Enthusiast',
      'Problem Solver (DSA)'
    ];

    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    const type = () => {
      const currentPhrase = phrases[phraseIndex];

      if (isDeleting) {
        typingElement.textContent = currentPhrase.substring(0, charIndex - 1);
        charIndex--;
        typingSpeed = 50;
      } else {
        typingElement.textContent = currentPhrase.substring(0, charIndex + 1);
        charIndex++;
        typingSpeed = 120;
      }

      if (!isDeleting && charIndex === currentPhrase.length) {
        typingSpeed = 2000; // Pause at full phrase
        isDeleting = true;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        typingSpeed = 500;
      }

      setTimeout(type, typingSpeed);
    };

    type();
  };

  /* ==========================================================================
     4. NAVBAR & MOBILE DRAWER TOGGLE
     ========================================================================== */
  const initNavigation = () => {
    const navbar = document.getElementById('navbar');
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Sticky Navbar
    window.addEventListener('scroll', () => {
      if (window.scrollY > 40) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    });

    // Mobile Hamburger Toggle
    if (hamburger && navMenu) {
      hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
        document.body.classList.toggle('overflow-hidden');
      });

      // Close menu when clicking nav item
      navLinks.forEach((link) => {
        link.addEventListener('click', () => {
          hamburger.classList.remove('active');
          navMenu.classList.remove('active');
          document.body.classList.remove('overflow-hidden');
        });
      });
    }

    // Scroll Spy Active Link Highlight
    const sections = document.querySelectorAll('section[id]');
    window.addEventListener('scroll', () => {
      const scrollY = window.scrollY;
      sections.forEach((current) => {
        const sectionHeight = current.offsetHeight;
        const sectionTop = current.offsetTop - 120;
        const sectionId = current.getAttribute('id');
        const activeLink = document.querySelector(`.nav-menu a[href*="#${sectionId}"]`);

        if (activeLink) {
          if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLinks.forEach((l) => l.classList.remove('active'));
            activeLink.classList.add('active');
          }
        }
      });
    });
  };

  /* ==========================================================================
     5. SKILLS FILTER & ANIMATED PROGRESS BARS
     ========================================================================== */
  const initSkills = () => {
    const filterBtns = document.querySelectorAll('.tab-btn');
    const skillCards = document.querySelectorAll('.skill-card');
    const progressFills = document.querySelectorAll('.progress-bar-fill');

    // Category Filtering
    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        filterBtns.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');

        const filterValue = btn.getAttribute('data-filter');

        skillCards.forEach((card) => {
          const category = card.getAttribute('data-category');
          if (filterValue === 'all' || category === filterValue) {
            card.style.display = 'flex';
          } else {
            card.style.display = 'none';
          }
        });
      });
    });

    // Animate Progress Bars on Scroll View
    const skillsSection = document.getElementById('skills');
    if (!skillsSection) return;

    let animated = false;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !animated) {
            progressFills.forEach((fill) => {
              const targetWidth = fill.getAttribute('data-progress');
              fill.style.width = targetWidth;
            });
            animated = true;
          }
        });
      },
      { threshold: 0.2 }
    );

    observer.observe(skillsSection);
  };

  /* ==========================================================================
     6. PROJECTS FILTER & DETAILS MODAL
     ========================================================================== */
  const initProjects = () => {
    const projectFilterBtns = document.querySelectorAll('.project-tab-btn');
    const projectCards = document.querySelectorAll('.project-card');
    const modal = document.getElementById('project-modal');
    const modalOverlay = document.getElementById('modal-overlay');
    const modalClose = document.getElementById('modal-close');
    const modalBody = document.getElementById('modal-body');

    // Filter Logic
    projectFilterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        projectFilterBtns.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');

        const filter = btn.getAttribute('data-project-filter');

        projectCards.forEach((card) => {
          const cat = card.getAttribute('data-project-category');
          if (filter === 'all' || cat === filter) {
            card.style.display = 'flex';
          } else {
            card.style.display = 'none';
          }
        });
      });
    });

    // Project Details Data Map
    const projectDetailsData = {
      'project-1': {
        title: 'AI Code Inspector & Bug Predictor',
        subtitle: 'Static Analysis & AI-Driven Bug Detection',
        tags: ['Python', 'AI Fundamentals', 'AST Parser', 'Regex'],
        description:
          'An intelligent code inspection tool built with Python that parses source code files (C, C++, Java), constructs Abstract Syntax Trees (AST), and uses heuristic rules to predict potential bugs, uninitialized variables, and algorithmic time complexity issues.',
        features: [
          'Automated AST parsing for C++ and Java syntax',
          'Complexity estimation (Big-O analysis helper)',
          'Detection of potential memory leaks and unhandled pointers',
          'Clean CLI report output'
        ],
        github: 'https://github.com/akashsen0555-code'
      },
      'project-2': {
        title: 'Interactive AlgoVisualizer',
        subtitle: 'Real-time Algorithm Execution & Performance Analyzer',
        tags: ['JavaScript ES6+', 'HTML5 Canvas', 'CSS3 Animations', 'DSA'],
        description:
          'A responsive web application designed to help students visualize complex data structures and algorithms in real time. Supports interactive array sorting (Bubble, Selection, Merge, Quick Sort) and grid pathfinding algorithms (Dijkstra, A* Search).',
        features: [
          'Step-by-step sorting step playback with speed slider',
          'Interactive maze generation for pathfinding visualizer',
          'Comparison mode for time & space complexity',
          'Responsive design across mobile and desktop'
        ],
        github: 'https://github.com/akashsen0555-code'
      },
      'project-3': {
        title: 'JISCE CST Academic Hub',
        subtitle: 'Centralized Portal for Computer Science Students',
        tags: ['HTML5', 'CSS3 Glassmorphism', 'JavaScript', 'Responsive UI'],
        description:
          'A sleek, modern web platform designed specifically for Computer Science & Technology students at JIS College of Engineering to access course syllabi, lab code repositories, exam routines, and peer study groups.',
        features: [
          'Dark glassmorphic aesthetic with ambient glowing themes',
          'Interactive timetable and assignment deadline tracker',
          'Code snippet repository with syntax highlighting',
          'Mobile drawer navigation and fast page rendering'
        ],
        github: 'https://github.com/akashsen0555-code'
      },
      'project-4': {
        title: 'Smart Campus Management System',
        subtitle: 'High-Performance Java Desktop Application',
        tags: ['Java', 'OOPs Architecture', 'Hash Tables', 'Binary Search Trees'],
        description:
          'A modular desktop application engineered in Java using robust Object-Oriented Principles. Employs custom Hash Maps and BSTs for lightning-fast student record lookup, course registration, and grade calculation.',
        features: [
          'Modular OOP architecture with strict encapsulation',
          'Custom Data Structure implementations for memory efficiency',
          'File I/O persistence for records backup',
          'Clean console/GUI interaction flows'
        ],
        github: 'https://github.com/akashsen0555-code'
      }
    };

    // Open Modal Details
    const detailBtns = document.querySelectorAll('.project-details-btn');
    detailBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const projectId = btn.getAttribute('data-project-id');
        const data = projectDetailsData[projectId];

        if (data && modal && modalBody) {
          modalBody.innerHTML = `
            <div class="modal-header" style="margin-bottom: 1.5rem;">
              <span class="project-badge" style="position: static; display: inline-block; margin-bottom: 0.5rem;">
                ${data.tags[0]}
              </span>
              <h2 style="font-size: 1.8rem; margin-bottom: 0.25rem;">${data.title}</h2>
              <p style="color: var(--accent-cyan); font-size: 0.95rem;">${data.subtitle}</p>
            </div>
            <p style="color: var(--text-secondary); margin-bottom: 1.5rem; line-height: 1.6;">
              ${data.description}
            </p>
            <h4 style="font-size: 1.1rem; margin-bottom: 0.75rem;">Key Technical Features:</h4>
            <ul style="list-style: none; margin-bottom: 1.5rem; display: flex; flex-direction: column; gap: 0.5rem;">
              ${data.features
                .map(
                  (f) =>
                    `<li style="display: flex; align-items: center; gap: 0.5rem; color: var(--text-primary); font-size: 0.9rem;">
                      <i class="fa-solid fa-check" style="color: var(--accent-cyan);"></i> ${f}
                    </li>`
                )
                .join('')}
            </ul>
            <div style="display: flex; gap: 1rem; flex-wrap: wrap;">
              <a href="${data.github}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">
                <i class="fa-brands fa-github"></i> View GitHub Repo
              </a>
            </div>
          `;
          modal.classList.add('active');
          document.body.style.overflow = 'hidden';
        }
      });
    });

    // Close Modal
    const closeModal = () => {
      if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
      }
    };

    if (modalClose) modalClose.addEventListener('click', closeModal);
    if (modalOverlay) modalOverlay.addEventListener('click', closeModal);

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeModal();
    });
  };

  /* ==========================================================================
     7. CONTACT FORM VALIDATION & TOAST NOTIFICATION
     ========================================================================== */
  const initContactForm = () => {
    const form = document.getElementById('contact-form');
    const submitBtn = document.getElementById('submit-btn');
    const copyEmailBtn = document.getElementById('copy-email-btn');

    // Toast Generator Helper
    const showToast = (message, type = 'success') => {
      const container = document.getElementById('toast-container');
      if (!container) return;

      const toast = document.createElement('div');
      toast.className = `toast toast-${type}`;
      toast.innerHTML = `
        <i class="fa-solid ${type === 'success' ? 'fa-circle-check' : 'fa-circle-info'}" style="color: var(--accent-cyan);"></i>
        <span>${message}</span>
      `;

      container.appendChild(toast);

      setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(100%)';
        setTimeout(() => toast.remove(), 300);
      }, 3500);
    };

    // Form Submission
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const subject = document.getElementById('subject').value.trim();
        const message = document.getElementById('message').value.trim();

        if (!name || !email || !subject || !message) {
          showToast('Please fill out all fields before submitting.', 'info');
          return;
        }

        // Simulate Sending State
        const originalText = submitBtn.innerHTML;
        submitBtn.disabled = true;
        submitBtn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> Sending...`;

        setTimeout(() => {
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalText;
          form.reset();
          showToast(`Thank you, ${name}! Your message has been sent successfully.`);
        }, 1200);
      });
    }

    // Copy Email to Clipboard
    if (copyEmailBtn) {
      copyEmailBtn.addEventListener('click', () => {
        const emailText = 'akashsen.contact@example.com';
        navigator.clipboard.writeText(emailText).then(
          () => {
            showToast('Email address copied to clipboard!');
          },
          () => {
            showToast('Failed to copy email.', 'info');
          }
        );
      });
    }
  };

  /* ==========================================================================
     8. BACK TO TOP BUTTON
     ========================================================================== */
  const initBackToTop = () => {
    const backToTopBtn = document.getElementById('back-to-top');
    if (!backToTopBtn) return;

    window.addEventListener('scroll', () => {
      if (window.scrollY > 400) {
        backToTopBtn.style.opacity = '1';
        backToTopBtn.style.pointerEvents = 'all';
      } else {
        backToTopBtn.style.opacity = '0';
        backToTopBtn.style.pointerEvents = 'none';
      }
    });

    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  };

  /* ==========================================================================
     9. INITIALIZE ALL MODULES
     ========================================================================== */
  initParticleCanvas();
  initCursorGlow();
  initTypingEffect();
  initNavigation();
  initSkills();
  initProjects();
  initContactForm();
  initBackToTop();
});
