window.onload = function(){
    document.getElementById("clock").innerHTML = new Date().toLocaleTimeString();
    displayCanvas();

    window.setInterval(function(){
        var d = new Date();
        console.log("Updating time: " + d.toLocaleTimeString());
        document.getElementById("clock").innerHTML = d.toLocaleTimeString();
        displayCanvas();
    }, 12000);
}

function displayCanvas(){
    var canvasHTML = document.getElementById('myCanvas');
    if (!canvasHTML) {
        console.error("Canvas element not found!");
        return;
    }

    var ctx = canvasHTML.getContext('2d');

    var radiusClock = canvasHTML.width/2 - 10;
    var xCenterClock = canvasHTML.width/2;
    var yCenterClock = canvasHTML.height/2;

    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0,0,canvasHTML.width,canvasHTML.height);

    ctx.strokeStyle =  "#000000";
    ctx.lineWidth = 0.5;
    ctx.beginPath();
    ctx.arc(xCenterClock, yCenterClock, radiusClock, 0, 2*Math.PI, true);
    ctx.moveTo(xCenterClock, yCenterClock);
    ctx.stroke();
    ctx.closePath();

    var radiusNum = radiusClock - 20;
    var radiusPoint;
    for(var tm = 0; tm < 60; tm++){
        ctx.beginPath();
        if(tm % 5 == 0){radiusPoint = 5;}else{radiusPoint = 2;}
        var xPointM = xCenterClock + radiusNum * Math.cos(-6*tm*(Math.PI/180) + Math.PI/2);
        var yPointM = yCenterClock - radiusNum * Math.sin(-6*tm*(Math.PI/180) + Math.PI/2);
        ctx.arc(xPointM, yPointM, radiusPoint, 0, 2*Math.PI, true);
        ctx.fillStyle = "#000000";
        ctx.arc(xPointM, yPointM, radiusPoint, 0, 2*Math.PI, true);
        ctx.fill();
        ctx.stroke();
        ctx.closePath();
    }

    var lengthSeconds = radiusNum - 10;
    var lengthMinutes = radiusNum - 15;
    var lengthHour = lengthMinutes / 1.5;
    var d = new Date();
    var t_sec = 6*d.getSeconds();
    var t_min = 6*(d.getMinutes() + (1/60)*d.getSeconds());
    var t_hour = 30*(d.getHours() + (1/60)*d.getMinutes());

    ctx.beginPath();
    ctx.strokeStyle =  "#042ea3ff";
    ctx.moveTo(xCenterClock, yCenterClock);
    ctx.lineTo(xCenterClock + lengthSeconds*Math.cos(Math.PI/2 - t_sec*(Math.PI/180)),
        yCenterClock - lengthSeconds*Math.sin(Math.PI/2 - t_sec*(Math.PI/180)));
    ctx.stroke();
    ctx.closePath();

    ctx.beginPath();
    ctx.strokeStyle =  "#000000";
    ctx.lineWidth = 3;
    ctx.moveTo(xCenterClock, yCenterClock);
    ctx.lineTo(xCenterClock + lengthMinutes*Math.cos(Math.PI/2 - t_min*(Math.PI/180)),
        yCenterClock - lengthMinutes*Math.sin(Math.PI/2 - t_min*(Math.PI/180)));
    ctx.stroke();
    ctx.closePath();

    ctx.beginPath();
    ctx.lineWidth = 5;
    ctx.moveTo(xCenterClock, yCenterClock);
    ctx.lineTo(xCenterClock + lengthHour*Math.cos(Math.PI/2 - t_hour*(Math.PI/180)),
        yCenterClock - lengthHour*Math.sin(Math.PI/2 - t_hour*(Math.PI/180)));
    ctx.stroke();
    ctx.closePath();

    ctx.beginPath();
    ctx.strokeStyle =  "#000000";
    ctx.fillStyle = "#ffffff";
    ctx.lineWidth = 3;
    ctx.arc(xCenterClock, yCenterClock, 5, 0, 2*Math.PI, true);
    ctx.stroke();
    ctx.fill();
    ctx.closePath();
}