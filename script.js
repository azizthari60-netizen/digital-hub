// =========================================================
// 1. Smooth Scroll for Navigation Links
// =========================================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// mobile menu toggle
const menuBtn = document.getElementById('mobile-menu-button');
const mobileMenu = document.getElementById('mobile-menu');

menuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
});

// =========================================================
// 2. Dynamic Services and Portfolio Loading (Simulated Data)
//    (In a real project, this would come from your Node.js API)
// =========================================================

const services = [
    { name: "Web Design", icon: "fas fa-desktop", description: "Modern, responsive, and user-friendly websites that convert visitors into customers." },
    { name: "Video Editing", icon: "fas fa-video", description: "High-quality video editing for ads, social media, and corporate presentations." },
    { name: "Graphic Design", icon: "fas fa-paint-brush", description: "Stunning logos, branding, and social media graphics that stand out." },
    { name: "Photo Editing", icon: "fas fa-camera-retro", description: "Professional photo retouching, manipulation, and enhancement services." },
    { name: "Logo Design", icon: "fas fa-gem", description: "Unique and memorable logo designs that represent your brand's essence." },
    { name: "Post Design", icon: "fas fa-share-alt", description: "Engaging social media post designs to boost your online presence." },
];

const portfolioItems = [
    { title: "E-commerce Website", category: "Web Design", image: "/frontend/photo/web1.jpeg", link: "portfolio.html" },
    { title: "Brand Promo Video", category: "Video Editing", image: "/frontend/photo/portfolio-video1.jpg", link: "portfolio.html" },
    { title: "Startup Logo", category: "Logo Design", image: "/frontend/photo/portfolio-logo1.jpg", link: "portfolio.html" },
];

function loadServices() {
    const container = document.getElementById('services-container');
    services.forEach(service => {
        const div = document.createElement('div');
        div.className = 'bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition duration-300 transform hover:-translate-y-2';
        div.innerHTML = `
            <i class="${service.icon} text-5xl text-blue-600 mb-6 block text-center"></i>
            <h3 class="text-2xl font-semibold text-center mb-4">${service.name}</h3>
            <p class="text-slate-600 text-center">${service.description}</p>
        `;
        container.appendChild(div);
    });
}

function loadPortfolio() {
    const container = document.getElementById('portfolio-grid');
    container.innerHTML = ''; // Clear previous items if filtering
    portfolioItems.forEach(item => {
        const div = document.createElement('div');
        div.className = 'portfolio-card relative group overflow-hidden rounded-xl shadow-lg';
        div.innerHTML = `
            <img src="${item.image}" alt="${item.title}" class="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-105">
            <div class="absolute inset-0 bg-black bg-opacity-60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div class="text-center text-white p-4">
                    <h3 class="text-xl font-bold mb-2">${item.title}</h3>
                    <p class="text-sm">${item.category}</p>
                    <a href="${item.link}" class="mt-4 inline-block bg-blue-600 px-4 py-2 rounded-full text-white text-sm hover:bg-blue-700 transition">View Project</a>
                </div>
            </div>
        `;
        container.appendChild(div);
    });
}

// =========================================================
// 3. Counter Animation (On Scroll)
// =========================================================
const counters = document.querySelectorAll('[id^="count"]');
const speed = 200; // The lower the speed, the faster the count

const animateCounter = (counter, endValue) => {
    let start = 0;
    const duration = Math.floor(speed / endValue);
    const interval = setInterval(() => {
        start += 1;
        counter.textContent = start;
        if (start === endValue) {
            clearInterval(interval);
        }
    }, duration);
};

const counterSection = document.querySelector('.bg-blue-900'); // The section containing counters

const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.5 // When 50% of the section is visible
};

const counterObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            // Start animations when section is visible
            animateCounter(document.getElementById('count1'), 250); // Total projects
            animateCounter(document.getElementById('count2'), 15); // Active projects
            animateCounter(document.getElementById('count3'), 5);  // Pending queries
            observer.unobserve(entry.target); // Stop observing once animated
        }
    });
}, observerOptions);

if (counterSection) {
    counterObserver.observe(counterSection);
}

// =========================================================
// 4. On Page Load (Initialize everything)
// =========================================================
document.addEventListener('DOMContentLoaded', () => {
    loadServices();
    loadPortfolio();
    // Add WhatsApp button animation class
    document.querySelector('.fixed-whatsapp').classList.add('fixed-whatsapp');
});

// contact form handler
const form = document.querySelector('form');

form.addEventListener('submit', e => {
  e.preventDefault();
  
  fetch('https://sheetdb.io/api/v1/2xp69wpqjdw8r', {
    method: 'POST',
    body: new FormData(form),
  })
  .then(response => response.json())
  .then(data => {
    alert('Your message was successfully sent, we will contact you soon on your email.');
    form.reset();
  })
  .catch(error => console.error('Error!', error.message));
});