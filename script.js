// =====================================
// 1. SELECT HTML ELEMENTS
// =====================================

const $ = (id) => document.getElementById(id);
const $$ = (selector) => document.querySelectorAll(selector);


// =====================================
// 2. MOBILE NAVIGATION AND DROPDOWNS
// =====================================

const menuButton = $("menu");
const navLinks = $("nav");

if (menuButton && navLinks) {
    menuButton.addEventListener("click", function () {
        const isOpen = navLinks.classList.toggle("open");

        menuButton.setAttribute("aria-expanded", String(isOpen));
    });
}


// Handle all dropdown buttons
const dropdownButtons = $$(".dropdown-btn");

dropdownButtons.forEach(function (button) {

    button.addEventListener("click", function (event) {

        event.preventDefault();
        event.stopPropagation();

        const menuId = button.getAttribute("aria-controls");
        const currentMenu = $(menuId);

        if (!currentMenu) return;

        const shouldOpen = !currentMenu.classList.contains("open");

        // Close all dropdown menus first
        $$(".dropdown-menu").forEach(function (menu) {
            menu.classList.remove("open");
        });

        dropdownButtons.forEach(function (otherButton) {
            otherButton.setAttribute("aria-expanded", "false");
        });

        // Open the selected dropdown
        if (shouldOpen) {
            currentMenu.classList.add("open");
            button.setAttribute("aria-expanded", "true");
        }

    });

});


// Close dropdown when clicking outside
document.addEventListener("click", function (event) {

    if (!event.target.closest(".dropdown")) {

        $$(".dropdown-menu").forEach(function (menu) {
            menu.classList.remove("open");
        });

        dropdownButtons.forEach(function (button) {
            button.setAttribute("aria-expanded", "false");
        });

    }

});


// Close mobile navigation when a link is selected
if (navLinks && menuButton) {

    navLinks.querySelectorAll("a").forEach(function (link) {

        link.addEventListener("click", function () {

            navLinks.classList.remove("open");

            menuButton.setAttribute("aria-expanded", "false");

            const parentDropdown = link.closest(".dropdown");

            if (parentDropdown) {

                const menu = parentDropdown.querySelector(".dropdown-menu");
                const button = parentDropdown.querySelector(".dropdown-btn");

                if (menu) menu.classList.remove("open");

                if (button) button.setAttribute("aria-expanded", "false");

            }

        });

    });

}


// =====================================
// 3. BUDGETBEE CHATBOT
// =====================================

const chatToggle = $("chatToggle");
const chatWindow = $("chatWindow");
const chatClose = $("chatClose");
const chatForm = $("chatForm");
const questionInput = $("question");
const chatMessages = $("chat");


// Open and close chatbot
if (chatToggle && chatWindow) {

    chatToggle.addEventListener("click", function () {

        const isHidden = chatWindow.classList.contains("hidden");

        chatWindow.classList.toggle("hidden");

        chatToggle.setAttribute(
            "aria-expanded",
            String(isHidden)
        );

        if (isHidden && questionInput) {
            questionInput.focus();
        }

    });

}


// Close chatbot
if (chatClose && chatWindow && chatToggle) {

    chatClose.addEventListener("click", function () {

        chatWindow.classList.add("hidden");

        chatToggle.setAttribute("aria-expanded", "false");

    });

}


// Display chatbot messages
function addChatMessage(message, sender) {

    if (!chatMessages) return;

    const messageElement = document.createElement("div");

    messageElement.classList.add(sender);

    messageElement.textContent = message;

    chatMessages.appendChild(messageElement);

    chatMessages.scrollTop = chatMessages.scrollHeight;

}


// Generate chatbot answers
function getBudgetAnswer(question) {

    const text = question.toLowerCase();

    if (text.includes("need")) {

        return "A need is something essential, such as food, housing, or necessary transport.";

    }

    if (text.includes("save")) {

        return "Choose a savings goal, set aside an affordable amount regularly, and track your progress.";

    }

    if (text.includes("overspend") || text.includes("spending")) {

        return "Create a budget, track your expenses, prioritize needs, and pause before impulse purchases.";

    }

    if (text.includes("50-30-20") || text.includes("50 30 20")) {

        return "The 50-30-20 guideline allocates 50% to needs, 30% to wants, and 20% to savings or debt repayment.";

    }

    if (text.includes("want")) {

        return "A want is something optional, such as a non-essential purchase or entertainment subscription.";

    }

    if (text.includes("budget")) {

        return "A budget is a plan for how you will use your income to pay expenses, save, and reach your goals.";

    }

    return "I can help with budgeting, saving, needs versus wants, and spending habits. What would you like to learn?";

}


// Send chatbot questions
if (chatForm && questionInput) {

    chatForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const question = questionInput.value.trim();

        if (!question) return;

        addChatMessage(question, "user");

        addChatMessage(getBudgetAnswer(question), "bot");

        questionInput.value = "";

        questionInput.focus();

    });

}


// Suggested chatbot questions
$$(".prompt").forEach(function (button) {

    button.addEventListener("click", function () {

        if (!questionInput || !chatForm) return;

        questionInput.value = button.textContent.trim();

        chatForm.requestSubmit();

    });

});


// =====================================
// 4. DARK MODE
// =====================================

const darkButton = $("dark");

if (darkButton) {

    darkButton.addEventListener("click", function () {

        document.body.classList.toggle("dark");

    });

}


// =====================================
// 5. NEEDS VS WANTS ACTIVITY
// =====================================

const item = $("item");
const classMsg = $("classMsg");
const nextButton = $("next");
const classifyButtons = $$(".classify");


// Practice examples
const examples = [

    {
        item: "Food for regular meals",
        answer: "need",
        explanation: "Food for regular meals is a need because it is essential for survival."
    },

    {
        item: "Buying a luxury wristwatch",
        answer: "want",
        explanation: "A luxury wristwatch is a want because it is not essential."
    },

    {
        item: "Paying your house rent",
        answer: "need",
        explanation: "House rent is a need because you need a place to live."
    },

    {
        item: "Buying expensive designer shoes",
        answer: "want",
        explanation: "Expensive designer shoes are generally a want when affordable alternatives meet your needs."
    },

    {
        item: "Transport to work or school",
        answer: "need",
        explanation: "Transport needed to get to work or school is generally a need."
    }

];


let currentExample = 0;
let answered = false;
let score = 0;
const scoreDisplay = $("score");

// Display current example
function showExample() {

    item.textContent = examples[currentExample].item;

    classMsg.textContent = "";

    answered = false;

    classifyButtons.forEach(function (button) {

        button.disabled = false;

    });

    nextButton.textContent =
        currentExample === examples.length - 1
            ? "Start again ↻"
            : "Next example →";

}
// =====================================
// QUIZ ANSWER BUTTONS
// =====================================

classifyButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        if (answered) return;

        const selectedAnswer = this.dataset.type;
        const correctAnswer = examples[currentExample];

        if (selectedAnswer === correctAnswer.answer) {

            score++;

            classMsg.textContent =
                "Correct! " + correctAnswer.explanation;

        } else {

            classMsg.textContent =
                "Not quite. " + correctAnswer.explanation;

        }

        answered = true;

        scoreDisplay.textContent =
            "Your Score: " + score + " / " + examples.length;

        classifyButtons.forEach(function (btn) {
            btn.disabled = true;
        });

    });

});


// =====================================
// NEXT EXAMPLE BUTTON
// =====================================
    
if (nextButton) {
nextButton.addEventListener("click", function () {

    if (!answered) {

        classMsg.textContent =
            "Please select Need or Want before moving to the next example.";

        return;
    }

    if (currentExample === examples.length - 1) {

        currentExample = 0;
        score = 0;

        scoreDisplay.textContent = "Your Score: 0 / 5";

    } else {

        currentExample++;

    }
    
    if (item && classMsg && nextButton) {
    showExample();
}

});
};



// DISPLAY FIRST QUESTION

if (item && classMsg && nextButton && scoreDisplay) {
    showExample();
}


// Check user's answer
classifyButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        if (answered) return;

        const selectedType = button.dataset.type;

        const example = examples[currentExample];
        if (selectedType === example.answer) {
    score++;
    scoreDisplay.textContent = "Your Score: " + score + " / " + examples.length;

    classMsg.textContent = "Correct! " + example.explanation;
}

        else {

            classMsg.textContent =
                "Not quite. This is a " +
                example.answer +
                ". " +
                example.explanation;

        }

        answered = true;

        classifyButtons.forEach(function (btn) {

            btn.disabled = true;

        });

    });

});


// Move to next example



// =====================================
// 6. 50-30-20 BUDGET CALCULATOR
// =====================================

const incomeInput = $("monthlyIncome");
const calculateButton = $("calculateBudget");

const budgetResults = $("budgetResults");
const budgetError = $("budgetError");

const needsAmount = $("needsAmount");
const wantsAmount = $("wantsAmount");
const savingsAmount = $("savingsAmount");
const totalIncome = $("totalIncome");


// Format amounts as Nigerian Naira
function formatNaira(amount) {

    return new Intl.NumberFormat("en-NG", {

        style: "currency",
        currency: "NGN",
        maximumFractionDigits: 2

    }).format(amount);

}


// Calculate budget
if (
    incomeInput &&
    calculateButton &&
    budgetResults &&
    budgetError
) {

    calculateButton.addEventListener("click", function () {

        const income = Number(incomeInput.value);

        // Validate income
        if (
            incomeInput.value.trim() === "" ||
            !Number.isFinite(income) ||
            income <= 0
        ) {

            budgetError.textContent =
                "Please enter a valid monthly income greater than zero.";

            budgetResults.hidden = true;

            return;

        }


        // Calculate 50-30-20 breakdown
        const needs = income * 0.50;

        const wants = income * 0.30;

        const savings = income * 0.20;


        // Display results
        needsAmount.textContent = formatNaira(needs);

        wantsAmount.textContent = formatNaira(wants);

        savingsAmount.textContent = formatNaira(savings);

        totalIncome.textContent = formatNaira(income);


        budgetError.textContent = "";

        budgetResults.hidden = false;

    });


    // Allow Enter key to calculate
    incomeInput.addEventListener("keydown", function (event) {

        if (event.key === "Enter") {

            calculateButton.click();

        }

    });

}


// =====================================
// 7. EXPENSE PLANNER
// =====================================

const expenseForm = $("expenseForm");

const expenseAmount = $("expenseAmount");

const expenseResult = $("expenseResult");

const expenseTotal = $("expenseTotal");

const expenseError = $("expenseError");


if (
    expenseForm &&
    expenseAmount &&
    expenseResult &&
    expenseTotal &&
    expenseError
) {

    expenseForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const inputValue = expenseAmount.value.trim();

        const amount = Number(inputValue);


        // Validate expense
        if (
            inputValue === "" ||
            !Number.isFinite(amount) ||
            amount <= 0
        ) {

            expenseError.textContent =
                "Please enter a valid expense greater than zero.";

            expenseResult.hidden = true;

            return;

        }


        // Display expense
        expenseTotal.textContent = formatNaira(amount);

        expenseError.textContent = "";

        expenseResult.hidden = false;

    });

}

// =====================================
// 8. FUTURE INCOME CALCULATOR
// =====================================

const futureAmount = $("futureAmount");
const incomeFrequency = $("incomeFrequency");
const futureYears = $("futureYears");
const calculateFuture = $("calculateFuture");
const futureError = $("futureError");
const futureResult = $("futureResult");
const futureTotal = $("futureTotal");

if (calculateFuture) {
    calculateFuture.addEventListener("click", function () {

        const amount = Number(futureAmount.value);
        const years = Number(futureYears.value);

        if (
            futureAmount.value.trim() === "" ||
            futureYears.value.trim() === "" ||
            !Number.isFinite(amount) ||
            !Number.isFinite(years) ||
            amount <= 0 ||
            years <= 0 ||
            !Number.isInteger(years)
        ) {
            futureError.textContent =
                "Please enter a valid income and number of years.";
            futureResult.hidden = true;
            return;
        }

        let paymentsPerYear;

        if (incomeFrequency.value === "weekly") {
            paymentsPerYear = 52;
        } else if (incomeFrequency.value === "monthly") {
            paymentsPerYear = 12;
        } else {
            paymentsPerYear = 1;
        }

        const total = amount * paymentsPerYear * years;

        futureTotal.textContent = formatNaira(total);

        futureError.textContent = "";
        futureResult.hidden = false;
    });
}
// =====================================
// 9. UNEXPECTED INCOME PLANNER
// =====================================


const unexpectedAmount = $("unexpectedAmount");
const calculateUnexpected = $("calculateUnexpected");
const unexpectedError = $("unexpectedError");
const unexpectedResult = $("unexpectedResult");

const unexpectedNeeds = $("unexpectedNeeds");
const unexpectedSavings = $("unexpectedSavings");
const unexpectedDebt = $("unexpectedDebt");
const unexpectedPersonal = $("unexpectedPersonal");

// Percentage inputs
const needsPercent = $("needsPercent");
const savingsPercent = $("savingsPercent");
const debtPercent = $("debtPercent");
const personalPercent = $("personalPercent");

const percentageTotal = $("percentageTotal");

if (calculateUnexpected) {

    calculateUnexpected.addEventListener("click", function () {

        const amount = Number(unexpectedAmount.value);

        const needsRate = Number(needsPercent.value);
        const savingsRate = Number(savingsPercent.value);
        const debtRate = Number(debtPercent.value);
        const personalRate = Number(personalPercent.value);

        // Check the income amount
        if (
            unexpectedAmount.value.trim() === "" ||
            !Number.isFinite(amount) ||
            amount <= 0
        ) {
            unexpectedError.textContent =
                "Please enter a valid amount greater than zero.";

            unexpectedResult.hidden = true;
            return;
        }

        // Check the percentages
        const percentages = [
            needsRate,
            savingsRate,
            debtRate,
            personalRate
        ];

        if (
            percentages.some(value =>
                !Number.isFinite(value) || value < 0 || value > 100
            )
        ) {
            unexpectedError.textContent =
                "Please enter percentages between 0 and 100.";

            unexpectedResult.hidden = true;
            return;
        }

        // Add all percentages
        const totalPercentage =
            needsRate + savingsRate + debtRate + personalRate;

        percentageTotal.textContent =
            "Total allocation: " + totalPercentage + "%";

        // Ensure the total is exactly 100%
        if (totalPercentage !== 100) {

            unexpectedError.textContent =
                "Your percentages must add up to exactly 100%.";

            unexpectedResult.hidden = true;
            return;
        }

        // Calculate each allocation
        const needs = amount * needsRate / 100;
        const savings = amount * savingsRate / 100;
        const debt = amount * debtRate / 100;
        const personal = amount * personalRate / 100;

        // Display the results
        unexpectedNeeds.textContent = formatNaira(needs);
        unexpectedSavings.textContent = formatNaira(savings);
        unexpectedDebt.textContent = formatNaira(debt);
        unexpectedPersonal.textContent = formatNaira(personal);

        unexpectedError.textContent = "";
        unexpectedResult.hidden = false;

    });

}

// =====================================
// FEEDBACK AND CONTACT DROPDOWN
// =====================================

const contactDropdownBtn = document.getElementById("contactDropdownBtn");

const contactDropdown = document.getElementById("contactDropdown");

if (contactDropdownBtn && contactDropdown) {

    contactDropdownBtn.addEventListener("click", function (event) {

        event.stopPropagation();

        const isOpen = contactDropdown.classList.toggle("open");

        contactDropdownBtn.setAttribute(
            "aria-expanded",
            isOpen
        );

    });

    // Close dropdown when clicking outside
    document.addEventListener("click", function (event) {

        if (!event.target.closest(".dropdown")) {

            contactDropdown.classList.remove("open");

            contactDropdownBtn.setAttribute(
                "aria-expanded",
                "false"
            );

        }

    });

    // Close dropdown after selecting a link
    contactDropdown.querySelectorAll("a").forEach(function (link) {

        link.addEventListener("click", function () {

            contactDropdown.classList.remove("open");

            contactDropdownBtn.setAttribute(
                "aria-expanded",
                "false"
            );

        });

    });

}

// =====================================
// 9. WEBSITE STATISTICS
// =====================================

const visitsElement = $("visits");

const dateElement = $("date");

const timeElement = $("time");


// Count local visits
if (visitsElement) {

    try {

        const visitKey = "bbVisits";

        const previousVisits = Number(
            localStorage.getItem(visitKey) || 0
        );


        if (
            Number.isSafeInteger(previousVisits) &&
            previousVisits >= 0 &&
            previousVisits < Number.MAX_SAFE_INTEGER
        ) {

            const currentVisits = previousVisits + 1;

            localStorage.setItem(visitKey, currentVisits);

            visitsElement.textContent =
                currentVisits.toLocaleString();

        } else {

            visitsElement.textContent = "Unavailable";

        }

    } catch (error) {
 
        visitsElement.textContent = "Unavailable";

    }

}


// DISPLAY DATE AND TIME

function updateWebsiteClock() {

    const dateElement = document.getElementById("date");
    const timeElement = document.getElementById("time");

    const now = new Date();

    if (dateElement) {

        dateElement.textContent = now.toLocaleDateString("en-NG", {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric"
        });

    }

    if (timeElement) {

        timeElement.textContent = now.toLocaleTimeString("en-NG", {
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
            hour12: true
        });

    }

}


// START THE CLOCK

function startWebsiteClock() {

    updateWebsiteClock();

    setInterval(updateWebsiteClock, 1000);

}

if (document.readyState === "loading") {

    document.addEventListener("DOMContentLoaded", startWebsiteClock);

} else {

    startWebsiteClock();

}


// =====================================
// 10. CONTACT FORM SUCCESS MESSAGE
// =====================================

const contactForm = $("contactForm");
const formStatus = $("formStatus");

if (contactForm && formStatus) {

    contactForm.addEventListener("submit", async function (event) {

        event.preventDefault();

        const submitButton = contactForm.querySelector(
            'button[type="submit"]'
        );

        submitButton.disabled = true;
        submitButton.textContent = "Sending...";

        formStatus.textContent = "";

        try {

            const response = await fetch(contactForm.action, {
                method: "POST",
                body: new FormData(contactForm),
                headers: {
                    "Accept": "application/json"
                }
            });

            if (!response.ok) {
                throw new Error("Message could not be sent.");
            }

            formStatus.textContent =
                "Thank you for contacting BudgetBasics! Your message has been sent successfully.";

            contactForm.reset();

        } catch (error) {

            formStatus.textContent =
                "Sorry, your message could not be sent. Please try again.";

        } finally {

            submitButton.disabled = false;
            submitButton.textContent = "Send Message";

        }

    });

}


// Display immediately
updateWebsiteClock();


// Update time every second
setInterval(updateWebsiteClock, 1000);

// =====================================
// SAVINGS GOAL CALCULATOR
// =====================================

function setupSavingsGoalCalculator() {

    const savingsForm = document.getElementById("savingsGoalForm");

    if (!savingsForm) return;

    const savingsTarget = document.getElementById("savingsTarget");
    const currentSavings = document.getElementById("currentSavings");
    const monthlySaving = document.getElementById("monthlySaving");

    const savingsError = document.getElementById("savingsError");
    const savingsResult = document.getElementById("savingsResult");

    const savingsRemaining = document.getElementById("savingsRemaining");
    const savingsMonths = document.getElementById("savingsMonths");


    // Format amounts in Nigerian naira
    function formatNaira(amount) {

        return "₦" + amount.toLocaleString("en-NG", {
            maximumFractionDigits: 2
        });

    }


    // Calculate savings goal
    savingsForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const target = Number(savingsTarget.value);
        const saved = Number(currentSavings.value);
        const monthly = Number(monthlySaving.value);


        savingsError.textContent = "";
        savingsResult.hidden = true;


        // Validate inputs
        if (
            savingsTarget.value.trim() === "" ||
            currentSavings.value.trim() === "" ||
            monthlySaving.value.trim() === "" ||
            !Number.isFinite(target) ||
            !Number.isFinite(saved) ||
            !Number.isFinite(monthly) ||
            target <= 0 ||
            saved < 0 ||
            monthly <= 0
        ) {

            savingsError.textContent =
                "Please enter a valid savings target, current savings and monthly contribution.";

            return;

        }


        // Calculate remaining savings
        const remaining = Math.max(0, target - saved);

        savingsRemaining.textContent = formatNaira(remaining);


        // Check whether the goal has been achieved
        if (remaining === 0) {

            savingsMonths.textContent = "Goal already achieved!";

        } else {

            const months = Math.ceil(remaining / monthly);

            savingsMonths.textContent =
                months + (months === 1 ? " month" : " months");

        }


        // Display results
        savingsResult.hidden = false;

    });

}


// Run when the page is ready
if (document.readyState === "loading") {

    document.addEventListener(
        "DOMContentLoaded",
        setupSavingsGoalCalculator
    );

} else {

    setupSavingsGoalCalculator();

}
// =====================================
// EMERGENCY FUND CALCULATOR
// =====================================

function setupEmergencyFundCalculator() {

    const emergencyForm = $("emergencyFundForm");

    // Only run on pages containing this calculator
    if (!emergencyForm) return;

    const essentialExpenses = $("essentialExpenses");
    const emergencyMonths = $("emergencyMonths");
    const currentEmergencySavings = $("currentEmergencySavings");
    const monthlyEmergencySaving = $("monthlyEmergencySaving");

    const emergencyError = $("emergencyError");
    const emergencyResult = $("emergencyResult");

    const emergencyTarget = $("emergencyTarget");
    const emergencyRemaining = $("emergencyRemaining");
    const emergencyTime = $("emergencyTime");


    // Format amounts in Nigerian naira
    function formatEmergencyNaira(amount) {

        return "₦" + amount.toLocaleString("en-NG", {
            maximumFractionDigits: 2
        });

    }


    // Calculate emergency fund
    emergencyForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const expenses = Number(essentialExpenses.value);
        const months = Number(emergencyMonths.value);
        const saved = Number(currentEmergencySavings.value);
        const monthly = Number(monthlyEmergencySaving.value);


        emergencyError.textContent = "";
        emergencyResult.hidden = true;


        // Validate inputs
        if (
            essentialExpenses.value.trim() === "" ||
            currentEmergencySavings.value.trim() === "" ||
            monthlyEmergencySaving.value.trim() === "" ||
            !Number.isFinite(expenses) ||
            !Number.isFinite(months) ||
            !Number.isFinite(saved) ||
            !Number.isFinite(monthly) ||
            expenses <= 0 ||
            ![3, 6, 12].includes(months) ||
            saved < 0 ||
            monthly <= 0
        ) {

            emergencyError.textContent =
                "Please enter valid amounts for all fields.";

            return;

        }


        // Calculate emergency fund target
        const target = expenses * months;

        if (!Number.isFinite(target)) {

            emergencyError.textContent =
                "The amounts entered are too large to calculate.";

            return;

        }


        // Calculate remaining amount
        const remaining = Math.max(0, target - saved);


        emergencyTarget.textContent =
            formatEmergencyNaira(target);

        emergencyRemaining.textContent =
            formatEmergencyNaira(remaining);


        // Calculate estimated saving time
        if (remaining === 0) {

            emergencyTime.textContent =
                "Goal already achieved!";

        } else {

            const time = Math.ceil(remaining / monthly);

            emergencyTime.textContent =
                time + (time === 1 ? " month" : " months");

        }


        // Display results
        emergencyResult.hidden = false;

    });

}


// Start the calculator when the page is ready
if (document.readyState === "loading") {

    document.addEventListener(
        "DOMContentLoaded",
        setupEmergencyFundCalculator
    );

} else {

    setupEmergencyFundCalculator();

}
// =====================================
// DEBT REPAYMENT PLANNER
// =====================================

function setupDebtRepaymentPlanner() {

    const debtForm = $("debtRepaymentForm");

    // Run only on pages containing the planner
    if (!debtForm) return;

    const totalDebt = $("totalDebt");
    const monthlyRepayment = $("monthlyRepayment");
    const annualInterestRate = $("annualInterestRate");

    const debtError = $("debtError");
    const debtResult = $("debtResult");

    const debtMonths = $("debtMonths");
    const debtInterestTotal = $("debtInterestTotal");
    const debtTotalPaid = $("debtTotalPaid");
    const debtPayoffDate = $("debtPayoffDate");


    // Format Nigerian naira
    function formatDebtNaira(amount) {

        return "₦" + amount.toLocaleString("en-NG", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        });

    }


    // Calculate debt repayment
    debtForm.addEventListener("submit", function (event) {

        event.preventDefault();

        debtError.textContent = "";
        debtResult.hidden = true;

        const debt = Number(totalDebt.value);
        const repayment = Number(monthlyRepayment.value);
        const annualRate = Number(annualInterestRate.value);


        // Validate inputs
        if (
            totalDebt.value.trim() === "" ||
            monthlyRepayment.value.trim() === "" ||
            annualInterestRate.value.trim() === "" ||
            !Number.isFinite(debt) ||
            !Number.isFinite(repayment) ||
            !Number.isFinite(annualRate) ||
            debt <= 0 ||
            repayment <= 0 ||
            annualRate < 0 ||
            annualRate > 100
        ) {

            debtError.textContent =
                "Please enter valid debt, repayment and interest amounts.";

            return;

        }


        // Convert annual interest to monthly interest
        const monthlyRate = annualRate / 100 / 12;

        let balance = Math.round(debt * 100) / 100;

        let totalInterest = 0;
        let totalPaid = 0;
        let months = 0;

        const maximumMonths = 1200;


        // Check whether repayment can cover the interest
        const firstMonthInterest =
            Math.round(balance * monthlyRate * 100) / 100;

        if (repayment <= firstMonthInterest) {

            debtError.textContent =
                "Your monthly repayment must be greater than the monthly interest. Increase your repayment amount.";

            return;

        }


        // Calculate monthly repayment
        while (balance > 0 && months < maximumMonths) {

            const interest =
                Math.round(balance * monthlyRate * 100) / 100;

            const amountDue =
                Math.round((balance + interest) * 100) / 100;

            totalInterest += interest;

            const payment = Math.min(repayment, amountDue);

            totalPaid += payment;

            balance =
                Math.round((amountDue - payment) * 100) / 100;

            months++;

        }


        // Check whether repayment is possible within the limit
        if (balance > 0) {

            debtError.textContent =
                "Your debt repayment period is too long to calculate. Consider increasing your monthly repayment.";

            return;

        }


        // Display results
        debtMonths.textContent =
            months + (months === 1 ? " month" : " months");

        debtInterestTotal.textContent =
            formatDebtNaira(totalInterest);

        debtTotalPaid.textContent =
            formatDebtNaira(totalPaid);


        // Estimate debt-free month
        const payoffDate = new Date();

        payoffDate.setDate(1);
        payoffDate.setMonth(payoffDate.getMonth() + months);

        debtPayoffDate.textContent =
            payoffDate.toLocaleDateString("en-NG", {
                month: "long",
                year: "numeric"
            });


        debtResult.hidden = false;

    });

}


// Start the planner
if (document.readyState === "loading") {

    document.addEventListener(
        "DOMContentLoaded",
        setupDebtRepaymentPlanner
    );

} else {

    setupDebtRepaymentPlanner();

}
// =====================================
// SAVINGS TRACKER
// =====================================

function setupSavingsTracker() {

    const targetForm = $("savingsTrackerTargetForm");
    const contributionForm = $("savingsTrackerContributionForm");

    // Run only on pages containing the Savings Tracker
    if (!targetForm || !contributionForm) return;

    const trackerTarget = $("trackerTarget");
    const trackerContribution = $("trackerContribution");

    const targetError = $("trackerTargetError");
    const contributionError = $("trackerContributionError");

    const totalDisplay = $("trackerTotal");
    const remainingDisplay = $("trackerRemaining");

    const progressBar = $("trackerProgressBar");
    const progressText = $("trackerProgressText");

    const historyList = $("trackerHistory");
    const clearButton = $("clearSavingsHistory");
    const downloadButton = $("downloadSavingsReport");
    const storageKey = "budgetBasicsSavingsTracker";


    // Load saved information
    let trackerData = {
        target: 0,
        contributions: []
    };

    try {

        const savedData = localStorage.getItem(storageKey);

        if (savedData) {

            const parsedData = JSON.parse(savedData);

            if (
                Number.isFinite(parsedData.target) &&
                parsedData.target >= 0 &&
                Array.isArray(parsedData.contributions)
            ) {

                trackerData = {
                    target: parsedData.target,
                    contributions: parsedData.contributions.filter(function (entry) {

                        return (
                            entry &&
                            Number.isFinite(entry.amount) &&
                            entry.amount > 0 &&
                            typeof entry.date === "string"
                        );

                    }).slice(0, 1000)

                };

            }

        }

    } catch (error) {

        console.error("Could not load savings data:", error);

    }


    // Format Nigerian naira
    function formatNaira(amount) {

        return "₦" + amount.toLocaleString("en-NG", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        });

    }


    // Save tracker information
    function saveTrackerData() {

        try {

            localStorage.setItem(
                storageKey,
                JSON.stringify(trackerData)
            );

            return true;

        } catch (error) {

            console.error("Could not save savings data:", error);

            contributionError.textContent =
                "Your browser could not save this information. Please check your browser storage.";

            return false;

        }

    }


    // Calculate total savings
    function getTotalSavings() {

        return trackerData.contributions.reduce(
            function (total, entry) {

                return total + entry.amount;

            },
            0
        );

    }


    // Update savings display
    function updateSavingsDisplay() {

        const total = getTotalSavings();

        const remaining = Math.max(
            0,
            trackerData.target - total
        );

        const progress = trackerData.target > 0
            ? Math.min((total / trackerData.target) * 100, 100)
            : 0;


        totalDisplay.textContent = formatNaira(total);

        remainingDisplay.textContent =
            formatNaira(remaining);

        progressBar.value = progress;

        progressText.textContent =
            progress.toFixed(1) + "% complete";


        // Display contribution history
        historyList.textContent = "";

        if (trackerData.contributions.length === 0) {

            const emptyMessage = document.createElement("li");

            emptyMessage.textContent =
                "No contributions recorded yet.";

            historyList.appendChild(emptyMessage);

        } else {

            trackerData.contributions.forEach(function (entry) {

                const listItem = document.createElement("li");

                listItem.textContent =
                    formatNaira(entry.amount) +
                    " — " + entry.date;

                historyList.appendChild(listItem);

            });

        }

    }


    // Save savings target
    targetForm.addEventListener("submit", function (event) {

        event.preventDefault();

        targetError.textContent = "";
        contributionError.textContent = "";

        const target = Number(trackerTarget.value);

        if (
            trackerTarget.value.trim() === "" ||
            !Number.isFinite(target) ||
            target <= 0 ||
            !Number.isFinite(target + getTotalSavings())
        ) {

            targetError.textContent =
                "Please enter a valid savings target.";

            return;

        }

        trackerData.target = target;

        if (!saveTrackerData()) return;

        updateSavingsDisplay();

        targetError.textContent =
            "Your savings target has been saved successfully!";

    });


    // Record a new savings contribution
    contributionForm.addEventListener("submit", function (event) {

        event.preventDefault();

        contributionError.textContent = "";
        targetError.textContent = "";

        const amount = Number(trackerContribution.value);

        if (
            trackerData.target <= 0
        ) {

            contributionError.textContent =
                "Please set your savings target before recording contributions.";

            return;

        }

        if (
            trackerContribution.value.trim() === "" ||
            !Number.isFinite(amount) ||
            amount <= 0 ||
            !Number.isFinite(getTotalSavings() + amount)
        ) {

            contributionError.textContent =
                "Please enter a valid contribution amount.";

            return;

        }


        // Record contribution
        const contribution = {

            amount: amount,

            date: new Date().toLocaleDateString("en-NG", {
                day: "numeric",
                month: "long",
                year: "numeric"
            })

        };


        trackerData.contributions.unshift(contribution);

        if (!saveTrackerData()) {

            trackerData.contributions.shift();

            return;

        }

        contributionForm.reset();

        updateSavingsDisplay();

        contributionError.textContent =
            "Your savings contribution has been recorded!";

    });


    // Clear savings tracker
    clearButton.addEventListener("click", function () {

        const confirmed = confirm(
            "Are you sure you want to clear your savings target and contribution history?"
        );

        if (!confirmed) return;


        const previousData = trackerData;

        trackerData = {
            target: 0,
            contributions: []
        };

        if (!saveTrackerData()) {

            trackerData = previousData;

            return;

        }

        targetForm.reset();
        contributionForm.reset();

        targetError.textContent = "";
        contributionError.textContent =
            "Your Savings Tracker has been cleared.";

        updateSavingsDisplay();

    });

    // =====================================
// DOWNLOAD SAVINGS REPORT
// =====================================

downloadButton.addEventListener("click", function () {

    const total = getTotalSavings();

    const target = trackerData.target;

    const remaining = Math.max(0, target - total);

    const progress = target > 0
        ? Math.min((total / target) * 100, 100)
        : 0;


    // Prepare report information
    const reportRows = [

        ["BudgetBasics Savings Report"],

        ["Generated", new Date().toLocaleString("en-NG")],

        ["Savings Target (NGN)", target],

        ["Total Saved (NGN)", total],

        ["Amount Remaining (NGN)", remaining],

        ["Progress (%)", progress.toFixed(1)],

        [],

        ["Contribution Amount (NGN)", "Date"]

    ];


    // Add contribution history
    if (trackerData.contributions.length === 0) {

        reportRows.push(["No contributions recorded", ""]);

    } else {

        trackerData.contributions.forEach(function (entry) {

            reportRows.push([
                entry.amount,
                entry.date
            ]);

        });

    }


    // Convert information into CSV format
    const csvContent = reportRows.map(function (row) {

        return row.map(function (value) {

            return '"' + String(value ?? "").replace(/"/g, '""') + '"';

        }).join(",");

    }).join("\r\n");


    // Create downloadable file
    const blob = new Blob(
        ["\uFEFF" + csvContent],
        { type: "text/csv;charset=utf-8;" }
    );

    const downloadURL = URL.createObjectURL(blob);

    const downloadLink = document.createElement("a");

    downloadLink.href = downloadURL;

    downloadLink.download = "BudgetBasics-Savings-Report.csv";

    document.body.appendChild(downloadLink);

    downloadLink.click();

    downloadLink.remove();

    setTimeout(function () {
        URL.revokeObjectURL(downloadURL);
    }, 1000);

});
    // Show saved information when the page opens
    updateSavingsDisplay();

}


// Start Savings Tracker when the page is ready
if (document.readyState === "loading") {

    document.addEventListener(
        "DOMContentLoaded",
        setupSavingsTracker
    );

} else {

    setupSavingsTracker();

}