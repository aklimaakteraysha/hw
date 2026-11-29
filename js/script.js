// Screen 
let errorLogin = document.getElementById("errorLogin");
let loginScreen = document.getElementById("loginScreen");
let dashboardScreen = document.getElementById("dashboardScreen");
let mobileNumber = document.getElementById("mobileNumber");
let pin = document.getElementById("pin");
let loginBtn = document.getElementById("loginBtn");
let logoutBtn = document.getElementById("logoutBtn");

//  Section 
let addMoneySection = document.getElementById("addMoneySection");
let cashoutSection = document.getElementById("cashoutSection");

let addMoneyOption = document.getElementById("addMoneyOption");
let cashoutOption = document.getElementById("cashoutOption");

// Balance & Add Money Elements 
let currentBalance = document.getElementById("currentBalance");
let addAmount = document.getElementById("addAmount");
let addPin = document.getElementById("addPin");
let addMoneyBtn = document.getElementById("addMoneyBtn");
let errorAddMoney = document.getElementById("errorAddMoney");

//  Cashout 
let agentNumber = document.getElementById("agentNumber");
let cashoutAmount = document.getElementById("cashoutAmount");
let cashoutPin = document.getElementById("cashoutPin");
let cashoutBtn = document.getElementById("cashoutBtn");
let errorCashout = document.getElementById("errorCashout");


//  Login 
loginBtn.addEventListener("click", () => {
    if (mobileNumber.value.length !== 11 || pin.value !== "1234") {
        errorLogin.removeAttribute("hidden");
    } else {
        errorLogin.setAttribute("hidden", true);
        loginScreen.setAttribute("hidden", true);
        dashboardScreen.removeAttribute("hidden");
    }
});


// Toggle Sections 
addMoneyOption.addEventListener("click", () => {
    addMoneySection.removeAttribute("hidden");
    cashoutSection.setAttribute("hidden", true);

    addMoneyOption.classList.add("active-tab");
    cashoutOption.classList.remove("active-tab");
});

cashoutOption.addEventListener("click", () => {
    cashoutSection.removeAttribute("hidden");
    addMoneySection.setAttribute("hidden", true);

    cashoutOption.classList.add("active-tab");
    addMoneyOption.classList.remove("active-tab");
});


// Add Money 
addMoneyBtn.addEventListener("click", () => {
    let amount = parseFloat(addAmount.value);
    let balance = parseFloat(currentBalance.innerText);

    if (addPin.value !== "1234" || isNaN(amount) || amount <= 0) {
        errorAddMoney.removeAttribute("hidden");
    } else {
        errorAddMoney.setAttribute("hidden", true);
        currentBalance.innerText = balance + amount;
        addAmount.value = "";
        addPin.value = "";
    }
});


// Cashout 
cashoutBtn.addEventListener("click", () => {
    let amount = parseFloat(cashoutAmount.value);
    let balance = parseFloat(currentBalance.innerText);

    if (agentNumber.value.length !== 11 || cashoutPin.value !== "1234" || isNaN(amount) || amount <= 0 || amount > balance) {
        errorCashout.removeAttribute("hidden");
    } else {
        errorCashout.setAttribute("hidden", true);
        currentBalance.innerText = balance - amount;
        cashoutAmount.value = "";
        cashoutPin.value = "";
    }
});