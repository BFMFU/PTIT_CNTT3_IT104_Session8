function fusion(obj1, obj2) {
    return Object.assign(Object.assign({}, obj1), obj2);
}
let obj1 = {
    name: "Nam",
    age: 10,
};
let obj2 = {
    email: "abc@example.com",
    phone: "0987654321"
};
let result = fusion(obj1, obj2);
console.log(result);
