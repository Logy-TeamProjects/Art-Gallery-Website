let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

const favoritesContainer = document.getElementById("favorites-container");
const emptyMessage = document.getElementById("empty-favorites");

function displayFavorites() {
    favoritesContainer.innerHTML = "";

    if (favorites.length === 0) {
        emptyMessage.style.display = "block";
        return;
    }

    emptyMessage.style.display = "none";

    favorites.forEach(function (artwork) {
        const artworkCard = document.createElement("div");

        artworkCard.classList.add("artwork-card");

        artworkCard.innerHTML = `
            <img src="${artwork.image}" alt="${artwork.title}">
                <h3>${artwork.title}</h3>
                <p>${artwork.artist}</p>
                <button class="remove-favorite-btn" data-id="${artwork.id}">
                    Remove from Favorites
                </button>
                            `;

                favoritesContainer.appendChild(artworkCard);
    });
}

displayFavorites();
favoritesContainer.addEventListener("click", function (event) {
    if (event.target.classList.contains("remove-favorite-btn")) {
        const artworkId = event.target.dataset.id;

        favorites = favorites.filter(function (artwork) {
            return String(artwork.id) !== artworkId;
        });

        localStorage.setItem("favorites", JSON.stringify(favorites));

        displayFavorites();
    }
});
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
const artworks = [
    {
        id: 1,
        title: "Starry Night",
        artist: "Vincent van Gogh",
        image: "images/starry-night.jpg"
    },
    {
        id: 2,
        title: "Mona Lisa",
        artist: "Leonardo da Vinci",
        image: "images/mona-lisa.jpg"
    },
    {
        id: 3,
        title: "The Weeping Woman",
        artist: "Pablo Picasso",
        image: "images/TheWeepingWoman.jpg"
    }
];
const randomArtworkButton = document.getElementById("random-artwork-btn");
const randomArtworkContainer = document.getElementById("random-artwork-container");

randomArtworkButton.addEventListener("click", function () {
    const randomIndex = Math.floor(Math.random() * artworks.length);

    const randomArtwork = artworks[randomIndex];

    randomArtworkContainer.innerHTML =`
        <div class="artwork-card random-artwork">
            <img src="${randomArtwork.image}" alt="${randomArtwork.title}">
                <h3>${randomArtwork.title}</h3>
                <p>${randomArtwork.artist}</p>
        </div>
                    `;
});