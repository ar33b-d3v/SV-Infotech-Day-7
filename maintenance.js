const maintenanceForm = document.getElementById("maintenanceForm");

let maintenanceRecords = [];

maintenanceForm.addEventListener("submit", function(e){
    e.preventDefault();

    const record = {
        id: Date.now(),
        assetId: document.getElementById("assetId").value.trim(),
        type: document.getElementById("maintenanceType").value,
        date: document.getElementById("scheduledDate").value,
        technician: document.getElementById("technician").value.trim(),
        description: document.getElementById("description").value.trim(),
        status: "Scheduled" 
    };

    if (!record.assetId || !record.type || !record.date || !record.technician || !record.description){
        alert("Please fill all the mandatory fields");
        return;
    }

    maintenanceRecords.push(record);
    displayMaintenance();
    maintenanceForm.reset();
    alert("Maintenance scheduled successfully");

});

function displayMaintenance(){
    const container = document.getElementById("maintenanceList");
    container.innerHTML = '';

    maintenanceRecords.forEach(record =>{
        container.innerHTML +=`
        <div class="maintenance-cards">
            <h3>${record.assetId}</h3>
            <p>Type:${record.type}</p>
            <p>Date:${record.date}</p>
            <p>Technician:${record.technician}</p>
            <p>Status:${record.status}</p>

            <label>Update Status</label>
            <select onchange="updateMaintenanceStatus(${record.id}, this.value)">
                <option value="Scheduled" ${record.status==="Scheduled" ? "selected" : ""}>Scheduled</option>
                <option value="In progress" ${record.status==="In progress" ? "selected" : ""}>In progress</option>
                <option value="Completed" ${record.status==="Completed" ? "selected" : ""}>Completed</option>
                <option value="Cancelled" ${record.status==="Cancelled" ? "selected" : ""}>Cancelled</option>
            </select>
        </div>`;
    });
}

function updateMaintenanceStatus(id, status){
    const record = maintenanceRecords.find(item => item.id === id);
    if (record){
        record.status = status;
        displayMaintenance();
    }
}

function displayHistory(records){
    const table = document.getElementById("historyTable");
    table.innerHTML = '';
    records.forEach(record =>{
        const row = document.createElement("tr");
        [
            record.assetId,
            record.type,
            record.date,
            record.technician,
            record.status
        ].forEach(value =>{
            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });
        table.appendChild(row);
    });
}

function filterHistory(){
    const asset = document.getElementById("searchAsset").value.toLowerCase() ;
    const status = document.getElementById("historyStatus").value;

    const filtered = maintenanceRecords.filter(record =>{
        return(
            record.assetId.toLowerCase().includes(asset) && (!status || record.status === status)
        );
    });
    displayHistory(filtered);

}
