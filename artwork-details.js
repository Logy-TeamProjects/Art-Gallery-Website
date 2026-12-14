
/* =====================================
   ARTELIER - ARTWORK DETAILS
===================================== */


/* 1. Artwork Data */

const artworks = [
    {
        id: 1,
        title: "The Starry Night",
        artist: "Vincent van Gogh",
        year: "1889",
        history: "Painted during Van Gogh's stay at Saint-Rémy-de-Provence. The painting shows a dramatic night sky with swirling stars above a quiet village.",
        style: "Post-Impressionism",
        materials: "Oil on canvas",
        location: "Museum of Modern Art, New York",
        image: "images/Starry Night.jpeg"
    },
    {
        id: 2,
        title: "The Persistence of Memory",
        artist: "Salvador Dalí",
        year: "1931",
        history: "One of the most famous Surrealist works. The melting pocket watches sit in a dreamlike landscape and suggest the fluid, unreliable nature of time.",
        style: "Surrealism",
        materials: "Oil on canvas",
        location: "Museum of Modern Art, New York",
        image: "images/The Persistence of memory.jpeg"
    },
    {
        id: 3,
        title: "Mona Lisa",
        artist: "Leonardo da Vinci",
        year: "1503–1519",
        history: "A famous Renaissance portrait painted by Leonardo da Vinci. It is known for the mysterious smile of the woman and is considered one of the most celebrated paintings in art history.",
        style: "Renaissance",
        materials: "Oil on poplar wood",
        location: "Louvre Museum, Paris",
        image: "images/Mona Lisa.jpeg"
    },
    {
        id: 4,
        title: "Water Lilies",
        artist: "Claude Monet",
        year: "1906",
        history: "Part of Monet's famous Water Lilies series, inspired by the water garden at his home in Giverny. The painting captures reflections, light and the beauty of nature.",
        style: "Impressionism",
        materials: "Oil on canvas",
        location: "Art Institute of Chicago",
        image: "images/water-lilies.jpg"
    },
    {
        id: 5,
        title: "Sunflowers",
        artist: "Vincent van Gogh",
        year: "1888",
        history: "A still life painted in Arles to decorate the room of his friend Paul Gauguin. It is known for its warm yellow tones and thick, expressive brushwork.",
        style: "Post-Impressionism",
        materials: "Oil on canvas",
        location: "National Gallery, London",
        image: "images/Sunflowers.jpeg"
    },
    {
        id: 6,
        title: "Impression, Sunrise",
        artist: "Claude Monet",
        year: "1872",
        history: "A harbor scene of Le Havre at dawn. The painting gave the Impressionist movement its name after critics mocked its loose, sketch-like style.",
        style: "Impressionism",
        materials: "Oil on canvas",
        location: "Musée Marmottan Monet, Paris",
        image: "images/Impression Sunrise.jpeg"
    }
];


/* 2. Select HTML Elements */

const artworkModal = document.getElementById("artwork-modal");

const closeModalBtn = document.getElementById("close-modal");

const artworkImage = document.getElementById("detail-image");

const artworkTitle = document.getElementById("detail-title");

const artworkArtist = document.getElementById("detail-artist");

const artworkYear = document.getElementById("detail-year");

const artworkHistory = document.getElementById("detail-history");

const artworkStyle = document.getElementById("detail-style");

const artworkMaterials = document.getElementById("detail-materials");

const artworkLocation = document.getElementById("detail-location");

const previousBtn = document.getElementById("prev-artwork");

const nextBtn = document.getElementById("next-artwork");



/* 3. Current Artwork Index */

let currentArtworkIndex = 0;



/* 4. Display Artwork Information */

function showArtwork(index) {

    const artwork = artworks[index];

    artworkImage.src = artwork.image;

    artworkImage.alt = artwork.title;

    artworkTitle.textContent = artwork.title;

    artworkArtist.textContent = artwork.artist;

    artworkYear.textContent = artwork.year;

    artworkHistory.textContent = artwork.history;

    artworkStyle.textContent = artwork.style;

    artworkMaterials.textContent = artwork.materials;

    artworkLocation.textContent = artwork.location;

}



/* 5. Open Artwork Details */

function openArtworkDetails(index) {

    if (index < 0 || index >= artworks.length) {
        return;
    }

    currentArtworkIndex = index;

    showArtwork(currentArtworkIndex);

    artworkModal.hidden = false;

    document.body.style.overflow = "hidden";

}



/* 6. Close Artwork Details */

function closeArtworkDetails() {

    artworkModal.hidden = true;

    document.body.style.overflow = "";

}



/* 7. Next Artwork */

function nextArtwork() {

    currentArtworkIndex++;

    if (currentArtworkIndex >= artworks.length) {

        currentArtworkIndex = 0;

    }

    showArtwork(currentArtworkIndex);

}



/* 8. Previous Artwork */

function previousArtwork() {

    currentArtworkIndex--;

    if (currentArtworkIndex < 0) {

        currentArtworkIndex = artworks.length - 1;

    }

    showArtwork(currentArtworkIndex);

}



/* 9. Button Events */

closeModalBtn.addEventListener("click", closeArtworkDetails);

nextBtn.addEventListener("click", nextArtwork);

previousBtn.addEventListener("click", previousArtwork);



/* 10. Close When Clicking Outside Modal */

artworkModal.addEventListener("click", function (event) {

    if (event.target === artworkModal) {

        closeArtworkDetails();

    }

});



/* 11. Close With Escape Key */

document.addEventListener("keydown", function (event) {

    if (event.key === "Escape" && !artworkModal.hidden) {

        closeArtworkDetails();

    }

});




/* 12. Make Function Available To Other Files */

window.openArtworkDetails = openArtworkDetails;

window.openArtworkModal = function (id) {
  const index = artworks.findIndex((a) => Number(a.id) === Number(id));
  if (index !== -1) openArtworkDetails(index);
};

