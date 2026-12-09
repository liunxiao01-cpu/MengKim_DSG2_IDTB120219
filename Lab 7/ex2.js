function updateStudentAge(firstName, lastName, batch, newAge) {

    const student = STUDENTS_DATA.find(student =>
        student.firstName === firstName &&
        student.lastName === lastName &&
        student.batch === batch
    );

    if (student) {
        student.age = newAge;
    }

    return STUDENTS_DATA;
}

const STUDENTS_DATA = [
  { firstName: "An", lastName: "Nguyen", batch: 2020, age: 20 },
  { firstName: "Bình", lastName: "Kon", batch: 2023, age: 22 },
  { firstName: "Cẩm", lastName: "Deung", batch: 2024, age: 21 },
  { firstName: "An", lastName: "Hoi", batch: 2025, age: 19 }, 
];

console.log("Before update:");
console.log(STUDENTS_DATA);

updateStudentAge("An", "Hoi", 2025, 21);

console.log("After update:");
console.log(STUDENTS_DATA);

