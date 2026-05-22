let expenses = [];

document.getElementById("date").valueAsDate = new Date();

const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        localStorage.setItem("theme", "dark");
        themeToggle.textContent = "☀️";
    } else {
        localStorage.setItem("theme", "light");
        themeToggle.textContent = "🌙";
    }
});

function loadTheme() {
    let savedTheme = localStorage.getItem("theme");

    if (savedTheme === "dark") {
        document.body.classList.add("dark-mode");
        themeToggle.textContent = "☀️";
    }
}

function addExpense() {

    let amount = document.getElementById("amount").value;
    let category = document.getElementById("category").value;
    let date = document.getElementById("date").value;
    let note = document.getElementById("note").value;

    if (amount === "" || date === "") {
        alert("Please fill all fields");
        return;
    }

    let expense = {
        amount: amount,
        category: category,
        date: date,
        note: note
    };

    expenses.push(expense);

    displayExpenses();
    saveExpenses();
    updateChart();

    document.getElementById("amount").value = "";
    document.getElementById("note").value = "";
}

function formatDate(dateString) {

    let options = {
        day: "numeric",
        month: "short",
        year: "numeric"
    };

    return new Date(dateString).toLocaleDateString("en-GB", options);
}

function displayExpenses() {

    let list = document.getElementById("expenseList");

    list.innerHTML = "";

    let total = 0;

    let filterDate = document.getElementById("filterDate").value;

    expenses.forEach((expense, index) => {

        if (filterDate === "" || expense.date === filterDate) {

            total += Number(expense.amount);

            let li = document.createElement("li");

            li.innerHTML = `

            <div class="expense-card">

                <div class="expense-top">

                    <span class="expense-date">
                        ${formatDate(expense.date)}
                    </span>

                    <span class="expense-amount">
                        ฿${expense.amount}
                    </span>

                </div>

                <div class="expense-category">
                    ${expense.category}
                </div>

                <div class="expense-note">
                    ${expense.note || "No note"}
                </div>

                <button class="delete-btn" onclick="deleteExpense(${index})">
                    ✕
                </button>

            </div>
            `;

            list.appendChild(li);
        }
    });

    if (list.innerHTML === "") {
        list.innerHTML = `
        <p class="empty-message">
            No transactions yet 💸
        </p>
        `;
    }

    document.getElementById("total").textContent = total;
    document.getElementById("count").textContent = expenses.length;
}

function deleteExpense(index){

    let confirmDelete = confirm(
        "Are you sure you want to delete this expense?"
    );

    if(confirmDelete){

        expenses.splice(index,1);

        displayExpenses();

        saveExpenses();

        updateChart();
    }
}


function saveExpenses() {
    localStorage.setItem("expenses", JSON.stringify(expenses));
}

function loadExpenses() {

    let data = localStorage.getItem("expenses");

    if (data) {
        expenses = JSON.parse(data);

        displayExpenses();
        updateChart();
    }
}

function clearFilter() {

    document.getElementById("filterDate").value = "";

    displayExpenses();
}

let expenseChart;

function updateChart() {

    const monthlyTotals = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];

    expenses.forEach(expense => {

        const month = new Date(expense.date).getMonth();

        monthlyTotals[month] += Number(expense.amount);
    });

    const ctx = document.getElementById("expenseChart");

    if (expenseChart) {
        expenseChart.destroy();
    }

    expenseChart = new Chart(ctx, {

        type: "bar",

        data: {
            labels: [
                "Jan",
                "Feb",
                "Mar",
                "Apr",
                "May",
                "Jun",
                "Jul",
                "Aug",
                "Sep",
                "Oct",
                "Nov",
                "Dec"
            ],

            datasets: [{
                label: "Monthly Expenses",
                data: monthlyTotals,
                borderRadius: 10
            }]
        },

        options: {
            responsive: true,
            plugins: {
                legend: {
                    display: false
                }
            }
        }
    });
}

loadTheme();
loadExpenses();