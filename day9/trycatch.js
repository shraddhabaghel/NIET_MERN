const college=null
console.log(college);

try{
    console.log(college.length);

}catch(error){
    console.log(error.message);
    
}

console.log("This is very important code");

//async and await

async function greetMe(name){
    const message= await new Promise((resolve,reject)=>{
        setTimeout(()=>{
            if(name){
            resolve(" Good morning " + name)
        }else{
            reject("No name Passed")
        }
        },2000)
        
    })
    console.log(message);  
}
greetMe("")

//syntax
setTimeout(() => {
    
}, );

//syntax 

// if(){

// }else{

// }
// function f_name(){

// }
// const ff=()=>{

// }

// try{

// }catch(){

// }

console.log("start");
setTimeout(() => {
    console.log("Timeout");
    
}, 0);

console.log("end");


Promise.resolve()
.then(()=>{
    console.log("Promise"); 
})



