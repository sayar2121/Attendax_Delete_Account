document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('deletionForm');
    const successMessage = document.getElementById('successMessage');
    const submitBtn = document.getElementById('submitBtn');

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        // Basic validation
        const employeeName = document.getElementById('employeeName').value;
        const employeeId = document.getElementById('employeeId').value;
        const email = document.getElementById('email').value;
        const deletionType = document.getElementById('deletionType').value;
        const confirmTerms = document.getElementById('confirmTerms').checked;

        if (employeeName && employeeId && email && deletionType && confirmTerms) {
            const reason = document.getElementById('reason').value || 'None provided';
            
            submitBtn.disabled = true;
            submitBtn.textContent = 'Processing...';

            // Send data to FormSubmit API to trigger an automatic email
            fetch("https://formsubmit.co/ajax/naiyooffice@gmail.com", {
                method: "POST",
                headers: { 
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify({
                    _subject: `Account Deletion Request - ${employeeName} (${employeeId})`,
                    EmployeeName: employeeName,
                    EmployeeID: employeeId,
                    RegisteredEmail: email,
                    DeletionType: deletionType,
                    Reason: reason
                })
            })
            .then(response => response.json())
            .then(data => {
                // Hide form and show success message
                form.style.display = 'none';
                successMessage.classList.remove('hidden');
            })
            .catch(error => {
                console.error("Error:", error);
                submitBtn.disabled = false;
                submitBtn.textContent = 'Request Deletion';
                alert("There was an error sending your request. Please try again later.");
            });
        }
    });
});
