function flattens(arr) {
    let result = [];
    for (let element of arr) {
        if (Array.isArray(element)) {
            result = result.concat(flattens(element));
        }
        else {
            result.push(element);
        }
    }
    return result;
}
console.log(flattens([1, [2, [3, 4], 5], 6]));
