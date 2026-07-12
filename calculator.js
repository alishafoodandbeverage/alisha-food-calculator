/* ==========================================
   ALISHA FOOD & BEVERAGE
   BD TAKA CALCULATOR
========================================== */

const noteValues = {
    note1000: 1000,
    note500: 500,
    note200: 200,
    note100: 100,
    note50: 50,
    note20: 20,
    note10: 10,
    note5: 5,
    note2: 2,
    note1: 1
};

/* -----------------------------
   Increase / Decrease
------------------------------ */

function changeValue(id, amount) {

    const input = document.getElementById(id);

    let value = parseInt(input.value) || 0;

    value += amount;

    if (value < 0) value = 0;

    input.value = value;

    calculateTotal();

}

/* -----------------------------
   Calculate Total
------------------------------ */

function calculateTotal() {

    let grandTotal = 0;

    for (const id in noteValues) {

        const qty =
            parseInt(document.getElementById(id).value) || 0;

        const subtotal =
            qty * noteValues[id];

        document.getElementById(
            "sub-" + id
        ).innerText = "= ৳" + subtotal.toLocaleString();

        grandTotal += subtotal;

    }

    document.getElementById("grand-total").innerText =
        "৳ " + grandTotal.toLocaleString();

}

/* -----------------------------
   Reset
------------------------------ */

function resetCalculator() {

    if (!confirm("সব তথ্য মুছে ফেলতে চান?"))
        return;

    for (const id in noteValues) {

        document.getElementById(id).value = 0;

        document.getElementById(
            "sub-" + id
        ).innerText = "= ৳0";

    }

    document.getElementById("grand-total").innerText =
        "৳ 0";

}

/* -----------------------------
   Copy Total
------------------------------ */

function copyTotal() {

    const total =
        document.getElementById("grand-total").innerText;

    navigator.clipboard.writeText(total)
        .then(() => {

            alert("মোট টাকা কপি হয়েছে\n\n" + total);

        })
        .catch(() => {

            const textArea =
                document.createElement("textarea");

            textArea.value = total;

            document.body.appendChild(textArea);

            textArea.select();

            document.execCommand("copy");

            document.body.removeChild(textArea);

            alert("মোট টাকা কপি হয়েছে\n\n" + total);

        });

}

/* -----------------------------
   Allow Only Positive Number
------------------------------ */

document.querySelectorAll("input[type='number']")
.forEach(input => {

    input.addEventListener("input", function () {

        if (this.value < 0)
            this.value = 0;

        calculateTotal();

    });

});

/* -----------------------------
   Start Calculator
------------------------------ */

window.onload = function () {

    calculateTotal();

};