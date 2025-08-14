function findFirstDivideTo2<T>(array:T[]): T|undefined{
    for(let element of array){
        const num=Number(element)
        if(!isNaN(num) && num%2===0){
            return element;
        }
    }
    return undefined;    
}


let array1= [123,"chau", 93, 1, 20];
let array2=['mck', 'biz', 'curler'];

let result1=findFirstDivideTo2(array1);
let result2=findFirstDivideTo2(array2);

console.log(result1);
console.log(result2);