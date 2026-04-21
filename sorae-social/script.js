// Mobile nav toggle
const hamburger = document.querySelector('.nav-hamburger');
const navLinks = document.querySelector('.nav-links');
const navCta = document.querySelector('.nav-cta');

hamburger?.addEventListener('click', () => {
  const isOpen = navLinks.style.display === 'flex';
  navLinks.style.display = isOpen ? 'none' : 'flex';
  navCta.style.display = isOpen ? 'none' : 'flex';
  if (!isOpen) {
    navLinks.style.flexDirection = 'column';
    navLinks.style.position = 'absolute';
    navLinks.style.top = '68px';
    navLinks.style.left = '0';
    navLinks.style.right = '0';
    navLinks.style.background = 'rgba(10,10,15,0.97)';
    navLinks.style.padding = '24px';
    navLinks.style.gap = '20px';
    navLinks.style.borderBottom = '1px solid rgba(255,255,255,0.07)';
    navCta.style.position = 'absolute';
    navCta.style.top = '180px';
    navCta.style.left = '0';
    navCta.style.right = '0';
    navCta.style.justifyContent = 'center';
    navCta.style.background = 'rgba(10,10,15,0.97)';
    navCta.style.padding = '0 24px 24px';
    navCta.style.borderBottom = '1px solid rgba(255,255,255,0.07)';
  }
});

// Scroll-based nav shadow
const navWrapper = document.querySelector('.nav-wrapper');
window.addEventListener('scroll', () => {
  if (window.scrollY > 20) {
    navWrapper.style.borderBottomColor = 'rgba(255,255,255,0.1)';
  } else {
    navWrapper.style.borderBottomColor = 'rgba(255,255,255,0.07)';
  }
}, { passive: true });

// Animate sections on scroll
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1 }
);

document.querySelectorAll(
  '.feature-card, .testimonial-card, .step, .stat'
).forEach((el, i) => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = `opacity 0.5s ease ${i * 0.07}s, transform 0.5s ease ${i * 0.07}s`;
  observer.observe(el);
});

document.addEventListener('animationend', () => {}, { passive: true });

// Add visible class via CSS injection
const style = document.createElement('style');
style.textContent = '.visible { opacity: 1 !important; transform: translateY(0) !important; }';
document.head.appendChild(style);

// CTA email form feedback
const ctaInput = document.querySelector('.cta-input');
const ctaBtn = document.querySelector('.cta .btn-primary');
ctaBtn?.addEventListener('click', () => {
  const val = ctaInput?.value?.trim();
  if (!val || !val.includes('@')) {
    ctaInput.style.borderColor = '#f43f5e';
    ctaInput.placeholder = 'Please enter a valid email';
    setTimeout(() => {
      ctaInput.style.borderColor = '';
      ctaInput.placeholder = 'Enter your email address';
    }, 2000);
    return;
  }
  ctaBtn.textContent = '✓ You\'re on the list!';
  ctaBtn.style.background = 'linear-gradient(135deg,#10b981,#059669)';
  ctaInput.value = '';
  ctaInput.disabled = true;
  ctaBtn.disabled = true;
});
