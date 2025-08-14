function findLongestUniqueWord(sentence) {
    let words = sentence.split(/\s+/);
    let longestWord = "";
    function hasUniqueChars(word) {
        let seen = new Set();
        for (let char of word) {
            if (seen.has(char))
                return false;
            seen.add(char);
        }
        return true;
    }
    for (let word of words) {
        if (hasUniqueChars(word) && word.length > longestWord.length) {
            longestWord = word;
        }
    }
    return longestWord;
}
let sentence = "hello world apple banana orange pumpkin cucumber";
console.log(findLongestUniqueWord(sentence));
