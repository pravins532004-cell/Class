

// function data(name,age,phonenumber){
//     let sum=[name,age,phonenumber]
//    console.log(sum);
// }
// data('praveen',21,'this number is linked')


// function division(a,b){
//     let sum= a/b
//     console.log(sum);
// }
// division(50,5)
                 

// function name(num){
//  if (num%2==0){
//      console.log(" is even number");
//  }
//  else{
//      console.log("is odd number");
//  }
// }
// name(3)
     
// function name(num){
//     if (num%2==0) {
//         console.log("is prime number");
//     }
//     else{
//         console.log("not prime number");
        
//     }
// }
// name(12)

// function fact(num){
//     let a=1
//  for(let i=num; i>1; i--){
//  a=a*i
//  }
//  console.log(a);
// }
// fact(10)



function removeduplicate(n){
   let r=[] 
for(let i of n){
    if (!(r.includes(i))) {
        r.push(i)
    }
 }
console.log(r);
}
removeduplicate([1,2,2,3,4,5,5])
