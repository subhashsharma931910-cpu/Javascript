// ==================== Objects ====================

// Object banane ke 2 tarike:
// const tinderUser = new Object()  // Constructor se banana (singleton)
const tinderUser = {}               // Object literal se banana (sabse common tarika)

// Baad mein properties add karna (dot notation se)
tinderUser.id = "123abc";
tinderUser.name = "sammy";
tinderUser.isloggedIn = false;

// console.log(tinderUser); // { id: '123abc', name: 'sammy', isloggedIn: false }


// ==================== Nested Objects ====================
// Object ke andar object banana (nesting)
const regularUser = {
    email: "subhash@gmail.com",
    fullName: {               // nested object
        userFullName: {       // aur andar ek aur object
            firstname: "subhash",
            lastname: "sharma"
        }
    }
}

// Nested object ki value access karna: har level par dot lagao
// console.log(regularUser.fullName.userFullName.firstname); // "subhash"


// ==================== Objects Merge Karna ====================
const obj1 = { 1: "a", 2: "b" }
const obj2 = { 3: "a", 4: "b" }

// Galat tarika: obj1 aur obj2 nested ho jaate hain, merge nahi hote
// const obj3 = {obj1, obj2}

// Sahi tarika 1: Object.assign({}, obj1, obj2) - dono ko ek naye object mein merge karta hai
// const obj3 = Object.assign({}, obj1, obj2)

// Sahi tarika 2: Spread operator - modern aur clean tarika
const obj3 = { ...obj1, ...obj2 }
console.log(obj3); // { 1:'a', 2:'b', 3:'a', 4:'b' }


// ==================== Array of Objects ====================
// Jab bahut saare objects store karne ho toh array of objects use karte hain
const users = [
    {
        id: 1,
        email: "subhash.com"
    },
    {
        id: 2,
        email: "subhash2.com"
    },
    {
        id: 3,
        email: "subhash2.com"
    }
];

// Array of objects mein kisi ek object ki value access karna
// users[index].key => index se object chuno, phir dot se key
users[1].email // index 1 wale user ka email => "subhash2.com"
console.log(tinderUser)


// ==================== Object Utility Methods ====================

// Object.keys(): object ki saari KEYS ka array deta hai
console.log(Object.keys(tinderUser));   // ['id', 'name', 'isloggedIn']

// Object.values(): object ki saari VALUES ka array deta hai
console.log(Object.values(tinderUser)); // ['123abc', 'sammy', false]

// Object.entries(): key-value pairs ka array deta hai (har pair bhi ek array hota hai)
console.log(Object.entries(tinderUser)); // [['id','123abc'], ['name','sammy'], ['isloggedIn',false]]

// hasOwnProperty(key): check karta hai ki yeh property is object mein hai ya nahi (true/false)
console.log(tinderUser.hasOwnProperty('isloggedIn')); // true


const course = {
    coursename: "React JS",
    price: "999",
    courseInstructor: "Subhash Sharma"
}


// course.courseInstructor

const {courseInstructor: instruction} = course;

//  console.log(courseInstructor)
console.log(instruction);

