
// Write a  program to find all prime factors of a number.	


let num=56
let arr=[]
let i=2
while(num!=1)
{
    if(num%i==0)
    {
        num=num/i
        arr.push(i)
        i=2
    }else{
        i++
    }
}
console.log(arr)

// Write a  program to check whether a number is Armstrong number or not.


// Write a  program to print all Armstrong numbers between 1 to n.
function calDigit(num){
    let digcount=0
    while(num!=0){
        digcount++
        num=Math.floor(num/10)
    }
    return caldigit
}
function isAmstrong(num){
// let orignal = 153
let pw =calDigit(num)

}
for(let i=1;i<=1000;i++){
    let ld=ld%10
   num=Math.floor(num/10)
}
// if(ori==num){
//     console.log(`${ori}`, "it is an amstrong number")
// }else{
//     console.log(`${ori}`, "it is not an amstrong number")
// }
isAmstrong(153)




// Write a  program to check whether a number is Perfect number or not.

// Write a  program to print all Perfect numbers between 1 to n.

// Write a  program to check whether a number is Strong number or not.
// Write a  program to print all Strong numbers between 1 to n.
// Write a  program to print Fibonacci series up to n terms.