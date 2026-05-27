let invoice = null;

function loadInvoice() {

    const index =
        localStorage.getItem("selectedInvoiceIndex");

    const invoices =
        JSON.parse(localStorage.getItem("invoices")) || [];

    invoice = invoices[index];

    const container =
        document.getElementById("invoiceContainer");

    if (!invoice) {

        container.innerHTML =
            "<h2>Invoice not found</h2>";

        return;
    }
    

    container.innerHTML =
        renderInvoice(invoice);
}





window.onload = function () {

    loadInvoice();
};