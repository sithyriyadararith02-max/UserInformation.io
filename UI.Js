document.getElementById("userForm").addEventListener("submit", function (e) {
    e.preventDefault();

    const fullname = document.getElementById("fullname").value;
    const dateofbirth = document.getElementById("dob").value;
    const password = document.getElementById("password").value;
    const salary = document.getElementById("salary").value;
    const description = document.getElementById("description").value;
    const subject = document.getElementById("Subject").value;
    const gender = document.querySelector("input[name='gender']:checked").value;
    const rooms = document.querySelectorAll("input[name='room']:checked");
    const roomList = [...rooms].map(room => room.value).join(", ");
    document.getElementById("modalResult").innerHTML = `
    
            <h3 class="text-center">User Information</h3>
       
        <p><b>Fullname:</b> ${fullname}</p>
        <p><b>Date of Birth:</b> ${dateofbirth}</p>
        <p><b>Password:</b> ${password}</p>
        <p><b>Gender:</b> ${gender}</p>
        <p><b>Room:</b> ${roomList}</p>
        <p><b>Salary:</b> ${salary}</p>
        <p><b>Description:</b> ${description}</p>
        <p><b>Subject:</b> ${subject}</p>
     
    `;
    //Show Modal Popup
    var MyForm = 
    new bootstrap.Modal(document.getElementById("resultModal"));
    MyForm.show();
    
});