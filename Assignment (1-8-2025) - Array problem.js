// [
//   {
//     id: "one",
//     next: "two",
//     value: {
//       id: "two",
//       next: "three",
//       value: {
//         id: "three",
//         next: null,
//         value: null
//       }
//     }
//   },
//   {
//     id: "two",
//     next: "three",
//     value: {
//       id: "three",
//       next: null,
//       value: null
//     }
//   },
//   {
//     id: "three",
//     next: null,
//     value: null
//   }
// ]

const array = [
  { id: "one", next: "two", value: null },
  { id: "two", next: "three", value: null },
  { id: "three", next: null, value: null }
];

const myMap = {};
for (obj of array){
  myMap[obj.id] = obj;
}
console.log(myMap)

for (obj of array) {
  obj.value = myMap[obj.next]
  console.log(array)
}
console.log(array)
