const oldArray = ["a", "b", "c", "d", "e", "f", "g", "h"];
const newarray = oldArray.map((Value,index) => {
    return {
        key : index+1,
        Value : Value
    };
});

console.log(newarray)
