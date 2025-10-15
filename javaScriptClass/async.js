// asynchronous fnction:

// setTimeout(() => {
// console.log("one");
// },2000)

console.log("hi");
console.log("bye");

let my_promises = new Promise((resolve, reject) => {
    let success = true
    
    if(success){
        setTimeout(() => {
              resolve("data")
        },2000)
      
    }
    else{
        reject("failed")
    }
})

.then((res) => console.log(res)
)
.catch(err => console.log(err)
)

console.log("procesing");

async function resolve(res) {
    let r = await res
    console.log(r);
    
}
