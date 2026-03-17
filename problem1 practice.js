function newPrice (currentPrice, Discount){

    if (typeof currentPrice !== "number" || typeof Discount !== "number") {
        return "invalid";
    }

    if (isNaN(currentPrice) || isNaN(Discount)  || !isFinite(currentPrice)  || !isFinite(Discount)){
        return "invalid";
    }

    if(currentPrice <0){
        return "invalid";
    }

    if (Discount < 0  ||  Discount>100 ){
        return "invalid";
    }

    const discountAmount = (currentPrice*Discount)/100;
    const finalPrice = currentPrice - discountAmount;

    return finalPrice.toFixed(3);
}