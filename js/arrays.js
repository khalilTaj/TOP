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

//* adding and removing from an array

let arr = ['a', 'b', 'c', 'd']

arr.pop() // will remove the last value therefor here the d
arr.push('z') // will add the d as the last value
arr.shift() // will remove the first value which here is the a
arr.unshift('x') // will add the first value to be x

//* using .length

arr.length = 3 // this here will make the array that lengt, here is it making it 3 items long
console.log(arr) 

//! do not use it to make the arry longer than what it really is which is called ghost items 
// arr.length = 10 //! this will make ghost items and will cause issues
// arr.length = 0 //! will clear an array

//* array using new Array()

let Z = new Array('a', 's', 'd') // tihs is an array
// typicaly not used due to it being more advanced and longer to write
let ghost = new Array(2) //! here we made an array that has the length of 2 but no items
