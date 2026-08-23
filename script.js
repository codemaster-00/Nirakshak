// ==========================================
// NIRAKSHAK - MAIN JAVASCRIPT
// ==========================================


// ---------- GET HTML ELEMENTS ----------

const imageInput = document.getElementById("imageInput");
const imagePreview = document.getElementById("imagePreview");


// ---------- IMAGE UPLOAD & PREVIEW ----------

if (imageInput) {

    imageInput.addEventListener("change", function () {

        const file = this.files[0];

        // No file selected
        if (!file) {
            imagePreview.innerHTML = `
                <div class="empty-preview">
                    <div class="upload-icon">📷</div>
                    <h3>Bridge Image Preview</h3>
                    <p>Upload an image to start AI inspection.</p>
                </div>
            `;

            return;
        }


        // Check image type
        if (!file.type.startsWith("image/")) {

            alert("Please select a valid image file.");

            this.value = "";

            return;
        }


        // Create image preview
        const reader = new FileReader();

        reader.onload = function (event) {

            imagePreview.innerHTML = `
                <img
                    src="${event.target.result}"
                    alt="Uploaded Bridge Image"
                >
            `;

        };

        reader.readAsDataURL(file);

    });

}


// ---------- ANALYZE BRIDGE ----------

function analyzeBridge() {

    const file = imageInput.files[0];


    // Check whether image exists
    if (!file) {

        alert("Please upload a bridge image first.");

        return;
    }


    // Show temporary analysis message
    const resultBox = document.getElementById("resultBox");

    if (resultBox) {

        resultBox.innerHTML = `
            <h3>AI Inspection</h3>

            <p>
                🔄 Analyzing bridge image...
            </p>
        `;

    }


    // Demo delay
    setTimeout(function () {

        if (resultBox) {

            resultBox.innerHTML = `
                <h3>AI Inspection Report</h3>

                <p>
                    ✅ Image received successfully.
                </p>

                <p>
                    AI model analysis will be connected here.
                </p>

                <p>
                    <strong>Status:</strong> Ready for AI model integration.
                </p>
            `;

        }

    }, 1500);

}


// ---------- GENERATE REPORT ----------

function generateReport() {

    alert(
        "Inspection report generation will be connected after the AI model is integrated."
    );

}