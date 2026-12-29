let balance = 15000;
const amount = 5000;
const dailyLimit = 10000;

if (!Number.isFinite(amount) || amount <= 0) {
    console.log("Invalid amount");
}
else if (amount % 100 !== 0) {
    console.log("Enter multiples of 100");
}
else if (amount > balance) {
    console.log("Insufficient balance");
}
else if (amount > dailyLimit) {
    console.log("Daily limit exceeded");
}
else {
    balance -= amount;

    console.log("Withdrawal successful");
    console.log(`Withdrawn Amount: Rs.${amount}`);
    console.log(`Remaining Balance: Rs.${balance}`);
}