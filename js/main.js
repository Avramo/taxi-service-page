// Language switching functionality
let currentLang = 'en';

function switchLanguage(lang) {
    currentLang = lang;
    document.querySelectorAll('[data-' + lang + ']').forEach(element => {
        if (element.tagName === 'BR') return; // Skip <br> tags
        const translation = element.getAttribute('data-' + lang);
        if (translation) {
            // Handle HTML content with <br> tags
            if (translation.includes('<br>')) {
                element.innerHTML = translation;
            } else {
                element.textContent = translation;
            }
        }
    });

    // Update language toggle button
    const toggleBtn = document.getElementById('langToggle');
    if (lang === 'en') {
        toggleBtn.textContent = 'עברית';
        toggleBtn.setAttribute('data-lang', 'en');
        document.documentElement.lang = 'en';
        document.documentElement.dir = 'ltr';
    } else {
        toggleBtn.textContent = 'English';
        toggleBtn.setAttribute('data-lang', 'he');
        document.documentElement.lang = 'he';
        document.documentElement.dir = 'rtl';
    }
}

// Language toggle event listener
document.getElementById('langToggle').addEventListener('click', function() {
    const newLang = this.getAttribute('data-lang') === 'en' ? 'he' : 'en';
    switchLanguage(newLang);
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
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

// Form submission handler
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const thankYouMsg = currentLang === 'en' ?
        'Thank you for your booking request! Potash will contact you shortly to confirm your ride.' :
        'תודה על בקשת ההזמנה! פוטש יצור איתך קשר בקרוב לאישור הנסיעה.';
    alert(thankYouMsg);
    this.reset();
});

// Add fade-in animation on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in');
        }
    });
}, observerOptions);

document.querySelectorAll('section').forEach(section => {
    observer.observe(section);
});