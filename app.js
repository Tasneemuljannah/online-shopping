document.addEventListener('DOMContentLoaded', () => {
    // Select the titles
    const englishTitle = document.querySelector('.english-title');
    const urduTitle = document.querySelector('.urdu-title');

    // Add animation classes after a small delay for better visual effect
    setTimeout(() => {
        englishTitle.classList.add('animate-left');
    }, 100);

    setTimeout(() => {
        urduTitle.classList.add('animate-right');
    }, 400); // Slight delay after English title
    
    // Smooth hover effect on product cards
    const cards = document.querySelectorAll('.card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            // Add any custom mouse enter logic here
        });
        card.addEventListener('mouseleave', () => {
            // Add any custom mouse leave logic here
        });
    });
});
