function renderInvoice(invoice) {

    const business =
        JSON.parse(
            localStorage.getItem("business")
        ) || {};

    return `

        <div class="invoice-card">

            <div class="header">

                <div>

                    <div class="biz-name">
                        ${business.name || ""}
                    </div>

                    <div class="biz-details">

                        GSTIN:
                        ${business.gst || ""}<br>

                        Phone:
                        ${business.phone || ""}<br>

                        Address:
                        ${business.address || ""}<br>

                        SAC Code:
                        ${business.sacCode || ""}

                    </div>

                </div>

                <div>

                    <div class="inv-label">
                        TAX INVOICE
                    </div>

                    <div class="inv-meta">

                        Invoice No:
                        <strong>
                            ${invoice.invoiceNo}
                        </strong><br>

                        Date:
                        ${invoice.date}

                    </div>

                </div>

            </div>



            <div class="section">

                <h3>Customer Details</h3>

                <p>
                    <strong>Name:</strong>
                    ${invoice.customer.name}
                </p>

                <p>
                    <strong>Phone:</strong>
                    ${invoice.customer.phone}
                </p>

                <p>
                    <strong>GST:</strong>
                    ${invoice.customer.gst}
                </p>

                <p>
                    <strong>Address:</strong>
                    ${invoice.customer.address}
                </p>

            </div>



            <div class="section">

                <h3>Vehicle Details</h3>

                <p>
                    <strong>Vehicle:</strong>
                    ${invoice.vehicle.type}
                </p>

                <p>
                    <strong>Vehicle No:</strong>
                    ${invoice.vehicle.number}
                </p>

            </div>



            <div class="section">

                <h3>Journey Details</h3>

                <p>
                    <strong>Place:</strong>
                    ${invoice.trip.place}
                </p>

                <p>
                    <strong>From:</strong>
                    ${invoice.trip.fromDate}
                </p>

                <p>
                    <strong>To:</strong>
                    ${invoice.trip.toDate}
                </p>

                <p>
                    <strong>Distance:</strong>
                    ${invoice.trip.distance} KM
                </p>

                <p>
                    <strong>Total Days:</strong>
                    ${invoice.trip.days}
                </p>

            </div>



            <table>

                <thead>

                    <tr>

                        <th>Description</th>

                        <th>Amount (₹)</th>

                    </tr>

                </thead>

                <tbody>

                    <tr>
                        <td>Main Fare</td>
                        <td>${invoice.charges.mainFare}</td>
                    </tr>

                    <tr>
                        <td>Extra KM Charges</td>
                        <td>${invoice.charges.extraKm}</td>
                    </tr>

                    <tr>
                        <td>Permit Charges</td>
                        <td>${invoice.charges.permit}</td>
                    </tr>

                    <tr>
                        <td>Parking Charges</td>
                        <td>${invoice.charges.parking}</td>
                    </tr>

                    <tr>
                        <td>Night Halt</td>
                        <td>${invoice.charges.nightHalt}</td>
                    </tr>

                    <tr>
                        <td>Driver Batta</td>
                        <td>${invoice.charges.driverBatta}</td>
                    </tr>

                </tbody>

            </table>



            <div class="totals">

                Subtotal:
                ₹ ${invoice.totals.subTotal}<br>

                GST:
                ₹ ${invoice.totals.gstAmount}<br>

                <div class="grand">

                    Grand Total:
                    ₹ ${invoice.totals.grandTotal}

                </div>

            </div>



            <div class="footer">

                This is a computer-generated invoice.

            </div>

        </div>

    `;

}


// ────────────────────────────────────────────
//  PRINT / PDF  — now includes business details
// ────────────────────────────────────────────
// function printInvoice() {

//     if (!invoice) {
//         alert("Invoice not found");
//         return;
//     }

//     const htmlContent = `
//         <html>

//         <head>

//             <title>
//                 Invoice ${invoice.invoiceNo}
//             </title>



//         </head>

//         <body>

//             ${renderInvoice(invoice)}

//         </body>

//         </html>
//     `;

//     const printWindow =
//         window.open("", "", "width=900,height=700");

//     printWindow.document.write(htmlContent);

//     printWindow.document.close();

//     printWindow.onload = function () {

//         printWindow.focus();

//         printWindow.print();
//     };
// }

function printInvoice(invoice) {

    if (!invoice) {
        alert("Invoice not found");
        return;
    }

    const htmlContent = `
        <html>
        <head>
            <title>Invoice ${invoice.invoiceNo}</title>

                       <style>

                *{
                    margin:0;
                    padding:0;
                    box-sizing:border-box;
                }

                body{
                    font-family:Arial,sans-serif;
                    padding:30px;
                    color:#222;
                    background:white;
                }

                .invoice-card{
                    width:100%;
                }

                .header{
                    display:flex;
                    justify-content:space-between;
                    margin-bottom:24px;
                    gap:20px;
                }

                .biz-name{
                    font-size:22px;
                    font-weight:bold;
                    color:#1a56db;
                }

                .biz-details{
                    font-size:13px;
                    color:#555;
                    margin-top:6px;
                    line-height:1.7;
                }

                .inv-label{
                    font-size:20px;
                    font-weight:bold;
                    text-align:right;
                    color:#1a56db;
                }

                .inv-meta{
                    font-size:13px;
                    text-align:right;
                    color:#555;
                    margin-top:6px;
                    line-height:1.8;
                }

                table{
                    width:100%;
                    border-collapse:collapse;
                    margin-top:20px;
                }

                th{
                    background:#1a56db;
                    color:white;
                    padding:10px;
                    text-align:center;
                    font-size:13px;
                }

                td{
                    border:1px solid #ddd;
                    padding:9px;
                    text-align:center;
                    font-size:13px;
                }

                tr:nth-child(even) td{
                    background:#f5f8ff;
                }

                .totals{
                    margin-top:20px;
                    text-align:right;
                    line-height:2;
                    font-size:14px;
                }

                .grand{
                    font-size:18px;
                    font-weight:bold;
                    color:#1a56db;
                    border-top:2px solid #1a56db;
                    margin-top:8px;
                    padding-top:8px;
                }

                .footer{
                    margin-top:40px;
                    text-align:center;
                    color:#999;
                    font-size:12px;
                }

            </style>

        </head>

        <body>
            ${renderInvoice(invoice)}
        </body>
        </html>
    `;

    const printWindow = window.open("", "", "width=900,height=700");

    printWindow.document.write(htmlContent);

    printWindow.document.close();

    printWindow.onload = function () {
        printWindow.focus();
        printWindow.print();
    };
}
