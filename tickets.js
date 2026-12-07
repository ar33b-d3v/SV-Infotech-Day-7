function displayTickets(ticketData){
    const table = document.getElementById("ticketTable");
    table.innerHTML = '';

    ticketData.forEach(ticket =>{
        const row = document.createElement("tr");
        const values = [
            ticket.id,
            ticket.assetId,
            ticket.title
        ];

        values.forEach(value =>{
            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        const priorityCell = document.createElement("td");
        const prioritySelect = document.createElement("select");
        ["Low", "Medium", "High", "Critical"].forEach(priority =>{
            const option = document.createElement("option");
            option.value = priority;
            option.textContent = priority;

            if(ticket.priority === priority){
                option.selected = true;
            }
            prioritySelect.appendChild(option);
        });

        prioritySelect.addEventListener("change", ()=>{
            ticket.priority = prioritySelect.value;
        });

        priorityCell.appendChild(prioritySelect);
        row.appendChild(priorityCell);

        const statusCell = document.createElement("td");
        const statusSelect = document.createElement("select");

        ["Open", "In progress", "Resolved", "Closed"].forEach(status=>{
            const option = document.createElement("option");
            option.value = status;
            option.textContent = status;

            if(ticket.status === status){
                open.selected = true;
            }
            statusSelect.appendChild(option);
        });
        
        statusSelect.addEventListener("change",()=>{
            ticket.status = statusSelect.value;
        });

        statusCell.appendChild(statusSelect);
        row.appendChild(statusCell);

        table.appendChild(row);
    });
}