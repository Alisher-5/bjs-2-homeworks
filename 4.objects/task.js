function Student(name, gender, age) {
  this.name = name;
  this.gender = gender;
  this.age = age;
  this.marks = [];
}

const student1 = new Student('Василиса', 'женский', 19);
const student2 = new Student('Артём', 'мужской', 25);

Student.prototype.setSubject = function (subjectName) {
  this.subject = subjectName;
}

Student.prototype.addMarks = function (...marks) {
  if ('marks' in this) {
    this.marks.push(...marks);
  }
}

Student.prototype.getAverage = function () {
  let sum;
  if ('marks' in this && this.marks.length !== 0) {
    sum = this.marks.reduce((acc, item) => {
      return acc + item;
    }, 0)
  } else {
    return 0;
  }

  return sum / this.marks.length;
}

Student.prototype.exclude = function (reason) {
  delete this.subject;
  delete this.marks;
  this.excluded = reason;
}
