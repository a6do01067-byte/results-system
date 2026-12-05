// ===== الكلاس Student مع التغليف =====
class Student {
  #name;
  #grades;
  #attendance;

  constructor(name, grades, attendance) {
    this.#name = name;
    this.setAttendance(attendance);
    this.setGrades(grades);
  }

  get name() {
    return this.#name;
  }

  get grades() {
    return this.#grades;
  }

  get attendance() {
    return this.#attendance;
  }

  // دالة set للدرجات (حارس الأمان)
  setGrades(grades) {
    for (const g of grades) {
      if (g === "" || isNaN(g)) {
        throw new Error("يجب إدخال جميع الدرجات");
      }
      if (g < 0 || g > 100) {
        throw new Error("الدرجة يجب أن تكون بين 0 و 100");
      }
    }
    this.#grades = grades;
  }

  // دالة set لنسبة الحضور
  setAttendance(value) {
    if (value === "" || isNaN(value)) {
      throw new Error("يجب إدخال نسبة الحضور");
    }
    if (value < 0 || value > 100) {
      throw new Error("نسبة الحضور يجب أن تكون بين 0 و 100");
    }
    this.#attendance = value;
  }

  getAverage() {
    const sum = this.#grades.reduce((a, b) => a + b, 0);
    return sum / this.#grades.length;
  }
}

// ===== المصفوفة =====
let studentsList = [];

// ===== عناصر الشاشة =====
const nameInput = document.getElementById("studentName");
const grade1 = document.getElementById("grade1");
const grade2 = document.getElementById("grade2");
const grade3 = document.getElementById("grade3");
const attendanceInput = document.getElementById("attendance");
const addBtn = document.getElementById("addBtn");
const mercyBtn = document.getElementById("mercyBtn");
const errorBox = document.getElementById("errorBox");
const studentsBox = document.getElementById("studentsBox");
const reportBox = document.getElementById("reportBox");

// ===== زر إضافة طالب =====
addBtn.onclick = function () {
  try {
    errorBox.innerHTML = "";

    const name = nameInput.value.trim();
    if (name === "") {
      throw new Error("يجب إدخال اسم الطالب");
    }

    const grades = [
      grade1.value === "" ? "" : Number(grade1.value),
      grade2.value === "" ? "" : Number(grade2.value),
      grade3.value === "" ? "" : Number(grade3.value),
    ];
    const attendance =
      attendanceInput.value === "" ? "" : Number(attendanceInput.value);

    const student = new Student(name, grades, attendance);
    studentsList.push(student);

    // عرض الطلاب
    let html = "<ul>";
    studentsList.forEach(function (s) {
      html += `<li>${s.name}</li>`;
    });
    html += "</ul>";
    studentsBox.innerHTML = html;

    // تفريغ الحقول
    nameInput.value = "";
    grade1.value = "";
    grade2.value = "";
    grade3.value = "";
    attendanceInput.value = "";
  } catch (error) {
    errorBox.innerHTML = error.message;
  }
};

// ===== زر لجنة الرأفة =====
mercyBtn.onclick = function () {
  // Filter: الطلاب اللي متوسطهم بين 40 و 49
  const failing = studentsList.filter(function (s) {
    const avg = s.getAverage();
    return avg >= 40 && avg <= 49;
  });

  // Map: إضافة 5 درجات رأفة
  const updated = failing.map(function (s) {
    return {
      name: s.name,
      newAverage: s.getAverage() + 5,
    };
  });

  // Reduce: مجموع المتوسطات الجديدة
  const total = updated.reduce(function (sum, s) {
    return sum + s.newAverage;
  }, 0);

  // القسمة مع منع القسمة على صفر
  let overallAverage = 0;
  if (updated.length > 0) {
    overallAverage = total / updated.length;
  }

  // الطباعة باستخدام Template Literals
  let namesHtml = "";
  updated.forEach(function (s) {
    namesHtml += `<li>${s.name} - المتوسط بعد الرأفة: ${s.newAverage.toFixed(2)}</li>`;
  });

  reportBox.innerHTML = `
    <p>عدد الطلاب المتعثرين: <b>${updated.length}</b></p>
    <ul>${namesHtml}</ul>
    <p>المتوسط العام بعد الرأفة: <b>${overallAverage.toFixed(2)}</b></p>
  `;
};
