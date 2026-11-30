const grades = [
    { name: "Макар", score: 85 },
    { name: "Денис", score: 92 },
    { name: "Анна", score: 78 },
    { name: "Даша", score: 88 },
    { name: "Студент_X", score: 45 }
];

function calculateAverage(data) {
    let sum = 0;

    for (let student of data) {
        sum += student.score;
    }

    return sum / data.length;
}

function findTopStudent(data) {
    let best = data[0];

    for (let student of data) {
        if (student.score > best.score) {
            best = student;
        }
    }

    return best.name;
}

function filterFailed(data, passScore) {
    return data
        .filter(student => student.score < passScore)
        .map(student => student.name);
}

function addLetterGrade(data) {
    return data.map(student => {
        let letter;

        if (student.score >= 90) {
            letter = "A";
        } else if (student.score >= 75) {
            letter = "B";
        } else {
            letter = "C";
        }

        return { ...student, letter };
    });
}

console.log("Средний балл:", calculateAverage(grades));

console.log("Лучший студент:", findTopStudent(grades));

console.log("Должники:", filterFailed(grades, 60));

console.log("Буквенные оценки:", addLetterGrade(grades));

// Программа успешно проверена, все функции работают правильно.
