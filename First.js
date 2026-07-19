

const profile={
    username:"Muhammad Usman",
    isflase:"False",
    Number:"456",
    Follower:"123",
    Following:"1234",
};
console.log(profile);


const product={
    title:"Ball pen",
    ratting:"4",
    offer:"5",
    price:"250",
};
console.log(product);

const student={
    fullname:"muhammad usman",
    age:20,
    CPGA:1.2,
    isspass:true,
};
console.log(student.age);
student["name"] = "Rahul sharma";
console.log(student["Name"]);


const id={
    username:"Muhammad umair",
    Fathername:"Asif ali",
    DateofBirth:"2003",

    Follower:"123",
    Following:"1234",
};
console.log(id);
console.log(typeof profile ["Fathername"]);









//comparison OPERATOR
//let a=5//number
//let b=4//string
//console.log("a>=b", a>=b);//TRUE

//LOGICAL OPERATOR
//let a=6;
//let b=5;
//let cond1= a < 2;//TRUE //false
//let cond2= a===6;//TRUE
//console.log("cond1 && cond2=" ,cond1 && cond2);


//conditinol statement 

//let mode="blue";
//let color;
//if(mode === "Dark");{
   // color="Black";
//}  {
    //color="White";

    //console.log("color");

//}{
//if(mode === "Light");{
    //color="White";
//}
  //console.log(color);



//let age=16
//if(age>18){
    //console.log("you can vote" );
//}
  
//if (age >= 18 );
//console.log("you can vote");


//if (age < 18 );
//console.log("you cannot vote");

//conditinol statements
//ODD OR EVEN
//let number = 10;

//if (number % 2 === 0) {
   // console.log(number + " is even");
//} else {
    //console.log(number + " is odd");
//}

//conditinol statement
let mode = "White";
let color;

if (mode === "dark") {
    color = "Black";
} else if (mode === "Blue") {
    color = "Blue";
} else if (mode === "Pink") {
    color = "Pink";
} else {
    color = "white";
}

console.log(color);