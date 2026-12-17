function Person(name) {
    this.name = name;
    this.courses = [];
}

Person.prototype.addCourse = function (course) {
    if (!(course instanceof Course)) {
        throw new TypeError("До списку можна додати лише об'єкт курсу.");
    }

    if (!this.courses.includes(course)) {
        this.courses.push(course);
    }

    if (this instanceof Student && !course.students.includes(this)) {
        course.students.push(this);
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
    if (!(student instanceof Student)) {
        throw new TypeError("На курс можна записати лише об'єкт студента.");
    }

    if (!this.students.includes(student)) {
        this.students.push(student);
    }

    if (!student.courses.includes(this)) {
        student.courses.push(this);
    }
};

var courses = [
    new Course("JavaScript"),
    new Course("Вебдизайн"),
    new Course("Основи Python")
];

var teachers = [
    new Teacher("Олена Коваль"),
    new Teacher("Андрій Шевченко")
];

var students = [
    new Student("Марія Бондар"),
    new Student("Дмитро Мельник"),
    new Student("Софія Ткаченко")
];

teachers[0].addCourse(courses[0]);
teachers[0].addCourse(courses[1]);
teachers[1].addCourse(courses[2]);

courses[0].addStudent(students[0]);
courses[0].addStudent(students[1]);
courses[1].addStudent(students[0]);
courses[2].addStudent(students[2]);

var courseList = document.querySelector("#course-list");
var studentList = document.querySelector("#student-list");
var studentCourses = document.querySelector("#student-courses");
var statusMessage = document.querySelector("#status-message");

function createOption(select, value, label) {
    var option = document.createElement("option");
    option.value = value;
    option.textContent = label;
    select.appendChild(option);
}

function updateSelects() {
    var studentSelect = document.querySelector("#enrollment-student");
    var enrollmentCourseSelect = document.querySelector("#enrollment-course");
    var teacherSelect = document.querySelector("#course-teacher");

    studentSelect.replaceChildren();
    enrollmentCourseSelect.replaceChildren();
    teacherSelect.replaceChildren();

    students.forEach(function (student, index) {
        createOption(studentSelect, index, student.name);
    });

    courses.forEach(function (course, index) {
        createOption(enrollmentCourseSelect, index, course.name);
    });

    teachers.forEach(function (teacher, index) {
        createOption(teacherSelect, index, teacher.name);
    });
}

function renderCourses() {
    courseList.replaceChildren();

    courses.forEach(function (course) {
        var card = document.createElement("article");
        var title = document.createElement("h3");
        var teacherInfo = document.createElement("p");
        var studentsInfo = document.createElement("p");
        var button = document.createElement("button");
        var teacher = teachers.find(function (item) {
            return item.courses.includes(course);
        });

        card.className = "course-card";
        title.textContent = course.name;
        teacherInfo.textContent = "Викладач: " + (teacher ? teacher.name : "не призначений");
        studentsInfo.textContent = "Студентів: " + course.students.length;
        button.type = "button";
        button.textContent = "Переглянути студентів";
        button.addEventListener("click", function () {
            var names = course.students.map(function (student) {
                return student.name;
            });
            studentsInfo.textContent = names.length
                ? "Студенти: " + names.join(", ")
                : "На курсі поки немає студентів.";
        });

        card.append(title, teacherInfo, studentsInfo, button);
        courseList.appendChild(card);
    });
}

function renderStudents() {
    studentList.replaceChildren();

    students.forEach(function (student) {
        var card = document.createElement("article");
        var details = document.createElement("div");
        var title = document.createElement("h3");
        var courseCount = document.createElement("p");
        var button = document.createElement("button");

        card.className = "student-card";
        title.textContent = student.name;
        courseCount.textContent = "Курсів: " + student.courses.length;
        button.type = "button";
        button.textContent = "Мої курси";
        button.addEventListener("click", function () {
            var names = student.viewCourses();
            studentCourses.textContent = names.length
                ? student.name + " навчається на курсах: " + names.join(", ") + "."
                : student.name + " ще не записаний(-а) на курси.";
        });

        details.append(title, courseCount);
        card.append(details, button);
        studentList.appendChild(card);
    });
}

function render() {
    document.querySelector("#course-count").textContent = courses.length;
    document.querySelector("#teacher-count").textContent = teachers.length;
    document.querySelector("#student-count").textContent = students.length;
    updateSelects();
    renderCourses();
    renderStudents();
}

document.querySelector("#enrollment-form").addEventListener("submit", function (event) {
    event.preventDefault();
    var student = students[Number(document.querySelector("#enrollment-student").value)];
    var course = courses[Number(document.querySelector("#enrollment-course").value)];

    if (course.students.includes(student)) {
        statusMessage.textContent = student.name + " вже записаний(-а) на курс «" + course.name + "».";
        return;
    }

    course.addStudent(student);
    statusMessage.textContent = student.name + " доданий(-а) на курс «" + course.name + "».";
    render();
});

document.querySelector("#course-form").addEventListener("submit", function (event) {
    event.preventDefault();
    var nameInput = document.querySelector("#course-name");
    var name = nameInput.value.trim();

    if (!name) {
        nameInput.setCustomValidity("Введіть назву курсу.");
        nameInput.reportValidity();
        return;
    }

    nameInput.setCustomValidity("");
    var course = new Course(name);
    var teacher = teachers[Number(document.querySelector("#course-teacher").value)];

    if (courses.some(function (item) {
        return item.name.toLocaleLowerCase() === name.toLocaleLowerCase();
    })) {
        statusMessage.textContent = "Курс із такою назвою вже існує.";
        return;
    }

    courses.push(course);
    teacher.addCourse(course);
    statusMessage.textContent = "Курс «" + course.name + "» створено та призначено викладачу " + teacher.name + ".";
    nameInput.value = "";
    render();
});

render();
