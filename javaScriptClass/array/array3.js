arr=[1,2,3,4,5]
arr.pop()
console.log(arr);


arr.unshift('blue','red')
console.log(arr);


console.log(arr.indexOf('red'));

console.log(arr.includes(2));




// //higher order function

let colors=['red','orange','blue','yellow','green','orange']

let colorLength=colors.map((clr)=> clr.length)
console.log(colorLength);

let number=[1,2,3,4,5,6]
let cube=number.map(n=>n**3)
console.log(cube); 


let cube1=number.map(n=>n*2)
console.log(cube1);


let newcolor=colors.map(m=>m+' '+'color')
console.log(newcolor);


 

 let a=[1,2,3,4,5]
 let number1=a.filter(n=>n<4)
 console.log(number1);
 

 let b=[-1,2,-3,4,-5,6,-7,8,-9,10,19,11,1,25,26]


//positive value;

 let positive=b.filter(n=>n>0)
console.log(positive);

//negative value;

let negative=b.filter(n=>n<0)  
console.log(negative);


let r=b.filter(m=>m>=10 && m<=20)
console.log(r);


let clr=['red','black','green','yellow','white']

let color=clr.filter(c=>c.indexOf('yellow'))
console.log(color);






