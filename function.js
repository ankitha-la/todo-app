// // // function evenodd(num)
// // // {
// // //     if (num%2==0)
// // //     {
// // //         console.log(`${num} is even number`);
// // //     }
// // //     else{
// // //          console.log(`${num} is odd number`);
// // //     }
// // //     return
// // // }

// // // evenodd(3);

// // function add(arr) {
// //     let sum = 0;

// //     for (let i = 0; i < arr.length; i++) {
// //         sum = sum + arr[i];
// //     }

// //     return sum;
// // }

// // let result = add([1, 2, 3, 4, 5]);
// // console.log(result);

// function max(arr)
// {
//     let max = arr[0];
//     for(let i = 0;i<arr.length;i++)
//     {
//         if(arr[i]>max)
//         {
//             max = arr[i];
//         }
       
//     }
//      return max;
// }
// console.log(max([1,2,7,9]));

// function oddEven(arr)
// {
    // for (let i =0;i<arr.length;i++)
    // {
        // if(arr[i]%2==0)
        // {
            // result = arr[i];
        // }
    // }
    // return result;
// }
// oddEven([1,2,3,4,5,6,7,8,9,10]);
// 

function countEven(arr) {
    let count = 0;

    for (let i = 0; i < arr.length; i++) {
        if (arr[i] % 2 === 0) {
            count++;
        }
    }

    return count;
}

console.log(countEven([1,2,3,4,5,6,7,8,9,10]));

