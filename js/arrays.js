//* arrays syntext

let X = ["A", "B", "C"] // this is an array
// arrays count start from zero so the A item is index 0

console.log(X) // will print the whole array
console.log(X[0]) // will print A
X.length // shows how many items in the array
X.push() // will add an item to the end of the array

X.push("Z") //added Z to the end of the array
console.log(X) // prints the new array

//* nested arrays

let Y = [
    ["a", "b", "c"], 
    ['x', 'y', 'z']
] // this is a nested array syntex 

console.log(Y) // will print both nested arrays 

Y[0] // this will fetch the first array
Y[0][0] // this will fetch the first item in the first array
// the first square bracet is for the array and the second is for the item
console.log(Y[1][2]) // will print the third item in the second array

console.log(Y[0][0]) // will print a
Y[0][0] = 'T' // will change the first item in the first array to T
console.log(Y[0][0]) // will print T

Y[0].push('d') // will add an item to the end of the first array
console.log(Y[0]) // will print new array

//* to get the last value in an array you have 2 options

//both of those will show the last value in the array
console.log(X[X.length-1]) // this will work for every browser and device 
console.log(X.at(-1)) //! this is a new feature that might not work with old systems
