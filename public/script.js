document.addEventListener('DOMContentLoaded', () => {
    // Load records automatically when the page loads
    fetchRecords();
});

// Handle form submission
document.getElementById('recordForm').addEventListener('submit', async function(e) {
    e.preventDefault();

    const recordId = document.getElementById('recordId').value.trim();
    const name = document.getElementById('name').value.trim();
    const department = document.getElementById('department').value;

    // Strict Client-Side Validation
    const recordIdRegex = /^R\d{4}$/;
    if (!recordIdRegex.test(recordId)) {
        alert("Invalid Record ID. It must start with 'R' followed by exactly 4 digits (e.g., R1024).");
        return;
    }

    if (name.length < 3) {
        alert("Invalid Name. Name must be at least 3 characters long.");
        return;
    }

    // POST request to backend
    try {
        const response = await fetch('/api/records', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ recordId, name, department })
        });

        if (response.ok) {
            const result = await response.json();
            addRecordToDOM(result);
            this.reset(); // clear form
        } else {
            const error = await response.json();
            alert("Error: " + error.error);
        }
    } catch (err) {
        console.error("Error submitting form:", err);
        alert("Failed to communicate with the server.");
    }
});

// GET request to fetch all records
async function fetchRecords() {
    try {
        const response = await fetch('/api/records');
        if (response.ok) {
            const records = await response.json();
            const tbody = document.getElementById('recordsTableBody');
            tbody.innerHTML = ''; // clear table body initially
            records.forEach(record => {
                addRecordToDOM(record);
            });
        }
    } catch (err) {
        console.error("Error fetching records:", err);
    }
}

// Helper function to build a row using DOM manipulation
function addRecordToDOM(record) {
    const tbody = document.getElementById('recordsTableBody');
    const tr = document.createElement('tr');

    const tdId = document.createElement('td');
    tdId.textContent = record.recordId;

    const tdName = document.createElement('td');
    tdName.textContent = record.name;

    const tdDept = document.createElement('td');
    tdDept.textContent = record.department;

    const tdAction = document.createElement('td');
    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'btn btn-danger btn-sm';
    deleteBtn.textContent = 'Delete';
    
    // DELETE request logic
    deleteBtn.addEventListener('click', async () => {
        if (!confirm("Are you sure you want to delete this record?")) return;
        
        try {
            const response = await fetch(`/api/records/${record._id}`, {
                method: 'DELETE'
            });

            if (response.ok) {
                // Remove without refreshing the page
                tr.remove();
            } else {
                alert("Failed to delete the record.");
            }
        } catch (err) {
            console.error("Error deleting record:", err);
            alert("Failed to communicate with the server.");
        }
    });

    tdAction.appendChild(deleteBtn);

    tr.appendChild(tdId);
    tr.appendChild(tdName);
    tr.appendChild(tdDept);
    tr.appendChild(tdAction);

    tbody.appendChild(tr);
}
