// Slide Navigation
let currentSlide = 0;
const slides = document.querySelectorAll('.slide');
const totalSlides = slides.length;
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const slideCounter = document.getElementById('slideCounter');
const downloadBtn = document.getElementById('downloadPdf');

// Initialize
function init() {
    updateSlideCounter();
    updateButtons();
}

// Show specific slide
function showSlide(n) {
    // Remove active class from all slides
    slides.forEach(slide => {
        slide.classList.remove('active', 'prev');
    });

    // Ensure n is within bounds
    if (n >= totalSlides) {
        currentSlide = totalSlides - 1;
    } else if (n < 0) {
        currentSlide = 0;
    } else {
        currentSlide = n;
    }

    // Add active class to current slide
    slides[currentSlide].classList.add('active');

    // Add prev class to previous slides for animation
    for (let i = 0; i < currentSlide; i++) {
        slides[i].classList.add('prev');
    }

    updateSlideCounter();
    updateButtons();
}

// Next slide
function nextSlide() {
    if (currentSlide < totalSlides - 1) {
        showSlide(currentSlide + 1);
    }
}

// Previous slide
function prevSlide() {
    if (currentSlide > 0) {
        showSlide(currentSlide - 1);
    }
}

// Update slide counter
function updateSlideCounter() {
    slideCounter.textContent = `${currentSlide + 1} / ${totalSlides}`;
}

// Update button states
function updateButtons() {
    prevBtn.disabled = currentSlide === 0;
    nextBtn.disabled = currentSlide === totalSlides - 1;
}

// Event Listeners
prevBtn.addEventListener('click', prevSlide);
nextBtn.addEventListener('click', nextSlide);

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault();
        nextSlide();
    } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        prevSlide();
    } else if (e.key === 'Home') {
        e.preventDefault();
        showSlide(0);
    } else if (e.key === 'End') {
        e.preventDefault();
        showSlide(totalSlides - 1);
    }
});

// Touch/swipe support for mobile
let touchStartX = 0;
let touchEndX = 0;

document.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
});

document.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
});

function handleSwipe() {
    const swipeThreshold = 50;
    const diff = touchStartX - touchEndX;

    if (Math.abs(diff) > swipeThreshold) {
        if (diff > 0) {
            // Swipe left - next slide
            nextSlide();
        } else {
            // Swipe right - previous slide
            prevSlide();
        }
    }
}

// PDF Download functionality
downloadBtn.addEventListener('click', async () => {
    try {
        // Show loading state
        const originalText = downloadBtn.textContent;
        downloadBtn.textContent = 'Yuklanmoqda...';
        downloadBtn.disabled = true;

        // Store current slide
        const originalSlide = currentSlide;

        // Hide controls temporarily
        const controls = document.querySelector('.controls');
        const downloadButton = document.querySelector('.download-btn');
        controls.style.display = 'none';
        downloadButton.style.display = 'none';

        // Create PDF with jsPDF
        const { jsPDF } = window.jspdf;
        const pdf = new jsPDF({
            orientation: 'landscape',
            unit: 'px',
            format: [1400, 850]
        });

        // Process each slide
        for (let i = 0; i < slides.length; i++) {
            // Show the slide
            showSlide(i);
            
            // Wait for rendering
            await new Promise(resolve => setTimeout(resolve, 100));

            // Capture the slide
            const canvas = await html2canvas(slides[i], {
                scale: 2,
                useCORS: true,
                logging: false,
                width: 1400,
                height: 850,
                windowWidth: 1400,
                windowHeight: 850,
                backgroundColor: '#ffffff'
            });

            const imgData = canvas.toDataURL('image/jpeg', 0.95);
            
            if (i > 0) {
                pdf.addPage();
            }
            
            pdf.addImage(imgData, 'JPEG', 0, 0, 1400, 850);
        }

        // Save the PDF
        pdf.save('global-raqamli-strategiya.pdf');

        // Restore original state
        controls.style.display = '';
        downloadButton.style.display = '';
        showSlide(originalSlide);

        // Restore button state
        downloadBtn.textContent = originalText;
        downloadBtn.disabled = false;

        console.log('PDF muvaffaqiyatli yuklandi!');
    } catch (error) {
        console.error('PDF yaratishda xatolik:', error);
        alert('PDF yaratishda xatolik yuz berdi. Iltimos, qaytadan urinib ko\'ring.');
        
        // Restore UI
        const controls = document.querySelector('.controls');
        const downloadButton = document.querySelector('.download-btn');
        if (controls) controls.style.display = '';
        if (downloadButton) downloadButton.style.display = '';
        
        // Restore button state
        downloadBtn.textContent = 'PDF Yuklab Olish';
        downloadBtn.disabled = false;
    }
});

// Initialize on page load
init();
