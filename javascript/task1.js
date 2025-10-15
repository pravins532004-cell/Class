// function removeduplicate(n){
//    let r=[] 
// for(let i of n){
//     if (!(r.includes(i))) {
//         r.push(i)
//     }
//  }
// console.log(r);
// }
// removeduplicate([1,2,2,3,4,5,5])










function duplicate(n){
    let r=[]

    for(let i of n){
        if(!(r.includes(i))){
            r.push(i)
}
}
console.log(r);
}
duplicate([1,2,2,3,4,4,5])