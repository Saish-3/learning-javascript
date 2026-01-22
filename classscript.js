console.log("hello world");
console.log("macoandy");
let fname = "saish"; let lname = "bhujbal";
let hey = `hey "world"`;
let hey2 = `'hey' ${fname} ${lname}`;
console.log(hey);
console.log(hey2);
let is_loggedIn = false;
let student = {
    name : "saish",
    age : 21,
    isloggedIn : true,
}
console.log(student);
console.log(student.age);
console.log(typeof 2+2+'1');
console.log(typeof "10" == 10);
fname = "10";
console.log( typeof fname);
fname+
//changed the type from string to number
console.log(typeof fname);
let counter = 1;//
//counter++;
console.log(counter);
//++counter;
console.log(++counter);
if (true) console.log( "inside if");
if (1) console.log( "inside if");
//same shit
let age = 18;
if (age >18){
    console.log("welcome")

}else if (age === "18"){
    console.log(" next yeart welcome")
}else{
    console.log("not welcome")
}
//FUNCTIONS
function speak(fname){
    console.log(`hello ${fname}`);
 
}
let fname2 = "saish";
//fuction call
speak("saish");
speak(fname);
//func refernce 
speak;
// const speakto = (fname2) => console.log(`hello ${fname2}`);
// console.log(typeof speakto);

// const speakto = (fname , lname) => {
//     console.log(`hello${fname2}${lname}`);

// }
function sumnum(p1, p2){

}
// function sumofnum(p1,p2){
//     return(p1+p2);
// }
// const sumofnum = (p1,p2) => p1+p2;
// console.log(sumofnum(1,4));
// const sumofnum = (p1,p2=1) => p1+ p2;
// console.log(sumofnum(1,3));
// alert("this is an alert box");
// prompt("this is a prompt box","saish");
// confirm("this is a confirm box"); 
// for(i = 0;i<3;i++){
//     alert(i);
//     if(i == 2) break;
// }
//switch case
age1 = 20;
switch(age1){
    case age1 > 20:
        console.log("age is less than 20 ")
    case age1 === 20:
        console.log("age is 20")
        break;

        default:
        console.log("enter valid number:")

}



let bname = "saish";
let result =[" "]
for(i=0;i<bname.length;i++){
    console.log(i)
    result = result + i + " ";
    

}
console.log(result)
console.log(typeof result)
// let a = 2;
// while(i <6){
//     console.log(i);
//     i++;
// }
// do {
//     console.log(i);
//     i++
// }while(i<6);
// while (true ){
//     console.log(i);
//     i++;
// }
const now = new Date();
console.log(now.getFullYear());
console.log(now.getDate());
console.log(now.getDay());
//asssignment
let arr = [];
let arr1 = [1,2,3,4,5,];
console.log(arr1.length)
console.log(arr1[0]);
console.log(arr1[arr1.length/2]);
let nusm = [1,2,3,4,5];
let sum = 0;
for(i=0;i<nusm.length;i++){
    sum = sum + nusm[i];

}
console.log(typeof sum);
let num1 = [1,2,3,4,5];
let result1 = num1.reduce((accumulator , currentvalue) => accumulator + currentvalue);
console.log(result1);
//callback function is a parameter to another function
// we use reduce to reduce an array to a number
// map we use to transform 
//map -> applied array ,retun new fresh array,accept->callback
//array.map((valueatindex,index))=>i+2
// let array =[1,2,3,4,5];
// function mymap(array, callback){
//     let newarray = [];
//     for(i=0;i<array.length;i++){
//         newarray.push(callback(array[i],i,array));
//         }
//         return newarray;
// }
// console.log(mymap(array,(valueAtIndex,index)=> `value at ${index} :` valueAtIndex * 2));
let array =[1,2,3,4,5];
 function mymap(array, callback){

    let newarray = [];
    for(i =0;i<array.length;i++){
        if(callback(array[i],i,array)){
            newarray.push(array[i]);

        }
    }
    return newarray;
 }
 let nums=[10,null,e]
 ////
 // Implement the myMap, myFilter, and myReduce functions
// myMap function

// array.map ((valueAtindex,index]))=>i*2)
let use_array = [1, 2, 3, 4, 5];
export function myMap(use_array, callBack) {
    let newArray = [];
    for (let i = 0; i < use_array.length; i++) {
        newArray.push(callBack(use_array[i]));
		// newArray.push(callBack(use_array[i], i));
    }
    return newArray;
}
console.log(myMap(use_array, (item) => item * 2));
// console.log(myMap(use_array, (ValueAtindex, index) =>  'value of ${index} ;${ValueAtindex} * 2'));


// myFilter function
export function myFilter(use_array, callBack) {
	let filteredArray = [];	
	for (let i = 0; i < use_array.length; i++) {
		if (callBack(use_array[i],i , use_array)) {
			filteredArray.push(use_array[i]);
		}
	}
	return filteredArray;	
}
let nums = [10, null, 9, undefined]
console.log(myFilter(nums, (item) => typeof item == typeof 0));

//myReduce function
export function myreduce(use_array, callBack, initialValue) {
    let accumulator = initialValue;
    for (let i = 0; i < use_array.length; i++) {
        accumulator = callBack(accumulator, use_array[i]);
    }
    return accumulator;
}
console.log(myreduce([1, 2, 3, 4, 5], (accumulator, currentValue) => accumulator + currentValue, 0));