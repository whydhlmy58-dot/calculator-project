const screen = document.getElementById("screen");
const historyText = document.getElementById("history");

function appendValue(value){
    screen.value += value;
}

function clearScreen(){
    screen.value = "";
    historyText.textContent = "";
}

function deleteLast(){
    screen.value = screen.value.slice(0,-1);
}

function calculate(){

    try{

        let expression = screen.value;

        expression = expression.replace(/%/g,"/100");

        let result = eval(expression);

        historyText.textContent = screen.value + " =";

        screen.value = result;

    }catch{

        screen.value = "Error";

    }

}