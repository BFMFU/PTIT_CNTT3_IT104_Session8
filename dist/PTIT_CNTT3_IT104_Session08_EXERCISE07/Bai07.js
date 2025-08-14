function flatten(array) {
    let T = [];
    for (let element of array) {
        T = T.concat(element);
    }
    return T;
}
let rs = flatten([['apple', 'banana'], ['cherry'], ['date', 'elderberry']]);
console.log(rs);
