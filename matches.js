const energy = parseInt(localStorage.getItem("energy"));
const noise = parseInt(localStorage.getItem("noise"));
const budget = parseInt(localStorage.getItem("budget"));

function findBestDog() {
    let bestDog = null;
    let bestScore = Infinity;

    dogBreeds.forEach(dog => {
        let score =
            Math.abs(dog.energyLevel - energy) +
            Math.abs(dog.noiseLevel - noise) +
            Math.abs((dog.annualCostUSD / 40) - budget);

        if (score < bestScore) {
            bestScore = score;
            bestDog = dog;
        }
    });

    return bestDog;
}

const matchedDog = findBestDog();

document.getElementById("breedName").textContent = matchedDog.breed;

document.getElementById("dogDescription").innerHTML = `
    <strong>Breed:</strong> ${matchedDog.breed}<br>
    <strong>Size:</strong> ${matchedDog.size}<br>
    <strong>Energy Level:</strong> ${matchedDog.energyLevel}<br>
    <strong>Noise Level:</strong> ${matchedDog.noiseLevel}<br>
    <strong>Annual Cost:</strong> $${matchedDog.annualCostUSD}`;

document.getElementById("dogImage").src = matchedDog.image;

function findNearestShelter() {
    if (!navigator.geolocation) {
        document.getElementById("shelterInfo").textContent =
            "Geolocation not supported.";
        return;
    }

    navigator.geolocation.getCurrentPosition(async function(position) {
        const lat = position.coords.latitude;
        const lon = position.coords.longitude;

        const url = `https://nominatim.openstreetmap.org/search?format=json&q=animal+shelter&limit=1&viewbox=${lon-0.2},${lat+0.2},${lon+0.2},${lat-0.2}&bounded=1`;

        try {
            const response = await fetch(url);
            const data = await response.json();

            if (data.length > 0) {
                document.getElementById("shelterInfo").innerHTML = `
                    <strong>${data[0].display_name}</strong>
                `;
            } else {
                document.getElementById("shelterInfo").textContent =
                    "No nearby shelters found.";
            }
        } catch (error) {
            document.getElementById("shelterInfo").textContent =
                "Unable to load shelter information.";
        }
    });
}

findNearestShelter();