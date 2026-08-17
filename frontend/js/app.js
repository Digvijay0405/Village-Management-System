const API_BASE_URL = "http://localhost:8080/api";

// =====================================================
// PAGE NAVIGATION
// =====================================================

function showPage(pageId) {

    document.querySelectorAll(".page").forEach(page => {
        page.classList.remove("active");
    });

    const page = document.getElementById(pageId);

    if (page) {
        page.classList.add("active");
    }

    switch (pageId) {

        case "dashboard-page":
            loadDashboard();
            break;

        case "residents-page":
            loadResidents();
            break;

        case "complaints-page":
            loadComplaints();
            break;

        case "schemes-page":
            loadSchemes();
            break;

        case "payments-page":
            loadPayments();
            break;

        case "announcements-page":
            loadAnnouncements();
            break;
    }
}


// =====================================================
// RESIDENT MODAL
// =====================================================

function openResidentModal() {
    document.getElementById("residentModal").style.display = "flex";
}

function closeResidentModal() {
    document.getElementById("residentModal").style.display = "none";
}


// =====================================================
// PAYMENT MODAL
// =====================================================

function openPaymentModal() {
    document.getElementById("paymentModal").style.display = "flex";
}

function closePaymentModal() {
    document.getElementById("paymentModal").style.display = "none";
}


// =====================================================
// ANNOUNCEMENT MODAL
// =====================================================

function openAnnouncementModal() {
    document.getElementById("announcementModal").style.display = "flex";
}

function closeAnnouncementModal() {
    document.getElementById("announcementModal").style.display = "none";
}


// =====================================================
// COMPLAINT MODAL
// =====================================================

function openComplaintModal() {

    const modal = document.getElementById("complaintModal");

    if (!modal) {
        alert("Complaint modal is missing from HTML.");
        return;
    }

    modal.style.display = "flex";
}

function closeComplaintModal() {

    const modal = document.getElementById("complaintModal");

    if (modal) {
        modal.style.display = "none";
    }
}


// =====================================================
// SCHEME MODAL
// =====================================================

function openSchemeModal() {

    const modal = document.getElementById("schemeModal");

    if (!modal) {
        alert("Scheme modal is missing from HTML.");
        return;
    }

    modal.style.display = "flex";
}

function closeSchemeModal() {

    const modal = document.getElementById("schemeModal");

    if (modal) {
        modal.style.display = "none";
    }
}


// =====================================================
// LOAD RESIDENTS
// =====================================================

async function loadResidents() {

    const table =
        document.getElementById("residentsTableBody");

    if (!table) return;

    try {

        const response =
            await fetch(`${API_BASE_URL}/residents`);

        if (!response.ok) {
            throw new Error(
                `HTTP ${response.status}`
            );
        }

        const residents =
            await response.json();

        table.innerHTML = "";

        if (residents.length === 0) {

            table.innerHTML = `
                <tr>
                    <td colspan="6" style="text-align:center">
                        No residents found
                    </td>
                </tr>
            `;

            return;
        }

        residents.forEach(resident => {

            table.innerHTML += `
                <tr>

                    <td>${resident.id ?? "-"}</td>

                    <td>${resident.fullName ?? "-"}</td>

                    <td>${resident.age ?? "-"}</td>

                    <td>${resident.gender ?? "-"}</td>

                    <td>${resident.phone ?? "-"}</td>

                    <td>
                        <button
                            class="btn btn-danger"
                            onclick="deleteResident(${resident.id})">
                            Delete
                        </button>
                    </td>

                </tr>
            `;
        });

        const count =
            document.getElementById("totalResidents");

        if (count) {
            count.textContent = residents.length;
        }

    } catch (error) {

        console.error(
            "LOAD RESIDENTS ERROR:",
            error
        );

        table.innerHTML = `
            <tr>
                <td colspan="6"
                    style="text-align:center;color:red">
                    Failed to load residents
                </td>
            </tr>
        `;
    }
}


// =====================================================
// ADD RESIDENT
// =====================================================

document
    .getElementById("residentForm")
    ?.addEventListener("submit", async function (event) {

        event.preventDefault();

        const data = {

            fullName:
                document.getElementById("residentName").value.trim(),

            age:
                Number(
                    document.getElementById("residentAge").value
                ),

            gender:
                document.getElementById("residentGender").value,

            phone:
                document.getElementById("residentPhone").value.trim()

        };

        console.log("RESIDENT DATA:", data);

        try {

            const response =
                await fetch(
                    `${API_BASE_URL}/residents`,
                    {
                        method: "POST",

                        headers: {
                            "Content-Type": "application/json"
                        },

                        body: JSON.stringify(data)
                    }
                );

            const result =
                await response.text();

            console.log(
                "RESIDENT RESPONSE:",
                response.status,
                result
            );

            if (!response.ok) {

                throw new Error(
                    result || `HTTP ${response.status}`
                );
            }

            alert("Resident added successfully!");

            document
                .getElementById("residentForm")
                .reset();

            closeResidentModal();

            await loadResidents();

            await loadDashboard();

        } catch (error) {

            console.error(
                "ADD RESIDENT ERROR:",
                error
            );

            alert(
                "Failed to add resident:\n\n" +
                error.message
            );
        }

    });


// =====================================================
// DELETE RESIDENT
// =====================================================

async function deleteResident(id) {

    if (!confirm("Delete this resident?")) {
        return;
    }

    try {

        const response =
            await fetch(
                `${API_BASE_URL}/residents/${id}`,
                {
                    method: "DELETE"
                }
            );

        if (!response.ok) {
            throw new Error("Delete failed");
        }

        alert("Resident deleted successfully");

        loadResidents();

        loadDashboard();

    } catch (error) {

        console.error(
            "DELETE RESIDENT ERROR:",
            error
        );

        alert("Failed to delete resident");
    }
}


// =====================================================
// LOAD COMPLAINTS
// =====================================================

async function loadComplaints() {

    const table =
        document.getElementById(
            "complaintsTableBody"
        );

    if (!table) return;

    try {

        const response =
            await fetch(
                `${API_BASE_URL}/complaints`
            );

        if (!response.ok) {
            throw new Error(
                `HTTP ${response.status}`
            );
        }

        const complaints =
            await response.json();

        table.innerHTML = "";

        if (complaints.length === 0) {

            table.innerHTML = `
                <tr>
                    <td colspan="6"
                        style="text-align:center">
                        No complaints found
                    </td>
                </tr>
            `;

            return;
        }

        complaints.forEach(complaint => {

            table.innerHTML += `
                <tr>

                    <td>${complaint.id ?? "-"}</td>

                    <td>${complaint.residentName ?? "-"}</td>

                    <td>${complaint.title ?? "-"}</td>

                    <td>${complaint.description ?? "-"}</td>

                    <td>${complaint.status ?? "-"}</td>

                    <td>
                        ${
                            complaint.createdAt
                            ? new Date(
                                complaint.createdAt
                              ).toLocaleDateString()
                            : "-"
                        }
                    </td>

                </tr>
            `;
        });

        const count =
            document.getElementById(
                "totalComplaints"
            );

        if (count) {
            count.textContent =
                complaints.length;
        }

    } catch (error) {

        console.error(
            "LOAD COMPLAINTS ERROR:",
            error
        );
    }
}


// =====================================================
// ADD COMPLAINT
// =====================================================

document
    .getElementById("complaintForm")
    ?.addEventListener("submit", async function (event) {

        event.preventDefault();

        const data = {

            residentName:
                document.getElementById(
                    "complaintResident"
                ).value.trim(),

            title:
                document.getElementById(
                    "complaintTitle"
                ).value.trim(),

            description:
                document.getElementById(
                    "complaintDescription"
                ).value.trim(),

            category:
                document.getElementById(
                    "complaintCategory"
                ).value,

            priority:
                document.getElementById(
                    "complaintPriority"
                ).value,

            status: "PENDING"

        };

        console.log(
            "COMPLAINT DATA:",
            data
        );

        try {

            const response =
                await fetch(
                    `${API_BASE_URL}/complaints`,
                    {
                        method: "POST",

                        headers: {
                            "Content-Type":
                                "application/json"
                        },

                        body:
                            JSON.stringify(data)
                    }
                );

            const result =
                await response.text();

            console.log(
                "COMPLAINT RESPONSE:",
                response.status,
                result
            );

            if (!response.ok) {

                throw new Error(
                    result ||
                    `HTTP ${response.status}`
                );
            }

            alert(
                "Complaint added successfully!"
            );

            document
                .getElementById("complaintForm")
                .reset();

            closeComplaintModal();

            loadComplaints();

            loadDashboard();

        } catch (error) {

            console.error(
                "ADD COMPLAINT ERROR:",
                error
            );

            alert(
                "Failed to add complaint:\n\n" +
                error.message
            );
        }

    });


// =====================================================
// LOAD PAYMENTS
// =====================================================

async function loadPayments() {

    const table =
        document.getElementById(
            "paymentsTableBody"
        );

    if (!table) return;

    try {

        const response =
            await fetch(
                `${API_BASE_URL}/payments`
            );

        if (!response.ok) {
            throw new Error(
                `HTTP ${response.status}`
            );
        }

        const payments =
            await response.json();

        table.innerHTML = "";

        if (payments.length === 0) {

            table.innerHTML = `
                <tr>
                    <td colspan="6"
                        style="text-align:center">
                        No payments found
                    </td>
                </tr>
            `;

            updatePaymentStats([]);

            return;
        }

        payments.forEach(payment => {

            table.innerHTML += `
                <tr>

                    <td>${payment.id ?? "-"}</td>

                    <td>${payment.residentName ?? "-"}</td>

                    <td>₹${payment.amount ?? 0}</td>

                    <td>${payment.paymentType ?? "-"}</td>

                    <td>${payment.paymentDate ?? "-"}</td>

                    <td>${payment.status ?? "-"}</td>

                </tr>
            `;
        });

        updatePaymentStats(payments);

    } catch (error) {

        console.error(
            "LOAD PAYMENTS ERROR:",
            error
        );
    }
}


// =====================================================
// PAYMENT STATS
// =====================================================

function updatePaymentStats(payments) {

    const count =
        document.getElementById(
            "paymentCount"
        );

    const total =
        document.getElementById(
            "totalPaymentAmount"
        );

    const completed =
        document.getElementById(
            "completedPayments"
        );

    const dashboard =
        document.getElementById(
            "totalPayments"
        );


    const totalAmount =
        payments.reduce(
            (sum, payment) =>
                sum + Number(payment.amount || 0),
            0
        );


    const completedCount =
        payments.filter(payment =>
            String(payment.status)
                .toUpperCase() === "PAID"
        ).length;


    if (count) {
        count.textContent =
            payments.length;
    }

    if (total) {
        total.textContent =
            "₹" +
            totalAmount.toLocaleString("en-IN");
    }

    if (completed) {
        completed.textContent =
            completedCount;
    }

    if (dashboard) {
        dashboard.textContent =
            payments.length;
    }
}


// =====================================================
// ADD PAYMENT
// =====================================================

document
    .getElementById("paymentForm")
    ?.addEventListener("submit", async function (event) {

        event.preventDefault();

        const data = {

            residentName:
                document.getElementById(
                    "paymentResident"
                ).value.trim(),

            amount:
                Number(
                    document.getElementById(
                        "paymentAmount"
                    ).value
                ),

            paymentType:
                document.getElementById(
                    "paymentType"
                ).value,

            paymentDate:
                document.getElementById(
                    "paymentDate"
                ).value,

            status:
                document.getElementById(
                    "paymentStatus"
                ).value

        };

        console.log(
            "PAYMENT DATA:",
            data
        );

        try {

            const response =
                await fetch(
                    `${API_BASE_URL}/payments`,
                    {
                        method: "POST",

                        headers: {
                            "Content-Type":
                                "application/json"
                        },

                        body:
                            JSON.stringify(data)
                    }
                );

            const result =
                await response.text();

            console.log(
                "PAYMENT RESPONSE:",
                response.status,
                result
            );

            if (!response.ok) {

                throw new Error(
                    result ||
                    `HTTP ${response.status}`
                );
            }

            alert(
                "Payment added successfully!"
            );

            document
                .getElementById("paymentForm")
                .reset();

            closePaymentModal();

            loadPayments();

            loadDashboard();

        } catch (error) {

            console.error(
                "ADD PAYMENT ERROR:",
                error
            );

            alert(
                "Failed to add payment:\n\n" +
                error.message
            );
        }

    });


// =====================================================
// LOAD SCHEMES
// =====================================================

async function loadSchemes() {

    const table =
        document.getElementById(
            "schemesTableBody"
        );

    if (!table) return;

    try {

        const response =
            await fetch(
                `${API_BASE_URL}/schemes`
            );

        const schemes =
            await response.json();

        table.innerHTML = "";

        schemes.forEach(scheme => {

            table.innerHTML += `
                <tr>

                    <td>${scheme.id ?? "-"}</td>

                    <td>${scheme.name ?? "-"}</td>

                    <td>${scheme.description ?? "-"}</td>

                    <td>${scheme.eligibility ?? "-"}</td>

                    <td>${scheme.status ?? "-"}</td>

                </tr>
            `;
        });

        const count =
            document.getElementById(
                "totalSchemes"
            );

        if (count) {
            count.textContent =
                schemes.length;
        }

    } catch (error) {

        console.error(
            "SCHEMES ERROR:",
            error
        );
    }
}


// =====================================================
// LOAD ANNOUNCEMENTS
// =====================================================

async function loadAnnouncements() {

    try {

        const response =
            await fetch(
                `${API_BASE_URL}/announcements`
            );

        const announcements =
            await response.json();


        const container =
            document.getElementById(
                "announcementsContainer"
            );


        const dashboard =
            document.getElementById(
                "dashboardAnnouncements"
            );


        if (container) {

            container.innerHTML = "";

            announcements.forEach(a => {

                container.innerHTML += `
                    <div class="card">

                        <h3>
                            ${a.title ?? ""}
                        </h3>

                        <p>
                            ${a.message ?? ""}
                        </p>

                        <small>
                            ${a.createdAt
                                ? new Date(
                                    a.createdAt
                                  ).toLocaleDateString()
                                : ""
                            }
                        </small>

                    </div>
                `;
            });
        }


        if (dashboard) {

            dashboard.innerHTML = "";

            announcements
                .slice(0, 5)
                .forEach(a => {

                    dashboard.innerHTML += `
                        <div class="card">

                            <h3>
                                ${a.title ?? ""}
                            </h3>

                            <p>
                                ${a.message ?? ""}
                            </p>

                        </div>
                    `;
                });
        }

    } catch (error) {

        console.error(
            "ANNOUNCEMENTS ERROR:",
            error
        );
    }
}


// =====================================================
// DASHBOARD
// =====================================================

async function loadDashboard() {

    try {

        const residents =
            await fetch(
                `${API_BASE_URL}/residents`
            ).then(r => r.json());

        const complaints =
            await fetch(
                `${API_BASE_URL}/complaints`
            ).then(r => r.json());

        const schemes =
            await fetch(
                `${API_BASE_URL}/schemes`
            ).then(r => r.json());

        const payments =
            await fetch(
                `${API_BASE_URL}/payments`
            ).then(r => r.json());


        document.getElementById(
            "totalResidents"
        ).textContent =
            residents.length;


        document.getElementById(
            "totalComplaints"
        ).textContent =
            complaints.length;


        document.getElementById(
            "totalSchemes"
        ).textContent =
            schemes.length;


        document.getElementById(
            "totalPayments"
        ).textContent =
            payments.length;


        loadAnnouncements();

    } catch (error) {

        console.error(
            "DASHBOARD ERROR:",
            error
        );
    }
}


// =====================================================
// CLOSE MODALS WHEN CLICKING OUTSIDE
// =====================================================

window.addEventListener("click", function (event) {

    const modals = [
        "residentModal",
        "paymentModal",
        "announcementModal",
        "complaintModal",
        "schemeModal"
    ];

    modals.forEach(id => {

        const modal =
            document.getElementById(id);

        if (
            modal &&
            event.target === modal
        ) {
            modal.style.display = "none";
        }

    });

});


// =====================================================
// INITIAL LOAD
// =====================================================

document.addEventListener(
    "DOMContentLoaded",
    function () {

        console.log(
            "GramConnect loaded"
        );

        loadDashboard();

        loadResidents();

    }
);