console.log(console);
console.log(typeof(console));
const person=[{
    name:'Anshi',
    age:'22',
    isStudent:true,
    hobbies: ['reading','writing'],
    nationality:'Indian'
},
{
  name:'Raj',
    age:'21',
    isStudent:true,
    hobbies: ['reading','writing','coding'],
    nationality:'Indian'
}
]
console.log(person);
console.log(typeof(person));
document.querySelector('h2').textContent+=person[1].name
document.querySelectorAll('h2')[1].textContent+=person[1].hobbies[2]
document.querySelectorAll('h2')[2].textContent+=person[1].nationality
console.log(person);





