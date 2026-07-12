const users = [
  {
    id: 1,
    name: "Admin",
    email: "admin@portal.edu",
    password: "admin123",
  },
];

let students = [
  {
    id: 1,
    name: "Rahul Sharma",
    rollNumber: "BCA101",
    studentId: "ST001",
    course: "BCA",
    branch: "Computer Science",
    semester: "3",
    email: "rahul@gmail.com",
    phone: "9876543210",
    address: "Delhi",
    gender: "Male",
    dob: "2003-05-12",
    status: "Active",
  },
  {
    id: 2,
    name: "Priya Singh",
    rollNumber: "BT102",
    studentId: "ST002",
    course: "B.Tech",
    branch: "CSE",
    semester: "5",
    email: "priya@gmail.com",
    phone: "9876501234",
    address: "Lucknow",
    gender: "Female",
    dob: "2002-09-10",
    status: "Active",
  },
];

export const fakeApi = {
  // Login
  login(email, password) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const user = users.find(
          (u) => u.email === email && u.password === password
        );

        if (user) resolve(user);
        else reject(new Error("Invalid email or password"));
      }, 500);
    });
  },

  // Get all students
  getStudents() {
    return Promise.resolve([...students]);
  },

  // Get one student
  getStudent(id) {
    const student = students.find((s) => s.id === Number(id));

    if (!student) {
      return Promise.reject(new Error("Student not found"));
    }

    return Promise.resolve(student);
  },

  // Add student
  addStudent(data) {
    const newStudent = {
      ...data,
      id: Date.now(),
    };

    students.push(newStudent);

    return Promise.resolve(newStudent);
  },

  // Update student
  updateStudent(id, data) {
    students = students.map((s) =>
      s.id === Number(id) ? { ...s, ...data } : s
    );

    return Promise.resolve();
  },

  // Delete student
  deleteStudent(id) {
    students = students.filter((s) => s.id !== Number(id));

    return Promise.resolve();
  },
};