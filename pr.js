// class Library {
//   constructor() {
//     this.books = ["Be strong", "The Alchemist", "Science Age"];
//   }
//   showBooks() {
//     console.log("Books:", this.books);
//   }
//   lend(book) {
//     let i = this.books.indexOf(book);
//     if (i !== -1) {
//       this.books.splice(i, 1); 
//       console.log("You borrowed:", book);
//     } else {
//       console.log("Book not found");
//     }
//   }
//   returnBook(book) {
//     this.books.push(book); 
//     console.log("You returned:", book);
//   }
// }
// let lib = new Library();
// lib.showBooks();
// lib.lend("Be strong");
// lib.showBooks();
// lib.returnBook("Be strong");
// lib.showBooks();



function getUser(id, callback) {
  setTimeout(() => {
    console.log("Get User Data");
    callback({ id: id, name: "samar" });
  }, 1000);
}

function getSalary(userId, callback) {
  setTimeout(() => {
    console.log("Get Salary");
    if (userId === 1) {
      callback(5000);
    } else {
      callback(3000);
    }
  }, 1000);
}

function calculateBonus(salary, callback) {
  setTimeout(() => {
    console.log("Calculate Bonus");
    if (salary > 4000) {
      callback(1000);
    } else {
      callback(500);
    }
  }, 1000);
}

getUser(1, (user) => {
  getSalary(user.id, (salary) => {
    calculateBonus(salary, (bonus) => {
      console.log(`Name: ${user.name}, Salary: ${salary}, Bonus: ${bonus}`);
    });
  });
});