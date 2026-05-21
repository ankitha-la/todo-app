// // function test() {

// //     let name = "Rakshith";

// //     function show() {
// //         console.log(name);
// //     }

// //     return show;
// // }

// // let result = test();

// // result();


// function parent()
// {
//     let kids = "ankitha";

//     function child()
//     {
//         console.log(`hi dear ,${kids}`);
        
//     }
//     return child;
// }

// let a = parent();
// a();


// promises

let promise = new Promise((success,failure)=>{

    let resolve = false;
    if(resolve)
    {
        success("Done");
        
    }
    else
    {
        failure("not done");
        
    }
});

promise
.then((ans)=>{
    console.log("completed");

    
})

.catch((error)=>{
    console.log(error);
    
});
