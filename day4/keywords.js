a = true  // hoisting == declare variables on top and then use them
console.log(a)
a = 22
console.log(a)

// var is global scope and it can be redeclared

console.log(b)

console.log(b)

var b = 'college'
// hoisted
// let is lexical or function scoped and we cannot redeclare it with let keyword
let course = "Full stack"
console.log(course)
let course1 = "computer knowledge"
console.log(course1)
// hoisted
// const is constant == no changes 
const holiday = "sunday"

console.log(holiday)

age = 12
if( age < 18){
    console.error("You cannot vote")
} else {
    console.log("Please vote ")
}
// if less than 18 cannot vote
// else please vote
// == / === check n = assignment
let line = document.querySelector('h1')
console.log(line)
function myText(){
    if(line.textContent == "I am Learning Keywords" ){
         line.textContent = 'JavaScript is interesting'
    }else{
        line.textContent = "I am Learning Keywords"
    }
   

}