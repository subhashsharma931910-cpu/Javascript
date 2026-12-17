// ==================== Objects ====================

// Singleton: Object.create() se banaya jaata hai - sirf ek hi instance hota hai
// Object Literals: {} se seedha banate hain - sabse common tarika

const mySym = Symbol("key1"); // unique Symbol key banana

// Object: key-value pairs mein data store karta hai
const jsUser = {
    name: "subhash",
    "full name": "subhash sharma", // space wali key ko quotes mein likhna padta hai
    [mySym]: "mykey1",             // Symbol ko key banana ho toh [] mein likhte hain
    age: 21,
    location: "delhi",
    email: "subhash@exapmle.com",
    isLoggeedIn: false,
    lastLoginDays: ["Monday", "Tuesday", "Wednesday"], // array bhi value ho sakta hai
}

// Object ki value access karne ke 2 tarike:
console.log(jsUser.email);      // dot notation: simple keys ke liye
console.log(jsUser["email"]);   // bracket notation: space wali keys ke liye bhi kaam karta hai
console.log(jsUser[mySym]);     // Symbol key access karne ka tarika - sirf bracket notation se

// Object ki value update karna
jsUser.email = "subhash@gmail.com";

// Object.freeze(): object ko lock kar deta hai, ab koi bhi value change nahi hogi
// Object.freeze(jsUser)

jsUser.email = "subhash@ex.com"; // freeze ke baad yeh line kaam nahi karegi
console.log(jsUser.email);

// Object mein function add karna (method kehte hain ise)
jsUser.greeting = function () {
    console.log("Hello JS User");
}

// this: apne hi object ki value access karne ke liye use karte hain
jsUser.greetingtwo = function () {
    console.log(`Hello JS User ${this.name}`); // this.name => jsUser.name => "subhash"
}

console.log(jsUser.greeting())    // "Hello JS User" print karega, phir undefined (return nahi kiya)
console.log(jsUser.greetingtwo()) // "Hello JS User subhash" print karega
