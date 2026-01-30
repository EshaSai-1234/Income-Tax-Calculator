function calculateTax() {

    var income = document.getElementById("income").value;
    income = parseFloat(income);

    if (isNaN(income) || income <= 0) {
        document.getElementById("tax").value = "";
        document.getElementById("cess").value = "";
        document.getElementById("total").value = "";
        return;
    }

    var tax = 0;

    if (income <= 250000) {
        tax = 0;
    }
    else if (income <= 500000) {
        tax = (income - 250000) * 0.05;
    }
    else if (income <= 1000000) {
        tax = (250000 * 0.05) + (income - 500000) * 0.20;
    }
    else {
        tax = (250000 * 0.05) + (500000 * 0.20) + (income - 1000000) * 0.30;
    }

    var cess = tax * 0.04;
    var total = tax + cess;

    document.getElementById("tax").value = tax.toFixed(2);
    document.getElementById("cess").value = cess.toFixed(2);
    document.getElementById("total").value = total.toFixed(2);
}

function resetForm() {

    document.getElementById("income").value = "";
    document.getElementById("tax").value = "";
    document.getElementById("cess").value = "";
    document.getElementById("total").value = "";

}
