function addToFavorites(artwork) {
    let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

    const isAlreadyFavorite = favorites.some(function (item) {
        return String(item.id) === String(artwork.id);
    });

    if (isAlreadyFavorite) {
        return false;
    }

    const favoriteArtwork = {
        id: artwork.id,
        title: artwork.title,
        artist: artwork.artist,
        image: artwork.image
    };

    favorites.push(favoriteArtwork);

    localStorage.setItem("favorites", JSON.stringify(favorites));

    return true;
}

function createFavoriteButton(artwork) {
    const button = document.createElement("button");

    button.type = "button";
    button.className = "favorite-btn";

    function updateButton() {
        const favorites = JSON.parse(localStorage.getItem("favorites")) || [];

        const isFavorite = favorites.some(function (item) {
            return String(item.id) === String(artwork.id);
        });

        button.textContent = isFavorite
            ? "Added to Favorites"
            : "Add to Favorites";

        button.disabled = isFavorite;
    }

    button.addEventListener("click", function () {
        addToFavorites(artwork);
        updateButton();
    });

    updateButton();

    return button;
}