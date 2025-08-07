//console.log(Date());
const now= new Date()
console.log(now);
console.log(now.getFullYear());
console.log(now.getMinutes());
console.log(now.getMonth()+1);
console.log(now.getSeconds());
console.log(now.getHours());

let h=now.getHours()
let m=now.getMinutes()
let s=now.getSeconds()

console.log(`The current time is ${h} : ${m} : ${s}`);

function updateClock(){
    const time=new Date()
    let h=time.getHours()
    let m=time.getMinutes()
    let s=time.getSeconds()
    h= h<10? "0" + h: h
    m= m<10? "0" + m: m
    s= s<10? "0" + s: s

    const timeNow=`${h} : ${m} : ${s}`
    document.getElementById('time').textContent=timeNow

}
setInterval(updateClock,1000)
updateClock() //it loads immediately

const age=15
let statement=age<18? "Hii small kid" : "Hello uncle"
console.log(age);
console.log(statement);

for(var i=1;i<4;i++){
    setTimeout(() => {
        console.log("i" , i);
        
    },1000);
}






