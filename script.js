// --- 1. Dynamic Navbar Styling based on Scroll and Hero Section ---
const navbar = document.getElementById('navbar');
const heroSection = document.getElementById('home');

function handleScroll() {
    // Check if we have scrolled past 30px
    if (window.scrollY > 30) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    // Check if we are still within the dark Hero section to invert text colors
    const heroBottom = heroSection.getBoundingClientRect().bottom;
    if (heroBottom > 50 && window.scrollY <= 30) {
        navbar.classList.add('hero-active');
    } else {
        navbar.classList.remove('hero-active');
    }
}

window.addEventListener('scroll', handleScroll);
window.addEventListener('load', handleScroll); // Run on load

// --- 2. Mobile Menu Handling ---
const toggleBtn = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav-links");
const toggleIcon = toggleBtn.querySelector("i");

toggleBtn.addEventListener("click", () => {
    nav.classList.toggle("active");
    if (nav.classList.contains("active")) {
        toggleIcon.classList.replace("ph-list", "ph-x");
        document.body.style.overflow = "hidden"; // Prevent background scroll
    } else {
        toggleIcon.classList.replace("ph-x", "ph-list");
        document.body.style.overflow = "auto";
    }
});

// Close mobile menu when a link is clicked
document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        nav.classList.remove("active");
        toggleIcon.classList.replace("ph-x", "ph-list");
        document.body.style.overflow = "auto";
    });
});

// --- 3. High-Performance Scroll Reveal (Intersection Observer) ---
const revealElements = document.querySelectorAll('.reveal-up');

const revealCallback = (entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            observer.unobserve(entry.target); // Animate only once for premium feel
        }
    });
};

const revealOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
};

const revealObserver = new IntersectionObserver(revealCallback, revealOptions);
revealElements.forEach(el => revealObserver.observe(el));

// Trigger animations for elements immediately in the viewport on load
window.addEventListener('load', () => {
    revealElements.forEach(el => {
        const rect = el.getBoundingClientRect();
        if(rect.top < window.innerHeight) {
            el.classList.add('active');
        }
    });
});

// --- 4. Executive Form Handling (FormSubmit AJAX API) ---
const contactForm = document.getElementById("contactForm");
const toast = document.getElementById("toast");

contactForm.addEventListener("submit", function(e) {
    e.preventDefault();
    
    // Switch button state to loading
    const btn = this.querySelector('button');
    const originalText = btn.innerHTML;
    btn.innerHTML = 'Transmitting... <i class="ph ph-spinner ph-spin"></i>';
    btn.style.opacity = '0.8';
    btn.disabled = true;

    // Construct Form Data
    const formData = new FormData(this);

    // Send via FormSubmit.co AJAX Endpoint
    fetch("https://formsubmit.co/ajax/emeraldcheww@gmail.com", {
        method: "POST",
        headers: {
            'Accept': 'application/json'
        },
        body: formData
    })
    .then(response => response.json())
    .then(data => {
        // Show Success Toast
        toast.textContent = "Message securely transmitted. I will respond promptly.";
        toast.classList.remove("error");
        toast.classList.add("show");
        
        contactForm.reset();
        
        // Reset Button
        btn.innerHTML = originalText;
        btn.style.opacity = '1';
        btn.disabled = false;

        // Hide Toast after 4 seconds
        setTimeout(() => {
            toast.classList.remove("show");
        }, 4000);
    })
    .catch(error => {
        console.error("Error:", error);
        
        // Show Error Toast
        toast.textContent = "Transmission failed. Please try emailing directly.";
        toast.classList.add("error");
        toast.classList.add("show");
        
        btn.innerHTML = 'Error Transmitting';
        
        setTimeout(() => {
            btn.innerHTML = originalText;
            btn.style.opacity = '1';
            btn.disabled = false;
            toast.classList.remove("show");
        }, 4000);
    });
});

// --- 5. Dynamic Year for Footer ---
document.getElementById('year').textContent = new Date().getFullYear();