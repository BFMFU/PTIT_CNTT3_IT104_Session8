function findLongestUniqueWord<T extends string>(sentence: T): T {
    let words = sentence.split(/\s+/);
    let longestWord = "" as T;

    function hasUniqueChars(word: string): boolean {
        let seen = new Set<string>();
        for (let char of word) {
            if (seen.has(char)) return false;
            seen.add(char);
        }
        return true;
    }

    for (let word of words) {
        if (hasUniqueChars(word) && word.length > longestWord.length) {
            longestWord = word as T;
        }
    }

    return longestWord;
}

let sentence = "hello world apple banana orange pumpkin cucumber";
console.log(findLongestUniqueWord(sentence));
