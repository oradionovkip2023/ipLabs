function Person(name) {
    this.name = name;
    this.courses = [];
}

Person.prototype.addCourse = function (course) {
    if (!this.courses.includes(course)) {
        this.courses.push(course);
    }
};

function Teacher(name) {
    Person.call(this, name);
}

Teacher.prototype = Object.create(Person.prototype);
Teacher.prototype.constructor = Teacher;

function Student(name) {
    Person.call(this, name);
}

Student.prototype = Object.create(Person.prototype);
Student.prototype.constructor = Student;

Student.prototype.viewCourses = function () {
    return this.courses.map(function (course) {
        return course.name;
    });
};

function Course(name) {
    this.name = name;
    this.students = [];
}

Course.prototype.addStudent = function (student) {
    if (!this.students.includes(student)) {
        this.students.push(student);
        student.addCourse(this);
    }
};

var javascript = new Course("JavaScript");
var webDesign = new Course("Вебдизайн");
var teacher = new Teacher("Олена Коваль");
var student1 = new Student("Марія Бондар");
var student2 = new Student("Дмитро Мельник");

teacher.addCourse(javascript);
teacher.addCourse(webDesign);
javascript.addStudent(student1);
javascript.addStudent(student2);
webDesign.addStudent(student1);

console.log("Курси викладача:", teacher.courses.map(function (course) { return course.name; }));
console.log("Студенти курсу JavaScript:", javascript.students.map(function (student) { return student.name; }));
console.log("Курси студентки Марії:", student1.viewCourses());
