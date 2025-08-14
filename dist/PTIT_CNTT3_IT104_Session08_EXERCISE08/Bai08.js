function partialUpdate(obj, update) {
    return Object.assign(Object.assign({}, obj), update);
}
console.log(partialUpdate({ name: "Alice", age: 20, job: "Developer" }, { age: 31 }));
console.log(partialUpdate({ name: "Alice", age: 20, job: "Developer" }, { name: "Bob", job: "Designer" }));
