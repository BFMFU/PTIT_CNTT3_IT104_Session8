function fusion<T extends object,U extends object>(obj1:T,obj2:U){
    return {...obj1,...obj2};
}

let obj1 ={
    name:"Nam",
    age:10,
}

let obj2={
    email:"abc@example.com",
    phone:"0987654321"
}

let result= fusion(obj1,obj2);

console.log(result);
