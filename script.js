// ==========================================
// SECTION 1: COMPARISON & TYPE COERCION
// ==========================================
console.log("--- SECTION 1 ---");

// Question 1
console.log("9" > "100");               // true
console.log(9 > "100");                 // false
console.log("5" == 5 && "5" === 5);     // false
console.log(null == 0);                 // false
console.log(undefined == null);         // true

// Question 3
let a1 = 5;
console.log(a1 == "5");                 // true


// ==========================================
// SECTION 2: LOGICAL OPERATORS
// ==========================================
console.log("\n--- SECTION 2 ---");

// Question 1
console.log(0 && "hello");              // 0
console.log("world" || 0);              // "world"
console.log(null || undefined && "JS"); // undefined
console.log(" " && 55 && [] && "done"); // "done"

// Question 2
console.log(true && false);             // false


// ==========================================
// SECTION 3: ASSIGNMENT, BITWISE & EXPRESSIONS
// ==========================================
console.log("\n--- SECTION 3 ---");

// Question 1: Shorthand operators
let x = 10;
x += 5;
x -= 3;
x *= 2;
console.log("Final x:", x);             // 24

// Question 2: Bitwise operators
let p = 7;
let q = 12;
let r = 5;
p = p & r;
q = q | r;
r = r ^ p;
console.log("p, q, r:", p, q, r);       // 5 13 0

// Question 3
let a = 4, b = "6", c = 2;
console.log(a + b * c);                 // 16

// Question 4
console.log((a + b) * c);               // 92

// Question 5
console.log(a++ + --c + b);             // "56"
