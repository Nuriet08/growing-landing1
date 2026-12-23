let reviews = [];
let currentIndex = 0;

const reviewText = document.querySelector("#review-text");
const reviewAuthor = document.querySelector("#review-author");
const reviewStars = document.querySelector(".review-stars");
const reviewCounter = document.querySelector("#review-counter");
const reviewAvatar = document.querySelector(".review-avatar");
const prevReviewBtn = document.querySelector("#prev-review");
const nextReviewBtn = document.querySelector("#next-review");

function renderSlide() {                                           
    const review = reviews[currentIndex];
    reviewText.textContent = review.text;
    reviewAuthor.textContent = review.author;
    reviewAvatar.textContent = review.initials;
    reviewStars.textContent = "★".repeat(review.rating) + "☆".repeat(5 - review.rating);
    reviewStars.setAttribute("aria-label", "Оценка: " + review.rating + " из 5");
    reviewCounter.textContent =
        String(currentIndex + 1).padStart(2, "0") + " / " + String(reviews.length).padStart(2, "0");
}

function nextSlide() {                                           
    currentIndex = (currentIndex + 1) % reviews.length;            
    renderSlide();
}

function prevSlide() {                                             
    currentIndex = (currentIndex - 1 + reviews.length) % reviews.length;   
    renderSlide();
}

nextReviewBtn.addEventListener("click", nextSlide);           
prevReviewBtn.addEventListener("click", prevSlide);

// Лаба 14, задания 9–10: автоматическая смена отзывов каждые 5 секунд
const SLIDE_DELAY = 5000;
const reviewsSlider = document.querySelector(".reviews-slider");
let intervalId = null;                                            // ID таймера; null — таймер не запущен

function startSlider() {
    if (intervalId !== null) return;                              // защита от второго интервала
    if (reviews.length === 0) return;
    intervalId = setInterval(nextSlide, SLIDE_DELAY);             // передаём функцию, а не nextSlide()
}

function stopSlider() {
    clearInterval(intervalId);
    intervalId = null;                                            // clearInterval сам переменную не сбрасывает
}

reviewsSlider.addEventListener("mouseenter", stopSlider);         // курсор над отзывами — пауза
reviewsSlider.addEventListener("mouseleave", startSlider);        // курсор ушёл — продолжаем
reviewsSlider.addEventListener("focusin", stopSlider);            // то же для управления с клавиатуры
reviewsSlider.addEventListener("focusout", startSlider);

export { stopSlider };

export function setReviews(list) {
    stopSlider();
    reviews = list;
    currentIndex = 0;
    if (reviews.length === 0) return;
    renderSlide();
    startSlider();
}
