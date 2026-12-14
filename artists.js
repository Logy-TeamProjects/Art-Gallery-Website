
// ===================================
// 1. SELECT HTML ELEMENTS
// ===================================

const searchInput = document.getElementById("artist-search");

const artistsContainer = document.getElementById("artists-container");

const profileModal = document.getElementById("artist-profile");

const noResults = document.getElementById("no-results");


// ===================================
// 2. SEARCH ARTISTS
// ===================================

function searchArtists() {

    const searchValue = searchInput.value.toLowerCase().trim();

    const artistCards = document.querySelectorAll(".artist-card");

    let found = 0;

    artistCards.forEach(function(card) {

        const artistName = card.querySelector(".artist-name")
            .textContent.toLowerCase();

        const artistStyle = card.querySelector(".artist-style")
            .textContent.toLowerCase();

        if (
            artistName.includes(searchValue) ||
            artistStyle.includes(searchValue)
        ) {

            card.style.display = "";
            found++;

        } else {

            card.style.display = "none";

        }

    });

    // Show or hide no results message

    if (found === 0) {

        noResults.style.display = "block";

    } else {

        noResults.style.display = "none";

    }

}


// ===================================
// 3. OPEN ARTIST PROFILE
// ===================================

function showArtistProfile(profileId) {

    // Hide all artist profiles

    const profiles = document.querySelectorAll(
        ".artist-profile-content"
    );

    profiles.forEach(function(profile) {

        profile.classList.remove("active");

    });


    // Get selected artist profile

    const selectedProfile = document.getElementById(profileId);

    if (!selectedProfile) {
        return;
    }


    // Show selected profile

    selectedProfile.classList.add("active");

    profileModal.classList.add("active");

    // Prevent background scrolling

    document.body.style.overflow = "hidden";

}


// ===================================
// 4. CLOSE ARTIST PROFILE
// ===================================

function closeArtistProfile() {

    profileModal.classList.remove("active");

    document.body.style.overflow = "auto";

    const profiles = document.querySelectorAll(
        ".artist-profile-content"
    );

    profiles.forEach(function(profile) {

        profile.classList.remove("active");

    });

}


// ===================================
// 5. CLOSE WHEN CLICKING OUTSIDE
// ===================================

profileModal.addEventListener("click", function(event) {

    if (event.target === profileModal) {

        closeArtistProfile();

    }

});


// ===================================
// 6. CLOSE USING ESCAPE KEY
// ===================================

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {

        closeArtistProfile();

    }

});


// ===================================
// 7. INITIAL SETTINGS
// ===================================

noResults.style.display = "none";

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
