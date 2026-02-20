function checkBudget(){
    let budget = parseFloat(prompt("Enter your budget amount:"));
    let price = parseFloat(prompt("Enter the item price:"));
    let savings = parseFloat(prompt("Enter your saving(optional, enter 0 if none):"));
    let totalMoney = budget + savings;

    if(totalMoney >= price){
        alert("You can afford it");
    } else{
        let difference = price - totalMoney;
        alert("You can't afford it. You need "+ difference +"more.");
    }


console.log("Budget:", budget);
console.log("Price:", price);
console.log("Savings:", savings);
console.log("Total Money:",totalMoney);
}