// let arr1=[12,23,45,67,81]
// let clone =[]

// for(let i=0;i<=arr1.length-1;i++){
//     clone[i]=arr[i]
// }
// console.log(arr1)
// console.log(clone)
// clone[2]="changed"
// console.log(arr1)
// console.log(clone)

// function array_clone(arr){
//     let copy=[]
//     for(let i=0;i<=arr.length-1;i++){
//         copy[i]=arr[i]
//     }
//     return copy
// }
// let arr_copy1=array_clone([1,2,3,4,5,6,7])
// let arr_copy2=array_clone([1,2,3,4,5,6,])
// console.log(arr_copy1)

function arr_rev(arr){
    let rev=[]
    for(let i=0;i<=arr.length-1;i++){
        rev.push(arr[i])
    }
    return rev
}
let arr_rev=