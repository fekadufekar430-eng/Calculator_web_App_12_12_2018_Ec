let history = document.getElementById('history');
let output = document.getElementById("output");
let display = document.querySelector(".display");
let keypad = document.querySelector(".keypad");


function adjustFontSize() {
    let textLength = output.innerHTML.length;  
    if (textLength <= 8) {
        output.style.fontSize = "32px"; 
    } else if (textLength <= 13) {
        output.style.fontSize = "26px"; 
    } else if (textLength <= 18) {
        output.style.fontSize = "20px";
    } else {
        output.style.fontSize = "16px"; 
    }
}

function clearAll(){
    history.innerHTML="0";
    output.innerHTML="0";

    adjustFontSize();
}

console.dir(output);
// // let history='0';
// // let output='0';

function appendValue(value){

    // this condition is for when use operators button use one at time is not repeat that operator blocked

    let lastChar = output.innerHTML.slice(-1);  
    const operators = ['+', '-', '*', '/' ,'%'];
    
    if (operators.includes(value) && operators.includes(lastChar)) {
       
        if (lastChar !== '-' && value === '-') {
            output.innerHTML += value;
            adjustFontSize();
            return;
        }
        
    //    otherwise, we can'nt append the value
        return; 
    }

// this condition is for when users enters operators
    if(output.innerHTML=="0" && value!="."){
        if(value=="-"||value=="+"||value=="*"||value=="/"||value=="%"){
            output.innerHTML +="";
        }
         else{
            output.innerHTML=value;
              return; 

        }      
    }


    // this condition is for when users enters numbers or operators in empty box it will not append the value different from 0. and -

    if(output.innerHTML==""){
         if (value == ".") {
            output.innerHTML="0"; 
         }
         else if (value == "-") {
            output.innerHTML = value;
            adjustFontSize();
            return;
        }
        else if (value == "+" || value == "*" || value == "/" || value == "." || value == "%") {
            output.innerHTML = "";
            adjustFontSize();
            return; 
        }
            
    }
    output.innerHTML+=value;
    adjustFontSize();
}



function deleteChar(){
    output.innerHTML=output.innerHTML.slice(0,-1);
    display.scrollTop=display.scrollHeight;
    keypad.scrollTop=keypad.scrollHeight;

    adjustFontSize();
}

function calculate(){
        let result=eval(output.innerHTML);
        const li = document.createElement('li');
        li.textContent = output.innerHTML;
        li.className = 'completed';
        history.appendChild(li);
        output.innerHTML=result;

        adjustFontSize();
    display.scrollTop=display.scrollHeight;
    keypad.scrollTop=keypad.scrollHeight;  
}


// ==========================================
// 2. KEYBOARD SUPPORT EVENT LISTENER
// ==========================================
document.addEventListener('keydown', function(event) {
    let key = event.key; // Get the pressed key from the keyboard

    // Handle numbers (0-9) and the decimal point (.)
    if ((key >= '0' && key <= '9') || key === '.') {
        appendValue(key);
    } 
    // Handle mathematical operators (+, -, *, /)
    else if (key === '+' || key === '-' || key === '*' || key === '/' || key === '%') {
        appendValue(key);
    } 
    // Handle calculation (Enter key or '=' sign)
    else if (key === 'Enter' || key === '=') {
        event.preventDefault(); // Prevent default browser behavior for Enter key
        calculate();      // Call your calculation function
    } 
    // Handle deleting the last character (Backspace key)
    else if (key === 'Backspace') {
        deleteChar(); // Call your delete character function
    } 
    // Handle clearing the whole screen (Escape key)
    else if (key === 'Escape') {
        clearAll(); // Call your clear/AC function
    }
});


