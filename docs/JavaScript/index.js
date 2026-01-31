//JavaScript kod som används för både index.html och workout.html sidan
//Header
//hamburgermeny
const hamburgerMenu = document.querySelector(".hamburger-menu");
const hiddenMenu = document.querySelector(".hidden-menu");
const lines = document.querySelectorAll(".hamburger-menu div");

hamburgerMenu.addEventListener("click", () => {
    hiddenMenu.classList.toggle("active");
    hamburgerMenu.classList.toggle("active");

    if (hamburgerMenu.classList.contains("active")) {
        lines.forEach((line) => {
            line.style.backgroundColor = "#000";
        });
    } else {
        lines.forEach((line) => {
            line.style.backgroundColor = "seashell";
        });
    }
});

//promo rotator texten byts varannan sekund
const pricesEtc = [
    "Book a personal trainer chat session for just 100 SEK",
    "Choose from 100+ workout plans",
    "Beginner programs available",
    "Get our free nutrition guide",
];
const infoParagraph = document.querySelector(".info-paragraph");

let i = 0;

function info() {
    infoParagraph.textContent = pricesEtc[i];
    i++;

    if (i === pricesEtc.length) {
        i = 0;
    }
}

info();
setInterval(info, 2000);

//mörkt tema
const darkMode = document.querySelector(".dark-mode");

darkMode.addEventListener("click", () => {
    const paragraphs = document.querySelectorAll("section p");
    const headings = document.querySelectorAll("section h2");
    const links = document.querySelectorAll("section a");
    const inspireMe = document.querySelectorAll(".inspire-paragraph");
    const arrowLink = document.querySelectorAll(".arrow-container a");
    const plansParagraph = document.querySelectorAll(".plans-paragraph");
    const quoteSection = document.getElementById("quote-section");
    const allWorkouts = document.getElementById("workouts-container");
    const loadParagraph = document.getElementById("load-paragraph");
    const citiesContainer = document.getElementById("cities-container");
    const citiesParagraph = document.querySelectorAll(".cities-paragraph");

    if (document.body.style.backgroundColor === "") {
        document.body.style.backgroundColor = "#000";

        paragraphs.forEach((p) => (p.style.color = "#fff"));
        headings.forEach((h) => (h.style.color = "#fff"));
        links.forEach((l) => (l.style.color = "#fff"));
        inspireMe.forEach((i) => (i.style.backgroundColor = "gray"));
        arrowLink.forEach((arrow) => (arrow.style.color = "#fff"));
        plansParagraph.forEach((p) => (p.style.color = "#fff"));
        citiesParagraph.forEach((p) => (p.style.color = "#000"));

        if (quoteSection) {
            quoteSection.style.backgroundColor = "#000";
        }

        if (allWorkouts) {
            allWorkouts.style.backgroundColor = "black";
        }

        if (loadParagraph) {
            loadParagraph.style.backgroundColor = "gray";
        }

        if (citiesContainer) {
            citiesContainer.style.color = "#fff";
        }
    } else {
        document.body.style.backgroundColor = "";

        paragraphs.forEach((p) => (p.style.color = "#000"));
        headings.forEach((h) => (h.style.color = "#000"));
        links.forEach((l) => (l.style.color = "#000"));
        inspireMe.forEach((i) => (i.style.backgroundColor = "#EEEEEE"));
        arrowLink.forEach((arrow) => (arrow.style.color = "#000"));
        plansParagraph.forEach((p) => (p.style.color = "#fff"));

        if (quoteSection) {
            quoteSection.style.backgroundColor = "#EEEEEE";
        }

        if (allWorkouts) {
            allWorkouts.style.backgroundColor = "#EEEEEE";
        }

        if (loadParagraph) {
            loadParagraph.style.backgroundColor = "#EEEEEE";
        }

        if (citiesContainer) {
            citiesContainer.style.color = "black";
        }
    }
});

//fetch inspirerande citat
const inspireParagraph = document.querySelector(".inspire-paragraph");
const inspireContainer = document.querySelector(".inspire-container");

inspireParagraph.addEventListener("click", () => {
    quotes();
});

async function quotes() {
    const result = await (
        await fetch("https://dummyjson.com/quotes/random")
    ).json();

    inspireContainer.innerHTML = `<p>${result.quote}</p><p>- ${result.author}`;

    localStorage.setItem("quote", JSON.stringify(result));
}

const webStorage = JSON.parse(localStorage.getItem("quote"));

if (webStorage) {
    inspireContainer.innerHTML = `<p>${webStorage.quote}</p><p>- ${webStorage.author}</p>`;
}

//footer - nyhetsbrev
const newsletterForm = document.querySelector(".newsletter-form");
const newsParagraph = document.querySelector(".news-paragraph");
const checkbox = document.querySelector(".checkbox-input");
const email = document.querySelector('input[type="email"]');

let checked = false;
let emailValue;

checkbox.addEventListener("input", (e) => {
    checked = e.target.checked;
});
email.addEventListener("input", (e) => {
    emailValue = e.target.value;
});
newsletterForm.addEventListener("submit", (e) => {
    e.preventDefault();

    if (checked && /^[a-z0-9-_]+@[a-z]+\.[a-z]{2,3}$/.test(emailValue)) {
        const firstname = document.querySelector(".firstname-input").value;
        newsParagraph.textContent = `Hi ${firstname}, you\'re now registered!`;
    } else if (checked === false) {
        newsParagraph.textContent =
            "You must agree to the Privacy and Cookie Policy to continue";
    }
});
