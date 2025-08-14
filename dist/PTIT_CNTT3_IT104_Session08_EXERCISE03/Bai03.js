function reverseArray(array) {
    let j = array.length - 1;
    for (let i = 0; i < array.length / 2; i++) {
        let temp = array[i];
        array[i] = array[j];
        array[j] = temp;
        j--;
    }
    console.log(array);
}
reverseArray([1, 2, 3]);
reverseArray(['a', 'b', 'c']);
