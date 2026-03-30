//const tinderUser = new Object(); // singleton object

// const tinderUser2 = {};

// tinderUser2.name = 'Vishal'
// console.log(tinderUser2);

// const user = {
//   email: "vishal@example.com",
//   fullname:{
//     userFullName: {
//       firstName: "Vishal",
//       lastName: "Chauhan"
//     }
//   }
// }


// console.log(user);


//DESTRUCTURING 

const course = {
  courseName: "JavaScript",
  price: 999,
  courseInstructor: "VISHAL"
}

// course.courseInstructor
 

const {courseInstructor: instructor} = course;

//console.log(courseInstructor);

console.log(instructor);


const navbar = () =>{

}

navbar(course = "Java")


// {
//   "name": "Vishal",
//   "course": "JavaScript",
//   "price": 999
// }

// [
//   {},
//   {}
// ]


