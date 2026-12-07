const penaltyData = [
    {
        date: "8 Nov",
        flat: "A-19/03",
        vehicleNo: "",
        reason: "Overnight Parking of Outside 4W",
        amount: "₹ 500",
        photo: "",
        bill: "https://drive.google.com/file/d/1wMNTiqpJuVo7kzTgW8dM9GPP1ur54LFM/view"
    },
    {
        date: "2 Nov",
        flat: "B-10/01",
        vehicleNo: "",
        reason: "Overnight Parking of Outside 4W",
        amount: "₹ 500",
        photo: "",
        bill: "https://drive.google.com/file/d/1eGQHJ1fgJLOMa5Wub1jd3aO_Zgudtkmy/view"
    },
    {
        date: "13 Sep",
        flat: "B-11/01",
        vehicleNo: "",
        reason: "Overnight Parking of Outside 4W",
        amount: "₹ 500",
        photo: "",
        bill: "https://drive.google.com/file/d/13ky-f9uoeajljaFzEJ0ZgROPGvdBG9ed/view"
    },
    {
        date: "13 Sep",
        flat: "A-20/02",
        vehicleNo: "",
        reason: "Overnight Parking of Outside 4W",
        amount: "₹ 500",
        photo: "",
        bill: "https://drive.google.com/file/d/1G4keHLj2mRF18c6DIJbXlIedeaiwJKSk/view"
    },
    {
        date: "17 Aug",
        flat: "B-12/05",
        vehicleNo: "",
        reason: "Overnight Parking of Outside 4W",
        amount: "₹ 1000",
        photo: "",
        bill: "https://drive.google.com/file/d/1mxPuMyeCKky1hRiqGdXz9YO1i-2IDnM9/view"
    },
    {
        date: "17 Aug",
        flat: "A-19/08",
        vehicleNo: "",
        reason: "Overnight Parking of Outside 4W",
        amount: "₹ 500",
        photo: "",
        bill: "https://drive.google.com/file/d/1vk_AdoHHNInjMLBVeSd7YnY8vgmzy03-/view"
    },
    {
        date: "17 Aug",
        flat: "B-11/14",
        vehicleNo: "",
        reason: "Overnight Parking of Outside 4W",
        amount: "₹ 500",
        photo: "",
        bill: "https://drive.google.com/file/d/1vk_AdoHHNInjMLBVeSd7YnY8vgmzy03-/view"
    },
    {
        date: "17 Aug",
        flat: "B-22/09",
        vehicleNo: "",
        reason: "Overnight Parking of Outside 4W",
        amount: "₹ 500",
        photo: "",
        bill: "https://drive.google.com/file/d/1hg6dDdUDh2hphzQl1czfw4mgBixnV2pN/view"
    },
    {
        date: "17 Aug",
        flat: "B-22/04",
        vehicleNo: "",
        reason: "Overnight Parking of Outside 4W",
        amount: "₹ 500",
        photo: "",
        bill: "https://drive.google.com/file/d/1f7w4vgBdC7Q6OMqM_qIBfMN32Ru_yyZe/view"
    },
    {
        date: "17 Aug",
        flat: "A-17/08",
        vehicleNo: "",
        reason: "Wrong Parking of 2W",
        amount: "₹ 200",
        photo: "",
        bill: "https://drive.google.com/file/d/1f7w4vgBdC7Q6OMqM_qIBfMN32Ru_yyZe/view"
    },
    {
        date: "17 Aug",
        flat: "A-14/02",
        vehicleNo: "",
        reason: "Wrong Parking of 2W",
        amount: "₹ 200",
        photo: "",
        bill: "https://drive.google.com/file/d/1f7w4vgBdC7Q6OMqM_qIBfMN32Ru_yyZe/view"
    },
    {
        date: "17 Aug",
        flat: "B-12/05",
        vehicleNo: "",
        reason: "Overnight Parking of Outside 4W",
        amount: "₹ 500",
        photo: "",
        bill: "https://drive.google.com/file/d/1mxPuMyeCKky1hRiqGdXz9YO1i-2IDnM9/view"
    },
    {
        date: "17 Aug",
        flat: "A-17/04",
        vehicleNo: "",
        reason: "Overnight Parking of Outside 4W",
        amount: "₹ 500",
        photo: "",
        bill: "https://drive.google.com/file/d/17nw2fIqSQKymy5Ue9h7G1D5UBQElUoP1/view"
    },
    {
        date: "15 Aug",
        flat: "B-22/09",
        vehicleNo: "",
        reason: "Overnight Parking of Outside 4W",
        amount: "₹ 500",
        photo: "",
        bill: "https://drive.google.com/file/d/1hg6dDdUDh2hphzQl1czfw4mgBixnV2pN/view"
    },
    {
        date: "10 Aug",
        flat: "B-23/11",
        vehicleNo: "",
        reason: "Overnight Parking of Outside 4W",
        amount: "₹ 500",
        photo: "",
        bill: "https://drive.google.com/file/d/1Il8dvNHPh_aEVX-ev9pOptD5B3IwczJA/view"
    },
    {
        date: "7 July",
        flat: "A-14/07",
        vehicleNo: "",
        reason: "Wrong Parking of 2W",
        amount: "₹ 200",
        photo: "",
        bill: "https://drive.google.com/file/d/1D20Ebb-q6rCcgazhHwSqNKUIy_vrCvBN/view"
    },
    {
        date: "7 July",
        flat: "A-19/04",
        vehicleNo: "",
        reason: "Wrong Parking of 2W",
        amount: "₹ 200",
        photo: "",
        bill: "https://drive.google.com/file/d/1TYOkddH1L8pcGydNO-I2fH_0R5j8i6bf/view"
    },
    {
        date: "7 July",
        flat: "B-11/09",
        vehicleNo: "",
        reason: "Wrong Parking of 2W",
        amount: "₹ 200",
        photo: "",
        bill: "https://drive.google.com/file/d/1ST5gc6tAh689-r7oUOGdT4c_HjHwBIEw/view"
    },
    {
        date: "6 July",
        flat: "A-19/02",
        vehicleNo: "",
        reason: "Overnight Parking of Outside 4W",
        amount: "₹ 500",
        photo: "",
        bill: "https://drive.google.com/file/d/1jo6BcHat56yvAbP0vOa8Y5IHdI_3LTWR/view"
    }
];


const batchSize = 5;
let currentPage = 0;


document.addEventListener("DOMContentLoaded", function () {




    const showLatestBtn = document.getElementById("show-latest");
    const showPreviousBtn = document.getElementById("show-previous");

    const totalBatches = Math.ceil(penaltyData.length / batchSize);

    // Load default: latest entries (first 5 in the array)
    renderPenalties(currentPage);

    showPreviousBtn.addEventListener("click", () => {
        if (currentPage < totalBatches - 1) {
            currentPage++;
            renderPenalties(currentPage);
        }
    });

    showLatestBtn.addEventListener("click", () => {
        if (currentPage > 0) {
            currentPage--;
            renderPenalties(currentPage);
        }
    });

    function renderPenalties(page) {
        const container = document.getElementById("penalty-rows");
        container.innerHTML = "";

        const start = page * batchSize;
        const end = start + batchSize;
        const batch = penaltyData.slice(start, end);

        batch.forEach(entry => {
            const row = document.createElement("div");
            row.className = "penalty-row";
            row.innerHTML = `
                <span>${entry.date}</span>
                <span><strong>${entry.flat}</strong></span>
                <span>${entry.vehicleNo}</span>
                <span>${entry.reason}</span>
                <span>${entry.amount}</span>
                <span>${entry.photo ? `<a href="${entry.photo}" target="_blank" class="penalty-receipt"><i class="fa-solid fa-eye"></i> Photo</a>` : "-"}</span>
                <span>${entry.bill ? `<a href="${entry.bill}" target="_blank" class="penalty-bill"><i class="fa-solid fa-file-invoice"></i> Bill</a>` : "-"}</span>
            `;
            container.appendChild(row);
        });

        // Button disabling (optional)
        showLatestBtn.disabled = currentPage === 0;
        showPreviousBtn.disabled = currentPage >= totalBatches - 1;
        const pageCounter = document.getElementById("penalty-page-counter");
        pageCounter.textContent = `Page ${page + 1} of ${totalBatches}`;
    }

    // Forms 
    const SUPABASE_URL = 'https://exuwgrqeecccowoymxxs.supabase.co';
    const SUPABASE_KEY = 'sb_publishable_Ov-hEYH3LoEzkQtvzq1URg_TKf5QdeR';
    const supabaseClient = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
    // --- 1. Form Elements ---
    const surveyForm = document.getElementById('member-survey-form');
    const twoWheelerToggles = document.querySelectorAll('input[name="two_wheeler_count"]');
    const twoWheelerInputsContainer = document.getElementById('two-wheeler-inputs');
    const hasFourWheelerToggles = document.querySelectorAll('input[name="has_four_wheeler"]');
    const fourWheelerInputContainer = document.getElementById('four-wheeler-input');
    const formStatus = document.getElementById('form-status');

    // --- 2. Conditional Logic for Form ---
    twoWheelerToggles.forEach(toggle => {
        toggle.addEventListener('change', (e) => {
            const count = parseInt(e.target.value);
            twoWheelerInputsContainer.innerHTML = ''; // Clear previous inputs
            for (let i = 1; i <= count; i++) {
                const input = document.createElement('input');
                input.type = 'text';
                input.placeholder = `Two-Wheeler #${i} Number`;
                input.name = `two_wheeler_no_${i}`;
                input.style.marginBottom = '10px';
                twoWheelerInputsContainer.appendChild(input);
            }
        });
    });

    hasFourWheelerToggles.forEach(toggle => {
        toggle.addEventListener('change', (e) => {
            if (e.target.value === 'yes') {
                fourWheelerInputContainer.innerHTML = `<input type="text" name="four_wheeler_number" placeholder="Four-Wheeler Number">`;
            } else {
                fourWheelerInputContainer.innerHTML = '';
            }
        });
    });

    // --- 3. Form Submission Logic ---
    surveyForm.addEventListener('submit', async (e) => {
        e.preventDefault(); // This is the line that STOPS the page from reloading

        const submitBtn = document.getElementById('submit-survey-btn');
        submitBtn.disabled = true;
        formStatus.textContent = 'Submitting...';

        const formData = new FormData(surveyForm);

        const twoWheelerNumbers = [];
        const twoWheelerCount = parseInt(formData.get('two_wheeler_count'));
        for (let i = 1; i <= twoWheelerCount; i++) {
            const vehicleNo = formData.get(`two_wheeler_no_${i}`);
            if (vehicleNo) twoWheelerNumbers.push(vehicleNo);
        }

        const surveyData = {
            flat_no: formData.get('flat_no'),
            owner_name: formData.get('owner_name'),
            primary_mobile: formData.get('primary_mobile'),
            secondary_mobile: formData.get('secondary_mobile') || null,
            email: formData.get('email') || null,
            two_wheeler_count: twoWheelerCount,
            two_wheeler_numbers: twoWheelerNumbers,
            has_four_wheeler: formData.get('has_four_wheeler') === 'yes',
            four_wheeler_number: formData.get('four_wheeler_number') || null,
            occupancy_status: formData.get('occupancy_status'),
            residents_count: parseInt(formData.get('residents_count')),
            redevelopment_preference: formData.get('redevelopment_preference'),
            feedback: formData.get('feedback') || null
        };

        // This uses the 'supabaseClient' variable created in your main script.js
        const { error } = await supabaseClient.from('member_survey').insert([surveyData]);

        if (error) {
            console.error('Error submitting survey:', error);
            formStatus.textContent = `Error: ${error.message}`;
            submitBtn.disabled = false;
        } else {
            formStatus.textContent = 'Thank you! Your response has been recorded.';
            surveyForm.reset();
            twoWheelerInputsContainer.innerHTML = '';
            fourWheelerInputContainer.innerHTML = '';
            setTimeout(() => {
                formStatus.textContent = '';
                submitBtn.disabled = false;
            }, 4000);
        }
    });

});



function showWelcomeToast(duration = 3000) {
    const toast = document.getElementById("welcome-toast");
    const progress = document.getElementById("welcome-toast-progress");
    progress.style.backgroundColor = "crimson";

    progress.style.animation = "none";
    void progress.offsetWidth;
    progress.style.animation = `slideLeft ${duration}ms linear forwards`;

    toast.classList.add("show");

    setTimeout(() => {
        toast.classList.remove("show");
    }, duration);
}


window.onload = function () {
    showWelcomeToast();
    countPayments();

};



let flatData = [];

fetch('asset/DecData.csv')
    .then(response => {
        if (!response.ok) {
            throw new Error('CSV file could not be loaded');
        }
        return response.text();
    })
    .then(csvData => {
        const lines = csvData.trim().split('\n');

        flatData = lines.slice(1).map(line => {
            const [
                ownerName, flatNo, phno, email, fourwheel, twowheel, balance, occupancy,
                TwoWNo, SecondTwNo, FourWNo, decBill, decRec,
                patraBill, patraRec, MarchReceipt, MarchBill, JuneRec, JuneBill, SepRec, SepBill, DecRec, DecBill,
                MarchRec2, MarchBill2, JuneRec2, JuneBill2, SepRec26, SepBill26, DecRec2, DecBill2, vehicleImage1, vehicleImage2
            ] = line.split(',').map(item => item.trim());

            return {
                ownerName, flatNo, phno, email, fourwheel, twowheel, balance, occupancy,
                TwoWNo, SecondTwNo, FourWNo, decBill, decRec,
                patraBill, patraRec, MarchReceipt, MarchBill, JuneRec, JuneBill, SepRec, SepBill, DecRec, DecBill,
                MarchRec2, MarchBill2, JuneRec2, JuneBill2, SepRec26, SepBill26, DecRec2, DecBill2, vehicleImage1, vehicleImage2
            };
        });

        console.log('CSV Data Loaded:', flatData);
        const target = document.getElementById("payment-section");
        if (target) observer.observe(target);
        countPayments();

    })
    .catch(error => {
        console.error('Error loading CSV:', error);
        console.log('Error loading member data. Please check the console for details.');
    });



function triggerSearch(event) {
    if (event.key === "Enter") {
        searchFlat();
    }
}


function showPopup(message) {
    document.getElementById("popupMessage").innerText = message;
    document.getElementById("customPopup").style.display = "flex";
}


function closePopup() {
    document.getElementById("alertPopup").style.display = "none";
    document.getElementById("customPopup").style.display = "none";
}


function normalizeMobileNumber(input) {
    let digitsOnly = input.replace(/\D/g, '');

    if (digitsOnly.length > 10 && digitsOnly.startsWith('91')) {
        digitsOnly = digitsOnly.slice(-10);
    }

    return digitsOnly;
}



function countPayments() {
    let totalPayments = 0;
    const TOTAL_FLATS = 224;

    flatData.forEach(flat => {
        const receiptLink = flat["SepRec26"]?.trim();
        const balanceValue = flat["balance"]?.trim();

        const isReceiptPresent = receiptLink && receiptLink !== "";

        let isAdvancePaid = false;
        if (balanceValue) {
            const numericBalance = parseFloat(balanceValue.replace(/[^0-9.-]+/g, ""));
            isAdvancePaid = !isNaN(numericBalance) && numericBalance < 0;
        }

        if (isReceiptPresent || isAdvancePaid) {
            totalPayments++;
        }
    });

    animateCounter("animatedCount", totalPayments);
    // animateProgressCircle(totalPayments, TOTAL_FLATS); // function is disabled
}



function animateCounter(id, target) {
    const el = document.getElementById(id);
    if (!el) return;
    let count = 0;
    const duration = 1000;
    const step = Math.ceil(target / (duration / 16));

    const interval = setInterval(() => {
        count += step;
        if (count >= target) {
            count = target;
            clearInterval(interval);
        }
        el.textContent = count;
    }, 80);
}

// function animateProgressCircle(current, total) {
//     const circle = document.querySelector('.progress-ring__circle');
//     const radius = circle.r.baseVal.value;
//     const circumference = 2 * Math.PI * radius;

//     const percent = current / total;
//     const offset = circumference * (1 - percent);

//     circle.style.strokeDasharray = `${circumference}`;
//     circle.style.strokeDashoffset = offset;
// }

let hasAnimated = false;

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !hasAnimated) {
            hasAnimated = true;
            countPayments();

            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.8, // At least 80% of the section must be visible
    root: null,
    rootMargin: "0px" // no early triggering
});


const target = document.getElementById("payment-section");
if (target) observer.observe(target);

// function countVehicles() {
//     let twoW = 0;
//     let fourW = 0;

//     flatData.forEach(flat => {
//         const two = parseInt(flat.twowheel);
//         const four = parseInt(flat.fourwheel);

//         if (!isNaN(two)) twoW += two;
//         if (!isNaN(four)) fourW += four;
//     });

//     animateCounter("twoWheelerCount", twoW);
//     animateCounter("fourWheelerCount", fourW);
// }

// function countTenants() {}


const vehicleTarget = document.getElementById("payment-section");
if (vehicleTarget) observer.observe(vehicleTarget);

function searchFlat() {
    let searchInput = document.getElementById('searchInput').value.trim().toUpperCase();
    let searchPhoneInput = document.getElementById('searchMobileNo').value.trim();
    document.getElementById('searchInput').value = "";
    document.getElementById('searchMobileNo').value = "";

    if (!searchInput && !searchPhoneInput) {
        showToast("Please enter both Flat No and Mobile No!", "info");
        return;
    } else if (!searchInput) {
        showToast("Please enter Flat No!", "info");
        return;
    } else if (!searchPhoneInput) {
        showToast("Please enter Mobile No!", "info");
        return;
    }

    document.getElementById('searchInput').value = "";
    document.getElementById('searchMobileNo').value = "";

    const normalizeNo = normalizeMobileNumber(searchPhoneInput);
    const normalizedFlatNo = normalizeFlatNo(searchInput);
    const isAdminKey = normalizeNo === "2424";

    // (isAdminKey && normalizeFlatNo) ||

    const result = flatData.find(flat =>
        (normalizedFlatNo && flat.flatNo === normalizedFlatNo) ||
        (flat.TwoWNo && flat.TwoWNo.toUpperCase() === searchInput) ||
        (flat.FourWNo && flat.FourWNo.toUpperCase() === searchInput) ||
        nameMatches(flat.ownerName, searchInput)
    );


    const resultCard = document.getElementById('resultCard');
    resetField();

    if (result) {

        if (!isAdminKey && normalizeNo !== result.phno.trim()) {
            showToast("Kindly Enter Registered PhNo! Contact Office", "error");
            resultCard.style.display = 'none';
            return;
        }

        showToast("Login successful!", "success");

        document.getElementById('ownerName').innerText = result.ownerName;
        document.getElementById('flatNo').innerText = result.flatNo;
        document.getElementById('phno').innerText = result.phno;
        document.getElementById('email').innerText = result.email;
        document.getElementById('twowheel').innerText = result.twowheel;
        document.getElementById('fourwheel').innerText = result.fourwheel;
        document.getElementById('balance').classList.remove('red-text', 'green-text');
        document.getElementById('occupancy').innerText = result.occupancy;

        updatePhoneNumber(result);
        checkTwoWheeler(result);
        checkFourWheeler(result);
        checkBalance(result);
        vehicleImages(result);
        bills(result);
        checkEmail(result);

        resultCard.style.display = 'block';

        resultCard.scrollIntoView({ behavior: 'smooth', block: 'start' });


    } else {
        resultCard.style.display = 'none';
        showToast("Flat not found!");
    }
}

function searchByPhoneNumber() {
    let searchPhoneInput = document.getElementById('searchMobileNo').value.trim();

    if (!searchPhoneInput) {
        alert("Please enter a phone number!");
        return;
    }

    const result = flatData.find(flat => flat.phno && flat.phno.trim() === searchPhoneInput);

    if (result) {
        document.getElementById('searchInput').value = result.flatNo;
        searchFlat();
    } else {
        alert("No matching flat found for this phone number!");
    }
}

function resetField() {

    document.getElementById('ownerName').innerText = "";
    document.getElementById('flatNo').innerText = "";
    document.getElementById('phno').innerText = "";
    document.getElementById('email').innerText = "";
    document.getElementById('fourwheel').innerText = "";
    document.getElementById('twowheel').innerText = "";
    document.getElementById('balance').innerText = "";
    document.getElementById('occupancy').innerText = "";
    document.getElementById('TwoWNo').innerText = "";
    document.getElementById('SecondTwNo').innerText = "";
    document.getElementById('FourWNo').innerText = "";
    document.getElementById('SecondTwNopara').style.display = "none";
}



function checkTwoWheeler(result) {
    const twowheellabel = document.getElementById('twoWLabel');
    const twowheelno = document.getElementById("TwoWNo");

    twowheellabel.style.display = "block";
    twowheelno.innerText = ""

    if (result.twowheel == "N/A") {
        twowheellabel.style.display = 'none';
    } else {
        twowheelno.innerText = result.TwoWNo || "No Record";
    }
}

function checkEmail(result) {
    const emailField = document.getElementById("email");

    if (!result.email || result.email.trim() === "") {
        emailField.innerText = "No Record";
    } else {
        emailField.innerText = result.email;
    }
}



function checkFourWheeler(flat) {

    const fourWheelLabel = document.getElementById("flabel")
    const fourWheelNo = document.getElementById("FourWNo")

    fourWheelLabel.style.display = "block"
    fourWheelNo.innerText = ""

    if (flat.fourwheel === "N/A") {
        fourWheelLabel.style.display = 'none';
    } else {
        fourWheelNo.innerText = flat.FourWNo || "No Record";
    }
}


function checkBalance(result) {
    if (result.balance > 0) {

        document.getElementById('balance').classList.add('red-text');
    } else {
        document.getElementById('balance').classList.add('green-text');
    }
    const formattedBalance = Math.abs(result.balance).toLocaleString('en-IN');
    document.getElementById('balance').innerText = "₹" + formattedBalance;
}

function vehicleImages(result) {
    if (result.vehicleImage1) {
        document.getElementById('vehicleImage1').src = result.vehicleImage1;
        document.getElementById('vehicleImage1').style.display = 'block';
    } else {
        document.getElementById('vehicleImage1').style.display = 'none';
    }

    if (result.vehicleImage2) {
        document.getElementById('vehicleImage2').src = result.vehicleImage2;
        document.getElementById('vehicleImage2').style.display = 'block';
    } else {
        document.getElementById('vehicleImage2').style.display = 'none';
    }
}

function bills(result) {

    if (result.DecRec2) {
        const decRec2Btn = document.getElementById('decRec2Btn');
        if (decRec2Btn) {
            decRec2Btn.style.display = "inline-block";
            decRec2Btn.onclick = () => {
                console.log("Opening URL:", result.DecRec2);
                window.open(result.DecRec2, '_blank');
            };
        }
    } else {
        const decRec2Btn = document.getElementById('decRec2Btn');
        if (decRec2Btn) decRec2Btn.style.display = "none";
    }

    if (result.DecBill2) {
        const decBill2Btn = document.getElementById('decBill2Btn');
        if (decBill2Btn) {
            decBill2Btn.style.display = "inline-block";
            decBill2Btn.onclick = () => {
                console.log("Opening URL:", result.DecBill2);
                window.open(result.DecBill2, '_blank');
            };
        }
    } else {
        const decBill2Btn = document.getElementById('decBill2Btn');
        if (decBill2Btn) decBill2Btn.style.display = "none";
    }

    if (result.SepRec26) {
        const sepRec26Btn = document.getElementById('sepRec26Btn');
        if (sepRec26Btn) {
            sepRec26Btn.style.display = "inline-block";
            sepRec26Btn.onclick = () => {
                console.log("Opening URL:", result.SepRec26);
                window.open(result.SepRec26, '_blank');
            };
        }
    } else {
        const sepRec26Btn = document.getElementById('sepRec26Btn');
        if (sepRec26Btn) sepRec26Btn.style.display = "none";
    }

    if (result.SepBill26) {
        const sepBill26Btn = document.getElementById('sepBill26Btn');
        if (sepBill26Btn) {
            sepBill26Btn.style.display = "inline-block";
            sepBill26Btn.onclick = () => {
                console.log("Opening URL:", result.SepBill26);
                window.open(result.SepBill26, '_blank');
            };
        }
    } else {
        const sepBill26Btn = document.getElementById('sepBill26Btn');
        if (sepBill26Btn) sepBill26Btn.style.display = "none";
    }

    if (result.DecRec) {
        const decReceiptBtn = document.getElementById('decReceiptBtn');
        if (decReceiptBtn) {
            decReceiptBtn.style.display = "inline-block";
            decReceiptBtn.onclick = () => {
                console.log("Opening URL:", result.DecRec);
                window.open(result.DecRec, '_blank');
            };
        }
    } else {
        const el = document.getElementById('decReceiptBtn');
        if (el) el.style.display = "none";
    }

    if (result.DecBill) {
        const decBillbtn = document.getElementById('decBillbtn');
        if (decBillbtn) {
            decBillbtn.style.display = "inline-block";
            decBillbtn.onclick = () => {
                console.log("Opening URL:", result.DecBill);
                window.open(result.DecBill, '_blank');
            };
        }
    } else {
        const el = document.getElementById('decBillbtn');
        if (el) el.style.display = "none";
    }

    if (result.SepRec) {
        const sepReceiptBtn = document.getElementById('sepReceiptBtn');
        if (sepReceiptBtn) {
            sepReceiptBtn.style.display = "inline-block";
            sepReceiptBtn.onclick = () => window.open(result.SepRec, '_blank');
        }
    } else {
        const el = document.getElementById('sepReceiptBtn');
        if (el) el.style.display = "none";
    }

    if (result.SepBill) {
        const sepBillbtn = document.getElementById('sepBillbtn');
        if (sepBillbtn) {
            sepBillbtn.style.display = "inline-block";
            sepBillbtn.onclick = () => window.open(result.SepBill, '_blank');
        }
    } else {
        const el = document.getElementById('sepBillbtn');
        if (el) el.style.display = "none";
    }

    if (result.JuneRec) {
        const juneReceiptBtn = document.getElementById('juneReceiptBtn');
        if (juneReceiptBtn) {
            juneReceiptBtn.style.display = "inline-block";
            juneReceiptBtn.onclick = () => window.open(result.JuneRec, '_blank');
        }
    } else {
        const el = document.getElementById('juneReceiptBtn');
        if (el) el.style.display = "none";
    }

    if (result.JuneBill) {
        const juneBillbtn = document.getElementById('juneBillbtn');
        if (juneBillbtn) {
            juneBillbtn.style.display = "inline-block";
            juneBillbtn.onclick = () => window.open(result.JuneBill, '_blank');
        }
    } else {
        const el = document.getElementById('juneBillbtn');
        if (el) el.style.display = "none";
    }

    if (result.MarchReceipt) {
        const marchReceiptBtn = document.getElementById('marchReceiptBtn');
        if (marchReceiptBtn) {
            marchReceiptBtn.style.display = "inline-block";
            marchReceiptBtn.onclick = () => window.open(result.MarchReceipt, '_blank');
        }
    } else {
        const el = document.getElementById('marchReceiptBtn');
        if (el) el.style.display = "none";
    }

    if (result.MarchBill) {
        const marchBillbtn = document.getElementById('marchBillbtn');
        if (marchBillbtn) {
            marchBillbtn.style.display = "inline-block";
            marchBillbtn.onclick = () => window.open(result.MarchBill, '_blank');
        }
    } else {
        const el = document.getElementById('marchBillbtn');
        if (el) el.style.display = "none";
    }

    if (result.MarchRec2) {
        const marchRec2Btn = document.getElementById('marchRec2Btn');
        if (marchRec2Btn) {
            marchRec2Btn.style.display = "inline-block";
            marchRec2Btn.onclick = () => {
                console.log("Opening URL:", result.MarchRec2);
                window.open(result.MarchRec2, '_blank');
            };
        }
    } else {
        const el = document.getElementById('marchRec2Btn');
        if (el) el.style.display = "none";
    }

    if (result.MarchBill2) {
        const marchBill2Btn = document.getElementById('marchBill2Btn');
        if (marchBill2Btn) {
            marchBill2Btn.style.display = "inline-block";
            marchBill2Btn.onclick = () => {
                console.log("Opening URL:", result.MarchBill2);
                window.open(result.MarchBill2, '_blank');
            };
        }
    } else {
        const el = document.getElementById('marchBill2Btn');
        if (el) el.style.display = "none";
    }

    if (result.JuneRec2) {
        const juneRec2Btn = document.getElementById('juneRec2Btn');
        if (juneRec2Btn) {
            juneRec2Btn.style.display = "inline-block";
            juneRec2Btn.onclick = () => {
                console.log("Opening URL:", result.JuneRec2);
                window.open(result.JuneRec2, '_blank');
            };
        }
    } else {
        const el = document.getElementById('juneRec2Btn');
        if (el) el.style.display = "none";
    }

    if (result.JuneBill2) {
        const juneBill2Btn = document.getElementById('juneBill2Btn');
        if (juneBill2Btn) {
            juneBill2Btn.style.display = "inline-block";
            juneBill2Btn.onclick = () => {
                console.log("Opening URL:", result.JuneBill2);
                window.open(result.JuneBill2, '_blank');
            };
        }
    } else {
        const el = document.getElementById('juneBill2Btn');
        if (el) el.style.display = "none";
    }

    if (result.decBill) {
        const decBillBtn = document.getElementById('decBillBtn');
        if (decBillBtn) {
            decBillBtn.style.display = "inline-block";
            decBillBtn.onclick = () => window.open(result.decBill, '_blank');
        }
    } else {
        const el = document.getElementById('decBillBtn');
        if (el) el.style.display = "none";
    }

    if (result.decRec) {
        const decRecBtn = document.getElementById('decRecBtn');
        if (decRecBtn) {
            decRecBtn.style.display = "inline-block";
            decRecBtn.onclick = () => window.open(result.decRec, '_blank');
        }
    } else {
        const el = document.getElementById('decRecBtn');
        if (el) el.style.display = "none";
    }

    if (result.patraBill) {
        const patraBillBtn = document.getElementById('patraBillBtn');
        if (patraBillBtn) {
            patraBillBtn.style.display = "inline-block";
            patraBillBtn.onclick = () => window.open(result.patraBill, '_blank');
        }
    } else {
        const el = document.getElementById('patraBillBtn');
        if (el) el.style.display = "none";
    }

    if (result.patraRec) {
        const patraRecBtn = document.getElementById('patraRecBtn');
        if (patraRecBtn) {
            patraRecBtn.style.display = "inline-block";
            patraRecBtn.onclick = () => window.open(result.patraRec, '_blank');
        }
    } else {
        const el = document.getElementById('patraRecBtn');
        if (el) el.style.display = "none";
    }

}

function normalizeFlatNo(input) {
    let digits = input.replace(/\D/g, "");

    if (digits.length === 3) {
        digits = digits.substring(0, 2) + "0" + digits.substring(2);
    }

    return digits.length === 4 ? digits : null;
}



function nameMatches(ownerName, searchInput) {
    if (!ownerName) return false;

    const ownerWords = ownerName.toUpperCase().split(" ");
    const searchWords = searchInput.split(" ");

    return searchWords.every(word => ownerWords.includes(word));

}


function updatePhoneNumber(result) {
    const phnoElement = document.getElementById('phno');
    const phnoLink = document.getElementById('phnoLink');

    if (result.phno) {
        phnoElement.innerText = result.phno;
        phnoLink.href = `https://wa.me/${result.phno.replace(/\D/g, '')}`;
        phnoLink.style.display = "inline";
    } else {
        phnoElement.innerText = "N/A";
        phnoLink.href = "#";
        phnoLink.style.display = "none";
    }
}




window.addEventListener("scroll", function () {
    let navbar = document.querySelector(".navbar");
    if (window.scrollY > 50) {
        navbar.classList.add("shrink");
    } else {
        navbar.classList.remove("shrink");
    }
});



document.addEventListener("DOMContentLoaded", function () {
    const modal = document.getElementById("popupModal");
    const modalImg = document.getElementById("popupImg");
    const closeModal = document.querySelector(".close");

    document.querySelectorAll("img[data-popup='true']").forEach(img => {
        img.addEventListener("click", function () {
            modal.style.display = "flex";
            modalImg.src = this.src;
        });
    });

    closeModal.addEventListener("click", function () {
        modal.style.display = "none";
    });

    modal.addEventListener("click", function (event) {
        if (event.target === modal) {
            modal.style.display = "none";
        }
    });
});