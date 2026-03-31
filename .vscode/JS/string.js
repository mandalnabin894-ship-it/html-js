// sring function
let a = 'something'
let w = 'hellow there'

// I want to extract  character at 6th Position.
let  charAT6 = a.charAt(6)
console.log({charAT6})


// How to  know the length of String?
 let slice = a.slice(4,8)
 console.log({slice})
//  How to extract only 'thing' from something.
  let length  = a.length
  console.log({length})

//   How to change case ( to upper/tolower )
let touppercase = a.toUpperCase()
console.log({touppercase})

// Remove starting and ending white spaces.
const h = "hello world      "

console.log (h.length)
console.log(h.trim().length)

 let abc = h.length
let b = h.charAt(4)
console.log(b)

let c = h.charCodeAt(4)
console.log(c)

let d = h.at(2)
console.log(d)

let e = h.substr(6)
console.log(e)

let f = h.substring(7)
console.log(f)

let g = h.trimStart(8)
console.log(g)

let  i= h.trimEnd(9)
console.log(i)

let j = h.padStart(7)
console.log(6)

let k = h.padEnd(3)
console.log(2)

let l = h.repeat(10)
console.log(l)

let m = h.replace(5)
console.log(m)

let n = h.replaceAll(11)
console.log(n)

let p = h.split(8)
console.log(p)

let r = h.concat(10)
console.log(r)