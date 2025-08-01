// const bankAccount = {
//     ownerName: "Іван",
//     accountNumber: "UA12345678",
//     balance: 1000,
//     deposit(sum) {
//         this.balance += sum;
//         alert(`Баланс: ${this.balance} грн`);
//     },
//     withdraw(sum) {
//         if (sum <= this.balance) {
//             this.balance -= sum;
//             alert(`Баланс: ${this.balance} грн`);
//         } else {
//             alert("Недостатньо коштів");
//         }
//     }
// };

// const isDeposit = confirm("Поповнити рахунок?");
// const amount = parseFloat(prompt("Сума:"));

// isDeposit ? bankAccount.deposit(amount) : bankAccount.withdraw(amount);



// const weather = {
//     temperature: parseFloat(prompt("Введіть температуру (°C):")),
//     humidity: 60,
//     windSpeed: 10,
//     isBelowZero() {
//         return this.temperature < 0;
//     }
// };

// if (weather.isBelowZero()) {
//     alert("Температура нижче 0 градусів Цельсія");
// } else {
//     alert("Температура вище або дорівнює 0 градусів Цельсія");
// }



// const user = {
//     name: "Олександр",
//     email: "test@example.com",
//     password: "12345",

//     login() {
//         const inputEmail = prompt("Введіть email:");
//         const inputPassword = prompt("Введіть пароль:");

//         if (inputEmail === this.email && inputPassword === this.password) {
//             alert("Вхід успішний!");
//         } else {
//             alert("Невірний email або пароль!");
//         }
//     }
// };

// user.login();



// const movie = {
//     title: "Inception",
//     director: "Christopher Nolan",
//     year: 2010,
//     rating: 8.8,

//     isHighlyRated() {
//         return this.rating > 8;
//     }
// };

// console.log("Назва:", movie.title);
// console.log("Режисер:", movie.director);
// console.log("Рік:", movie.year);
// console.log("Рейтинг:", movie.rating);

// console.log("Фільм має високий рейтинг?", movie.isHighlyRated());

