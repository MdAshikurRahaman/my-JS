     // Problem-01
function newPrice(currentPrice,discount){
    if(typeof currentPrice !=="number"|| typeof discount !=="number"){
        return "Invalid";
    }
    if(discount<0||discount>100){
        return "Invalid";
    }
    const discountAmount=(currentPrice*discount)/100;
    const newPrice= currentPrice-discountAmount;
    return newPrice.toFixed(3);

}

    // Problem-02
function validOtp(otp){
    if( typeof otp !== "string"){
        return "Invalid";
    }
    if (otp.length===8 && otp.startsWith("ph-")){
        return true;
    }
    return false;
}


    // Problem-03
function finalScore(omr){
    if (typeof omr !== "object"||omr=== null|| Array.isArray(omr)){
        return "Invalid";
    }
    let omr_score={right: omr.right,wrong: omr.wrong,skip:omr.skip};
    if( typeof omr_score.right!=="number"||typeof omr_score.wrong!=="number"||typeof omr_score. skip!=="number"){
        return "Invalid";
    }
    if(omr_score.right+omr_score.wrong+omr_score.skip !==100){
        return"Invalid";
    }
    let right=omr_score.right*1;
    let wrong=omr_score.wrong*0.5;
    let total_Score=right-wrong;
    return Math.round(total_Score);
}

    // Problem-04
function gonoVote(array){
    if(!Array.isArray(array)){
        return "Invalid";
    }
    let havote=0;
    let navote=0;
    for(let vote of array){
        if(vote==="ha"){
            havote++;
        }
        else if (vote==="na"){
            navote++;
        }
    }
    if(havote>navote){
        return true;
    }
    else if(havote===navote){
        return "equal";
    }
    else{
        return false;
    }
}

    // Problem-05
function analyzeText(string) {
    if (typeof string !== "string" || string.length<=0) {
        return "Invalid";
    }
    let words = string.split(" ");
    let longestWord = "";
    for (let word of words) {
        if (word.length > longestWord.length) {
            longestWord = word;
        }
    }
    let tokencount = string.split(" ").join("").length;
    return {
        longwords: longestWord,
        token: tokencount
    };
}