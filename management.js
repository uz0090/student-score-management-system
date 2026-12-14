let students = [
    {
        name: "Ada",
        score: 90,
        department: "Computer science",
    },
    {
        name: "Bob",
        score: 45,
        department: "Software Engineering"
    },
    {
        name: "David",
        score: 75,
        department: "Information Technology"
    }
];

// 2 use conditional statments
for (let i = 0; i < students.length; i++) {
    if (students[i].score >= 50) {
        console.log(students[i].name + "passed");
    } else {
        console.log(students[i].name + "Failed");
    }
}

//3 use loops to display student information
console.log("ALL STUDENTS:");

for (let i = 0; i < students.length; i++) {
    console.log(
        students[i].name,
        students[i].score,
        students[i].department
    );
}

//4 create a function to calculate average score
function calculateAverage() {
    let total = 0;

    for (let i = 0; i < students.length; i++) {
        total += students[i].score;
    }
    return total / students.length;
}

//5 create a function to display a particular student
function dispalyStudent(name) {
    let student = students.find(
        (student) => students.name === name
    );

    if (student) {
        console.log("Student Details:", student);
    } else {
        console.log("Student not found");
    }
}
//6 use array methods
//push() - add a new student
students.push({
    name: "David",
    score: 60,
    department: "Computer science"
});

//filter() - get syudents who passed
let passedStudnts = students.filter(
    (student) => student.score >= 50
);

//map() - get only student names
let studentNames = students.map(
    (student) => student.name
);

//7 display the results
console.log("ALL STUDENTS AND SCORES:");
console.log(students);

console.log("STUDENTS WHO PASSED:");
console.log(passedStudents);

console.log("STUDENTS WHO FAILED:");
console.log(
    students.filter((student) =>
    student.score < 50)
);

console.log("CLASS AVERAGE:");
console.log(calculateAverage());

console.log("STUDENTS NAMES:");
console.log(studentNames);

//display a particular sy=tudent's details
dispalyStudent("Ada");