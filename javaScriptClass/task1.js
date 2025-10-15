// // // let arr= [0, 1, false, 2, '', 3, null, undefined, NaN]

// // // let output = arr.filter(Boolean);
// // // console.log(output)  

// // // let value = "2 + 3 * 4";

// // // let result=eval(value);
// // // console.log(result);


// // // let num=[1, 2, 3, 4, 5, 6]
// // // let box=[]
// // // let a=[]

// // // for(let i of num){
// // //     if (i%2==0) {
// // //         box.push(i)
// // //         console.log(box);    
// // //     }
// // //     else if (i%2!==0) {
// // //         a.push(i)
// // //         console.log(a);
        
// // //     }
// // // }
// // // console.log(...box,...a.reverse());


// // // let rows= 5

// // // for (let i=0; i<=rows; i++) {
// // //   console.log('*'.repeat(i));
// // // }

// // let row=5

// // for (let i=1 ;i<=row; i++) {
// //     let row =''

// // for (let j=1 ;j<=i; j++) {
// //         row += j
// //     }                 
// //     console.log(row)
// // }

// // let number=1234;
// // let output = number.toString().split('').map(Number);
// // console.log(output)

let numbers=[10,5,7,4,9,3]
let Largest=numbers[0]
    
for(let i=1;i<numbers.length;i++){
  if(numbers[i]>Largest){
  Largest=numbers[i] 
  }
}
console.log(Largest)    


//   //Description:
// //This project is a simple interactive game where the user chooses Rock, Paper, or Scissors, and the computer makes a random choice. The app then compares both choices, declares the winner

// //Praveen: Build a Rockâ€“Paperâ€“Scissors game using javascript
// //simply provide two choice staticaly



// let num=[1,2,3,4,5]
// let sum=0;
// for (let i of num ) {
//     sum +=i
// } console.log(sum)


    
// let numbers=[0,5,7,4,9,3]
// let Largest=numbers[0]
    
// for(let i=1;i<numbers.length;i++){
//   if(numbers[i]>Largest){
//   Largest=numbers[i]
//   }
// }
// console.log(Largest)



// let str="hello"
// let pattern=/^[a-z]+$/
// console.log(pattern.test(str));


// function reverseString(str){
// return str.split("").reverse().join("");
// }
// console.log(reverseString("hello"));




// function secondLargest(arr) {
//     let unique = [...new Set(arr)];
//     if (unique.length < 2) return null;
//     unique.sort((a, b) => b - a);
//     return unique[1];
// }

// console.log(secondLargest([10, 5, 20, 8, 20]));











