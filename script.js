document.addEventListener('DOMContentLoaded', () => {
    // Slide Navigation
    const slides = document.querySelectorAll('.slide');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const currentSlideDisplay = document.getElementById('currentSlide');
    const totalSlidesDisplay = document.getElementById('totalSlides');
    
    let currentSlideIndex = 0;

    if (totalSlidesDisplay) {
        totalSlidesDisplay.textContent = slides.length;
    }

    function updateSlides() {
        slides.forEach((slide, index) => {
            if (index === currentSlideIndex) {
                slide.classList.add('active');
            } else {
                slide.classList.remove('active');
            }
        });
        if (currentSlideDisplay) {
            currentSlideDisplay.textContent = currentSlideIndex + 1;
        }
    }

    function nextSlide() {
        if (currentSlideIndex < slides.length - 1) {
            currentSlideIndex++;
            updateSlides();
        }
    }

    function prevSlide() {
        if (currentSlideIndex > 0) {
            currentSlideIndex--;
            updateSlides();
        }
    }

    if (nextBtn) nextBtn.addEventListener('click', nextSlide);
    if (prevBtn) prevBtn.addEventListener('click', prevSlide);

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        // Only trigger slide change if we aren't typing in an input/textarea
        if (e.target.tagName !== 'INPUT' && e.target.tagName !== 'TEXTAREA') {
            if (e.key === 'ArrowRight') {
                nextSlide();
            } else if (e.key === 'ArrowLeft') {
                prevSlide();
            }
        }
    });

    // Vocabulary Hover Effect
    const vocabWords = document.querySelectorAll('.vocab-word');
    const defBox = document.getElementById('vocab-def-box');
    const defaultDefText = "Hover over a word to see its meaning.";

    vocabWords.forEach(word => {
        word.addEventListener('mouseenter', (e) => {
            const definition = e.target.getAttribute('data-def');
            defBox.textContent = definition;
            defBox.style.color = '#fff';
        });

        word.addEventListener('mouseleave', () => {
            defBox.textContent = defaultDefText;
            defBox.style.color = 'var(--text-light)';
        });
    });

    // Character Lab Form Submission
    const labForm = document.getElementById('character-lab-form');
    const successOverlay = document.getElementById('success-overlay');
    const closeSuccessBtn = document.getElementById('close-success');

    if (labForm) {
        labForm.addEventListener('submit', (e) => {
            e.preventDefault(); // Prevent page reload
            
            // Show the success overlay
            successOverlay.classList.remove('hidden');
        });
    }

    if (closeSuccessBtn) {
        closeSuccessBtn.addEventListener('click', () => {
            successOverlay.classList.add('hidden');
            // Optionally clear the form here, or leave it for class discussion
            // labForm.reset();
        });
    }
});
