let paymentA=new Promise((resolve,reject)=>{ 
    let response=true

    if(response){
        setTimeout(resolve,1000,'payment A successfull')
    }else{
        reject('payment B failed')
    }
})

paymentA.then(r=>console.log(r))
.catch(er=>console.log(er))

