// ============================
// VARIABLES
// ============================

const tripContainer = document.getElementById("tripContainer");
const searchInput = document.getElementById("searchInput");
const progressText = document.getElementById("progressText");
const progressFill = document.getElementById("progressFill");

const filterButtons = document.querySelectorAll(".filter-btn");


let currentFilter = "all";


// ============================
// LOAD SAVED DATA
// ============================

let completedPlaces = JSON.parse(
    localStorage.getItem("varanasiCompleted")
) || [];


// ============================
// DISPLAY PLACES
// ============================

function displayPlaces(){

    tripContainer.innerHTML = "";

    let filteredPlaces = places.filter(place => {


        let dayMatch = true;


        if(currentFilter === "day1"){

            dayMatch =
            place.day === "Day 1 - Old Varanasi";

        }


        if(currentFilter === "day2"){

            dayMatch =
            place.day === "Day 2 - South Varanasi & Sarnath";

        }
       
        if(currentFilter === "day3"){

    dayMatch =
    place.day === "Day 3 - Ayodhya";

}

if(currentFilter === "day4"){

    dayMatch =
    place.day === "Day 4 - Ayodhya";

}

        let searchMatch =
        place.name
        .toLowerCase()
        .includes(
            searchInput.value.toLowerCase()
        );


        return dayMatch && searchMatch;

    });



    let currentDay = "";


    filteredPlaces.forEach((place,index)=>{


        if(place.day !== currentDay){


            currentDay = place.day;


            let title=document.createElement("div");

            title.className="day-title";

            title.innerHTML=currentDay;


            tripContainer.appendChild(title);


        }



        let card=document.createElement("div");


        card.className="place-card";



        let isCompleted =
        completedPlaces.includes(place.name);



        if(isCompleted){

            card.classList.add("completed");

        }



        card.innerHTML = `


        <h2>
        ${place.name}
        </h2>


        <div class="detail">
        <strong>⏰ Visit Time:</strong>
        ${place.time}
        </div>


        <div class="detail">
        <strong>🕒 Open:</strong>
        ${place.open}
        </div>


        <div class="detail">
        <strong>⭐ Best Time:</strong>
        ${place.bestTime}
        </div>


        <div class="detail">
        <strong>📍 Distance:</strong>
        ${place.distance}
        </div>


        <div class="detail">
        <strong>⌛ Duration:</strong>
        ${place.duration}
        </div>


        <div class="detail">
        <strong>📝 Details:</strong>
        ${place.description}
        </div>


        <div class="detail">
        <strong>💡 Tips:</strong>
        ${place.tips}
        </div>



        <div class="place-footer">


            <label class="complete-box">


            <input 
            type="checkbox"
            ${isCompleted ? "checked":""}
            onchange="toggleComplete('${place.name}')"
            >

            Completed

            </label>



            <a 
            class="map-btn"
            target="_blank"
            href="${place.maps}">
            
            Google Maps
            
            </a>


        </div>


        `;


        tripContainer.appendChild(card);


    });


    updateProgress();

}



// ============================
// COMPLETE CHECKBOX
// ============================


function toggleComplete(placeName){


    if(
        completedPlaces.includes(placeName)
    ){


        completedPlaces =
        completedPlaces.filter(
            item => item !== placeName
        );


    }
    else{


        completedPlaces.push(placeName);


    }



    localStorage.setItem(

        "varanasiCompleted",

        JSON.stringify(completedPlaces)

    );



    displayPlaces();


}



// ============================
// UPDATE PROGRESS
// ============================


function updateProgress(){


    let total = places.length;


    let completed =
    completedPlaces.length;



    let percentage =
    (completed / total) * 100;



    progressText.innerHTML =
    `${completed} / ${total}`;



    progressFill.style.width =
    percentage + "%";


}



// ============================
// SEARCH
// ============================


searchInput.addEventListener(
"input",
()=>{

    displayPlaces();

});



// ============================
// FILTER
// ============================


filterButtons.forEach(button=>{


    button.addEventListener(
    "click",
    ()=>{


        filterButtons.forEach(btn=>{

            btn.classList.remove("active");

        });



        button.classList.add("active");



        currentFilter =
        button.dataset.filter;



        displayPlaces();


    });


});



// ============================
// INITIAL LOAD
// ============================


displayPlaces();