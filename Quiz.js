function getMonthName(number){
    Months = ["Invalid Month", "January","February","March","April","May","June","July","August","September","October","November","December"]

    if(number >= 1 && number  <= 12 ){
        return Months[number];
    }
    else{
        return Months[0];
    }
    
}

module.exports = getMonthName;