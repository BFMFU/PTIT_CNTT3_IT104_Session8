function findElement<T>(array:T[], value:T): T|undefined{
    for(const element of array){
        if(element===value){
            return element;
        }
    }
    return undefined;
}

console.log(findElement([1,2,3,4,5,6,7], 8));
console.log(findElement(["chatgpt", "compilot", "grok"], "chatgpt"));
