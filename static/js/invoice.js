

// =========================
// INIT
// =========================

document.addEventListener(
    "DOMContentLoaded",
    () => {

        loadCustomers();

        loadVehicles();

        generateBillNumber();

        setupCalculationEvents();

    }
);



// =========================
// BILL NUMBER
// =========================

function generateBillNumber() {

    const today = new Date();

    let startYear;
    let endYear;

    // Financial year starts in April
    if (today.getMonth() >= 3) {
        // April to December
        startYear = today.getFullYear();
        endYear = today.getFullYear() + 1;
    } else {
        // January to March
        startYear = today.getFullYear() - 1;
        endYear = today.getFullYear();
    }

    // Convert 2026 -> 26
    const fy =
        String(startYear).slice(-2) +
        String(endYear).slice(-2);

    // Get current counter from localStorage
    const savedFY =
        localStorage.getItem("financialYear");

    let counter =
        parseInt(localStorage.getItem("billCounter")) || 0;

    // Reset counter if financial year changed
    if (savedFY !== fy) {

        counter = 1;

        localStorage.setItem(
            "financialYear",
            fy
        );

    } else {

        counter++;

    }

    // Save updated counter
    localStorage.setItem(
        "billCounter",
        counter
    );

    // Final bill number
    const billNumber =
        `CAB-${fy}-${counter}`;

    document.getElementById(
        "billNo"
    ).value = billNumber;

}



// =========================
// LOAD CUSTOMERS
// =========================

function loadCustomers(){

    const customers =
        JSON.parse(
            localStorage.getItem("customers")
        ) || [];

    const select =
        document.getElementById(
            "customerSelect"
        );

    customers.forEach(customer => {

        const option =
            document.createElement("option");

        option.value = customer.id;

        option.textContent =
            `${customer.name} - ${customer.username}`;

        option.dataset.name =
            customer.name || "";

        option.dataset.username =
            customer.username || "";

        option.dataset.gst =
            customer.gst || "";

        option.dataset.phone =
            customer.phone || "";

        option.dataset.address =
            customer.address || "";

        select.appendChild(option);

    });

}



// =========================
// LOAD VEHICLES
// =========================

function loadVehicles(){

    const vehicles =
        JSON.parse(
            localStorage.getItem("cars")
        ) || [];

    const select =
        document.getElementById(
            "vehicleSelect"
        );

    vehicles.forEach(vehicle => {

        const option =
            document.createElement("option");

        option.value = vehicle.id;

        option.textContent =
            `${vehicle.type} - ${vehicle.number}`;

        option.dataset.number =
            vehicle.number || "";

        option.dataset.day =
            vehicle.tariffPerDay || 0;

        option.dataset.km =
            vehicle.tariffPerKm || 0;

        option.dataset.extra =
            vehicle.tariffPerExtraKm || 0;

       

        select.appendChild(option);

    });

}



// =========================
// SELECT EVENTS
// =========================


document.addEventListener(
    "change",
    function(event){

        if(event.target.id === "customerSelect"){

            fillCustomer();

        }

        if(event.target.id === "vehicleSelect"){

            fillVehicle();

            calculateInvoice();

        }

        if(event.target.id === "billingType"){

            calculateInvoice();

        }

        if(event.target.id === "gstType"){

            calculateInvoice();

        }

    }
);



// =========================
// FILL CUSTOMER
// =========================

function fillCustomer(){

    const select =
        document.getElementById(
            "customerSelect"
        );

    const option =
        select.options[
            select.selectedIndex
        ];

    document.getElementById(
        "customerName"
    ).value =
        option.dataset.name || "";

    document.getElementById(
        "customerUsername"
    ).value =
        option.dataset.username || "";

    document.getElementById(
        "customerGST"
    ).value =
        option.dataset.gst || "";

    document.getElementById(
        "customerPhone"
    ).value =
        option.dataset.phone || "";

    document.getElementById(
        "customerAddress"
    ).value =
        option.dataset.address || "";

}



// =========================
// FILL VEHICLE
// =========================

function fillVehicle(){

    const select =
        document.getElementById(
            "vehicleSelect"
        );

    const option =
        select.options[
            select.selectedIndex
        ];

    document.getElementById(
        "vehicleNumber"
    ).value =
        option.dataset.number || "";

    document.getElementById(
        "tariffPerDay"
    ).value =
        option.dataset.day || 0;

    document.getElementById(
        "tariffPerKm"
    ).value =
        option.dataset.km || 0;

    document.getElementById(
        "tariffExtraKm"
    ).value =
        option.dataset.extra || 0;

   

}



// =========================
// CALCULATION EVENTS
// =========================

function setupCalculationEvents(){

    const fields = [

        "startKm",
        "endKm",
        "numberOfDays",
        "maxKmPerDay",
        "permitCharges",
        "parkingCharges",
        "nightHalt",
        "driverBatta",
        "tariffPerDay",
        "tariffPerKm",
        "tariffExtraKm",
        "extraTimeCharges",
        "waitingCharges"

    ];

    fields.forEach(field => {

        const element =
            document.getElementById(field);

        if(element){

            element.addEventListener(
                "input",
                calculateInvoice
            );

        }

    });

}



// =========================
// MAIN CALCULATION
// =========================

function calculateInvoice(){

    calculateDistance();


    // =========================
    // BASIC VALUES
    // =========================

    const billingType =
        document.getElementById(
            "billingType"
        ).value;

    const gstType =
        document.getElementById(
            "gstType"
        ).value;


    const distance = Number(
        document.getElementById(
            "distanceKm"
        ).value
    ) || 0;


    const days = Number(
        document.getElementById(
            "numberOfDays"
        ).value
    ) || 0;


    const maxKmPerDay = Number(
        document.getElementById(
            "maxKmPerDay"
        ).value
    ) || 0;


    const tariffPerDay = Number(
        document.getElementById(
            "tariffPerDay"
        ).value
    ) || 0;


    const tariffPerKm = Number(
        document.getElementById(
            "tariffPerKm"
        ).value
    ) || 0;


    const tariffExtraKm = Number(
        document.getElementById(
            "tariffExtraKm"
        ).value
    ) || 0;


    const permitCharges = Number(
        document.getElementById(
            "permitCharges"
        ).value
    ) || 0;


    const parkingCharges = Number(
        document.getElementById(
            "parkingCharges"
        ).value
    ) || 0;


    const nightHalt = Number(
        document.getElementById(
            "nightHalt"
        ).value
    ) || 0;


    const driverBatta = Number(
        document.getElementById(
            "driverBatta"
        ).value
    ) || 0;
    const extraTimeCharges = Number(
    document.getElementById(
        "extraTimeCharges"
    ).value
) || 0;

const waitingCharges = Number(
    document.getElementById(
        "waitingCharges"
    ).value
) || 0;


    // =========================
    // ALLOWED KM
    // =========================

    const allowedKm =
        days * maxKmPerDay;


    // =========================
    // EXTRA KM
    // =========================

    let extraKm = 0;

    if(distance > allowedKm){

        extraKm =
            distance - allowedKm;

    }


    // =========================
    // MAIN BILL
    // =========================

    let mainAmount = 0;


    // KM BASED

    if(billingType === "KM"){

        mainAmount =
            distance * tariffPerKm;

    }


    // DAY BASED

    if(billingType === "DAY"){

        mainAmount =
            days * tariffPerDay;

    }


    // =========================
    // EXTRA KM CHARGES
    // =========================

    const extraKmAmount =
        extraKm * tariffExtraKm;


    // =========================
    // SUB TOTAL
    // =========================

    const subTotal =
        mainAmount +
        extraKmAmount +
        permitCharges +
        parkingCharges +
        nightHalt +
        driverBatta+
        extraTimeCharges+
        waitingCharges;


    // =========================
    // GST
    // =========================

    let gstPercent = 0;


    if(gstType === "ITC"){

        gstPercent = 12;

    }


    if(gstType === "NON_ITC"){

        gstPercent = 5;

    }


    const gstMode =
    document.getElementById(
        "gstMode"
    ).value;

        let cgst = 0;
        let sgst = 0;
        let igst = 0;

        const totalGST =
            (subTotal * gstPercent) / 100;

        const gstAmount = totalGST;
        
        if(gstMode === "CGST_SGST"){

            cgst = totalGST / 2;

            sgst = totalGST / 2;

        }

        if(gstMode === "IGST"){

            igst = totalGST;

        }


    // =========================
    // GRAND TOTAL
    // =========================

   const grandTotal =
    subTotal +
    cgst +
    sgst +
    igst;
        

    // =========================
    // DISPLAY VALUES
    // =========================
    document.getElementById(
    "cgstAmount"
    ).value =
        cgst.toFixed(2);

    document.getElementById(
        "sgstAmount"
    ).value =
        sgst.toFixed(2);

    document.getElementById(
        "igstAmount"
    ).value =
        igst.toFixed(2);
    document.getElementById(
        "subTotal"
    ).value =
        subTotal.toFixed(2);


    document.getElementById(
        "gstAmount"
    ).value =
        gstAmount.toFixed(2);


    document.getElementById(
        "grandTotal"
    ).value =
        grandTotal.toFixed(2);


    // =========================
    // PREVIEW
    // =========================

    generatePreview({

        distance,
        allowedKm,
        extraKm,
        mainAmount,
        extraKmAmount,
        permitCharges,
        parkingCharges,
        extraTimeCharges,
        waitingCharges,
        nightHalt,
        driverBatta,
        subTotal,
        gstAmount,
        grandTotal,
        gstPercent

    });

}



// =========================
// DISTANCE CALCULATION
// =========================

function calculateDistance(){

    const startKm = Number(
        document.getElementById(
            "startKm"
        ).value
    ) || 0;


    const endKm = Number(
        document.getElementById(
            "endKm"
        ).value
    ) || 0;


    let distance = 0;


    if(endKm >= startKm){

        distance = endKm - startKm;

    }


    document.getElementById(
        "distanceKm"
    ).value = distance;

}



// =========================
// PREVIEW
// =========================

function generatePreview(data) {

    const preview = document.getElementById("invoicePreview");

    preview.innerHTML = `

        <div class="preview-card">

            <div class="preview-header">
                <h2>Invoice Preview</h2>
            </div>

            <div class="preview-body">

                <!-- KM Strip -->
                <div class="preview-km-strip">

                    <div class="preview-km-pill">
                        <span class="pill-label">Distance</span>
                        <span class="pill-value">${data.distance} KM</span>
                    </div>

                    <div class="preview-km-pill">
                        <span class="pill-label">Allowed KM</span>
                        <span class="pill-value">${data.allowedKm} KM</span>
                    </div>

                    <div class="preview-km-pill ${data.extraKm > 0 ? 'extra' : ''}">
                        <span class="pill-label">Extra KM</span>
                        <span class="pill-value">${data.extraKm} KM</span>
                    </div>

                </div>

                <!-- Charges -->
                <p class="preview-section-title">Charges Breakdown</p>

                <div class="preview-rows">

                    <div class="preview-row">
                        <span class="row-label">Main Amount</span>
                        <span class="row-value">&#8377; ${data.mainAmount.toFixed(2)}</span>
                    </div>

                    <div class="preview-row">
                        <span class="row-label">Extra KM Charges</span>
                        <span class="row-value">&#8377; ${data.extraKmAmount.toFixed(2)}</span>
                    </div>

                    <div class="preview-row">
                        <span class="row-label">Permit Charges</span>
                        <span class="row-value">&#8377; ${data.permitCharges.toFixed(2)}</span>
                    </div>

                    <div class="preview-row">
                        <span class="row-label">Parking Charges</span>
                        <span class="row-value">&#8377; ${data.parkingCharges.toFixed(2)}</span>
                    </div>

                    <div class="preview-row">
                        <span class="row-label">Night Halt</span>
                        <span class="row-value">&#8377; ${data.nightHalt.toFixed(2)}</span>
                    </div>

                    <div class="preview-row">
                        <span class="row-label">Driver Batta</span>
                        <span class="row-value">&#8377; ${data.driverBatta.toFixed(2)}</span>
                    </div>
                    <div class="preview-row">
                        <span class="row-label">Extra Time Charges:</span>
                        <span class="row-value">&#8377; ${data.extraTimeCharges.toFixed(2)}</span>
                    </div>
                    <div class="preview-row">
                        <span class="row-label">Waiting Charges:</span>
                        <span class="row-value">&#8377;  ${data.waitingCharges.toFixed(2)}</span>
                    </div>
                   

                </div>

                <!-- Totals -->
                <p class="preview-section-title">Bill Summary</p>

                <div class="preview-totals">

                    <div class="preview-row">
                        <span class="row-label">Subtotal</span>
                        <span class="row-value">&#8377; ${data.subTotal.toFixed(2)}</span>
                    </div>

                    <div class="preview-row">
                        <span class="row-label">GST (${data.gstPercent}%)</span>
                        <span class="row-value">&#8377; ${data.gstAmount.toFixed(2)}</span>
                    </div>

                    <div class="preview-row preview-grand-total">
                        <span class="row-label">Grand Total</span>
                        <span class="row-value">&#8377; ${data.grandTotal.toFixed(2)}</span>
                    </div>

                </div>

            </div>

        </div>

    `;

}



// =========================
// GENERATE BUTTON
// =========================


// =========================
// GENERATE BUTTON
// =========================

document.getElementById(
    "generateInvoiceBtn"
).addEventListener(
    "click",
    () => {

        // Calculate latest values
        calculateInvoice();

        const isValid = validateInvoice();

        if (!isValid) {

            return;

        }

        // Build invoice
        const invoice =
            buildInvoiceObject();

        // Save invoice
        saveInvoice(invoice);

        // Clear form
        clearInvoiceForm();

        

    }
);

// =========================
// VALIDATE INVOICE
// =========================

function validateInvoice() {

    // =========================
    // REQUIRED FIELDS
    // =========================

    const requiredFields = [

        {
            id: "customerSelect",
            name: "Customer"
        },

        {
            id: "vehicleSelect",
            name: "Vehicle"
        },

        {
            id: "journeyPlace",
            name: "Journey Place"
        },

        {
            id: "tripDateFrom",
            name: "Trip Start Date"
        },

        {
            id: "tripDateTo",
            name: "Trip End Date"
        },

        {
            id: "startKm",
            name: "Start KM"
        },

        {
            id: "endKm",
            name: "End KM"
        },

        {
            id: "billingType",
            name: "Billing Type"
        },

        {
            id: "gstType",
            name: "GST Type"
        },

        {
            id: "gstMode",
            name: "GST Mode"
        }

    ];



    // =========================
    // EMPTY FIELD CHECK
    // =========================

    for (let field of requiredFields) {

        const element =
            document.getElementById(
                field.id
            );

        if (!element) {

            continue;

        }

        const value =
            element.value.trim();

        if (value === "") {

            alert(
                `${field.name} is required`
            );

            element.focus();

            return false;

        }

    }



    // =========================
    // KM VALIDATION
    // =========================

    const startKm =
        Number(
            document.getElementById(
                "startKm"
            ).value
        );

    const endKm =
        Number(
            document.getElementById(
                "endKm"
            ).value
        );

    if (endKm < startKm) {

        alert(
            "End KM cannot be less than Start KM"
        );

        return false;

    }



    // =========================
    // DAYS VALIDATION
    // =========================

    const numberOfDays =
        Number(
            document.getElementById(
                "numberOfDays"
            ).value
        ) || 0;

    if (numberOfDays <= 0) {

        alert(
            "Number of days must be greater than 0"
        );

        return false;

    }



    // =========================
    // TOTAL VALIDATION
    // =========================

    const grandTotal =
        Number(
            document.getElementById(
                "grandTotal"
            ).value
        ) || 0;

    if (grandTotal <= 0) {

        alert(
            "Grand total must be greater than 0"
        );

        return false;

    }



    // =========================
    // DATE VALIDATION
    // =========================

    const fromDate =
        new Date(
            document.getElementById(
                "tripDateFrom"
            ).value
        );

    const toDate =
        new Date(
            document.getElementById(
                "tripDateTo"
            ).value
        );

    if (toDate < fromDate) {

        alert(
            "Trip End Date cannot be before Start Date"
        );

        return false;

    }

    return true;

}

// =========================
// CLEAR ALL INPUTS
// =========================

function clearInvoiceForm() {

    // =========================
    // RESET FORM FIELDS
    // =========================

    const fields = [

        "customerName",
        "customerUsername",
        "customerGST",
        "customerPhone",
        "customerAddress",

        "vehicleNumber",

        "journeyPlace",

        "tripDateFrom",
        "tripDateTo",

        "startKm",
        "endKm",
        "distanceKm",

        "numberOfDays",
        

        "tariffPerDay",
        "tariffPerKm",
        "tariffExtraKm",

        "permitCharges",
        "parkingCharges",
        "nightHalt",
        "driverBatta",

        "extraTimeCharges",
        "waitingCharges",

        "cgstAmount",
        "sgstAmount",
        "igstAmount",

        "subTotal",
        "gstAmount",
        "grandTotal"

    ];

    fields.forEach(field => {

        const element =
            document.getElementById(field);

        if (element) {

            element.value = "";

        }

    });

    // =========================
    // RESET SELECTS
    // =========================

    document.getElementById(
        "customerSelect"
    ).selectedIndex = 0;

    document.getElementById(
        "vehicleSelect"
    ).selectedIndex = 0;

    document.getElementById(
        "billingType"
    ).selectedIndex = 0;

    document.getElementById(
        "gstType"
    ).selectedIndex = 0;

    document.getElementById(
        "gstMode"
    ).selectedIndex = 0;

    // =========================
    // CLEAR PREVIEW
    // =========================

    const preview =
        document.getElementById(
            "invoicePreview"
        );

    if (preview) {

        preview.innerHTML = "";

    }

    // =========================
    // GENERATE NEXT BILL NUMBER
    // =========================

    generateBillNumber();

}


function buildInvoiceObject(){

    const invoice = {

        invoiceNo:
            document.getElementById("billNo").value,

        date:
            new Date().toLocaleDateString(),

        customer: {

            name:
                document.getElementById("customerName").value,

            username:
                document.getElementById("customerUsername").value,

            gst:
                document.getElementById("customerGST").value,

            phone:
                document.getElementById("customerPhone").value,

            address:
                document.getElementById("customerAddress").value

        },

        vehicle: {

            type:
                document.getElementById("vehicleSelect")
                .options[
                    document.getElementById("vehicleSelect").selectedIndex
                ]?.textContent || "",

            number:
                document.getElementById("vehicleNumber").value

        },

        trip: {

            place:
                document.getElementById("journeyPlace").value,

            fromDate:
                document.getElementById("tripDateFrom").value,

            toDate:
                document.getElementById("tripDateTo").value,

            startKm:
                document.getElementById("startKm").value,

            endKm:
                document.getElementById("endKm").value,

            distance:
                document.getElementById("distanceKm").value,

            days:
                document.getElementById("numberOfDays").value

        },

        charges: {

            mainFare:
                document.getElementById("subTotal").value,

            permit:
                document.getElementById("permitCharges").value || 0,

            parking:
                document.getElementById("parkingCharges").value || 0,

            nightHalt:
                document.getElementById("nightHalt").value || 0,

            driverBatta:
                document.getElementById("driverBatta").value || 0

        },

        totals: {

            subTotal:
                document.getElementById("subTotal").value,

            gstAmount:
                document.getElementById("gstAmount").value,

            grandTotal:
                document.getElementById("grandTotal").value

        },

        gstType:
            document.getElementById("gstType").value,

        billingType:
            document.getElementById("billingType").value

    };

    return invoice;

}
function saveInvoice(invoice){

    let invoices = JSON.parse(
        localStorage.getItem("invoices")
    ) || [];

    invoices.push(invoice);

    localStorage.setItem(
        "invoices",
        JSON.stringify(invoices)
    );

    
}
