const galleryData = {
  Games: [
    { src: "./images/CODM1.jpg", caption: "Call of Duty: Mobile" },
    { src: "./images/PUBG1.jpg", caption: "PUBG Mobile" },
    { src: "./images/SM1.jpg", caption: "Sausage Man" },
    { src: "./images/PU1.jpg", caption: "Pokémon Unite" },
    { src: "./images/ML1.jpg", caption: "Mobile Legends: Bang Bang" }
  ],
  Tinker: [
    { src: "./images/2ds.jpg", caption: "Nintendo 2DS Hardware Modding" },
    { src: "./images/Calc.jpg", caption: "Scientific Calculator Tinkering" },
    { src: "./images/Dell.jpg", caption: "Dell Laptop Setup" },
    { src: "./images/Lenovo.jpg", caption: "Lenovo Hardware Maintenance" },
    { src: "./images/MDell.jpg", caption: "Dell Internals & Upgrades" },
    { src: "./images/MLenovo.jpg", caption: "Lenovo System Tinkering" }
  ],
  Likes: [
    { src: "./images/PTCG.jpg", caption: "Pokémon TCG Collection" },
    { src: "./images/HSR1.jpg", caption: "Honkai: Star Rail" },
    { src: "./images/HSR2.jpg", caption: "Honkai: Star Rail Exploration" },
    { src: "./images/MLA1.jpg", caption: "Mobile Legends: Adventure" }
  ]
};

let currentCategory = "Games";
let currentIndex = 0;

const carouselImage = document.getElementById("carouselImage");
const imageCaption = document.getElementById("imageCaption");
const showingCategory = document.getElementById("showingCategory");
const imageCounter = document.getElementById("imageCounter");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const navPills = document.querySelectorAll(".nav-pill");

function updateGallery() {
  const items = galleryData[currentCategory];
  const currentItem = items[currentIndex];

  carouselImage.src = currentItem.src;
  carouselImage.alt = currentItem.caption;
  imageCaption.textContent = currentItem.caption;
  showingCategory.textContent = currentCategory;
  imageCounter.textContent = `${currentIndex + 1}/${items.length}`;
}

navPills.forEach((pill) => {
  pill.addEventListener("click", () => {
    navPills.forEach((btn) => btn.classList.remove("active"));
    pill.classList.add("active");

    currentCategory = pill.dataset.category;
    currentIndex = 0;
    updateGallery();
  });
});

prevBtn.addEventListener("click", () => {
  const items = galleryData[currentCategory];
  currentIndex = (currentIndex - 1 + items.length) % items.length;
  updateGallery();
});

nextBtn.addEventListener("click", () => {
  const items = galleryData[currentCategory];
  currentIndex = (currentIndex + 1) % items.length;
  updateGallery();
});

// Initialize gallery on load
updateGallery();