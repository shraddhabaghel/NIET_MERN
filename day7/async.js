console.log("Good Morning");

setTimeout(()=> {
    console.log("Good Night");
},3000) // only once but after 3 secs

const x=setInterval(() => {
    console.log("Tea time")
},2000) //delay interval again n again

setTimeout(() => {
    console.log("No more tea");
    clearInterval(x)
    
}, 10000);

console.log("Good Afternoon");
