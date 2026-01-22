// //challenge 1
// let arr =[10, null,9,undefined]
// let filteredArray = [];
// for(i=0;i<arr.length;i++){
//     if (typeof arr[i] === typeof 0){
//         console.log(arr[i]);
//     }
// }
// console.log(arr.map ((i)=> i+2));

// //same code in one line
// // we use reduce to reduce an array to a number
// // map we use to transform 
// //console.log(arr.filter((i) => type i == typeof 0));
// function myMap() from  "./script.js"
// function  
////////day1 // Implement the myMap, myFilter, and myReduce functions
// myMap function

// array.map ((valueAtindex,index]))=>i*2)
// let use_array = [1, 2, 3, 4, 5];
// export function myMap(use_array, callBack) {
//     let newArray = [];
//     for (let i = 0; i < use_array.length; i++) {
//         newArray.push(callBack(use_array[i]));
//         // newArray.push(callBack(use_array[i], i));
//     }
//     return newArray;
// }
// console.log(myMap(use_array, (item) => item * 2));
// // console.log(myMap(use_array, (ValueAtindex, index) =>  'value of ${index} ;${ValueAtindex} * 2'));


// // myFilter function
// export function myFilter(use_array, callBack) {
//     let filteredArray = [];	
//     for (let i = 0; i < use_array.length; i++) {
//         if (callBack(use_array[i],i , use_array)) {
//             filteredArray.push(use_array[i]);
//         }
//     }
//     return filteredArray;	
// }
// let nums = [10, null, 9, undefined]
// console.log(myFilter(nums, (item) => typeof item == typeof 0));

// //myReduce function
// export function myreduce(use_array, callBack, initialValue) {
//     let accumulator = initialValue;
//     for (let i = 0; i < use_array.length; i++) {
//         accumulator = callBack(accumulator, use_array[i]);
//     }
//     return accumulator;
// }
// console.log(myreduce([1, 2, 3, 4, 5], (accumulator, currentValue) => accumulator + currentValue, 0));
///////day2
// Create your product object
// let product = {
//     name: "Wireless Mouse",
//     id: 101,
//     price: 25.99,
//     category: "Electronics",
//     availability: true,
// };  
   

// // export your product object
// export { product }; 
// // console.log the object to view the output
// console.log(product);


// // TIP: Use the run button to run your JS Code
///////day3
// let currentDay = new Date();
// console.log(currentDay);
// export function formatDate(currentDate){
//     let date = currentDate.getDate();
//     let month = currentDate.getMonth() +1;
//     let year = currentDate.getFullYear();
//     if(month <10){
//         month = "0" + month;
//     }
//     return `${date}-${month}-${year}`;
// }

// console.log(formatDate(currentDay));
///////day4
class Singleton{
    
}