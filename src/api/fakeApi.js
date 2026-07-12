const users = [
  {
    id: 1,
    name: "Admin",
    email: "admin@portal.edu",
    password: "admin123",
  },
];

const students = [
  {
    id: 1,
    name: "Rahul Sharma",
    email: "rahul@gmail.com",
    course: "BCA",
    phone: "9876543210",
  },
  {
    id: 2,
    name: "Priya Singh",
    email: "priya@gmail.com",
    course: "B.Tech",
    phone: "9876501234",
  },
];

export const fakeApi = {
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

  getStudents() {
    return Promise.resolve(students);
  },
};