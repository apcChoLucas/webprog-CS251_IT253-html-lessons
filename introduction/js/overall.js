// Music Player
const trackTitle = "Background Music";

const bgAudio = document.getElementById("bgAudio");
const musicWidget = document.querySelector(".music-widget");
const musicToggleBtn = document.getElementById("musicToggleBtn");
const musicTrackTitle = document.getElementById("musicTrackTitle");

let isPlaying = false;
musicTrackTitle.textContent = `Paused: ${trackTitle}`;

musicToggleBtn.addEventListener("click", () => {
  if (isPlaying) {
    bgAudio.pause();
    isPlaying = false;
    musicToggleBtn.innerHTML = "&#9654;";
    musicWidget.classList.remove("playing");
    musicTrackTitle.textContent = `Paused: ${trackTitle}`;
  } else {
    bgAudio.play().then(() => {
      isPlaying = true;
      musicToggleBtn.innerHTML = "&#10074;&#10074;";
      musicWidget.classList.add("playing");
      musicTrackTitle.textContent = `Playing: ${trackTitle}`;
    }).catch(() => {
      musicTrackTitle.textContent = "Audio file not found";
    });
  }
});

// Education and Courses Portion
const educationData = [
  {
    level: "College",
    img: "./images/APC.jpeg",
    alt: "APC Logo",
    title: "BS Information Technology",
    years: "2025 – Present",
    line1: "Pursuing a Bachelor of Science in Information Technology.",
    line2: "Currently in 2nd year level."
  },
  {
    level: "High School (JHS – SHS)",
    img: "./images/CMSHS.jpg",
    alt: "CMSHS Logo",
    title: "City of Mandaluyong Science High School",
    years: "2019 – 2025",
    line1: "Graduated With High Honors",
    line2: "Various achievements in Mathematics, Science, and Research."
  }
];

let currentEduIndex = 0;

const eduLevel = document.getElementById("eduLevel");
const eduImg = document.getElementById("eduImg");
const eduTitle = document.getElementById("eduTitle");
const eduYears = document.getElementById("eduYears");
const eduLine1 = document.getElementById("eduLine1");
const eduLine2 = document.getElementById("eduLine2");
const eduCounter = document.getElementById("eduCounter");
const eduPrevBtn = document.getElementById("eduPrevBtn");
const eduNextBtn = document.getElementById("eduNextBtn");

function updateEducation() {
  const item = educationData[currentEduIndex];
  eduLevel.textContent = item.level;
  eduImg.src = item.img;
  eduImg.alt = item.alt;
  eduTitle.textContent = item.title;
  eduYears.textContent = item.years;
  eduLine1.textContent = item.line1;
  eduLine2.textContent = item.line2;
  eduCounter.textContent = `${currentEduIndex + 1}/${educationData.length}`;
}

eduPrevBtn.addEventListener("click", () => {
  currentEduIndex = (currentEduIndex - 1 + educationData.length) % educationData.length;
  updateEducation();
});

eduNextBtn.addEventListener("click", () => {
  currentEduIndex = (currentEduIndex + 1) % educationData.length;
  updateEducation();
});

// Hobbies and Interests Portion
const galleryData = {
  Games: [
    { src: "./images/CODM1.jpg", caption: "Former Call of Duty: Mobile MP (SND) and BR (Solo) Player" },
    { src: "./images/PUBG1.jpg", caption: "Former PUBG Mobile Amateur Scrimmages Clan Player" },
    { src: "./images/SM1.jpg", caption: "Former Sausage Man Amateur Scrimmages Clan Player" },
    { src: "./images/PU1.jpg", caption: "Pokémon Unite" },
    { src: "./images/ML1.jpg", caption: "Mobile Legends: Bang Bang Early Season Mythical Immortal" },
    { src: "./images/PTCG.jpg", caption: "Pokémon TCG Collection" },
    { src: "./images/HSR1.jpg", caption: "Honkai: Star Rail Divergent Universe Highest Rank" },
    { src: "./images/HSR2.jpg", caption: "Honkai: Star Rail Currency Wars Highest Rank" },
    { src: "./images/MLA1.jpg", caption: "Former Mobile Legends: Adventure Server Leaderboards Player" }
  ],
  Tinker: [
    { src: "./images/2ds.jpg", caption: "Nintendo 2DS Hardware Tinkering" },
    { src: "./images/Calc.jpg", caption: "Casio Classwiz Tinkering" },
    { src: "./images/Dell.jpg", caption: "Old Dell Laptop Tinkering" },
    { src: "./images/Lenovo.jpg", caption: "Lenovo Legion Tinkering" },
    { src: "./images/MDell.jpg", caption: "My Dell Laptop Tinkering" },
    { src: "./images/MLenovo.jpg", caption: "My Lenovo Laptop Tinkering" }
  ],
  Likes: [
    { src: "./images/Table.jpg", caption: "Organizing and Inventory Keeping" },
    { src: "./images/Anime.jpeg", caption: "Anime (Currently shown: One Punch Man)" },
    { src: "./images/Manga.jpg", caption: "Manga (Currently shown: Death Note)" },
    { src: "./images/Visual Novels.jpg", caption: "Visual Novels (Currently shown: White Album 2)" },
    { src: "./images/Games.jpg", caption: "Games (Currently shown: Tekken 8)" },
    { src: "./images/Music.jpg", caption: "Music (Currently shown: Kazusa Touma WA2 Soundtrack)" }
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

prevBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  const items = galleryData[currentCategory];
  currentIndex = (currentIndex - 1 + items.length) % items.length;
  updateGallery();
});

nextBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  const items = galleryData[currentCategory];
  currentIndex = (currentIndex + 1) % items.length;
  updateGallery();
});

// Image Lightbox
const lightboxModal = document.getElementById("lightboxModal");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxCaption = document.getElementById("lightboxCaption");
const lightboxClose = document.getElementById("lightboxClose");

function openLightbox(src, caption) {
  lightboxImg.src = src;
  lightboxCaption.textContent = caption;
  lightboxModal.classList.add("open");
}

function closeLightbox() {
  lightboxModal.classList.remove("open");
}

document.querySelector(".carousel-frame").addEventListener("click", () => {
  const currentItem = galleryData[currentCategory][currentIndex];
  openLightbox(currentItem.src, currentItem.caption);
});

eduImg.addEventListener("click", () => {
  const currentEdu = educationData[currentEduIndex];
  openLightbox(currentEdu.img, `${currentEdu.title} (${currentEdu.years})`);
});

lightboxClose.addEventListener("click", closeLightbox);

lightboxModal.addEventListener("click", (e) => {
  if (e.target !== lightboxImg) {
    closeLightbox();
  }
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeLightbox();
});

// Initialize
updateEducation();
updateGallery();