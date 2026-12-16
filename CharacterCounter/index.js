const input_box = document.querySelector('.input-box');
const characterCount = document.querySelector('.characterCount');
const warningMessage = document.querySelector('.warningMessage');
let maxValue = 200;
input_box.value = '';
let count =  0;

input_box.addEventListener('input', ()=>{

if(count < 200){    

count = input_box.value.length;

characterCount.textContent = `${count}/${maxValue}`;

if(count > maxValue * 0.75){
    characterCount.style.color = 'yellow';
    warningMessage.style.color = 'yellow';
    warningMessage.textContent = `${maxValue - count} characters left.`;


}


}else{
    input_box.readOnly = true;
}

});



