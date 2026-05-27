// ================= INIT =================
document.addEventListener("DOMContentLoaded", () => {

    loadBusinessDetails();

    renderCustomers();

    renderCars();

    setupButtons();

});


// ================= BUTTONS =================

function setupButtons() {

    document.getElementById("saveBusinessBtn").addEventListener("click", saveBusiness);
    document.getElementById("editBusinessBtn").addEventListener("click", editBusiness);
    document.getElementById("addCustomerBtn").addEventListener("click", toggleCustomerForm);
    document.getElementById("saveCustomerBtn").addEventListener("click", saveCustomer);
    document.getElementById("customerSearchInput").addEventListener("input", searchCustomers);
    document.getElementById("addCarBtn").addEventListener("click", toggleCarForm);
    document.getElementById("saveCarBtn").addEventListener("click", saveCar);
    document.getElementById("carSearchInput").addEventListener("input", searchCars);
}

// =================Edit Business===================
function editBusiness(){
    document.querySelectorAll(".business-card").forEach(element => {
    element.style.display = "none";
    });

    document.querySelectorAll(".business-input-card").forEach(element => {
    element.style.display = "block";
    });
}

// ================= SAVE BUSINESS =================

function saveBusiness() {
    
    const business = {

        name:
            document.getElementById("BusinessNameInput").value,

        address:
            document.getElementById("BusinessAddressInput").value,

        gst:
            document.getElementById("BusinessGstInput").value,

        phone:
            document.getElementById("BusinessPhoneNumberInput").value,
        sacCode:
            document.getElementById("BusinessSacCodeInput").value

    };

    localStorage.setItem(
        "business",
        JSON.stringify(business)
    );
    
    document.querySelectorAll(".business-card").forEach(element => {
    element.style.display = "block";
    });

    document.querySelectorAll(".business-input-card").forEach(element => {
    element.style.display = "none";
    });

    loadBusinessDetails();

}


// ================= LOAD BUSINESS =================

function loadBusinessDetails() {

    const business = JSON.parse(
        localStorage.getItem("business")
    );

    if (!business) return;

    document.getElementById("businessName").innerText =
        business.name;

    document.getElementById("businessAddress").innerText =
        business.address;

    document.getElementById("businessGST").innerText =
        business.gst;

    document.getElementById("businessPhone").innerText =
        business.phone;
        
    document.getElementById("businessSacCode").innerText =
        business.sacCode;

}

// ================= TOGGLE CUSTOMER FORM =================

function toggleCustomerForm() {

    const form = document.getElementById("customerForm");

    if (form.style.display === "none") {
        form.style.display = "block";
    }
    else {
        form.style.display = "none";
    }

}


// ================= SAVE CUSTOMER =================

// ================= SAVE CUSTOMER =================

function saveCustomer() {

    const customer = {

        id: Date.now(),

        name:
            document.getElementById("customerNameInput").value,

        username:
            document.getElementById("userNameInput").value,

        gst:
            document.getElementById("customerGSTInput").value,

        phone:
            document.getElementById("customerPhoneInput").value,

        address:
            document.getElementById("customerAddressInput").value

    };

    let customers = JSON.parse(
        localStorage.getItem("customers")
    ) || [];

    customers.push(customer);

    localStorage.setItem(
        "customers",
        JSON.stringify(customers)
    );
    toggleCustomerForm();

    clearCustomerInputs();

    renderCustomers();

}



// ================= RENDER CUSTOMERS =================

function renderCustomers() {

    const customerList =
        document.getElementById("customerList");

    let customers = JSON.parse(
        localStorage.getItem("customers")
    ) || [];

    if (customers.length === 0) {

        customerList.innerHTML = `
            <p class="empty-text">
                No customers added yet
            </p>
        `;

        return;
    }

    customerList.innerHTML = "";

    customers.forEach(customer => {

        customerList.innerHTML += `

            <div class="customer-item">

                <h3>${customer.name}</h3>

                <p>
                    User Name: ${customer.username}
                </p>

              

                <div class="customer-actions">

                    <button
                        class="view-btn"
                        onclick="viewCustomer(${customer.id})">

                        View

                    </button>

                    <button
                        class="delete-btn"
                        onclick="deleteCustomer(${customer.id})">

                        Delete

                    </button>

                </div>

            </div>

        `;

    });

}


// ================= DELETE CUSTOMER =================

function deleteCustomer(id) {

    let customers = JSON.parse(
        localStorage.getItem("customers")
    ) || [];

    customers = customers.filter(
        customer => customer.id !== id
    );

    localStorage.setItem(
        "customers",
        JSON.stringify(customers)
    );

    renderCustomers();

}


// ================= CLEAR INPUTS =================

function clearCustomerInputs() {

    document.getElementById("customerNameInput").value = "";

    document.getElementById("userNameInput").value = "";

    document.getElementById("customerPhoneInput").value = "";

    document.getElementById("customerAddressInput").value = "";

    document.getElementById("customerGSTInput").value = "";

}
// ================= SEARCH CUSTOMERS =================

function searchCustomers() {

    const searchValue =
        document.getElementById("customerSearchInput")
        .value
        .toLowerCase();

    const customerItems =
        document.querySelectorAll(".customer-item");

    customerItems.forEach(item => {

        const customerName =
            item.querySelector("h3")
            .innerText
            .toLowerCase();

        if (
            customerName.includes(searchValue)
        ) {

            item.style.display = "block";

        }
        else {

            item.style.display = "none";

        }

    });

}

// ================= VIEW CUSTOMER =================
function viewCustomer(id) {

    let customers = JSON.parse(
        localStorage.getItem("customers")
    ) || [];

    const customer = customers.find(
        customer => customer.id === id
    );

    if (!customer) return;

    document.getElementById("bottomCard").style.display = "block";

    const detailsView =
        document.getElementById("customerDetailsView");

    detailsView.innerHTML = `

        <div class="customer-details-card">

            <h2>${customer.name}</h2>

            
            <p>
                <strong>User Name:</strong>
                ${customer.username}
            </p>

            <p>
                <strong>GST Number:</strong>
                ${customer.gst}
            </p>

            <p>
                <strong>Phone Number:</strong>
                ${customer.phone}
            </p>

            <p>
                <strong>Address:</strong>
                ${customer.address}
            </p>

        </div>

    `;

}

// ================= TOGGLE CAR FORM =================

function toggleCarForm() {

    const form = document.getElementById("carForm");

    if (form.style.display === "none") {
        form.style.display = "block";
    }
    else {
        form.style.display = "none";
    }

}


// ================= SAVE CAR =================

function saveCar() {

    const car = {

        id: Date.now(),

        type:
            document.getElementById("vehicleTypeInput").value,

        number:
            document.getElementById("vehicleNumberInput").value,

        tariffPerDay:
            document.getElementById("tariffPerDayInput").value,

        tariffPerKm:
            document.getElementById("tariffPerKmInput").value,

        tariffPerExtraKm:
            document.getElementById("tariffPerExtraKmInput").value

        

    };

    let cars = JSON.parse(
        localStorage.getItem("cars")
    ) || [];

    cars.push(car);

    localStorage.setItem(
        "cars",
        JSON.stringify(cars)
    );

    toggleCarForm();

    clearCarInputs();

    renderCars();

}


// ================= RENDER CARS =================

function renderCars() {

    const carList =
        document.getElementById("carList");

    let cars = JSON.parse(
        localStorage.getItem("cars")
    ) || [];

    if (cars.length === 0) {

        carList.innerHTML = `
            <p class="empty-text">
                No vehicles added yet
            </p>
        `;

        return;
    }

    carList.innerHTML = "";

    cars.forEach(car => {

        carList.innerHTML += `

            <div class="customer-item">

                <h3>${car.type}</h3>

                <p>
                    Vehicle No: ${car.number}
                </p>

                <div class="customer-actions">

                    <button
                        class="view-btn"
                        onclick="viewCar(${car.id})">

                        View

                    </button>

                    <button
                        class="delete-btn"
                        onclick="deleteCar(${car.id})">

                        Delete

                    </button>

                </div>

            </div>

        `;

    });

}


// ================= VIEW CAR =================
function viewCar(id) {

    let cars = JSON.parse(
        localStorage.getItem("cars")
    ) || [];

    const car = cars.find(
        car => car.id === id
    );

    if (!car) return;

    document.getElementById("bottomCard").style.display = "block";

    const detailsView =
        document.getElementById("customerDetailsView");

    detailsView.innerHTML = `

        <div class="customer-details-card grid-2">

            <h2>${car.type}</h2>

            <p>
                <strong>Vehicle Number:</strong>
                ${car.number}
            </p>

            <p>
                <strong>Tariff Per Day:</strong>
                ₹ ${car.tariffPerDay}
            </p>

            <p>
                <strong>Tariff Per KM:</strong>
                ₹ ${car.tariffPerKm}
            </p>

            <p>
                <strong>Tariff Per Extra KM:</strong>
                ₹ ${car.tariffPerExtraKm}
            </p>
           

        </div>

    `;

}


// ================= DELETE CAR =================

function deleteCar(id) {

    let cars = JSON.parse(
        localStorage.getItem("cars")
    ) || [];

    cars = cars.filter(
        car => car.id !== id
    );

    localStorage.setItem(
        "cars",
        JSON.stringify(cars)
    );

    renderCars();

}


// ================= SEARCH CARS =================

function searchCars() {

    const searchValue =
        document.getElementById("carSearchInput")
        .value
        .toLowerCase();

    const carItems =
        document.querySelectorAll("#carList .customer-item");

    carItems.forEach(item => {

        const vehicleType =
            item.querySelector("h3")
            .innerText
            .toLowerCase();

        const vehicleNumber =
            item.querySelector("p")
            .innerText
            .toLowerCase();

        if (
            vehicleType.includes(searchValue) ||
            vehicleNumber.includes(searchValue)
        ) {

            item.style.display = "block";

        }
        else {

            item.style.display = "none";

        }

    });

}


// ================= CLEAR CAR INPUTS =================

function clearCarInputs() {

    document.getElementById("vehicleTypeInput").value = "";

    document.getElementById("vehicleNumberInput").value = "";

    document.getElementById("tariffPerDayInput").value = "";

    document.getElementById("tariffPerKmInput").value = "";

    document.getElementById("tariffPerExtraKmInput").value = "";

}