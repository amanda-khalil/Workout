//workout.js
//hämta övningar från en webbtjänst
const workoutsContainer = document.querySelector("#workouts-container");
const muscleGroups = [];
const exercisesUrl =
    "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/";
const exerciseBatchSize = 12;
let nextExerciseIndex = exerciseBatchSize;

fetch(
    "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/dist/exercises.json"
)
    .then((response) => response.json())
    .then((result) => {
        for (let i = 0; i < exerciseBatchSize; i++) {
            const exerciseContainer = exercises(i, result);
            muscleGroups.push({
                name: result[i].name,
                primaryMuscles: result[i].primaryMuscles.join(),
                secondaryMuscles: result[i].secondaryMuscles.join(),
                element: exerciseContainer,
            });
        }

        const loadParagraph = document.querySelector("#load-paragraph");

        loadParagraph.addEventListener("click", () => {
            for (
                let i = nextExerciseIndex;
                i < nextExerciseIndex + exerciseBatchSize && i < result.length;
                i++
            ) {
                exercises(i, result);
            }
            nextExerciseIndex += exerciseBatchSize;
        });
    });

function exercises(index, exerciseArray) {
    const name = document.createElement("h2");
    const image = document.createElement("img");
    const primaryMuscles = document.createElement("p");
    const secondaryMuscles = document.createElement("p");
    const equipment = document.createElement("p");
    const level = document.createElement("p");
    const force = document.createElement("p");
    const instructions = document.createElement("p");
    const exerciseContainer = document.createElement("div");

    exerciseContainer.classList.add("exercises");
    image.classList.add("exercise-images");

    name.textContent = "Workout: " + exerciseArray[index].name;
    image.setAttribute("src", exercisesUrl + exerciseArray[index].images[0]);
    primaryMuscles.innerHTML =
        "<span>Primary muscles:</span> " + exerciseArray[index].primaryMuscles;
    equipment.innerHTML =
        "<span>Equipment:</span> " + exerciseArray[index].equipment;
    level.innerHTML = "<span>Level:</span> " + exerciseArray[index].level;
    force.innerHTML = "<span>Force:</span> " + exerciseArray[index].force;
    instructions.innerHTML =
        "<span>Instructions:</span> " + exerciseArray[index].instructions;

    exerciseContainer.appendChild(name);
    exerciseContainer.appendChild(image);
    exerciseContainer.appendChild(primaryMuscles);
    if (exerciseArray[index].secondaryMuscles.length > 0) {
        secondaryMuscles.innerHTML =
            "<span>Secondary muscles:</span> " +
            exerciseArray[index].secondaryMuscles;
        exerciseContainer.appendChild(secondaryMuscles);
    }
    exerciseContainer.appendChild(equipment);
    exerciseContainer.appendChild(level);
    exerciseContainer.appendChild(force);
    exerciseContainer.appendChild(instructions);
    workoutsContainer.appendChild(exerciseContainer);

    image.addEventListener("mouseover", () => {
        image.setAttribute(
            "src",
            exercisesUrl + exerciseArray[index].images[1]
        );
    });
    image.addEventListener("mouseout", () => {
        image.setAttribute(
            "src",
            exercisesUrl + exerciseArray[index].images[0]
        );
    });

    return exerciseContainer;
}

//filtrerar sökresultatet
const searchForm = document.getElementById("search-workouts-form");
const searchBar = document.querySelector("#search-workouts");

searchForm.addEventListener("submit", (e) => e.preventDefault());
searchBar.addEventListener("input", searchWorkouts);

function searchWorkouts(e) {
    const value = e.target.value.toLowerCase();

    for (let i = 0; i < muscleGroups.length; i++) {
        const nameFilter = muscleGroups[i].name.toLowerCase().includes(value);
        const primaryFilter = muscleGroups[i].primaryMuscles
            .toLowerCase()
            .includes(value);
        const secondaryFilter = muscleGroups[i].secondaryMuscles
            .toLowerCase()
            .includes(value);

        const visible = nameFilter || primaryFilter || secondaryFilter;

        muscleGroups[i].element.classList.toggle("hide", !visible);
    }
}
