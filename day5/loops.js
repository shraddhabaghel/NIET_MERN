console.log("Good morning")
let age=40
while(age<51){
    age+=3
}
console.log(age); 
for(i=0;i<=10;i+=2){
    console.log(i);
    
}
for(i=2;i<=7;i++){
   for(j=1;j<=10;j++){
    //console.log(i + "x" + j + "=" + i*j)
    console.log(`${i} x ${j} = ${i*j}`)
    
   }
   console.log("--------");
   
}

const fruits=['apple','banana','lichi']
console.log(fruits)
fruits.pop()
console.log(fruits)
fruits.push('mango')
console.log(fruits)
console.log(Math.PI)
console.log(Math.max(3,66,9,4,6))
console.log(Math.random());


function myOtp(){
    let otp = ''
    for(let i = 0; i < 6; i++){
        otp += Math.floor(Math.random() * 10)
    }
    return otp;
}
console.log(myOtp());
document.querySelector('span').textContent=otp
