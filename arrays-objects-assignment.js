//Question 1//

const students = [ //5 students with their unique id, name, age, and grades
    {id: 1, name: 'John Williams', age: 20, grades: [18,29,48]},
    {id: 2, name: 'Olivia Black', age: 22, grades: [70,80,94]},
    {id: 3, name: 'Noah James', age: 24, grades: [40,30,45]},
    {id: 4, name: 'Sophia David', age: 26, grades: [80,60,90]},
    {id: 5, name: 'Lucas Angel', age: 28, grades: [50,90,82]}
]

console.log(students);


//Question 2
function calculateAverage(grades) {
    const sum = grades.reduce((total, grade) => total + grade, 0); // adds all grades starting with 0
    const average = sum / grades.length; // calculates the average by dividing the sum of all grades by grades length(3)
    return Number(average.toFixed(2)); //rounds up to 2d.p
}
const studentsWithAverage = students.map(student => {
    return {
        ...student, // copies the student properties 
        average: calculateAverage(student.grades) // adds average to each student
    };
});

console.log(studentsWithAverage);


//Question 3
function getPassingStudents(students){
    return students.filter(student => student.average >= 60); //filters students with average of 60 and above
}
const passing = getPassingStudents (studentsWithAverage);

console.log(passing);


//Question 4
function calculateClassAverage (students){
    const totalAverage = students.reduce((total, students) => total + students.average, 0); // adds all students averages
    const classAverage = totalAverage / students.length; // divides total student averages by number of students
    return Number(classAverage.toFixed(2)); //rounds up value to 2d.p
}
const classAvg = calculateClassAverage(studentsWithAverage);

console.log(classAvg);


//Question 5
function findStudentById (students, id) {
    const student = students.find(student => student.id === id); //finds students by their id
    return student || null; //returns null if id is not found
}
const student = findStudentById(students, 3);

console.log(student);





