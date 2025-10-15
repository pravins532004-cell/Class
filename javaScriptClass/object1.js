let employee={
   fname:'ragul',
   sname:'s',
   phno:'123456789',
   address:{
       city:'Salem',
       pin:'636401'
   }  
}
console.log(employee);

employee.address.pin='645321'
console.log(employee);
        
employee.age='21'
console.log(employee);

employee.dateofbirth='05/03/2005'
console.log(employee);

console.log(Object.keys(employee));       
console.log(Object.values(employee));





