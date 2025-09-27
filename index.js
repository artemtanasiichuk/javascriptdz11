// 1 object back ak
let bankAccount = {
    ownerName: "Іван Петренко",
    accountNumber: "UA123456789",
    balance: 1000,
    deposit: function (amount) {
        this.balance += amount;
        alert(`Ви поповнили рахунок на ${amount} грн. Залишок: ${this.balance} грн.`);
    },
    withdraw: function (amount) {
        if (amount <= this.balance) {
            this.balance -= amount;
            alert(`Ви зняли ${amount} грн. Залишок: ${this.balance} грн.`);
        } else {
            alert("Недостатньо коштів на рахунку!");
        }
    }
};

// vubir
if (confirm("Хочете поповнити рахунок? (ОК - так, Скасувати - зняти гроші)")) {
    let amount = parseFloat(prompt("Введіть суму для поповнення:"));
    if (!isNaN(amount) && amount > 0) bankAccount.deposit(amount);
    else alert("Невірна сума!");
} else {
    let amount = parseFloat(prompt("Введіть суму для зняття:"));
    if (!isNaN(amount) && amount > 0) bankAccount.withdraw(amount);
    else alert("Невірна сума!");
}


// 2, obj wether
let weather = {
    temperature: parseFloat(prompt("Введіть температуру (°C):")),
    humidity: 70,
    windSpeed: 15,
    isBelowZero: function () {
        return this.temperature < 0;
    }
};

if (weather.isBelowZero()) {
    alert("Температура нижче 0 градусів Цельсія ❄️");
} else {
    alert("Температура вище або дорівнює 0 градусів Цельсія ☀️");
}


// 3 obj user
let user = {
    name: "Alex",
    email: "alex@gmail.com",
    password: "12345",
    login: function () {
        let inputEmail = prompt("Введіть ваш email:");
        let inputPassword = prompt("Введіть ваш пароль:");
        if (inputEmail === this.email && inputPassword === this.password) {
            alert(`Вітаємо, ${this.name}! Ви успішно увійшли.`);
        } else {
            alert("Невірний email або пароль!");
        }
    }
};

user.login();


// 4 obj movie
let movie = {
    title: "Inception",
    director: "Christopher Nolan",
    year: 2010,
    rating: 8.8,
    isHighRating: function () {
        return this.rating > 8;
    }
};

console.log("Назва:", movie.title);
console.log("Режисер:", movie.director);
console.log("Рік:", movie.year);
console.log("Рейтинг:", movie.rating);
console.log("Рейтинг вище 8?", movie.isHighRating());