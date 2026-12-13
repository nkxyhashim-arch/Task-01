 

// Student Expense Manager

var studentName = "Hashem";
var budget = 100;
var expenses = [20, 15, 10];

function calculateExpenses() {

    var total = 0;

    // Calculate total expenses
    for (var i = 0; i < expenses.length; i++) {
        total = total + expenses[i];
    }

    var remaining = budget - total;

    console.log("Student: " + studentName);
    console.log("Budget: " + budget);
    console.log("Total Expenses: " + total);
    console.log("Remaining Money: " + remaining);

    // Check remaining money
    if (remaining > 0) {
        console.log("You still have money!");
    }
    else if (remaining == 0) {
        console.log("Your budget is finished!");
    }
    else {
        console.log("You spent more than your budget!");
    }
}

// Add new expense
function addExpense(amount) {

    if (amount > 0) {
        expenses.push(amount);
        console.log("Expense added successfully!");
    }
    else {
        console.log("Invalid expense!");
    }
}

// Call functions
addExpense(25);
calculateExpenses();
