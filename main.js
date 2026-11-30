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
