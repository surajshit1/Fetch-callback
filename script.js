const searchInput = document.getElementById("searchInput");
const spinner = document.getElementById("spinner");
const resultCountries = document.getElementById("resultCountries");

let countriesData = [];

function createAppendResult(country) {
    const {
        flag,
        name,
        population
    } = country;

    const countryEl = document.createElement("div");
    countryEl.classList.add(
        "flex",
        "items-center",
        "border",
        "p-4",
        "mb-4",
        "rounded",
    );

    const flagImg = document.createElement("img");
    flagImg.src = flag;
    flagImg.classList.add("w-[50px]", "h-[30px]", "mr-4");

    const detailsEl = document.createElement("div");

    const nameEl = document.createElement("h1");
    nameEl.textContent = name;
    nameEl.classList.add("text-lg", "font-bold");

    const populationEl = document.createElement("p");
    populationEl.textContent = `Population: ${population}`;

    detailsEl.appendChild(nameEl);
    detailsEl.appendChild(populationEl);

    countryEl.appendChild(flagImg);
    countryEl.appendChild(detailsEl);

    resultCountries.appendChild(countryEl);
}


function displayCountries(countries) {
    resultCountries.textContent = "";
    for (let country of countries) {
        createAppendResult(country);
    }
}


spinner.classList.remove("hidden");

fetch("https://apis.ccbp.in/countries-data")
    .then((response) => response.json())
    .then((data) => {
        countriesData = data;
        spinner.classList.add("hidden");
        displayCountries(countriesData);
    });


searchInput.addEventListener("keyup", (event) => {
    const searchValue = event.target.value.toLowerCase();

    const filteredCountries = countriesData.filter((country) =>
        country.name.toLowerCase().includes(searchValue)
    );

    displayCountries(filteredCountries);
});