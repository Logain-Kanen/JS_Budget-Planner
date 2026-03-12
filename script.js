// global variables
let totalIncome = 0;
let monthlyExpense = 0;
let rentExpense = 0;
let utilitiesExpense = 0;
let groceriesExpense = 0;
let transportationExpense = 0;
let entertainmentExpense = 0;
let miscellaneousExpense = 0;
let savingsGoal = 0;
// salary
function addSalary(){
    let salaryInput = document.getElementById("salaryInput");
    let salary = salaryInput.value;
    if (salary>0){
        totalIncome = parseInt(salary);
        updateSummary();
    }
}
// expense funcs
function addRent(){
    let rentInput = document.getElementById("rentInput");
    let amount = rentInput.value;
    if (amount>0){
        rentExpense=parseInt(amount);
        updateSummary();
    }
}
function addUtilities(){
    let utilitiesInput = document.getElementById("utilitiesInput");
    let amount = utilitiesInput.value;
    if (amount>0){
        utilitiesExpense=parseInt(amount);
        updateSummary();
    }
}
function addGroceries(){
    let groceriesInput = document.getElementById("groceriesInput");
    let amount = groceriesInput.value;
    if (amount>0){
        groceriesExpense=parseInt(amount);
        updateSummary();
    }
}
function addTransportation(){
    let transportationInput = document.getElementById("transportationInput");
    let amount = transportationInput.value;
    if (amount>0){
        transportationExpense=parseInt(amount);
        updateSummary();
    }
}
function addEntertainment(){
    let entertainmentInput = document.getElementById("entertainmentInput");
    let amount = entertainmentInput.value;
    if (amount>0){
        entertainmentExpense=parseInt(amount);
        updateSummary();
    }
}
function addMiscellaneous(){
    let miscellaneousInput = document.getElementById("miscellaneousInput");
    let amount = miscellaneousInput.value;
    if (amount>0){
        miscellaneousExpense=parseInt(amount);
        updateSummary();
    }
}
function setSavingsGoal(){
    let savingsInput = document.getElementById('savingsInput');
    let amount = savingsInput.value;
    if (amount>0){
        savingsGoal=parseInt(amount);
        updateSummary();
    }
}

// update func
function updateSummary(){
    // monthly
    let housingExpenses = utilitiesExpense + rentExpense;
    let livingExpenses = groceriesExpense + transportationExpense;
    let otherExpenses = miscellaneousExpense + entertainmentExpense;
    let totalExpenses = housingExpenses + livingExpenses + otherExpenses;
    let remainingBudget = totalIncome - totalExpenses;
    document.getElementById('totalIncome').textContent=totalIncome;
    document.getElementById('housingExpenses').textContent=housingExpenses;
    document.getElementById('livingExpenses').textContent=livingExpenses;
    document.getElementById('otherExpenses').textContent=otherExpenses;
    document.getElementById('totalExpenses'). textContent=totalExpenses;
    document.getElementById('remainingBudget').textContent=remainingBudget;
    document.getElementById('actualSavings').textContent=remainingBudget;
    document.getElementById('savingsGoal').textContent=savingsGoal;
    // yearly
    let yearlyIncome = totalIncome * 12;
    let yearlyExpenses = totalExpenses * 12;
    let yearlySavings = yearlyIncome - yearlyExpenses;
    document.getElementById('yearlyIncome').textContent = yearlyIncome;
    document.getElementById('yearlyExpenses').textContent = yearlyExpenses;
    document.getElementById('yearlySavings').textContent = yearlySavings;
}