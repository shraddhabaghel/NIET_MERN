console.log("Good morning")
const city=['delhi','noida']
console.log(city[2])
let z=city.pop()
console.log(z)
city.push('agra')
console.log(city)
let a=city.shift()
console.log(city)
console.log(a)
city.unshift('mysuru')
console.log(city)
console.log(city.reverse())
city[1]='kolkata'
console.log(city);
let myCity=document.querySelector('h2')
console.log(myCity)
myCity.textContent+=city[0]



