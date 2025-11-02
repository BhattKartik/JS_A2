// //Question 1

// let marks = 50;

// switch(true){

//     case (marks <= 10):
//         console.log(`E`);
//         break;
    
//     case (marks >= 11 && marks <= 20):
//         console.log(`D`);
//         break;

//     case (marks >= 21 && marks <= 30):
//         console.log(`C`);
//         break;

//     case (marks >= 31 && marks <= 40):
//         console.log(`B`);
//         break;

//     case (marks >= 41 && marks <= 50):
//         console.log(`A`);
//         break;

//     default:
//         console.log(`Please enter the value in the range of 0 to 50`);
        
// }

// ---------------------------------------------------------------------------------------------

// Question 2

// let inputValue = "z";

// if(inputValue === "P" || inputValue === "p"){
//     console.log(`PrepBytes`);
    
    
// }
// else if(inputValue === "Z" || inputValue === "z"){
//     console.log(`Zenith`);
    
// }
// else if(inputValue === "E" || inputValue === "e"){


//     console.log(`Expert Coder`);
    
// }

// else if(inputValue === "D" || inputValue === "d"){
//     console.log(`Data Structure`);
    
// }
// else{
//     console.log(`Enter the correct value`);
    
// }

// ------------------------------------------------------------------------------------

//Question 3

// let a = 2;
// let b = 5;
// let c = 5;

// if(a >= b && a >= c){
//     console.log(`${a} is the largest number`);
    
// }
// else if(b >= a && b >= c){
//     console.log(`${b} is the largest number`);
    

// }
// else if(c >= a && c >= b){
//     console.log(`${c} is the largest number`);
    
// }
// else{
//     console.log(`Numbers are equal`);
    
// }


//--------------------------------------------------------------------------------------------

//Question 4
let a = 2;
let b = 15;
let c = 9;

let secondLargest;

if ((a >= b && a <= c) || (a >= c && a <= b)) {
    secondLargest = a;
} 
else if ((b >= a && b <= c) || (b >= c && b <= a)) {
    secondLargest = b;
} 
else {
    secondLargest = c;
}

console.log(`${secondLargest} is the second largest number`);






// --------------------------------------------------------------------------------------
//Question 5

// let a = 60;
// let b = 20;
// let c = 100;

// if(a+b+c === 180){

//     if(a < 90 && b <90 && c < 90){

//         console.log(`Acute Anlge triangle`);
        
//     }
//     else if(a > 90 || b > 90 || c > 90){

//         console.log(`Obtuse ANgled triangle`);
        

//     }
//     else{
//         console.log(`Right ANgled Triangle`);
        
//     }
// }

// else{
//     console.log(`It will not form a triangle`);
    
// }