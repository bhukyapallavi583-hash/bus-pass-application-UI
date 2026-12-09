
document.getElementById("busPassForm").addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value;
    const studentId = document.getElementById("studentId").value;
    const mobile = document.getElementById("mobile").value;
    const from = document.getElementById("from").value;
    const to = document.getElementById("to").value;
    const passType = document.getElementById("passType").value;

    const result = document.getElementById("result");

    result.innerHTML = `
        <h3>Application Submitted!</h3>
        <p><b>Student Name:</b> ${name}</p>
        <p><b>Student ID:</b> ${studentId}</p>
        <p><b>Mobile:</b> ${mobile}</p>
        <p><b>From:</b> ${from}</p>
        <p><b>To:</b> ${to}</p>
        <p><b>Pass Type:</b> ${passType}</p>
        <p>Your application has been received.</p>
    `;
});
