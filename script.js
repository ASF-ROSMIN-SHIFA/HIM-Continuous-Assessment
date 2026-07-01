// 5 Sri Lankan Dummy Datasets
let patientRecordsData = [
    {
        id: "P-1001",
        nic: "941234567V",
        name: "Anura Perera",
        age: 32,
        dob: "1994-05-02",
        gender: "Male",
        bloodGroup: "O+",
        maritalStatus: "Married",
        address: "Galle Road, Colombo 03",
        phone: "0771234567",
        email: "anura.p@gmail.com",
        emergencyName: "Chitra Perera",
        emergencyPhone: "0777654321",
        emergencyRel: "Spouse",
        admissionDate: "2026-06-15",
        dischargeDate: "2026-06-20",
        acuity: "Moderate",
        diagnosis: "Type 2 Diabetes mellitus",
        location: "Ward 04B - Bed 12",
        surgical: "None",
        family: "Father - Diabetic",
        allergies: "Penicillin",
        labName: "Full Blood Count",
        labValue: "WBC: 8.5 x10^9/L",
        labStatus: "Finalized"
    },
    {
        id: "P-1002",
        nic: "198851234567",
        name: "Dilani Fernando",
        age: 38,
        dob: "1988-01-12",
        gender: "Female",
        bloodGroup: "A+",
        maritalStatus: "Married",
        address: "Negombo Road, Kurunegala",
        phone: "0714567890",
        email: "dilani.f@yahoo.com",
        emergencyName: "K. Fernando",
        emergencyPhone: "0710987654",
        emergencyRel: "Husband",
        admissionDate: "2026-06-18",
        dischargeDate: "2026-06-19",
        acuity: "High",
        diagnosis: "Acute Appendicitis",
        location: "Surgical Unit - Bed 03",
        surgical: "Appendectomy (2026)",
        family: "None notable",
        allergies: "Sulfa Drugs",
        labName: "Ultrasound Abdomen",
        labValue: "Inflamed appendix noted",
        labStatus: "Finalized"
    },
    {
        id: "P-1003",
        nic: "200109501122",
        name: "Nimmi Jayasekara",
        age: 25,
        dob: "2001-04-04",
        gender: "Female",
        bloodGroup: "B+",
        maritalStatus: "Single",
        address: "Peradeniya Road, Kandy",
        phone: "0759988776",
        email: "nimmi.j@outlook.com",
        emergencyName: "S. Jayasekara",
        emergencyPhone: "0751122334",
        emergencyRel: "Father",
        admissionDate: "2026-06-25",
        dischargeDate: "Ongoing",
        acuity: "Low",
        diagnosis: "Migraine Disorder",
        location: "Outpatient Care",
        surgical: "None",
        family: "Mother - Migraine",
        allergies: "None",
        labName: "Brain MRI Scan",
        labValue: "Normal Structure",
        labStatus: "Finalized"
    },
    {
        id: "P-1004",
        nic: "723456789V",
        name: "Mahinda Rajapaksha",
        age: 54,
        dob: "1972-12-10",
        gender: "Male",
        bloodGroup: "O-",
        maritalStatus: "Married",
        address: "Main Street, Matara",
        phone: "0723344556",
        email: "mahinda.r@gov.lk",
        emergencyName: "D. Rajapaksha",
        emergencyPhone: "0729988776",
        emergencyRel: "Son",
        admissionDate: "2026-06-01",
        dischargeDate: "2026-06-10",
        acuity: "Moderate",
        diagnosis: "Hypertension / Cardiovascular",
        location: "Cardio Ward - Bed 01",
        surgical: "Angioplasty (2024)",
        family: "History of Heart Disease",
        allergies: "Aspirin",
        labName: "Lipid Profile Test",
        labValue: "Cholesterol: 240 mg/dL",
        labStatus: "Finalized"
    },
    {
        id: "P-1005",
        nic: "199520104599",
        name: "Mohamed Rizwan",
        age: 31,
        dob: "1995-07-19",
        gender: "Male",
        bloodGroup: "AB+",
        maritalStatus: "Single",
        address: "Palmyrah Ave, Jaffna",
        phone: "0778899001",
        email: "rizwan.jaf@gmail.com",
        emergencyName: "A. Rizwan",
        emergencyPhone: "0771112223",
        emergencyRel: "Brother",
        admissionDate: "2026-06-28",
        dischargeDate: "Ongoing",
        acuity: "High",
        diagnosis: "Dengue Fever",
        location: "Medical Ward 02",
        surgical: "None",
        family: "None",
        allergies: "NSAIDs",
        labName: "Platelet Count Monit",
        labValue: "PLT: 85,000 /μL",
        labStatus: "Pending"
    }
];


let activeEditingId = null;

const editableFields = [
    ["id", "editId"],
    ["nic", "editNic"],
    ["name", "editName"],
    ["age", "editAge"],
    ["dob", "editDob"],
    ["gender", "editGender"],
    ["bloodGroup", "editBloodGroup"],
    ["maritalStatus", "editMaritalStatus"],
    ["address", "editAddress"],
    ["phone", "editPhone"],
    ["email", "editEmail"],
    ["occupation", "editOccupation"],
    ["nationality", "editNationality"],
    ["emergencyName", "editEmergencyName"],
    ["emergencyPhone", "editEmergencyPhone"],
    ["emergencyRel", "editEmergencyRel"],
    ["acuity", "editAcuity"],
    ["diagnosis", "editDiagnosis"],
    ["location", "editLocation"],
    ["surgical", "editSurgical"],
    ["family", "editFamily"],
    ["allergies", "editAllergies"],
    ["labName", "editLabName"],
    ["labValue", "editLabValue"],
    ["labStatus", "editLabStatus"],
    ["admissionDate", "editAdmDate"],
    ["dischargeDate", "editDisDate"],
    ["charges", "editCharges"],
    ["payments", "editPayments"],
    ["insurance", "editInsurance"]
];

const viewLabels = {
    id: "Patient ID", nic: "NIC", name: "Full Name", age: "Age", dob: "Date of Birth",
    gender: "Gender", bloodGroup: "Blood Group", maritalStatus: "Marital Status",
    address: "Address", phone: "Phone", email: "Email", occupation: "Occupation",
    nationality: "Nationality", emergencyName: "Emergency Contact Name",
    emergencyPhone: "Emergency Contact Number", emergencyRel: "Emergency Relationship",
    acuity: "Acuity", diagnosis: "Diagnosis", location: "Location",
    surgical: "Surgical History", family: "Family History", allergies: "Allergies",
    labName: "Lab Name", labValue: "Lab Value", labStatus: "Lab Status",
    admissionDate: "Admission Date", dischargeDate: "Discharge Date",
    charges: "Total Charges (LKR)", payments: "Total Paid (LKR)", insurance: "Insurance Details"
};

function normalizeRecords() {
    patientRecordsData = patientRecordsData.map(record => ({
        occupation: "Not specified",
        nationality: "Sri Lankan",
        charges: "0.00",
        payments: "0.00",
        insurance: "Not specified",
        ...record
    }));
}

// DOM Initialization Event
document.addEventListener("DOMContentLoaded", () => {
    normalizeRecords();
    initNavigation();
    initNICParser();
    initSearch();
    initFormSubmit();
    updateInterfaceMetrics();

    const saveBtn = document.getElementById("saveModalBtn");
    if (saveBtn) {
        saveBtn.addEventListener("click", saveEditedRecord);
    }
});

// Sidebar panel changing system with formal minimal transition
function initNavigation() {
    const menuItems = document.querySelectorAll(".menu-item");
    const sections = document.querySelectorAll(".content-section");

    menuItems.forEach(item => {
        item.addEventListener("click", () => {
            menuItems.forEach(i => i.classList.remove("active"));
            sections.forEach(s => {
                s.classList.remove("active");
                s.style.opacity = 0;
            });

            item.classList.add("active");
            const targetSection = document.getElementById(item.getAttribute("data-target"));

            targetSection.classList.add("active");
            setTimeout(() => {
                targetSection.style.opacity = 1;
            }, 50);
        });
    });
}

// Automatic Sri Lankan NIC extraction logic
function initNICParser() {
    const nicInput = document.getElementById("pNic");
    const warning = document.getElementById("nicWarning");

    nicInput.addEventListener("input", () => {
        let val = nicInput.value.trim().toUpperCase();
        nicInput.value = val;

        const oldNicRegex = /^([0-9]{9})([VXvx])$/;
        const newNicRegex = /^([0-9]{12})$/;
        let year, days, gender, dobStr;

        if (oldNicRegex.test(val)) {
            warning.textContent = "";
            year = "19" + val.substring(0, 2);
            days = parseInt(val.substring(2, 5), 10);
        } else if (newNicRegex.test(val)) {
            warning.textContent = "";
            year = val.substring(0, 4);
            days = parseInt(val.substring(4, 7), 10);
        } else {
            warning.textContent = "Malformed Structure.";
            clearMetadataFields();
            return;
        }

        gender = days > 500 ? "Female" : "Male";
        let trueDays = days > 500 ? days - 500 : days;

        if (trueDays < 1 || trueDays > 366) {
            warning.textContent = "Invalid internal calendar sequence.";
            clearMetadataFields();
            return;
        }

        let baseDate = new Date(parseInt(year, 10), 0);
        baseDate.setDate(trueDays);
        dobStr = baseDate.toISOString().split('T')[0];

        document.getElementById("pDob").value = dobStr;
        document.getElementById("pGender").value = gender;

        let targetAge = new Date().getFullYear() - parseInt(year, 10);
        document.getElementById("pAge").value = targetAge;
    });
}

function clearMetadataFields() {
    document.getElementById("pDob").value = "";
    document.getElementById("pGender").value = "";
    document.getElementById("pAge").value = "";
}

function escape(str) {
    if (str === null || str === undefined) return '';
    return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function updateInterfaceMetrics(records = patientRecordsData) {
    const dateNode = document.getElementById('systemDateNode');
    if (dateNode) dateNode.textContent = new Date().toLocaleDateString();

    const tableBody = document.getElementById('clinicalRecordsTableBody');
    if (!tableBody) return;

    const counterNode = document.getElementById("totalPatientsCount");
    if(counterNode) counterNode.textContent = patientRecordsData.length;

    if (records.length === 0) {
        tableBody.innerHTML = `<tr><td colspan="6" style="text-align:center; color:#64748b;">No clinical records found match constraint criteria.</td></tr>`;
        return;
    }

    tableBody.innerHTML = records.map(record => `
        <tr>
            <td>
                <strong>${escape(record.name)}</strong><br>
                <span style="font-size:11px; color:#557086;">ID: ${escape(record.id)} | NIC: ${escape(record.nic)}</span><br>
                <span style="font-size:11px; color:#355C7D; font-weight:700;">${escape(record.gender)} • ${escape(record.age)} yrs • ${escape(record.bloodGroup)}</span>
            </td>
            <td>
                <strong>${escape(record.phone || '-')}</strong><br>
                <span style="font-size:11px; color:#557086;">${escape(record.email || 'No email')}</span><br>
                <span style="font-size:11px; color:#557086;">Emergency: ${escape(record.emergencyName || '-')} (${escape(record.emergencyPhone || '-')})</span>
            </td>
            <td>
                <span class="badge badge-alert">${escape(record.acuity || 'Standard')}</span><br>
                <strong>${escape(record.diagnosis || 'Unassigned')}</strong><br>
                <span style="font-size:11px; color:#557086;">Loc: ${escape(record.location || 'OPD')}</span><br>
                <span style="font-size:11px; color:#475569;">Allergies: ${escape(record.allergies || 'NKA')}</span>
            </td>
            <td>
                <strong>${escape(record.labName || 'N/A')}</strong><br>
                <span style="font-size:11px; color:#475569;">Value: ${escape(record.labValue || '-')}</span><br>
                <span class="badge" style="background-color:#e2eef3; color:#355C7D; margin-top:4px;">${escape(record.labStatus || 'Unknown')}</span><br>
                <span style="font-size:11px; color:#557086;">Paid: LKR ${escape(record.payments || '0')} / ${escape(record.charges || '0')}</span>
            </td>
            <td>
                <span style="font-size:12px;">
                    <strong>DOB:</strong> ${escape(record.dob)}<br>
                    <strong>Adm:</strong> ${escape(record.admissionDate)}<br>
                    <strong>Dis:</strong> ${escape(record.dischargeDate)}
                </span>
            </td>
            <td>
                <div class="action-buttons">
                    <button class="btn btn-view" style="padding:6px 10px; font-size:11px;" onclick="viewRecord('${record.id}')">View</button>
                    <button class="btn btn-save" style="padding:6px 10px; font-size:11px;" onclick="openEditModal('${record.id}')">Edit</button>
                    <button class="btn btn-danger" style="padding:6px 10px; font-size:11px;" onclick="deleteRecord('${record.id}')">Delete</button>
                </div>
            </td>
        </tr>
    `).join('');
}

function initSearch() {
    const searchInput = document.getElementById("patientSearchInput");
    searchInput.addEventListener("input", (e) => {
        const query = e.target.value.toLowerCase();
        const filteredRecords = patientRecordsData.filter(r => 
            (r.name || '').toLowerCase().includes(query) || 
            (r.nic || '').toLowerCase().includes(query) ||
            (r.id || '').toLowerCase().includes(query)
        );
        updateInterfaceMetrics(filteredRecords);
    });
}

function initFormSubmit() {
    const form = document.getElementById("patientForm");
    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const newId = "P-" + (1000 + patientRecordsData.length + 1);
        const newRecord = {
            id: newId,
            nic: document.getElementById("pNic").value,
            name: document.getElementById("pName").value,
            age: document.getElementById("pAge").value,
            dob: document.getElementById("pDob").value,
            gender: document.getElementById("pGender").value,
            bloodGroup: document.getElementById("pBlood").value,
            maritalStatus: document.getElementById("pMarital").value,
            address: document.getElementById("pAddress").value,
            phone: document.getElementById("pPhone").value,
            email: document.getElementById("pEmail").value,
            occupation: document.getElementById("pOccupation").value || "Not specified",
            nationality: document.getElementById("pNationality").value || "Sri Lankan",
            emergencyName: document.getElementById("pEmergencyName").value,
            emergencyPhone: document.getElementById("pEmergencyPhone").value,
            emergencyRel: document.getElementById("pEmergencyRel").value,
            acuity: document.getElementById("cSeverity").value,
            diagnosis: document.getElementById("cDisease").value || "General Consultation",
            location: "Outpatient Clinic",
            surgical: document.getElementById("cSurgeries").value || "None",
            family: document.getElementById("cFamilyHist").value || "None",
            allergies: document.getElementById("cAllergies").value || "NKA",
            labName: document.getElementById("cLabTest").value || "Routine Checkup",
            labValue: document.getElementById("cLabResults").value || "Pending Clearances",
            labStatus: document.getElementById("cLabStatus").value,
            admissionDate: new Date().toISOString().split('T')[0],
            dischargeDate: "Ongoing",
            charges: document.getElementById("payCharges").value || "0.00",
            payments: document.getElementById("payPayments").value || "0.00",
            insurance: document.getElementById("payInsurance").value || "Not specified"
        };

        patientRecordsData.unshift(newRecord);
        updateInterfaceMetrics();
        form.reset();
        alert("Patient Record compiled and committed successfully into local data arrays!");
    });
}

function deleteRecord(id) {
    if(confirm("Confirm deletion for patient record " + id + "?")) {
        patientRecordsData = patientRecordsData.filter(r => r.id !== id);
        updateInterfaceMetrics();
    }
}

function openEditModal(id) {
    activeEditingId = id;
    const rec = patientRecordsData.find(r => r.id === id);
    if(!rec) return;

    editableFields.forEach(([key, inputId]) => {
        const input = document.getElementById(inputId);
        if (input) input.value = rec[key] || "";
    });

    document.getElementById("editModal").style.display = "flex";
}

function saveEditedRecord() {
    const rec = patientRecordsData.find(r => r.id === activeEditingId);
    if(rec) {
        editableFields.forEach(([key, inputId]) => {
            if (key === "id") return;
            const input = document.getElementById(inputId);
            if (input) rec[key] = input.value;
        });
        updateInterfaceMetrics();
    }
    closeModal();
}

function closeModal() {
    document.getElementById("editModal").style.display = "none";
}

function viewRecord(id) {
    const rec = patientRecordsData.find(r => r.id === id);
    if (!rec) return;

    const viewBox = document.getElementById("viewRecordDetails");
    viewBox.innerHTML = Object.keys(viewLabels).map(key => `
        <div class="record-view-item">
            <strong>${escape(viewLabels[key])}</strong>
            <span>${escape(rec[key] || "-")}</span>
        </div>
    `).join("");

    document.getElementById("viewModal").style.display = "flex";
}

function closeViewModal() {
    document.getElementById("viewModal").style.display = "none";
}
