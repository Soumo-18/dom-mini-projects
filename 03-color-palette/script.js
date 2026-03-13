// const formatSelect = document.getElementById("format");
// const toneSelect = document.getElementById("tone");
// const button = document.getElementById("generateBtn");
// const palette = document.getElementById("palette");

// function randomRGB(tone) {
//   let min = 0;
//   let max = 255;

//   if (tone === "light") {
//     min = 150;
//     max = 255;
//   }

//   if (tone === "dark") {
//     min = 0;
//     max = 125;
//   }

//   const r = Math.floor(Math.random() * (max-min) + min);
//   const g = Math.floor(Math.random() * (max-min) + min);
//   const b = Math.floor(Math.random() * (max-min) + min);

//   return {r , g , b}
// }

// function rgbToHex(r, g, b) {
//    return "#" + [r,g,b].map((x)=>x.toString(16).padStart(2 , "0")).join("")
// }

// function generatePalette() {

//    palette.innerHTML = "";

//    for(let i =0 ; i<5; i++){
//          const {r , g , b} = randomRGB(toneSelect.value);

//          let color;

//          if(formatSelect.value === 'hex'){
//             color = rgbToHex(r,g,b)
//          }
//          else{
//             color = `rgb(${r}, ${g}, ${b})`
//          }

//          const div = document.createElement("div");
//          div.classList.add("color");

//          div.style.background = `rgb(${r}, ${g}, ${b})`;
//          div.textContent = color;

//          palette.appendChild(div)
//    }
// }

// button.addEventListener("click", generatePalette);

// generatePalette();










const formatSelect=document.getElementById('format')
const toneSelect=document.getElementById('tone')
const button=document.getElementById('generateBtn')
const palatte= document.getElementById('palette')

const colorCountInput = document.getElementById('colorCount');

function randomRGB(tone){
    let min=0
    let max=150

    if(tone=== 'light') {
        min=150
        max=255
    } else if(tone==='dark') {
        min=0
        max=125
    } 

    const r = Math.floor(Math.random()*(max-min)+min)
    const g = Math.floor(Math.random()*(max-min)+min)
    const b = Math.floor(Math.random()*(max-min)+min)

    return { r,g,b}
}

function rgbtoHex(r,g,b){
    return '#' +
     [r,g,b].map((x)=>{
        const hex = x.toString(16)
        return hex.padStart(2,'0')
    }).join('')

}

function generatePalatte(){
    palatte.innerHTML=''
    
    let count= parseInt(colorCountInput.value)
    if(count<=0) alert('Enter valid number')
    for(let i=0;i<count;i++){
        const {r,g,b}= randomRGB(toneSelect.value)
    let colorText

        if(formatSelect.value==='hex'){
            colorText=rgbtoHex(r,g,b)
        } else colorText=`rgb(${r},${g},${b})`

    const div= document.createElement('div')
    div.classList.add('color')

    div.style.background=`rgb(${r},${g},${b})`
    div.textContent=colorText

    div.addEventListener('click',()=>{
        navigator.clipboard.writeText(colorText)
        div.textContent='Copied'
        setTimeout(() => {
            div.textContent=colorText
        }, 500);
    })

    palatte.appendChild(div)
    }
    
}

button.addEventListener('click',generatePalatte)

generatePalatte()