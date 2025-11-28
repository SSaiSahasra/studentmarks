const students = [
    { name: "Rahul", maths: 78, science: 82, english: 70 },
    { name: "Sneha", maths: 88, science: 90, english: 84 },
    { name: "Kiran", maths: 65, science: 60, english: 72 },
    { name: "Asha", maths: 92, science: 85, english: 80 }
];

function loadTable(data) {
    const body = document.getElementById("tableBody");
    body.innerHTML = "";

    data.forEach(stu => {
        const row = `
            <tr>
                <td>${stu.name}</td>
                <td>${stu.maths}</td>
                <td>${stu.science}</td>
                <td>${stu.english}</td>
            </tr>
        `;
        body.innerHTML += row;
    });
}

loadTable(students);

// Sorting
document.querySelectorAll("th").forEach(th => {
    th.addEventListener("click", () => {
        const key = th.getAttribute("data-col");
        const sorted = [...students].sort((a, b) => a[key] > b[key] ? 1 : -1);
        loadTable(sorted);
    });
});

// Filtering
document.getElementById("applyFilter").addEventListener("click", () => {
    const subject = document.getElementById("subjectFilter").value;
    const min = parseInt(document.getElementById("minMarks").value) || 0;
    const max = parseInt(document.getElementById("maxMarks").value) || 100;

    const filtered = students.filter(s => {
        if (subject === "all") {
            return (s.maths >= min && s.maths <= max) ||
                   (s.science >= min && s.science <= max) ||
                   (s.english >= min && s.english <= max);
        } else {
            return s[subject] >= min && s[subject] <= max;
        }
    });

    loadTable(filtered);
});
