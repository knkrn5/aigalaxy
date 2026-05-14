const expiryTimeSecond =  Math.ceil(1778730936.976)

function remainingTime() {
  const currSec = Math.floor(Date.now() / 1000)

  const remainingSec = expiryTimeSecond - currSec

  const remainingMin = Math.floor(remainingSec / 60)
  const remainingSecond = remainingSec % 60

  console.log(
    "remaining time",
    `${remainingMin}:${remainingSecond.toString().padStart(2, "0")}`
  )

  return remainingSec
}

console.log(remainingTime())