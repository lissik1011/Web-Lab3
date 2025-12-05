import {ctx, canvas, X, Y, R, points, updatePoints} from "./script.js";

export function draw() {
    console.log("kkk");
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    draw_I();
    draw_II();
    draw_III();
    makeXOY();
    drawPoints();
}

export function drawCO() {
    console.log("jopka");
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    draw_I();
    draw_II();
    draw_III();
    makeXOY();

    const radius = 3;
    let x = Number(X.value)*scale + 190;
    let y = -Number(parseInt(Y().value))*scale + 190;
    ctx.beginPath();
    ctx.arc(x, y, 3, 0, Math.PI * 2);
    ctx.fillStyle = "#4c835a";
    ctx.fill();
    ctx.strokeStyle = "#4c835a";
    ctx.stroke();
}

window.drawCO = drawCO;
window.draw = draw;

const division = 3;
export const scale = 190 / (division + 1);
const centerX = 190;
const centerY = 190;

function drawPoints() {
    const radius = 3;

    let x = Number(X.value)*scale + 190;
    let y = -Number(parseInt(Y().value))*scale + 190;
    ctx.beginPath();
    ctx.arc(x, y, 3, 0, Math.PI * 2);
    ctx.fillStyle = "#4c835a";
    ctx.fill();
    ctx.strokeStyle = "#4c835a";
    ctx.stroke();

    updatePoints();
    points.forEach(point => {
        const screenX = point.X * scale + centerX;
        const screenY = -point.Y * scale + centerY;

        ctx.beginPath();
        ctx.arc(screenX, screenY, radius, 0, Math.PI * 2);

        if (point.result) {
            ctx.fillStyle = "#4c835a";
            ctx.fill();
        } else {
            ctx.strokeStyle = "#4c835a";
            ctx.lineWidth = 2;
            ctx.stroke();
        }
    });
}

function draw_I() {
    let r = parseFloat(R().value.replace(",", "."));

    ctx.beginPath();
    ctx.strokeStyle = "#b3dbbd";
    ctx.fillStyle = "#b3dbbde5";
    ctx.lineWidth = 0.8

    ctx.moveTo(190, 190);
    ctx.arc(190, 190, r*scale/2, -Math.PI/2, 0, false);
    ctx.fill();

    ctx.closePath();
    ctx.stroke();
}

function draw_II() {
    let r = parseFloat(R().value.replace(",", "."));
    
    ctx.beginPath();
    ctx.strokeStyle = "#b3dbbd";
    ctx.fillStyle = "#b3dbbde5";
    ctx.lineWidth = 0.8
    
    ctx.moveTo(190, 190);
    ctx.lineTo(190 - r*scale, 190);
    ctx.lineTo(190, 190 - r*scale);
    ctx.lineTo(190, 190);
    ctx.fill();
    
    ctx.closePath();
    ctx.stroke();    
}

function draw_III() {
    let r = parseFloat(R().value.replace(",", "."));
    
    ctx.beginPath();
    ctx.strokeStyle = "#b3dbbd";
    ctx.fillStyle = "#b3dbbde5";
    ctx.lineWidth = 0.8

    ctx.fillRect(190, 190, -r*scale/2, r*scale);

    ctx.closePath();
    ctx.stroke();
}

function makeXOY() {

    ctx.beginPath();
    ctx.strokeStyle = "#000000ff";
    ctx.fillStyle = "#000000ff";
    ctx.lineWidth = 0.8

    ctx.moveTo(190, 190);
    ctx.lineTo(190, 380);
    ctx.moveTo(190, 190);
    ctx.lineTo(190, 0);
    ctx.lineTo(198, 7);
    ctx.moveTo(190, 0);
    ctx.lineTo(182, 7);
    ctx.fillText("Y", 210, 9);

    ctx.moveTo(190, 190);
    ctx.lineTo(0, 190);
    ctx.moveTo(190, 190);
    ctx.lineTo(380, 190);
    ctx.lineTo(373, 198);
    ctx.moveTo(380, 190);
    ctx.lineTo(373, 182);
    ctx.fillText("X", 371, 170);

    ctx.closePath();
    ctx.stroke();

    for (let i = scale; i < 180; i += scale) {
        makeOX(i/scale, 190 + i, 190);
        makeOX(-i/scale, 190 - i, 190);
    }

    for (let i = scale; i < 180; i += scale) {
        makeOY(-i/scale, 190, 190 + i);
        makeOY(i/scale, 190, 190 - i);
    }
}

function makeOX(i, x, y) {
    ctx.beginPath();
    ctx.strokeStyle = "#000000ff";
    ctx.fillStyle = "#000000ff";
    ctx.lineWidth = 0.8

    ctx.moveTo(x, y);
    ctx.lineTo(x, y+5);
    ctx.moveTo(x, y);
    ctx.lineTo(x, y-5);
    ctx.moveTo(x, y);
    ctx.fillText(i, x-3, y+17);

    ctx.closePath();
    ctx.stroke();
}

function makeOY(i, x, y) {
    ctx.beginPath();
    ctx.strokeStyle = "#000000ff";
    ctx.fillStyle = "#000000ff";
    ctx.lineWidth = 0.8

    ctx.moveTo(x, y);
    ctx.lineTo(x+5, y);
    ctx.moveTo(x, y);
    ctx.lineTo(x-5, y);
    ctx.moveTo(x, y);
    ctx.fillText(i, x+12, y+4);

    ctx.closePath();
    ctx.stroke();
}