const arr = [22,45,34,78,35,2,3];

console.log(arr.sort());     //2,22,3,34,35,45,78

console.log(arr.sort((a,b) => a-b));     //2,3,22,34,35,45,78

console.log(arr.sort((a,b) => b-a));     //78,45,35,34,22,3,2


for(let value of arr){
    console.log(value);
}

const obj = {
    "name" : "Shiv Kumar",
    "section" : "B",
    "Address" : "Gurgaon",
    "Phone NO." : 5676456787
}

for(let key in obj){
    console.log(obj[key]);
}

Object.entries(obj).forEach((key, value) => {
    console.log(key, value);
})

arr.forEach((key, value) => {
    console.log(key,value);
})

arr.forEach((item) => {
    console.log(item);
})

arr.map((item) => {
    console.log(item);
})