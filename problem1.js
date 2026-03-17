function newPrice(currentPrice, discount) {
    // Check if both inputs are actual numbers
    if (typeof currentPrice !== 'number' || typeof discount !== 'number') {
        return "Invalid";
    }
    
    // Handle NaN, Infinity, etc.
    if (isNaN(currentPrice) || isNaN(discount) || !isFinite(currentPrice) || !isFinite(discount)) {
        return "Invalid";
    }
    
    // Price can't be negative in real life
    if (currentPrice < 0) {
        return "Invalid";
    }
    
    // Discount must be between 0 and 100 inclusive
    if (discount < 0 || discount > 100) {
        return "Invalid";
    }
    
    // Calculate final price
    const discountAmount = (currentPrice * discount) / 100;
    const finalPrice = currentPrice - discountAmount;
    
    // Return with exactly 3 decimal places
    return finalPrice.toFixed(3);
}