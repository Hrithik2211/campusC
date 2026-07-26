/*==================================================
        CAMPUS CONNECT DASHBOARD
==================================================*/


/*==================================================
                DOM ELEMENTS
==================================================*/

const searchInput = document.getElementById("searchInput");
const heroSection = document.querySelector(".hero");
const profileBtn = document.querySelector(".profile");

const eventsSection = document.getElementById("events");
const eventCards = document.querySelectorAll(".post");

const favoriteContainer =
    document.getElementById("favoriteContainer");

const navLinks =
    document.querySelectorAll(".navbar a");


/*==================================================
                AUTHENTICATION
==================================================*/

const loggedInUser =
    JSON.parse(localStorage.getItem("loggedInUser"));

if (!loggedInUser) {

    alert("Please login first.");

    window.location.href = "index.html";

}


/*==================================================
            CREATE GREETING MESSAGE
==================================================*/

function getGreeting() {

    const hour = new Date().getHours();

    if (hour < 12) {

        return "Good Morning ☀️";

    }

    if (hour < 18) {

        return "Good Afternoon 🌤️";

    }

    return "Good Evening 🌙";

}


/*==================================================
        SHOW USER NAME & GREETING
==================================================*/

function displayWelcomeMessage() {

    if (!heroSection) return;

    const greeting = document.createElement("p");

    greeting.className = "greeting";

    greeting.textContent = getGreeting();

    heroSection.prepend(greeting);

    const username = document.createElement("h3");

    username.className = "welcome-user";

    username.textContent =
        `Welcome, ${loggedInUser.fullname} 👋`;

    heroSection.prepend(username);

}

displayWelcomeMessage();


/*==================================================
                    LOGOUT
==================================================*/

function logout() {

    localStorage.removeItem("loggedInUser");

    window.location.href = "index.html";

}

if (profileBtn) {

    profileBtn.addEventListener("click", function (e) {

        e.preventDefault();

        const confirmLogout =
            confirm("Are you sure you want to logout?");

        if (confirmLogout) {

            logout();

        }

    });

}


/*==================================================
            EVENT COUNTER
==================================================*/

const eventCounter = document.createElement("p");

eventCounter.className = "event-counter";

const postsContainer =
    document.querySelector(".posts");

if (eventsSection && postsContainer) {

    eventsSection.insertBefore(
        eventCounter,
        postsContainer
    );

}


/*==================================================
            NO RESULT MESSAGE
==================================================*/

const noResultMessage =
    document.createElement("p");

noResultMessage.className = "no-result";

noResultMessage.textContent =
    "😔 No events found.";

noResultMessage.style.display = "none";

if (eventsSection) {

    eventsSection.appendChild(noResultMessage);

}


/*==================================================
        UPDATE EVENT COUNTER
==================================================*/

function updateEventCounter() {

    const visibleCards = [...eventCards].filter(function (card) {

        return card.style.display !== "none";

    });

    eventCounter.textContent =
        `Showing ${visibleCards.length} Event(s)`;

}

updateEventCounter();
/*==================================================
                LIVE SEARCH
==================================================*/

function filterEvents(searchValue) {

    let visibleCount = 0;

    eventCards.forEach(function (card) {

        const title =
            card.querySelector("h3").textContent.toLowerCase();

        const keywords =
            (card.dataset.search || "").toLowerCase();

        const match =
            title.includes(searchValue) ||
            keywords.includes(searchValue);

        if (match) {

            card.classList.remove("hidden");
            visibleCount++;

        } else {

            card.classList.add("hidden");

        }

    });

    eventCounter.textContent =
        `Showing ${visibleCount} Event(s)`;

    noResultMessage.style.display =
        visibleCount === 0 ? "block" : "none";

}


if (searchInput) {

    searchInput.addEventListener("input", function () {

        const searchValue =
            this.value.trim().toLowerCase();

        filterEvents(searchValue);

    });

}


/*==================================================
            SMOOTH SCROLL
==================================================*/

const exploreButton =
    document.querySelector(".hero .btn");

if (exploreButton) {

    exploreButton.addEventListener("click", function (e) {

        e.preventDefault();

        eventsSection.scrollIntoView({

            behavior: "smooth"

        });

    });

}


/*==================================================
            ACTIVE NAVBAR
==================================================*/

navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.forEach(function (item) {

            item.classList.remove("active");

        });

        this.classList.add("active");

    });

});


/*==================================================
            HELPER FUNCTIONS
==================================================*/

function showElement(element) {

    if (element) {

        element.classList.remove("hidden");

    }

}


function hideElement(element) {

    if (element) {

        element.classList.add("hidden");

    }

}


function isFavorite(title) {

    return favorites.some(function (event) {

        return event.title === title;

    });

}


/*==================================================
        FAVORITES STORAGE
==================================================*/

let favorites =
    JSON.parse(localStorage.getItem("favorites")) || [];


function saveFavorites() {

    localStorage.setItem(

        "favorites",

        JSON.stringify(favorites)

    );

}
/*==================================================
                FAVORITES
==================================================*/


function createFavoriteCard(event) {

    const card = document.createElement("article");

    card.className = "post";

    card.innerHTML = `

        <img src="${event.image}" alt="${event.title}">

        <div class="post-content">

            <div class="event-title">

                <h3>${event.title}</h3>

                <i
                    class="fa-solid fa-star favourite active"
                    data-title="${event.title}">
                </i>

            </div>

            <p class="post-description">

                ${event.description}

            </p>

        </div>

    `;

    const star = card.querySelector(".favourite");

    star.addEventListener("click", function () {

        removeFavorite(event.title);

    });

    return card;

}


/*==================================================
            RENDER FAVORITES
==================================================*/

function renderFavorites() {

    if (!favoriteContainer) return;

    favoriteContainer.innerHTML = "";

    if (favorites.length === 0) {

        favoriteContainer.innerHTML =

            `<p class="empty">
                No favorite events yet.
            </p>`;

        return;

    }

    favorites.forEach(function (event) {

        favoriteContainer.appendChild(

            createFavoriteCard(event)

        );

    });

}


/*==================================================
            ADD FAVORITE
==================================================*/

function addFavorite(card) {

    const title =
        card.querySelector("h3").textContent;

    if (isFavorite(title)) return;

    const favoriteEvent = {

        title: title,

        description:
            card.querySelector(".post-description").textContent.trim(),

        image:
            card.querySelector("img").src

    };

    favorites.push(favoriteEvent);

    saveFavorites();

    renderFavorites();

    updateStars();

}


/*==================================================
            REMOVE FAVORITE
==================================================*/

function removeFavorite(title) {

    favorites = favorites.filter(function (event) {

        return event.title !== title;

    });

    saveFavorites();

    renderFavorites();

    updateStars();

}


/*==================================================
        UPDATE STAR STATES
==================================================*/

function updateStars() {

    eventCards.forEach(function (card) {

        const title =
            card.querySelector("h3").textContent;

        const star =
            card.querySelector(".favourite");

        if (!star) return;

        if (isFavorite(title)) {

            star.classList.add("active");

            star.classList.remove("fa-regular");

            star.classList.add("fa-solid");

        }

        else {

            star.classList.remove("active");

            star.classList.remove("fa-solid");

            star.classList.add("fa-regular");

        }

    });

}


/*==================================================
        STAR CLICK EVENTS
==================================================*/

eventCards.forEach(function (card) {

    const star =
        card.querySelector(".favourite");

    if (!star) return;

    star.addEventListener("click", function () {

        const title =
            card.querySelector("h3").textContent;

        if (isFavorite(title)) {

            removeFavorite(title);

        }

        else {

            addFavorite(card);

        }

    });

});


renderFavorites();

updateStars();
/*==================================================
                INITIALIZATION
==================================================*/

function initializeApp() {

    // Show welcome message
    displayWelcomeMessage();

    // Display event count
    updateEventCounter();

    // Load favorites from localStorage
    renderFavorites();

    // Highlight favorite stars
    updateStars();

}

initializeApp();


/*==================================================
            WINDOW EVENTS
==================================================*/

// Recalculate event count whenever page finishes loading
window.addEventListener("load", function () {

    updateEventCounter();

});


// Keep stars synchronized if storage changes
window.addEventListener("storage", function () {

    favorites =
        JSON.parse(localStorage.getItem("favorites")) || [];

    renderFavorites();

    updateStars();

});


/*==================================================
            OPTIONAL: RESET SEARCH
==================================================*/

function resetSearch() {

    if (!searchInput) return;

    searchInput.value = "";

    eventCards.forEach(function (card) {

        card.classList.remove("hidden");

    });

    updateEventCounter();

    hideElement(noResultMessage);

}


/*==================================================
            ESC KEY TO CLEAR SEARCH
==================================================*/

document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {

        resetSearch();

    }

});


/*==================================================
            CONSOLE MESSAGE
==================================================*/

console.log(
    "%cCampus Connect Loaded Successfully 🚀",
    "color:green;font-size:14px;font-weight:bold;"
);
