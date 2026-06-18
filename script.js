document.addEventListener("DOMContentLoaded", function () {

    const investmentInput = document.getElementById("investiment");
    const interestRateInput = document.getElementById("interest-rate");
    const timePeriodInput = document.getElementById("time-period");

    investmentInput.addEventListener("input", function () {
        document.getElementById("investiment-value").innerText =
            parseFloat(this.value).toLocaleString('en-IN');
    });

    interestRateInput.addEventListener("input", function () {
        document.getElementById("interest-rate-value").innerText =
            this.value + "%";
    });

    timePeriodInput.addEventListener("input", function () {
        document.getElementById("time-period-value").innerText =
            this.value + " Years";
    });

    function calculator() {

        const p = parseFloat(document.getElementById("investiment").value);
        const r = parseFloat(document.getElementById("interest-rate").value);
        const t = parseFloat(document.getElementById("time-period").value);

        const n = 4;

        const total = p * Math.pow((1 + (r / 100) / n), n * t);
        const interest = total - p;

        document.getElementById("invested-amount").innerText =
            "₹" + Math.round(p).toLocaleString('en-IN');

        document.getElementById("Estimated-returns").innerText =
            "₹" + Math.round(interest).toLocaleString('en-IN');

        document.getElementById("total-value").innerText =
            "₹" + Math.round(total).toLocaleString('en-IN');
    }

    window.calculator = calculator;

    calculator();
});