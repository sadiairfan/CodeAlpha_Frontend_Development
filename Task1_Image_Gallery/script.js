// Selecting DOM Elements
const filterButtons = document.querySelectorAll('.filter-btn');
const imageBoxes = document.querySelectorAll('.image-grid .image-box');
const lightbox = document.querySelector('.lightbox');
const lightboxImg = document.querySelector('.lightbox-img');
const closeBtn = document.querySelector('.close-btn');
const prevBtn = document.querySelector('.prev-btn');
const nextBtn = document.querySelector('.next-btn');

let currentIndex = 0;
let activeImages = []; // Array to track currently filtered/visible images

// ==================== BONUS: FILTER FUNCTIONALITY ====================
filterButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        // Change active button style
        document.querySelector('.filter-btn.active').classList.remove('active');
        e.target.classList.add('active');

        const filterValue = e.target.getAttribute('data-target');

        imageBoxes.forEach(box => {
            if (filterValue === 'all' || box.getAttribute('data-category') === filterValue) {
                box.classList.remove('hide');
            } else {
                box.classList.add('hide');
            }
        });
        updateActiveImages();
    });
});

// Update the list of active visible images for navigation mapping
function updateActiveImages() {
    activeImages = Array.from(imageBoxes).filter(box => !box.classList.contains('hide'));
}
updateActiveImages(); // Run once initially

// ==================== LIGHTBOX SYSTEM ====================

// Open Lightbox on image click
imageBoxes.forEach(box => {
    box.addEventListener('click', () => {
        updateActiveImages(); // Refresh just in case
        currentIndex = activeImages.indexOf(box);
        showImage(activeImages[currentIndex]);
        lightbox.classList.add('active');
    });
});

// Show image inside Lightbox
function showImage(boxElement) {
    const imgSrc = boxElement.querySelector('img').src;
    lightboxImg.src = imgSrc;
}

// Close Lightbox
closeBtn.addEventListener('click', () => {
    lightbox.classList.remove('active');
});

// Navigate to Next Image
nextBtn.addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % activeImages.length;
    showImage(activeImages[currentIndex]);
});

// Navigate to Previous Image
prevBtn.addEventListener('click', () => {
    currentIndex = (currentIndex - 1 + activeImages.length) % activeImages.length;
    showImage(activeImages[currentIndex]);
});

// Close when clicking outside the image container
lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
        lightbox.classList.remove('active');
    }
});