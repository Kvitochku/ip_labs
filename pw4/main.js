// Варіант 1 - Система управління курсами

// Базовий конструктор: спільне для викладача і студента
function Person(name) {
    this.name = name;
    this.courses = [];
}

Person.prototype.addCourse = function(course) {
    if (this.courses.includes(course)) {
        console.log(`${this.name}: курс "${course.title}" вже є у списку`);
        return false;
    }
    this.courses.push(course);
    return true;
};

Person.prototype.showCourses = function() {
    console.log(`${this.name}, курси (${this.courses.length}):`);
    this.courses.forEach((course, i) => {
        console.log(`  ${i + 1}. ${course.title}`);
    });
};

Person.prototype.greet = function() {
    console.log(`Привіт, я ${this.name}`);
};

// Курс
function Course(title) {
    this.title = title;
    this.teacher = null;
    this.students = [];
}

Course.prototype.addStudent = function(student) {
    if (this.students.includes(student)) {
        console.log(`${student.name} вже записаний(-а) на курс "${this.title}"`);
        return;
    }
    this.students.push(student);
    student.addCourse(this);
    console.log(`${student.name} записаний(-а) на курс "${this.title}"`);
};

Course.prototype.showInfo = function() {
    const teacher = this.teacher ? this.teacher.name : "не призначено";
    const students = this.students.map(s => s.name).join(", ") || "немає";
    console.log(`Курс "${this.title}" | викладач: ${teacher} | студенти: ${students}`);
};

// Викладач наслідує Person
function Teacher(name) {
    Person.call(this, name);
}

Teacher.prototype = Object.create(Person.prototype);
Teacher.prototype.constructor = Teacher;

// Перевизначення: викладач ще й закріплюється за курсом
Teacher.prototype.addCourse = function(course) {
    if (course.teacher && course.teacher !== this) {
        console.log(`Курс "${course.title}" вже веде ${course.teacher.name}`);
        return false;
    }
    const added = Person.prototype.addCourse.call(this, course);
    if (added) {
        course.teacher = this;
        console.log(`${this.name} веде курс "${course.title}"`);
    }
    return added;
};

// Студент наслідує Person
function Student(name) {
    Person.call(this, name);
}

Student.prototype = Object.create(Person.prototype);
Student.prototype.constructor = Student;

// Перевизначення: доповнюємо привітання
Student.prototype.greet = function() {
    Person.prototype.greet.call(this);
    console.log(`Я студент(-ка), вивчаю курсів: ${this.courses.length}`);
};

// Тестові об'єкти
const js = new Course("Програмування в Internet");
const java = new Course("Об'єктно-орієнтоване програмування");
const linux = new Course("Мережні ОС");

const teacher1 = new Teacher("Іван Петренко");
const teacher2 = new Teacher("Олена Коваль");

const student1 = new Student("Андрій");
const student2 = new Student("Марія");

console.log("1. Викладачі та курси");
teacher1.addCourse(js);
teacher1.addCourse(java);
teacher2.addCourse(linux);
teacher2.addCourse(js);

console.log("2. Запис студентів на курси");
js.addStudent(student1);
js.addStudent(student2);
java.addStudent(student1);
js.addStudent(student1);

console.log("3. Інформація про курси");
js.showInfo();
java.showInfo();
linux.showInfo();

console.log("4. Перегляд курсів (спільний метод Person)");
teacher1.showCourses();
student1.showCourses();
student2.showCourses();

console.log("5. Привітання");
teacher1.greet();
student1.greet();

console.log("6. Перевірка прототипів");
console.log("student1 instanceof Student:", student1 instanceof Student);
console.log("student1 instanceof Person:", student1 instanceof Person);
console.log("student1 instanceof Teacher:", student1 instanceof Teacher);
console.log("Прототип Teacher.prototype - Person.prototype:",
    Object.getPrototypeOf(Teacher.prototype) === Person.prototype);
console.log("showCourses є власним методом student1:", Object.hasOwn(student1, "showCourses"));
