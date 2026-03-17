function validOtp(otp){
    // Step 1: Check if input is actually a string
    if (typeof otp !== 'string') {
        return "Invalid";
    }

    // Step 2: Check exact length = 8 characters
    if (otp.length !== 8) {
        return false;
    }

    // Step 3: Must start with "ph-"
    if (!otp.startsWith("ph-")) {
        return false;
    }

    // If all checks pass → valid OTP
    return true;
}