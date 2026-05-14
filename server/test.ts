// const expiryTimeSecond =  Math.ceil(1778730936.976)

import { clear } from "node:console";

// function remainingTime() {
//   const currSec = Math.floor(Date.now() / 1000)

//   const remainingSec = expiryTimeSecond - currSec

//   const remainingMin = Math.floor(remainingSec / 60)
//   const remainingSecond = remainingSec % 60

//   console.log(
//     "remaining time",
//     `${remainingMin}:${remainingSecond.toString().padStart(2, "0")}`
//   )

//   return remainingSec
// }

// console.log(remainingTime())

let num= 0;

  const id = setInterval(() => {
    num++
    if(num === 5) {
      clearTimer(() => clearInterval(id))
      console.log("timer cleared")
    }
    console.log("remaining timer")
  }, 1000);

  console.log(id)

  function clearTimer(cb: () => void) {
    cb()
  }

  