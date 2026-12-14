// بيانات اللوحات متطابقة مع فولدر IMAGES وأسماء الصور
const artworksData = [
  {
    id: 1,
    title: "The Starry Night",
    artist: "Vincent van Gogh",
    style: "Post-Impressionism",
    year: "1889",
    medium: "Oil on canvas",
    image: "images/Starry Night.jpeg",
    summary: "Swirling night sky over Saint-Rémy-de-Provence painted in 1889."
  },
  {
    id: 2,
    title: "The Persistence of Memory",
    artist: "Salvador Dalí",
    style: "Surrealism",
    year: "1931",
    medium: "Oil on canvas",
    image: "images/The Persistence of memory.jpeg",
    summary: "Iconic melting pocket watches in a dreamlike Catalan landscape."
  },
  {
    id: 3,
    title: "Mona Lisa",
    artist: "Leonardo da Vinci",
    style: "Renaissance",
    year: "1503",
    medium: "Oil on poplar panel",
    image: "images/Mona Lisa.jpeg",
    summary: "World-famous Renaissance portrait known for her enigmatic expression."
  },
  {
    id: 4,
    title: "Water Lilies",
    artist: "Claude Monet",
    style: "Impressionism",
    year: "1906",
    medium: "Oil on canvas",
    image: "images/Water Lilies.jpeg",
    summary: "Serene reflections of light and floating lilies in Monet's Giverny garden."
  },
  {
    id: 5,
    title: "Sunflowers",
    artist: "Vincent van Gogh",
    style: "Post-Impressionism",
    year: "1888",
    medium: "Oil on canvas",
    image: "images/Sunflowers.jpeg",
    summary: "Vibrant still life celebrating warm yellow tones and expressive brushwork."
  },
  {
    id: 6,
    title: "Impression, Sunrise",
    artist: "Claude Monet",
    style: "Impressionism",
    year: "1872",
    medium: "Oil on canvas",
    image: "images/Impression Sunrise.jpeg",
    summary: "Atmospheric harbor scene in Le Havre that gave Impressionism its name."
  }
];

const FAVORITES_STORAGE_KEY = "favorites";

// متغير لتتبع الفلتر النشط حالياً
let currentFilter = {
  type: "style",
  value: "all"
};

// جلب عناصر الصفحة
const galleryGrid = document.querySelector(".gallery-grid");
const searchInput = document.getElementById("artwork-search");
const filterButtons = document.querySelectorAll(".filter-btn");

// قراءة المفضلة من localStorage
function getFavorites() {
  try {
    const saved = JSON.parse(localStorage.getItem(FAVORITES_STORAGE_KEY));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

// حفظ المفضلة في localStorage
function saveFavorites(ids) {
  localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(ids));
}

// هل اللوحة دي في المفضلة؟
function isFavorite(id) {
  return getFavorites().some((item) => Number(item.id) === Number(id));
}

// تبديل حالة المفضلة للوحة معينة (بيخزن object كامل زي ما صفحة Favorites متوقعة)
function toggleFavorite(artwork) {
  let favorites = getFavorites();

  if (isFavorite(artwork.id)) {
    favorites = favorites.filter((item) => Number(item.id) !== Number(artwork.id));
  } else {
    favorites.push({
      id: artwork.id,
      title: artwork.title,
      artist: artwork.artist,
      image: artwork.image
    });
  }

  saveFavorites(favorites);
  return isFavorite(artwork.id);
}

// دالة عرض الكروت داخل الشبكة
function renderArtworks(artworksList) {
  galleryGrid.innerHTML = "";

  if (artworksList.length === 0) {
    galleryGrid.innerHTML = `
      <p style="grid-column: 1 / -1; text-align: center; padding: 2rem; opacity: 0.75;">
        No artworks match your search or filter.
      </p>
    `;
    return;
  }

  artworksList.forEach((artwork) => {
    const isFav = isFavorite(artwork.id);
    const card = document.createElement("article");
    card.className = "artwork-card";
    card.dataset.id = artwork.id;

    card.innerHTML = `
      <button
        type="button"
        class="favorite-btn ${isFav ? "active" : ""}"
        aria-label="Add ${artwork.title} to favorites"
        title="${isFav ? "Remove from favorites" : "Add to favorites"}"
      >
        ${isFav ? "♥" : "♡"}
      </button>
      <img 
        src="${artwork.image}" 
        alt="${artwork.title}" 
        class="artwork-image"
        onerror="this.onerror=null; this.style.background='#E8DDD0'; this.alt='${artwork.title}';"
      />
      <div class="artwork-overlay">
        <h3 class="artwork-title">${artwork.title}</h3>
        <p class="artist-name">${artwork.artist}</p>
        <p class="artwork-info">${artwork.year} • ${artwork.style}<br>${artwork.summary}</p>
      </div>
    `;

    // الضغط على زرار المفضلة فقط
    const favBtn = card.querySelector(".favorite-btn");
    favBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const updatedFav = toggleFavorite(artwork);
      favBtn.classList.toggle("active", updatedFav);
      favBtn.textContent = updatedFav ? "♥" : "♡";
      favBtn.title = updatedFav ? "Remove from favorites" : "Add to favorites";
    });

    // الضغط على الكارت لعرض التفاصيل (Person 3)
    card.addEventListener("click", () => {
      if (typeof openArtworkModal === "function") {
        openArtworkModal(artwork.id);
      } else {
        console.log("Selected artwork ID:", artwork.id);
      }
    });

    galleryGrid.appendChild(card);
  });
}

// توحيد النص للبحث: حروف صغيرة + إزالة التشكيل (Dalí = dali)
function normalizeText(text) {
  return String(text)
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

// دالة تطبيق البحث والفلترة معاً
function filterAndSearchArtworks() {
  const searchTerm = normalizeText(searchInput.value.trim());

  const filtered = artworksData.filter((artwork) => {
    let matchesFilter = true;
    if (currentFilter.value !== "all") {
      if (currentFilter.type === "style") {
        matchesFilter = artwork.style === currentFilter.value;
      } else if (currentFilter.type === "artist") {
        matchesFilter = artwork.artist === currentFilter.value;
      }
    }

    const matchesSearch =
      searchTerm === "" ||
      normalizeText(artwork.title).includes(searchTerm) ||
      normalizeText(artwork.artist).includes(searchTerm) ||
      normalizeText(artwork.style).includes(searchTerm);

    return matchesFilter && matchesSearch;
  });

  renderArtworks(filtered);
}

// تفعيل البحث أثناء الكتابة
searchInput.addEventListener("input", filterAndSearchArtworks);

// تفعيل أزرار الفلترة
filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    currentFilter.type = btn.dataset.filterType;
    currentFilter.value = btn.dataset.value;

    filterAndSearchArtworks();
  });
});

// تشغيل العرض المبدئي عند فتح الصفحة
renderArtworks(artworksData);

// ===== Dark Mode =====
const themeToggle = document.getElementById("theme-toggle");

if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark-mode");
}

if (themeToggle) {
    if (document.body.classList.contains("dark-mode")) {
        themeToggle.textContent = "Switch to Light Mode";
    }

    themeToggle.addEventListener("click", function () {
        document.body.classList.toggle("dark-mode");

        if (document.body.classList.contains("dark-mode")) {
            themeToggle.textContent = "Switch to Light Mode";
            localStorage.setItem("theme", "dark");
        } else {
            themeToggle.textContent = "Switch to Dark Mode";
            localStorage.setItem("theme", "light");
        }
    });
}