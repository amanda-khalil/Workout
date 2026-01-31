//main index.html
//träningsprogram
const workoutPlans = [
    "Start strong",
    "Home Power",
    "Burn mode",
    "Core fusion",
    "Move better",
    "Grounded",
    "Get fit",
    "Active life",
    "Beast Mode",
    "QuickFit",
    "Flex and flow",
    "Pulse",
];
const workoutPlansContainer = document.querySelector(
    "#workout-plans-container"
);
const backgroundImages = [];

for (let i = 0; i < workoutPlans.length; i++) {
    const workoutPlansParagraph = document.createElement("p");
    const backgroundImage = document.createElement("div");

    workoutPlansParagraph.textContent = workoutPlans[i];
    workoutPlansParagraph.classList.add("plans-paragraph");
    backgroundImage.appendChild(workoutPlansParagraph);

    backgroundImage.setAttribute("id", `background-img-${i}`);
    backgroundImage.classList.add("background-images");
    workoutPlansContainer.appendChild(backgroundImage);
    backgroundImages.push(backgroundImage);
}

//image slider
const previous = document.querySelector("#previous-plans");
const next = document.createElement("button");
const icon = document.createElement("span");

icon.classList.add("material-symbols-outlined");
icon.textContent = "arrow_forward_ios";
next.appendChild(icon);

next.setAttribute("id", "next-plans");
workoutPlansContainer.appendChild(next);

previous.addEventListener("click", previousPlans);
next.addEventListener("click", nextPlans);

let currentIndex = 0;
const imageBatchSize = 3;

firstSlides();

function firstSlides() {
    let i = 0;

    while (i < imageBatchSize) {
        backgroundImages[i].classList.add("show-slide");
        i++;
    }
}

function nextPlans() {
    backgroundImages[currentIndex].classList.remove("show-slide");
    currentIndex++;

    if (currentIndex >= backgroundImages.length) {
        currentIndex = 0;
    }

    let lastVisibleIndex = currentIndex + imageBatchSize - 1;

    if (lastVisibleIndex >= backgroundImages.length) {
        lastVisibleIndex -= backgroundImages.length;
    }

    backgroundImages[lastVisibleIndex].classList.add("show-slide");
}

function previousPlans() {
    let lastVisibleIndex = currentIndex + imageBatchSize - 1;

    if (lastVisibleIndex >= backgroundImages.length) {
        lastVisibleIndex -= backgroundImages.length;
    }

    backgroundImages[lastVisibleIndex].classList.remove("show-slide");
    currentIndex--;

    if (currentIndex < 0) {
        currentIndex = backgroundImages.length - 1;
    }

    backgroundImages[currentIndex].classList.add("show-slide");
}

//chart.js
fetch(
    "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/dist/exercises.json"
)
    .then((response) => response.json())
    .then((result) => {
        const amountMuscleGroup = {};
        const chartData = [];

        for (let i = 0; i < result.length; i++) {
            const allMuscles = result[i].primaryMuscles;

            for (let j = 0; j < allMuscles.length; j++) {
                const muscle = allMuscles[j];

                if (amountMuscleGroup[muscle]) {
                    amountMuscleGroup[muscle]++;
                } else {
                    amountMuscleGroup[muscle] = 1;
                }
            }
        }

        const labels = Object.keys(amountMuscleGroup);

        for (let i = 0; i < labels.length; i++) {
            const name = labels[i];

            chartData.push(amountMuscleGroup[name]);
        }

        const chart = document.querySelector("#myChart");

        new Chart(chart, {
            type: "line",
            data: {
                labels: labels,
                datasets: [
                    {
                        label: "Amount of exercises for different muscle groups",
                        data: chartData,
                        borderColor: "#A2AF9B",
                        borderWidth: 5,
                        pointBorderColor: "#365127ff",
                        pointBorderWidth: 6,
                        pointHoverBorderWidth: 10,
                        pointStyle: "rectRot",
                    },
                ],
            },
        });
    });

//cities-tjänsten
const citiesPopulation = document.querySelector("#cities-container");
const deleteButton = document.querySelector("#delete-button");

deleteButton.disabled = true;

function showCities() {
    citiesPopulation.textContent = "";

    fetch("https://avancera.app/cities/")
        .then((response) => response.json())
        .then((result) => {
            for (let i = 0; i < result.length; i++) {
                const citiesParagraph = document.createElement("p");
                citiesParagraph.textContent = `City: ${result[i].name}, Population: ${result[i].population}`;
                citiesPopulation.appendChild(citiesParagraph);
                citiesParagraph.classList.add("cities-paragraph");

                citiesParagraph.addEventListener("click", () => {
                    document.querySelector("#city-id").value = result[i].id;
                    document.querySelector("#city").value = result[i].name;
                    document.querySelector("#population").value =
                        result[i].population;

                    deleteButton.disabled = false;
                });
            }
        });
}

showCities();

const citiesUrl = "https://avancera.app/cities/";
const citiesForm = document.querySelector("#cities-form");

citiesForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    let cityId = document.querySelector("#city-id").value;
    let city = document.querySelector("#city").value;
    let population = document.querySelector("#population").value;

    if (cityId !== "" && city !== "" && population !== "") {
        await axios.put(citiesUrl + cityId, {
            id: cityId,
            name: city,
            population: Number(population),
        });
    } else if (cityId === "" && city !== "" && population !== "") {
        await axios.post(citiesUrl, {
            name: city,
            population: Number(population),
        });
    }

    deleteButton.disabled = true;

    showCities();
    citiesForm.reset();
});

deleteButton.addEventListener("click", async () => {
    let cityId = document.querySelector("#city-id").value;

    if (cityId !== "") {
        await axios.delete(citiesUrl + cityId);

        deleteButton.disabled = true;

        showCities();
        citiesForm.reset();
    }
});
