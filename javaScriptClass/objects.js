let student={
    id:123,
    fName:'Praveen',
    sName:'Krishna',
    Marks:[78,95,69],
    address:{
        city:'coimbatore',
        pin:641001
    },
    fullname:function(){
        return this.fName+" "+this.sName
    },

total:function(){
    return this.Marks[0]+this.Marks[1]+this.Marks[2]

},
average:function(){
    return (this.Marks[0]+this.Marks[1]+this.Marks[2])/3
}


}  
console.log(student);

console.log(student.fName);
console.log(student.address);
console.log(student.address.pin);
console.log(student.Marks);
console.log(student.Marks[1]);


student.phno=74854515
console.log(student)

student.address.city='Namakal'
console.log(student);



console.log(student.fullname());

console.log(student.total());

console.log(student.average());


console.log(Object.keys(student));                           
console.log(Object.values(student));

  
