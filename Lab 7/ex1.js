function transformToObjects(listOfNumbers) {
    let result = [];
    result = listOfNumbers.map(number => {return {val: number}});

    return result;
}

console.log(transformToObjects([1,2,3]));
console.log(transformToObjects([44]));