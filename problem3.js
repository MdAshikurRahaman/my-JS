function finalScore(omr) {
    // Step 1: Check if input is actually an object (and not null)
    if (!omr || typeof omr !== 'object' || Array.isArray(omr)) {
        return "Invalid";
    }

    // Step 2: Check if all required properties exist and are numbers
    if (
        typeof omr.right !== 'number' ||
        typeof omr.wrong !== 'number' ||
        typeof omr.skip  !== 'number' ||
        isNaN(omr.right) ||
        isNaN(omr.wrong) ||
        isNaN(omr.skip)
    ) {
        return "Invalid";
    }

    // Step 3: Check if values are non-negative
    if (omr.right < 0 || omr.wrong < 0 || omr.skip < 0) {
        return "Invalid";
    }

    // Step 4: Check total must be exactly 100
    const total = omr.right + omr.wrong + omr.skip;
    if (total !== 100) {
        return "Invalid";
    }

    // Step 5: Calculate score according to BCS rules
    // right → +1 each
    // wrong → -0.5 each
    // skip  → 0
    const score = (omr.right * 1) + (omr.wrong * -0.5) + (omr.skip * 0);

    // Step 6: Round to nearest integer
    return Math.round(score);
}