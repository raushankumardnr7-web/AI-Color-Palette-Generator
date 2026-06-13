let colors = [];


function randomColor(){

let letters = "0123456789ABCDEF";

let color = "#";


for(let i=0;i<6;i++){

color += letters[Math.floor(Math.random()*16)];

}

return color;

}


// Generate Palette

function generate(){

colors=[];


for(let i=1;i<=4;i++){

let color = randomColor();


document.getElementById("c"+i)
.style.background = color;


document.getElementById("h"+i)
.innerHTML = color;


colors.push(color);

}


document.getElementById("gradient")
.style.background =
`linear-gradient(90deg,${colors.join(",")})`;

}


generate();


// Copy HEX

document.querySelectorAll("span")
.forEach(text=>{

text.onclick = function(){

navigator.clipboard.writeText(this.innerHTML);

alert("Copied " + this.innerHTML);

}

});



// Save Favorites

function savePalette(){

let data =
JSON.parse(localStorage.getItem("palettes")) || [];


data.push(colors);


localStorage.setItem(
"palettes",
JSON.stringify(data)
);


showFavorites();

}


// Display Favorites

function showFavorites(){

let box =
document.getElementById("favorites");


box.innerHTML="";


let data =
JSON.parse(localStorage.getItem("palettes")) || [];


data.forEach(item=>{


let div =
document.createElement("div");


div.className = "favorite";


div.style.background =
`linear-gradient(45deg,${item})`;


box.appendChild(div);


});

}


showFavorites();




// Download Palette

function download(){

let text =
"AI Color Palette\n\n" +
colors.join("\n");


let file =
new Blob([text],{
type:"text/plain"
});


let a =
document.createElement("a");


a.href =
URL.createObjectURL(file);


a.download =
"palette.txt";


a.click();

}