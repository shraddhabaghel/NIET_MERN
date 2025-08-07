console.log("hi");

//Theory of JSON
//JSON is a superset of object syntax
//Parse and STRINGIFY

function jsonDemo(){
    const person = {
        name: "Raj",
        age: 25,
        isStudent: false,
        hobbies: ['reading', 'writing', 'coding']
    };
    console.log(typeof(person)); // object

    // convert our object to JSON string
    const jsonString = JSON.stringify(person);
    console.log("Stringified JSON:", jsonString);
    console.log(typeof(jsonString)); // string
    console.log(jsonString.toUpperCase());
    console.log(jsonString.charAt(0));
    console.log(jsonString.substring(9,12));
    

    const parseObj = JSON.parse(jsonString);
    console.log("Parsed object is", parseObj.age);
    console.log(typeof(parseObj)); // object
}
jsonDemo();

