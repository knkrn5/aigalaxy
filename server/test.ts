// const obj = {
//   name: "John",
//   namesetter(n: string) {
//     this.name = n;
//   },
// };

// console.log(obj.name)
// obj.namesetter("Doe");
// console.log(obj.name)


const obj = {
  value: 10,
  getValue: () => obj.value
};
console.log(obj.getValue());