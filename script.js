document.addEventListener('DOMContentLoaded', () => {
    // Dynamic background color change
    const colors = ['#f4f4f4', '#e6e6e6', '#dcdcdc', '#cccccc', '#b3b3b3'];
    let colorIndex = 0;
    setInterval(() => {
        document.body.style.backgroundColor = colors[colorIndex];
        colorIndex = (colorIndex + 1) % colors.length;
    }, 5000);

    // Handle service request form submission
    const serviceForm = document.getElementById('service-request-form');
    const formMessage = document.getElementById('form-message');

    if (serviceForm) {
        serviceForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const name = document.getElementById('name').value;
            const address = document.getElementById('address').value;
            const phone = document.getElementById('phone').value;
            const serviceType = document.getElementById('service-type').value;
            const description = document.getElementById('description').value;

            const newRequest = {
                name,
                address,
                phone,
                serviceType,
                description,
                date: new Date().toLocaleDateString()
            };

            // Store the request in localStorage
            let requests = JSON.parse(localStorage.getItem('serviceRequests')) || [];
            requests.push(newRequest);
            localStorage.setItem('serviceRequests', JSON.stringify(requests));

            // Provide user feedback
            formMessage.textContent = 'Your request has been submitted successfully!';
            formMessage.style.color = 'green';
            serviceForm.reset();

            // Optional: Redirect to the reports page after a short delay
            setTimeout(() => {
                window.location.href = 'report.html';
            }, 2000);
        });
    }

    // Display service reports
    const serviceReportsList = document.getElementById('service-reports');
    const noReportsMessage = document.getElementById('no-reports-message');

    if (serviceReportsList) {
        let requests = JSON.parse(localStorage.getItem('serviceRequests')) || [];

        if (requests.length > 0) {
            noReportsMessage.style.display = 'none';
            requests.forEach(request => {
                const li = document.createElement('li');
                li.innerHTML = `
                    <p><strong>Name:</strong> ${request.name}</p>
                    <p><strong>Address:</strong> ${request.address}</p>
                    <p><strong>Phone:</strong> ${request.phone}</p>
                    <p><strong>Service Type:</strong> ${request.serviceType}</p>
                    <p><strong>Description:</strong> ${request.description}</p>
                    <p><small>Requested on: ${request.date}</small></p>
                `;
                serviceReportsList.appendChild(li);
            });
        } else {
            noReportsMessage.style.display = 'block';
        }
    }
});