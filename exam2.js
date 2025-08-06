const oldArray = ["a", "b", "c", "d", "e", "f", "g", "h"];

function newarray(data){
    const result = [];
    for (let i=0; i < data.length; i++){
        result.push({
            key : i+1 ,
            value: data[i]
        });
    }
    return result;
}
console.log(newarray(oldArray))
