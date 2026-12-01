class ExerciseItem {
    constructor(name, target) {
        this.name = name;
        this.target = target;
    }
    summary() {
        return this.name + " (" + this.target + ")";
    }
}


const exerciseDatabase = [
    {
        name: "Push-ups",
        target: "Chest & Core",
        description: "Keep your body straight and lower your chest toward the floor.",
        image: "https://media1.popsugar-assets.com/files/thumbor/_7Tm-E9UqiwRZbNlY8ItXL5wU2k/fit-in/2048xorig/filters:format_auto-!!-:strip_icc-!!-/2017/04/20/838/n/1922729/482d4566494adf6f_8589c22c445d63e2_0e7e9800cb65fd44_Tricep-Push-Up.jpg",
        video: "https://www.youtube.com/results?search_query=how+to+do+push+ups+proper+form"
    },
    {
        name: "Incline Push-ups",
        target: "Lower Chest",
        description: "Place hands on a bench and push your body up with control.",
        image: "https://th.bing.com/th/id/OIP.E_lIpCTeKEVR_Aj17ES0IgHaDq?w=341&h=173&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
        video: "https://www.youtube.com/results?search_query=how+to+do+incline+push+ups"
    },
    {
        name: "Pull-ups",
        target: "Lats & Upper Back",
        description: "Pull your chin over the bar using a steady overhand grip.",
        image: "https://liftmanual.com/wp-content/uploads/2023/04/pull-up.jpg",
        video: "https://www.youtube.com/results?search_query=how+to+do+pull+ups+proper+form"
    },
    {
        name: "Bench Press",
        target: "Chest & Triceps",
        description: "Lower the barbell to mid-chest level and press back up with control.",
        image: "https://th.bing.com/th/id/OIP.nViYK3rfd4gIhK4DQJX1-wHaD4?w=321&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
        video: "https://www.youtube.com/results?search_query=how+to+bench+press+proper+form"
    },
    {
        name: "Barbell Squat",
        target: "Legs & Glutes",
        description: "Keep your chest up and bend your knees until thighs are parallel.",
        image: "https://th.bing.com/th/id/OIP.K0N9V064tOqXrebgJ29uUAHaD6?w=299&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
        video: "https://www.youtube.com/results?search_query=how+to+barbell+squat+proper+form"
    },
    {
        name: "Dumbbell Bicep Curl",
        target: "Biceps",
        description: "Keep elbows close to your sides and curl the weights up.",
        image: "https://homegymreview.co.uk/wp-content/uploads/exercises/16771101-Dumbbell-Seated-Bicep-Curl_Upper-Arms_max-scaled.jpg",
        video: "https://www.youtube.com/results?search_query=how+to+do+dumbbell+bicep+curls"
    }
];

function showSuggestions() {
    const input = document.getElementById("workoutInput");
    const query = input.value.trim().toLowerCase();
    const suggestionsBox = document.getElementById("suggestionsBox");

    suggestionsBox.innerHTML = "";

    if (query === "") {
        suggestionsBox.style.display = "none";
        return;
    }

    const matches = exerciseDatabase.filter(function(item) {
        return item.name.toLowerCase().includes(query);
    });

    if (matches.length > 0) {
        suggestionsBox.style.display = "block";

        const hint = document.createElement("div");
        hint.className = "suggestion-hint";
        hint.innerText = "Are you looking for:";
        suggestionsBox.appendChild(hint);

        matches.forEach(function(match) {
            const div = document.createElement("div");
            div.className = "suggestion-item";
            div.innerText = "• " + match.name + " (" + match.target + ")";

            div.onclick = function() {
                input.value = match.name;
                suggestionsBox.style.display = "none";
                addWorkout();
            };

            suggestionsBox.appendChild(div);
        });
    } else {
        suggestionsBox.style.display = "none";
    }
}

function addWorkout() {
    const input = document.getElementById("workoutInput");
    const query = input.value.trim().toLowerCase();
    const workoutList = document.getElementById("workoutList");
    const suggestionsBox = document.getElementById("suggestionsBox");

    suggestionsBox.style.display = "none";

    if (query === "") {
        alert("Please type an exercise name!");
        return;
    }

    

    const matches = exerciseDatabase.filter(function(item) {
        return item.name.toLowerCase().includes(query);
    });

    if (matches.length > 0) {
        matches.forEach(function(match) {
            const li = document.createElement("li");
            li.innerHTML = `
                <img src="${match.image}" alt="${match.name}" class="exercise-img">
                <div class="exercise-info">
                    <strong>${match.name}</strong><br>
                    <span class="badge">Target: ${match.target}</span>
                    <div class="desc">${match.description}</div>
                    <a href="${match.video}" target="_blank" class="yt-link">▶ Watch YouTube Tutorial</a>
                </div>
            `;
            workoutList.prepend(li);
        });
    } else {
        const li = document.createElement("li");
        li.style.borderLeftColor = "#e74c3c";
        li.innerHTML = `<em>No exercise found for "<strong>${input.value}</strong>".</em>`;
        workoutList.prepend(li);
    }

    input.value = "";
}

function scrollToSearch() {
    document.getElementById("searchSection").scrollIntoView({ behavior: "smooth" });
}

function scrollToTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
}

window.onscroll = function() {
    const topBtn = document.getElementById("scrollTopBtn");
    if (document.body.scrollTop > 100 || document.documentElement.scrollTop > 100) {
        topBtn.style.display = "block";
    } else {
        topBtn.style.display = "none";
    }
};
