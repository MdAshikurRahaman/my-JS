function gonoVote(array) {
    if (!Array.isArray(array)) {
        return "Invalid";
    }

    let haCount = 0;
    let naCount = 0;

    for (let vote of array) {
        if (vote === "ha") {
            haCount++;
        } else if (vote === "na") {
            naCount++;
        } else {
            return "Invalid"; // any other value is not allowed
        }
    }

    if (haCount > naCount) return true;
    if (haCount === naCount) return "equal";
    return false;
}