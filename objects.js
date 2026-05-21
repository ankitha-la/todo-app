// // // // let details={
// // // //     name:"ankitha",
// // // //     college:"KLE",
// // // //     degree:"MCA"

// // // // };

// // // // //console.log(details);

// // // // details.skills="javascript";

// // // // for(let key in details){
// // // //     console.log(key,details[key]);
    
// // // // }

//  let arr =[
//     { 
//         name :"ankitha",
//         marks:85,
//     },
//     {
//         name:"dhyan",
//         marks:90,
//     },
//     {
//         name:"siddu",
//         marks:48,
//     }
// ];

// // // for(let i=0; i<arr.length;i++)
// // // {
// // //     // console.log(arr[i].name); 


// // // if(arr[i].marks>=80){
// // //     console.log(arr[i].name);
// // // }
// // // }

// // // let num =[10,20,30];
// // // num.forEach(function(num){
// //     // console.log(num);
// //     // 
// // // });

// // arr.forEach(function(student){
// //     console.log(student.name);
    
// // })


// // let num =[2,4,6];
// // 
// // let double = num.map(function(num){
//     // return num * 2;
// // });
// // 
// // console.log(double);

// let digits = [10,15,20,25];

// let result = digits.filter(function(num){
//         return num > 15;
//     }
// );
// console.log(result);


// let student_name = arr.map(function(student){
    
//         return student.name;
// });

// console.log(student_name);


const wishes = (name) => "Hello "+name;
console.log(wishes("ankitha"));



let anka =[1,2,3,4,5];
let ans = anka.map(anka => anka *2);
console.log(ans);

let uttar = anka.filter(anka => anka%2 !=0);
console.log(uttar);
