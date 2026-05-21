// // // // // skills={
// // // // //     subject :"javascript",
// // // // //     experience : 3
// // // // // };

// // // // // let jsonconvo = JSON.stringify(skills);

// // // // // //console.log(jsonconvo);

// // // // // let newconvo = JSON.parse(jsonconvo);

// // // // // console.log(newconvo);

// // // // // reduce array

// // // // let arr =[5,10,15]

// // // // let sum = arr.reduce((acc,cur)=>{
// // // //     return acc+cur;
// // // // });

// // // // console.log(sum);


// // // let arr2 = [
// // //  {name:"A", marks:10},
// // //  {name:"B", marks:20}
// // // ]

// // // let total = arr2.reduce((acc,score)=>{
// // //     return acc+score.marks;
// // // },0);

// // // console.log(total);


// // let arr3 = [10,20,30,40];

// // let result = arr3.find(num => num>25);

// // console.log(result);


// let arr4 =[2,4,6,7];

// let result = arr4.some((num)=>num%2!==0);
// console.log(result);


let arr5 = [1,2,3,4];

let result = arr5.every((num)=> num >0);
console.log(result);
