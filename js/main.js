let currentSlide = 0;
let dots = [];
let track = null;
let totalSlides = 0;

function initCarousel() {
  track = document.querySelector('.carousel-track');
  if (!track) return;

  totalSlides = track.querySelectorAll('.slide').length;
  dots = Array.from(document.querySelectorAll('.dot'));

  dots.forEach((dot, i) => dot.addEventListener('click', () => goTo(i)));

  document.querySelector('.carousel-btn.prev')
    ?.addEventListener('click', () => goTo((currentSlide - 1 + totalSlides) % totalSlides));
  document.querySelector('.carousel-btn.next')
    ?.addEventListener('click', () => goTo((currentSlide + 1) % totalSlides));

  setInterval(() => goTo((currentSlide + 1) % totalSlides), 3000);
}

function goTo(index) {
  dots[currentSlide].classList.remove('active');
  currentSlide = index;
  track.style.transform = `translateX(-${currentSlide * 100}%)`;
  dots[currentSlide].classList.add('active');
}

function initForm() {
  document.getElementById('contactForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const form = e.target;
    const [nameVal, phoneVal, dateVal, messageVal] = Array.from(form.querySelectorAll('input, textarea')).map(i => i.value);

    const text = `New booking request\n\nName: ${nameVal}\nPhone: ${phoneVal}\nDate: ${dateVal}${messageVal ? `\nMessage: ${messageVal}` : ''}`;
    window.open(`https://wa.me/972527611381?text=${encodeURIComponent(text)}`, '_blank');
    form.reset();
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initCarousel();
  initForm();
});
