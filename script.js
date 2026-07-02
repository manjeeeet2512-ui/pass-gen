const inputSlider = document.querySelector("[data-lengthSlider]");
const lengthDisplay = document.querySelector("[data-lengthNumber]");

const passwordDisplay = document.querySelector("[data-passwordDisplay]");
const copyBtn = document.querySelector("[data-copy]");
const copyMsg = document.querySelector("[data-copyMsg]");
const uppercaseCheck = document.querySelector("#uppercase");
const lowercaseCheck = document.querySelector("#lowercase");
const numbersCheck = document.querySelector("#numbers");
const symbolsCheck = document.querySelector("#symbols");
const indicator = document.querySelector("[data-indicator]");
const generateBtn = document.querySelector(".generateBtn");
const allCheckBox = document.querySelectorAll("input[type=checkbox]");
const symbols = "`-+/*&%$#@!~?><=";


let password = "";
let passwordLength = 10;
let checkCount = 0;
handleSlider();

function handleSlider() {
    inputSlider.value = passwordLength;
    lengthDisplay.innerText = passwordLength;
}

function setIndicator(color) {
    indicator.style.backgroundColor = color;
}

function getRndInteger(min, max) {
    return Math.floor(Math.random() * (max-min))+min;
}

function genRndNumber() {
    return getRndInteger(0, 10);
}

function genUpperCase() {
    return String.fromCharCode(getRndInteger(65, 91));
}

function genLowerCase() {
    return String.fromCharCode(getRndInteger(97, 123));
}

function genSymbols() {
    const randNum = getRndInteger(0, symbols.length);
    return symbols.charAt(randNum);
}

function calcStrength() {
    let hasUpper = false;
    let hasLower = false;
    let hasNum = false;
    let hasSym = false;
    if(uppercaseCheck.checked) hasUpper = true;
    if(lowercaseCheck.checked) hasLower = true;
    if(numbersCheck.checked) hasNum = true;
    if(symbolsCheck.checked) hasSym = true;

    if(hasLower && hasUpper && (hasNum || hasSym) && passwordLength>=8) {
        setIndicator("#0f0");
    } else if(
        (hasLower || hasUpper) && (hasNum || hasSym) && passwordLength>=6
    ){
        setIndicator("#0ff");
    }else{
        setIndicator("#f00");
    }
}

async function copyContent() {
    try{
        await navigator.clipboard.writeText(passwordDisplay.value);
        copyMsg.innerText = "copied";
    }
    catch(e){
        copyMsg.innerText = "Failed";
    }
    // to make copy wala visible
    copyMsg.classList.add("active");

    setTimeout( () => {
        copyMsg.classList.remove("active");
    }, 2000);
}

function shufflePassword(array){
    for(let i=array.length-1; i>0; i--){
        const j = Math.floor(Math.random()*(i+1));
        const temp = array[i];
        array[i] = array[j];
        array[j] = temp;
    }
    let str = "";
    array.forEach((el) => (str += el));
    return str;
}

function handleCheckBoxChange() {
    checkCount = 0;
    allCheckBox.forEach( (checkbox) => {
        if(checkbox.checked)
            checkCount++;
    });

    // special condition
    if(passwordLength<checkCount){
        passwordLength = checkCount;
        handleSlider();
    }
}


allCheckBox.forEach((checkbox) => {
    checkbox.addEventListener('change', handleCheckBoxChange);
})

inputSlider.addEventListener('input', (e) => {
    passwordLength = e.target.value;
    handleSlider();
})

copyBtn.addEventListener('click', () => {
    if(passwordDisplay.value)
        copyContent();
});

generateBtn.addEventListener('click', () => {
    // none of the checkbox are selected
    if(checkCount <= 0) return;

    if(passwordLength < checkCount){
        passwordLength = checkCount;
        handleSlider();
    }
    // remove old password
    password = "";

    // put the stuff mentioned by checkboxes
  /*  if(uppercaseCheck.checked) {
        password += genUpperCase();
    }

    if(lowercaseCheck.checked) {
        password += genLowerCase();
    }

    if(numbersCheck.checked) {
        password += genRndNumber();
    }

    if(symbolsCheck.checked) {
        password += genSymbols();
    }      */

    
    let funArr = [];

    if(uppercaseCheck.checked)
        funArr.push(genUpperCase);

    if(lowercaseCheck.checked)
        funArr.push(genLowerCase);

    if(numbersCheck.checked)
        funArr.push(genRndNumber);

    if(symbolsCheck.checked)
        funArr.push(genSymbols);

    //compulsery addition
    funArr.forEach((func) => (password += func()));

    //Remaining Addition
    for(let i=0; i<passwordLength-funArr.length; i++){
        let randIndex = getRndInteger(0, funArr.length);
        password += funArr[randIndex]();
    }
    
    //shuffle password
    password = shufflePassword(Array.from(password));

    // show in ui
    passwordDisplay.value = password;
    //ca;cilate Strength
    calcStrength();

});