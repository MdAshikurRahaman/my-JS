function analyzeText(str) {
    // Step 1: Check if input is actually a string
    if (typeof str !== 'string') {
        return "Invalid";
    }

    // Step 2: Remove all spaces and count characters (token = length without spaces)
    const textWithoutSpaces = str.replace(/\s+/g, ''); // remove all whitespace
    const token = textWithoutSpaces.length;

    // Step 3: If string is empty or only spaces → still valid, but no words
    if (token === 0) {
        return "Invalid"; // as per sample where " " → Invalid
    }

    // Step 4: Split into words (using any whitespace as separator)
    const words = str.trim().split(/\s+/);

    // Step 5: Find the longest word (first one if multiple have same length)
    let longestWord = "";
    for (let word of words) {
        if (word.length > longestWord.length) {
            longestWord = word;
        }
    }

    // Step 6: Return the required object
    return {
        longwords: longestWord,
        token: token
    };
}