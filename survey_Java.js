function setupSlider(sliderId, valueId) {
    const slider = document.getElementById(sliderId);
    const value = document.getElementById(valueId);

    slider.addEventListener("input", function () {
        value.textContent = slider.value;
    });
}

setupSlider("Energy", "energyValue");
setupSlider("Noise", "noiseValue");
setupSlider("Size", "sizeValue");
setupSlider("Budget", "budgetValue");

document.getElementById("findDogBtn").addEventListener("click", function () {
    localStorage.setItem("energy", document.getElementById("Energy").value);
    localStorage.setItem("noise", document.getElementById("Noise").value);
    localStorage.setItem("size", document.getElementById("Size").value);
    localStorage.setItem("budget", document.getElementById("Budget").value);

    window.location.href = "matches.html";
});