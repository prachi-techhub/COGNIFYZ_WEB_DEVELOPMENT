
// IMAGE GALLERY DATA

const images = [
    {
        src: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=1200",
        title: "Mountain Escape"
    },
    {
        src: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1200",
        title: "Beautiful Nature"
    },
    {
        src: "https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=1200",
        title: "Ocean Waves"
    },
    {
        src: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=1200",
        title: "Golden Sunrise"
    },
    {
        src: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1200",
        title: "Forest Beauty"
    },
    {
        src: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1200",
        title: "Mountain Peaks"
    }
];

// SELECT ELEMENTS

const mainImage = document.getElementById("mainImage");
const imageTitle = document.getElementById("imageTitle");
const imageCounter = document.getElementById("imageCounter");

const thumbnails = document.querySelectorAll(".thumbnail");

const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

const playBtn = document.getElementById("playBtn");
const pauseBtn = document.getElementById("pauseBtn");

// CURRENT IMAGE

let currentIndex = 0;
let slideshowInterval = null;

// DISPLAY IMAGE

function showImage(index) {

    currentIndex = (index + images.length) % images.length;

    mainImage.src = images[currentIndex].src;

    mainImage.alt = images[currentIndex].title;

    imageTitle.textContent = images[currentIndex].title;

    imageCounter.textContent =
        (currentIndex + 1) + " / " + images.length;

    thumbnails.forEach(function(thumbnail, i) {

        thumbnail.classList.toggle(
            "active",
            i === currentIndex
        );

    });

}

// NEXT IMAGE

nextBtn.addEventListener("click", function() {

    showImage(currentIndex + 1);

});

// PREVIOUS IMAGE

prevBtn.addEventListener("click", function() {

    showImage(currentIndex - 1);

});

// CLICKABLE THUMBNAILS

thumbnails.forEach(function(thumbnail) {

    thumbnail.addEventListener("click", function() {

        const index = Number(thumbnail.dataset.index);

        showImage(index);

    });

});

// START AUTOMATIC SLIDESHOW

playBtn.addEventListener("click", function() {

    if (slideshowInterval !== null) {
        return;
    }

    slideshowInterval = setInterval(function() {

        showImage(currentIndex + 1);

    }, 3000);

});

// PAUSE SLIDESHOW

pauseBtn.addEventListener("click", function() {

    clearInterval(slideshowInterval);

    slideshowInterval = null;

});

// INITIAL IMAGE

showImage(0);