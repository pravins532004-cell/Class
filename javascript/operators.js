//Arithmetic operator: + - / * %(remainder)  **(exponent- power)

console.log(10+12);

console.log(10/3);
console.log(10%3);

console.log(2**3);

//comparison operator  > < >= <=  == === != !== (it will return value)
let mark1=56;
let mark2=89;

console.log(mark1>mark2);


let userPasword='admin123'

let userTypedpassword='admin123'

console.log(userPasword==userTypedpassword);

console.log('--------------------');

console.log(10=='10'); //it will check values only not datatype
console.log(10==='10'); //it will check values and also dtatype(STRICT EQUALITY)

//LOGICAL OPERATOR (AND - &&  OR- || NOT- !)

var name='virat'
var secndNme='kholi'

console.log(name=='virat' || secndNme=='kdfghjkl');

let userResp=false

console.log(!userResp);



if(userResp){
    console.log('user is responding');
    
}


// let coin='head'

// if(coin=='head'){
//     console.log('csk won the toss');
    
// }else{
//     console.log('mi won the toss');
    
// }




if(name=='virat' || secndNme=='kdfghjkl')
{
    console.log('this is virat');
    
}else{
    console.log('this is not virat');
    
}

//find the area of circle
let r=10

let Area=3.14*(r**2)
console.log(Area)


//ternary operator  ? :   (misc opertor, conditional operator)
let coin='head'

// if(coin=='head'){
//     console.log('csk won the toss');
    
// }else{
//     console.log('mi won the toss');
    
// }


coin=='tail' ?  console.log('csk won the toss') : console.log('mi won the toss')

//assignment operator  += -= *= /= 
let cart=1;
cart+=5   // cart=cart+5

console.log(cart);


// ++ -- 

let a=10
console.log(++a);
//here we preincrement and post increament  (i++ abd ++i)

let val=10
console.log(val++);
console.log(val);


let val1=20
console.log(++val1);


//ranging numbers

let age=26;

if(age>=18 && age<=25){
    console.log('correctly splitted');
    
}else{
    console.log('invalid age');
    
}

const numb=-25;

if(numb>0){
    console.log("the given number "+ numb+ "is positive");
    
}else if(numb<0){
    console.log(`the given number is ${numb} is negative`);
    
}else{
    console.log('zero');
    
}