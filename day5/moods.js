let pic=document.querySelector('img')
console.log(pic);
let b1=document.getElementsByTagName('button')[0]
console.log(b1);
let b2=document.getElementsByTagName('button')[1]
console.log(b2);

b1.addEventListener('click',function(){
    pic.src="happy.webp"
})
b2.addEventListener('click',function(){
    pic.src="sad.webp"
})

const college="NIET"
console.log(`I am studying in ${college}`);

function add(a,b){
    console.log(a+b);
    
}
const add1=(x,y)=>console.log(x+y);
add(12,5)
add1(5,8)