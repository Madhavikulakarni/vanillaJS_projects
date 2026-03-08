// const students = [
//   {
//     name: "Rahul",
//     age: 21,
//     course: "BCA",
//   },
//   {
//     name: "Sneha",
//     age: 22,
//     course: "BTech",
//   },
//   {
//     name: "Amit",
//     age: 20,
//     course: "BSc",
//   },
// ];
// const body=document.querySelector('body')

// students.forEach((s,index)=>{
//     const sNumber=index+1
//     const html = 
//         `
//         <div>
//         <p>${sNumber}. ${s.name}</p>
//         <p>Age: ${s.age}</p>
//         <p>Course: ${s.course}</p>
//         </div><br>
//     `
//     body.innerHTML += html

// })


// Movie List


// const movies = [
//   {
//     title: "Inception",
//     year: 2010,
//     rating: 8.8,
//   },
//   {
//     title: "Interstellar",
//     year: 2014,
//     rating: 8.6,
//   },
//   {
//     title: "Avengers",
//     year: 2019,
//     rating: 8.4,
//   },
// ];
// const body = document.querySelector('body')
// movies.forEach((m,index)=>{
//     const html = `
//     <p>Movie: ${m.title}</p>
//     <p>Year: ${m.year}</p>
//     <p>Rating: ${m.rating}</p><br>
//     `
//     body.innerHTML += html
// })

// Shopping cart

// const cart = [
//   {
//     item: "Milk",
//     quantity: 2,
//     price: 30,
//   },
//   {
//     item: "Bread",
//     quantity: 1,
//     price: 40,
//   },
//   {
//     item: "Eggs",
//     quantity: 12,
//     price: 6,
//   },
// ];
const body = document.querySelector('body')
// cart.forEach((c,index)=>{
//     const html = `
//     <p>${c.item}</p>
//     <p>Qunatity: ${c.quantity}</p>
//     <p>Price: ${c.price}</p> <br>
//     `

//     body.innerHTML += html
// })

// nested array

const courses = [
  {
    course: "JavaScript",
    topics: ["Variables", "Functions", "DOM"],
  },
  {
    course: "React",
    topics: ["Components", "Hooks", "State"],
  },
];

courses.forEach((c,index)=>{
    const html = `
    <div><p>${c.course}</p>
    <ul style="list-style:none">
    <li>- ${c.topics[0]}</li>
    <li>- ${c.topics[1]}</li>
    <li>- ${c.topics[2]}</li>
    </ul></div><br>
    `;
    body.innerHTML += html
})
