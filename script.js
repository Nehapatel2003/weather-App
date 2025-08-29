// `http://api.weatherapi.com/v1/current.json?key=9b0ba641c8b645e1887104306250207&q=mumbai&aqi=no`

let temperatureField = document.querySelector('.temp');
let locationField = document.querySelector(".time_location p");
let dataField = document.querySelector(".time_location span");
let weatherField = document.querySelector(".condition p");
let searchField = document.querySelector(".Search_area");
let searchButton = document.querySelector(".Search_button");

// ✅ Create a loading element dynamically
let loadingField = document.createElement("p");
loadingField.classList.add("loading");
loadingField.style.display = "none"; // hidden by default
document.querySelector(".weather-container").prepend(loadingField);

let form = document.querySelector("form");

// form.addEventListener("submit", searchForLocation )

searchButton.addEventListener("click", searchForLocation);

// let target = "bhopal"

const fetchresult = async (targetLocation) => {
    try {
        // Show loading message
        loadingField.style.display = "block";
        loadingField.innerText = "⏳ Loading...";

        let url = `http://api.weatherapi.com/v1/current.json?key=9b0ba641c8b645e1887104306250207&q=${targetLocation}&aqi=no`;

        let res = await fetch(url);
        let data = await res.json();
        console.log(data);

        // Hide loading after data received
        loadingField.style.display = "none";

        let locationName = data.location.name;
        let time = data.location.localtime;
        let temp = data.current.temp_c;
        let condition = data.current.condition.text;

        let splitDate = time.split(" ")[0];
        let splitTime = time.split(" ")[1];
        let currentDay = getDayName(new Date(splitDate).getDay());

        console.log(currentDay);

        temperatureField.innerText = temp + "°C";
        locationField.innerText = locationName;
        dataField.innerText = `${splitDate}  ${currentDay} ${splitTime}`;
        weatherField.innerText = condition;
    } catch (error) {
        loadingField.style.display = "block";
        loadingField.innerText = "❌ Failed to fetch data!";
        console.error("Error fetching weather:", error);
    }
};

function searchForLocation() {
    // e.preventDefault()
    let target = searchField.value.trim();
    if (target) {
        fetchresult(target);
    } else {
        loadingField.style.display = "block";
        loadingField.innerText = "⚠️ Please enter a location";
    }
}

function getDayName(numbar) {
    switch (numbar) {
        case 0:
            return "Sunday";
        case 1:
            return "Monday";
        case 2:
            return "Tuesday";
        case 3:
            return "Wednesday";
        case 4:
            return "Thursday";
        case 5:
            return "Friday";
        case 6:
            return "Saturday";
    }
}
