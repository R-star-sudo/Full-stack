let balance = 15000;
const amount = 5000;
const dailyLimit = 10000;
if(amount<=0){
    console.log("invalid input");
}
else if(amount>balance){
    console.log("Insufficinet balance");
}
else if(amount>dailyLimit){
    console.log("daily limit exveeded");
}
else if(amount%100!=0){
    console.log("enter multiples of 100");
}
else{
    console.log("withdrawl successful");
    console.log(`withdrwan amount Rs. ${amount}`);
    console.log(`Remaining Balance:Rs.${balance-amount}`);
}
