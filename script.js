const category = document.getElementById("category");
const proofSection = document.getElementById("proofSection");
const proof = document.getElementById("proof");
const verificationSection = document.getElementById("verificationSection");
const verificationFields = document.getElementById("verificationFields");

const proofData = {
    student: [
        "Aadhar Card",
        "College ID",
        "Bonafide Certificate"
    ],
    employee: [
        "Employee ID",
        "Salary Slip",
        "Company Letter"
    ],
    business: [
        "GST Certificate",
        "Business License",
        "PAN Card"
    ]
};

category.addEventListener("change", function () {
    const selectedCategory = this.value;

    proof.innerHTML = "";
    verificationFields.innerHTML = "";
    verificationSection.classList.add("hidden");

    if (selectedCategory !== "") {
        proofSection.classList.remove("hidden");

        proof.innerHTML = '<option value="">-- Select Proof --</option>';

        proofData[selectedCategory].forEach(function (item) {
            let option = document.createElement("option");
            option.value = item;
            option.textContent = item;
            proof.appendChild(option);
        });

    } else {
        proofSection.classList.add("hidden");
    }
});

proof.addEventListener("change", function () {
    const selectedProof = this.value;

    verificationFields.innerHTML = "";

    if (selectedProof !== "") {
        verificationSection.classList.remove("hidden");

        if (selectedProof === "Aadhar Card") {
            verificationFields.innerHTML = `
                <label>Aadhar Number:</label>
                <input type="text" required>
            `;
        }

        else if (selectedProof === "College ID") {
            verificationFields.innerHTML = `
                <label>College ID Number:</label>
                <input type="text" required>
            `;
        }

        else if (selectedProof === "Bonafide Certificate") {
            verificationFields.innerHTML = `
                <label>Upload Bonafide Certificate:</label>
                <input type="file" required>
            `;
        }

        else if (selectedProof === "Employee ID") {
            verificationFields.innerHTML = `
                <label>Employee ID Number:</label>
                <input type="text" required>
            `;
        }

        else if (selectedProof === "Salary Slip") {
            verificationFields.innerHTML = `
                <label>Upload Salary Slip:</label>
                <input type="file" required>
            `;
        }

        else if (selectedProof === "Company Letter") {
            verificationFields.innerHTML = `
                <label>Upload Company Letter:</label>
                <input type="file" required>
            `;
        }

        else if (selectedProof === "GST Certificate") {
            verificationFields.innerHTML = `
                <label>GST Number:</label>
                <input type="text" required>
            `;
        }

        else if (selectedProof === "Business License") {
            verificationFields.innerHTML = `
                <label>License Number:</label>
                <input type="text" required>
            `;
        }

        else if (selectedProof === "PAN Card") {
            verificationFields.innerHTML = `
                <label>PAN Number:</label>
                <input type="text" required>
            `;
        }
    } else {
        verificationSection.classList.add("hidden");
    }
});

document.getElementById("mainForm").addEventListener("submit", function (e) {
    e.preventDefault();
    alert("Form Submitted Successfully!");
});
