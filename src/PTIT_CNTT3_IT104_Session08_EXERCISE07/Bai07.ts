function flatten<T>(array:T[][]): T[]{
    let T:T[]= [];
    for(let element of array){
        T=T.concat(element);
    }
    return T;
}

let rs= flatten([['apple', 'banana'], ['cherry'], ['date', 'elderberry']]);
console.log(rs);
