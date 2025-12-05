// Animacja tekstu 3D
const text = document.getElementById("medix");
let angle = 0;
function animate() {
    angle += 1;
    text.style.transform = `rotateY(${angle}deg)`;
    requestAnimationFrame(animate);
}
animate();

// Kalkulator
const display = document.getElementById("display");

function press(value) {
    display.value += value;
}

function calculate() {
    try {
        display.value = eval(display.value);
    } catch {
        display.value = "Error";
    }
}

function clearDisplay() {
    display.value = "";
}
