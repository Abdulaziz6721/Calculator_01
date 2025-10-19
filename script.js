// displayga dostup
let display = document.getElementById("display");

// displayga son qoshish
function appendToDisplay(value) {
    display.value += value;
}

// displayyi tozalash
function clearDisplay() {
    display.value = "";
}

// rezultat
function calculateResult() {
    try {
        display.value = eval(display.value);
    } catch {
        display.value = "Xato!";
    }
}