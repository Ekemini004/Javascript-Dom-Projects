const increase_btn = document.getElementById('increase-btn');

const decrease_btn = document.getElementById('decrease-btn');

const reset_btn = document.getElementById('reset-btn');

const counter_value = document.getElementById('main-value');

const pop_up_message = document.createElement('p');

pop_up_message.innerText = "Counter cannot be decreased less than 0";

pop_up_message.style.color = "white";

const container = document.querySelector('.container');




increase_btn.onclick = increaseCount;
decrease_btn.onclick = decreaseCount;
reset_btn.onclick = resetCount;

//let newCount = decreaseCount;
//if(newCount == 0){
   // let counter = counter_value.innerText;
   // counter = counter_value.style.color = "red";
//}




function increaseCount(){
    counter_value.style.color = "grey";  
    let counter = counter_value.innerText;
    counter++;
    counter_value.innerText = counter;
    pop_up_message.remove();


}



function decreaseCount(){
    let counter = counter_value.innerText;
    if(counter == 0){
        counter = 0;
        counter_value.style.color = "red";
        container.appendChild(pop_up_message);
    }else{
    
    counter_value.style.color = "grey";    
    counter--;
    counter_value.innerText = counter;
    pop_up_message.remove();
    

    }
 
return counter;
}

function resetCount(){

    let counter = counter_value.innerText;
    counter = 0;
    counter_value.innerText = counter;
}
