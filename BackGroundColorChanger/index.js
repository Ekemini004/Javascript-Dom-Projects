const button = document.querySelector('button');
const BackGroundColor = document.querySelector('body');
const colorName = document.querySelector('h2');
let colorValue = '';
let newColorValue = '';



button.addEventListener('click', () =>{

    let finalColor = changeColor();
    BackGroundColor.style.backgroundColor = finalColor
    colorName.innerText = colorValue;
    


});




function changeColor(){
    let red = Math.floor(Math.random() * 256);
    let green = Math.floor(Math.random() * 256);
    let blue = Math.floor(Math.random() * 256);


    colorValue = `#${red.toString(16).toUpperCase()}${green.toString(16).toUpperCase()}${blue.toString(16).toUpperCase()}`;
   


   
     
    return `rgb(${red}, ${green}, ${blue})`;
}
