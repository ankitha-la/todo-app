// // let arr = [10,20,30,40,50]
// // let sum =0;
// // for(let i =0;i<arr.length;i++)
// // {
// //    sum = sum+arr[i] ;
    
// // }
// // console.log(sum);

// let arr = [10, 20, 30, 40, 50];

// let max = arr[0];  // assume first is largest

// for (let i = 1; i < arr.length; i++) {
//     if (arr[i] > max) {
//         max = arr[i];
//     }
// }

// console.log(max);


let arr =[7,3,10,6];
let min =arr[0];
for (let i = 1; i < arr.length; i++) {
    if (arr[i] < min) {
        min = arr[i];
    }
}
console.log(min);