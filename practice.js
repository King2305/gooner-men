const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Enter the month (1-12): ", (answer) => {
    const monthnum = Number(answer);

    if(monthnum === 1){
        console.log("Your Month is January");
    }
    else if(monthnum === 2){
        console.log("Your Month is February");
    }
    else if(monthnum === 3){
        console.log("Your Month is March");
    }
    else if(monthnum === 4){
        console.log("Your Month is April");
    }
    else if(monthnum === 5){
        console.log("Your Month is May");
    }
    else if(monthnum === 6){
        console.log("Your Month is June");
    }
    else if(monthnum === 7){
        console.log("Your Month is July");
    }
    else if(monthnum === 8){
        console.log("Your Month is August");
    }
    else if(monthnum === 9){
        console.log("Your Month is September");
    }
    else if(monthnum === 10){
        console.log("Your Month is October");
    }
    else if(monthnum === 11){
        console.log("Your Month is November");
    }
    else if(monthnum === 12){
        console.log("Your Month is December");
    }
    else{
        console.log("Invalid Month");
    }

    rl.close();
});