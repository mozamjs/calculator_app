
const display = document.getElementById("display");

const buttons = document.querySelectorAll("button");

for(let i = 0; i < buttons.length; i++)
{
    buttons[i].addEventListener("click", function (){
        let value = this.innerText;

        if (value === "C")
        {
            display.value = "";
        }
        else if (value === "=")
        {
            display.value = eval(display.value);
        }
        else {

            let lastchar = display.value.slice(-1);

            // prevent double operators (your STEP 1 logic)
            if("+-*/".includes(value) && "+-*/".includes(lastchar))
            {
                return;
            }

            if(value === "."){
                let parts =  display.value.split(/[\+\-\*\/]/);
                let lastpart = parts[parts.length -1];

                if(lastpart.includes("."))
                {
                    return;
                }
            }
                display.value += value;
        }
    });
}



document.addEventListener("keydown", function (event){
    let key = event.key;

    //numbers
    if(!isNaN(key))
    {
        display.value += key;
    }

    //operators

    else if  ("+-*/".includes(key)) {
        let lastChar = display.value.slice(-1);
        if ("+-*/".includes(lastChar)) return;
        display.value += key;
    }

    // decimal
    else if (key === ".") {
        let parts = display.value.split(/[\+\-\*\/]/);
        let lastPart = parts[parts.length - 1];
        if (!lastPart.includes(".")) {
            display.value += ".";
        }
    }


      // enter = calculate
    else if (key === "Enter") {
        try {
            display.value = eval(display.value);
        } catch {
            display.value = "Error";
        }
    }


    // backspace = delete last
    else if (key === "Backspace") {
        display.value = display.value.slice(0, -1);
    }

    // escape = clear
    else if (key === "Escape") {
        display.value = "";
    }


});
