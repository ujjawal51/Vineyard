

const loader = document.getElementById("loader");
const wineForm = document.getElementById("wineForm");
const wineList = document.getElementById("wineList");
const emptyState = document.getElementById("emptyState");

const wineName = document.getElementById("wineName");
const wineYear = document.getElementById("wineYear");

const searchInput = document.getElementById("searchInput");

const nameError = document.getElementById("nameError");
const yearError = document.getElementById("yearError");

const networkStatus = document.getElementById("networkStatus");



let wines = JSON.parse(localStorage.getItem("wines")) || [];




window.addEventListener("load", () => {

    setTimeout(() => {

        loader.style.display = "none";

    }, 1000);

});



function sanitizeInput(text) {

    return text
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");

}




function displayWines(data) {

    wineList.innerHTML = "";

    if (data.length === 0) {

        emptyState.style.display = "block";
        return;

    }

    emptyState.style.display = "none";

    data.forEach((wine, index) => {

        const li = document.createElement("li");

        const span = document.createElement("span");

        span.textContent = `${wine.name} (${wine.year})`;

        const button = document.createElement("button");

        button.textContent = "Delete";

        button.addEventListener("click", function () {

            deleteWine(index);

        });

        li.appendChild(span);

        li.appendChild(button);

        wineList.appendChild(li);

    });

}



function saveData() {

    localStorage.setItem("wines", JSON.stringify(wines));

}




wineForm.addEventListener("submit", function (e) {

    e.preventDefault();

    nameError.textContent = "";
    yearError.textContent = "";

    wineName.classList.remove("error-border");
    wineYear.classList.remove("error-border");

    let valid = true;

    if (wineName.value.trim() === "") {

        nameError.textContent = "Wine name is required";

        wineName.classList.add("error-border");

        valid = false;

    }

    if (wineYear.value.trim() === "") {

        yearError.textContent = "Year is required";

        wineYear.classList.add("error-border");

        valid = false;

    }

    if (!valid) return;

    const newWine = {

        name: sanitizeInput(wineName.value),

        year: sanitizeInput(wineYear.value)

    };

    wines.push(newWine);

    saveData();

    displayWines(wines);

    console.log("[Analytics] Wine Added Successfully");

    wineForm.reset();

});




function deleteWine(index) {

    wines.splice(index, 1);

    saveData();

    displayWines(wines);

    console.log("[Analytics] Wine Deleted");

}




searchInput.addEventListener("keyup", function () {

    const value = searchInput.value.toLowerCase();

    const filtered = wines.filter(function (wine) {

        return wine.name.toLowerCase().includes(value);

    });

    displayWines(filtered);

});



function updateNetworkStatus() {

    if (navigator.onLine) {

        networkStatus.textContent = "✅ Back Online";

        networkStatus.className = "network-status online";

    } else {

        networkStatus.textContent = "❌ Offline Mode";

        networkStatus.className = "network-status offline";

    }

}

window.addEventListener("online", updateNetworkStatus);

window.addEventListener("offline", updateNetworkStatus);




updateNetworkStatus();

displayWines(wines);