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



console.log(typeof null);

console.log(1);
setTimeout(() => console.log(2), 0);
Promise.resolve().then(() => console.log(3));
console.log(4);


for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 0);
};

console.log([10, 1, 3].sort());

console.log(0.1 + 0.2 === 0.3);

const text = "learn javascript daily";
console.log(text.toUpperCase());

const word = "hello";
console.log(word.split("").reverse().join(""));

const nested = [1, [2, 3], [4, [5, 6]]];
console.log(nested.flat(Infinity));

const nums = [40, 100, 1, 5, 25];
console.log(nums.sort((a,b) => a-b));
console.log(nums.sort((b,a) => a-b));

const people = [{ name: "Zoya", age: 22 }, { name: "Amit", age: 30 }, { name: "Neha", age: 19 }];
people.sort((a,b) => {
    return a.name.localeCompare(b.name) || a.age - b.age;
});
console.log(people);




// 2

const orders = [
    { id: 1, status: "paid", amount: 500 },
    { id: 2, status: "pending", amount: 300 },
    { id: 3, status: "paid", amount: 700 },
];

const Total = orders.filter(order => order.status === "paid")
.reduce((sum, order) => {return sum + order.amount;},0);
console.log(Total);


const students = [
  { name: "A", grade: "X" },
  { name: "B", grade: "Y" },
  { name: "C", grade: "X" },
];
// Return: { X: ["A", "C"], Y: ["B"] }

const result = students.reduce((acc,student) => {
      if(!acc[student.grade]){
         acc[student.grade] = [];
      }

      acc[student.grade].push(student.name);

    return acc;
}, {});


console.log(result);



const prices = { apple: 100, banana: 40, mango: 150 };
// Return a new object with every price increased by 10%
const updatedPrices = Object.fromEntries(Object.entries(prices).map(([key,value]) => {
  return [key, value + (value * 10)/100];
})

);
console.log(updatedPrices);