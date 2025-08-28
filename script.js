
// `http://api.weatherapi.com/v1/current.json?key=9b0ba641c8b645e1887104306250207&q=mumbai&aqi=no`

let temperatureField = document.querySelector('.temp');
let locationField = document.querySelector(".time_location p");
let dataField = document.querySelector(".time_location span")
let weatherField = document.querySelector(".condition p");
let searchField = document.querySelector(".Search_area");
let searchButton = document.querySelector(".Search_button");

let form = document.querySelector("form");

// form.addEventListener("submit", searchForLocation )

searchButton.addEventListener("click",searchForLocation)




// let target = "bhopal" 

const fetchresult = async(targetLocation) =>{
    let url = `http://api.weatherapi.com/v1/current.json?key=9b0ba641c8b645e1887104306250207&q=${targetLocation}&aqi=no`
    
    let res = await fetch(url)
    let data = await res.json()
    console.log(data)


    let locationName = data.location.name ;
    // console.log(locationName)
    let time = data.location.localtime ;
    let temp = data.current.temp_c ;
    let condition = data.current.condition.text ;

    let splitDate = time.split(" ")[0];
    let splitTime = time.split(" ")[1];
    let currentDay = getDayName(new Date(splitDate).getDay());

    console.log(currentDay)

    temperatureField.innerText = temp;
    locationField.innerText = locationName;
    dataField.innerText = `${splitDate}  ${currentDay} ${splitTime}`;
    weatherField.innerText = condition
}

function searchForLocation() {
    // e.preventDefault()
   let  target = searchField.value.trim();
    fetchresult(target)
}

function getDayName(numbar){
    switch(numbar){
        case 0:
            return "Sunday";
        case 1:
            return "Monday";
        case 2:
            return "Tuesday";
        case 3:
            return "Wednesday";
        case 4:
            return "Thrusday";
        case 5:
            return "Friday";
        case 6:
            return "Saturday";   
    }
}
