const complaintForm =
    document.getElementById("complaintForm");

let complaints = [];

complaintForm.addEventListener("submit", function(e) {

    e.preventDefault();

    const complaint = {

        id: "CMP-" + Date.now(),

        assetId: document
            .getElementById("complaintAsset")
            .value.trim(),

        title: document
            .getElementById("complaintTitle")
            .value.trim(),

        description: document
            .getElementById("complaintDescription")
            .value.trim(),

        priority: document
            .getElementById("priority")
            .value,

        reportedBy: document
            .getElementById("reportedBy")
            .value.trim(),

        date: new Date().toISOString(),

        status: "Open"

    };

    if (
        !complaint.assetId ||
        !complaint.title ||
        !complaint.description ||
        !complaint.priority ||
        !complaint.reportedBy
    ) {

        alert("All fields are mandatory.");
        return;

    }

    complaints.push(complaint);

    alert("Complaint submitted successfully!");

    complaintForm.reset();

    console.log(complaints);

});