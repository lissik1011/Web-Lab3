import { draw, drawCO, scale } from "./canvas.js";

export const canvas = document.getElementById('canvas');
export const ctx = canvas.getContext("2d");
export const points = [];

export function R() {
    let R = document.querySelector('[id$="_input"][id*="rInput"]');
    R.addEventListener("input", draw);
    return R;
}

export function Y() {
    let Y = document.querySelector('[id$="yInput"]');
    return Y;
}

export const X = document.querySelector('[id$="X"]');

// Блокировка вставки в X
X.addEventListener('paste', e => e.preventDefault());
X.addEventListener("input", validateText);

X.addEventListener("input", draw);

draw(); 

document.querySelector('[id$="query1"]')
    .addEventListener("click", draw);
document.querySelector('[id$="query2"]')
    .addEventListener("click", drawCO);

// window.addEventListener('load', function() {
//     var messages = document.querySelector('[id$="messages"]');
//     if (messages && messages.innerText.trim() !== "") {
//         alert(messages.innerText.trim());
//     }
// });

canvas.addEventListener('click', (e) => {
    const rect = canvas.getBoundingClientRect();
    let xNum = ((e.clientX - rect.left - 190) / scale);
    let yNum = (-(e.clientY - rect.top - 190) / scale);
    xNum = Math.max(-3, Math.min(3, xNum));
    yNum = Math.max(-2, Math.min(2, yNum));

    X.value = xNum.toFixed(2);
    let yNewValue = Math.round(yNum)
    Y().value = yNewValue;

    const slider = PF('ySliderWidget');
    if(slider) {
        slider.setValue(Math.round(yNum));
        slider.input.val(Math.round(yNum));
        slider.output.text(Math.round(yNum));
    }
    
    draw();
    document.querySelector('[id$="query1"]').click();
});


export function updatePoints() {
    const tbody = document.querySelector('#table tbody');
    points.length = 0;
    const rows = tbody.querySelectorAll('tr');
    rows.forEach(row => {
        const cells = row.querySelectorAll('td');
        const Rv = parseFloat(cells[0].textContent.trim());
        const Xv = parseFloat(cells[1].textContent.trim());
        const Yv = parseFloat(cells[2].textContent.trim());
        const resultText = cells[3].textContent.trim();
        const result = resultText === "Попадание";
        points.push({ R: Rv, X: Xv, Y: Yv, result });
    });
}

function validateText(e) {
    e.target.value = e.target.value.replace(/[^0-9.-]/g, "");
    let val = e.target.value;
    if (val === "" || val === "-" || val === ".") return;
    if (isNaN(Number(val))) e.target.value = val.slice(0, -1);
    if (Number(val) > 3) e.target.value = "3";
    if (Number(val) < -3) e.target.value = "-3";
}