// let amt=4000
// let day=3
// let tax
// let total=day*amt

// if (amt<=1000) {
//    console.log("0%");
// }
// else if (amt>=1001 && amt<=7500) {
//     tax=total/100*12
//     console.log(`room amt:`,tax+total);
// }
// else if (amt>=7501){
//      tax=total/100*18
//     console.log(`room amt:`,total+tax);
// }



// let mark=75
// if (mark>90 && mark<100) {
//     console.log("A grade");
// }
// else if (mark>80 && mark<89) {
//     console.log("B grade");
// }
// else if (mark>70 && mark<79) {
//     console.log("C grade");
// }
// else if (mark>60 && mark<69) {
//     console.log("D grade");
// }
// else if (mark<60) {
//     console.log("Fail");
// }




// let p=5000
// let r=5
// let t=3
// let si=p*r*t/100
// console.log(si);



// let r=10
// let h=30
// let area=2*(3.14)*r*h + 2*(3.14)*r*r
// console.log(area);


// let c=30
// let f=9/5*c +32
// console.log(f);


// let tv=5000
// let dis=tv/100*5
// let total=tv-dis
// console.log(total);



let unit=1
if (unit<100) {
    bill = unit*3
    console.log(`your bill amount: ${bill}rs`);
}
else if (unit>=101 && unit<=200) {
    bill = 100*3 + unit-100 + 
    console.log("$5"); 
}
else if (unit>=201 && unit<=300) {
    console.log("7");
}
else if (unit>300) {
    console.log("10");
}

let year = 2000
let year1 = 2004

if (year%4==0 && year1%4==0) 
    console.log("leap year")
else  {
    console.log("not leap year")
}