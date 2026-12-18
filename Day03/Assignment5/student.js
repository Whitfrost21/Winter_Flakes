const students = [
  {
    id: 1,
    name: "Rahul Patil",
    email: "rahul@gmail.com",
    course: "MERN Stack",
    marks: 85,
    city: "Pune",
    isActive: true,
  },
  {
    id: 2,
    name: "Priya Sharma",
    email: "priya@gmail.com",
    course: "Java",
    marks: 92,
    city: "Mumbai",
    isActive: true,
  },
  {
    id: 3,
    name: "Amit Deshmukh",
    email: "amit@gmail.com",
    course: "Python",
    marks: 68,
    city: "Pune",
    isActive: false,
  },
  {
    id: 4,
    name: "Sneha Joshi",
    email: "sneha@gmail.com",
    course: "MERN Stack",
    marks: 75,
    city: "Nashik",
    isActive: true,
  },
  {
    id: 5,
    name: "Rohan Shinde",
    email: "rohan@gmail.com",
    course: "Java",
    marks: 55,
    city: "Mumbai",
    isActive: true,
  },
  {
    id: 6,
    name: "Neha Pawar",
    email: "neha@gmail.com",
    course: "Python",
    marks: 88,
    city: "Pune",
    isActive: true,
  },
];

function displaystuds(studs) {
  for (let i = 0; i < studs.length; i++) {
    console.log("student:" + (i + 1));
    console.log("id:" + studs[i].id);
    console.log("name:" + studs[i].name);
    console.log("email:" + studs[i].email);
    console.log("course:" + studs[i].course);
    console.log("marks:" + studs[i].marks);
    console.log("city:" + studs[i].city);
    console.log("isActive:" + studs[i].isActive);
  }
}
// 1. Display all student records.
displaystuds(students);

//map
// 2. Display only the name, email and course of each student using the map() method.
students
  .map((e) => ({ name: e.name, email: e.email, course: e.course }))
  .forEach((e) => {
    console.log("name:" + e.name);
    console.log("email:" + e.email);
    console.log("course:" + e.course);
  });

function displaysinglestud(stud) {
  console.log("id:" + stud.id);
  console.log("name:" + stud.name);
  console.log("email:" + stud.email);
  console.log("course:" + stud.course);
  console.log("marks:" + stud.marks);
  console.log("city:" + stud.city);
  console.log("isActive:" + stud.isActive);
}

//filter
// 3. Display all students enrolled in the MERN Stack course using the filter() method.
students
  .filter((e) => e.course === "MERN Stack")
  .forEach((e) => displaysinglestud(e));

// 4.Display all students who have scored more than 75 marks using the filter() method.
students.filter((e) => e.marks > 75).forEach((e) => displaysinglestud(e));

// 5. Find the student whose ID is 3 using the find() method.
displaysinglestud(students.find((e) => e.id === 3));

// 6. Sort students by their marks in descending order using the sort() method.
displaystuds(students.sort((e1, e2) => e2.marks - e1.marks));

// 7. Display the names of all students in uppercase using the map() method.
students.map((e) => console.log(e.name.toUpperCase()));
