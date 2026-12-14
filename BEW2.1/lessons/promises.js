// const promise = new Promise((resolve, reject) => {
//   // Simulating asynchronous operation using setTimeout
//   setTimeout(() => {
//     let age = 15;
//     if (age < 21) {
//       reject("You may not enter the bar");
//     } else {
//       resolve("You may enter the bar");
//     }
//   }, 2000);
// });
// console.log(promise);

// // You need to use something called Then and Catch
// promise
//   .then((value) => console.log(value)) // Promise is resolved!
//   .catch((error) => console.log("Error: ", error))
//   .finally(() => console.log("Promise is settled!"));
// // Q: Can you put argument in .finally?
// // A: Technically, you can. But, why? The value will always be undefined.

// const promiseChain = new Promise((resolve, reject) => {
//   setTimeout(() => {
//     resolve(1);
//     reject("I just want to simulate an error with Promise Chaining");
//   }, 1000);
// });

// promiseChain
//   .then((value) => {
//     console.log("First .then() value: ", value);
//     return value + 1;
//   })
//   .then((value) => {
//     console.log("Second .then() value: ", value);
//     // Error Propgation - to spread, multiply, or transmit something
//     // Meaning you are transmitting an error mid-way
//     throw new Error("Error in the second promise");
//     return value + 5;
//   })
//   .then((finalValue) => {
//     console.log("Final value of last .then() is: ", finalValue);
//   })
//   .catch((error) => {
//     console.log("Error: ", error);
//   })
//   .finally(() => console.log("Clean-up actions"));
// // setTimeout(() => {
// //   console.log(promiseChain);
// // }, 5000);

const promise1 = new Promise((resolve, reject) => {
  setTimeout(() => {
    reject("Promise 1 completed");
  }, 2000);
});
const promise2 = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve("Promise 2 completed");
  }, 1000);
});
Promise.all([promise1, promise2])
  .then((values) => console.log(values)) // ['Promise 1 completed', 'Promise 2 completed']
  .catch((error) => console.log("Error: ", error));
