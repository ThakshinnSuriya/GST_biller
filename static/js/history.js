function loadInvoices() {

    const invoices =
        JSON.parse(localStorage.getItem("invoices")) || [];

    const tableBody =
        document.getElementById("historyBody");

    const emptyState =
        document.getElementById("emptyState");

    tableBody.innerHTML = "";

    // Empty state
    if (invoices.length === 0) {

        emptyState.style.display = "block";

        document.getElementById("historyTable")
            .style.display = "none";

        return;
    }

    emptyState.style.display = "none";

    invoices.forEach((invoice, index) => {

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${invoice.invoiceNo}</td>
            <td>${invoice.customer}</td>
            <td>${invoice.date}</td>
            <td>${invoice.gstType === "sgst+cgst" ? "SGST + CGST" : "IGST"}</td>
            <td>₹ ${invoice.grandTotal}</td>

            <td class="actions">

                <button onclick="viewInvoice(${index})">
                    View
                </button>

                <button class="delete-btn"
                        onclick="deleteInvoice(${index})">
                    Delete
                </button>

            </td>
        `;

        tableBody.appendChild(row);
    });
}


// VIEW INVOICE
function viewInvoice(index) {

    localStorage.setItem(
        "selectedInvoiceIndex",
        index
    );

    window.location.href = "/view";
}


// DELETE INVOICE
function deleteInvoice(index) {

    const confirmDelete =
        confirm("Delete this invoice?");

    if (!confirmDelete) return;

    let invoices =
        JSON.parse(localStorage.getItem("invoices")) || [];

    invoices.splice(index, 1);

    localStorage.setItem(
        "invoices",
        JSON.stringify(invoices)
    );

    loadInvoices();
}


// PAGE LOAD
window.onload = function () {
    loadInvoices();
};