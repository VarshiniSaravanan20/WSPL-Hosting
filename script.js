
/* =================================
   1. HOSTING PLAN PRICES
================================= */

const STARTER_PRICE = 299;
const BUSINESS_PRICE = 499;
const PRO_PRICE = 899;


/* =================================
   2. REUSABLE FUNCTIONS
================================= */

// Calculate monthly total
function monthlyTotal(price, months) {
    return price * months;
}


// Calculate yearly total with default discount
function yearlyTotal(price, discountPercent = 20) {

    const fullYear = monthlyTotal(price, 12);

    const saving = fullYear * discountPercent / 100;

    return Math.round(fullYear - saving);
}


// Format Indian Rupees
function formatRupees(amount) {

    return "₹" + amount.toLocaleString("en-IN", {
        maximumFractionDigits: 2
    });

}


/* =================================
   3. DISPLAY PLAN PRICES
================================= */

function updatePlanPrices() {

    document.getElementById("starterMonthly").textContent =
        formatRupees(monthlyTotal(STARTER_PRICE, 1));

    document.getElementById("starterYearly").textContent =
        formatRupees(yearlyTotal(STARTER_PRICE));


    document.getElementById("businessMonthly").textContent =
        formatRupees(monthlyTotal(BUSINESS_PRICE, 1));

    document.getElementById("businessYearly").textContent =
        formatRupees(yearlyTotal(BUSINESS_PRICE));


    document.getElementById("proMonthly").textContent =
        formatRupees(monthlyTotal(PRO_PRICE, 1));

    document.getElementById("proYearly").textContent =
        formatRupees(yearlyTotal(PRO_PRICE));

}


/* =================================
   4. CONSOLE PLAN COMPARISON
================================= */

function showComparison() {

    const plans = [
        { name: "Starter", price: STARTER_PRICE },
        { name: "Business", price: BUSINESS_PRICE },
        { name: "Pro", price: PRO_PRICE }
    ];

    const comparison = plans.map(function(plan) {

        return {
            Plan: plan.name,

            Monthly: formatRupees(
                monthlyTotal(plan.price, 1)
            ),

            Yearly: formatRupees(
                yearlyTotal(plan.price)
            )
        };

    });

    console.log("WSPL HOSTING PLAN COMPARISON");

    console.table(comparison);

}


/* =================================
   5. HOSTING COST CALCULATOR
================================= */

function calculateHostingCost() {

    const price = Number(
        document.getElementById("price").value
    );

    const months = Number(
        document.getElementById("months").value
    );

    const servers = Number(
        document.getElementById("servers").value
    );

    const errorMessage =
        document.getElementById("errorMessage");


    // Validate inputs
    if (
        !Number.isFinite(price) ||
        !Number.isInteger(months) ||
        !Number.isInteger(servers) ||
        price <= 0 ||
        months <= 0 ||
        servers <= 0
    ) {

        errorMessage.textContent =
            "Please enter valid positive numbers.";

        return;
    }


    errorMessage.textContent = "";


    // Calculate subtotal
    const subtotal = monthlyTotal(price, months) * servers;


    // Calculate GST
    const gst = subtotal * 18 / 100;


    // Calculate grand total
    const grandTotal = subtotal + gst;


    // Display results
    document.getElementById("subtotal").textContent =
        formatRupees(subtotal);

    document.getElementById("gst").textContent =
        formatRupees(gst);

    document.getElementById("grandTotal").textContent =
        formatRupees(grandTotal);

}


/* =================================
   6. INITIALIZE WEBSITE
================================= */

document.getElementById("calculateBtn").addEventListener(
    "click",
    calculateHostingCost
);

// Update hosting plan prices
updatePlanPrices();

// Log hosting plan comparison
showComparison();
