const bookingForm = document.getElementById("bookingForm");

bookingForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("customerName").value;
    const phone = document.getElementById("phone").value;
    const appliance = document.getElementById("appliance").value;
    const problem = document.getElementById("problem").value;
    const date = document.getElementById("date").value;

    const businessNumber = "2349038269891";

    const message = `Hello Care Point!

I would like to book a technician.

Name: ${name}
Phone: ${phone}
Appliance: ${appliance}
Problem: ${problem}
Preferred Date: ${date}`;

    const whatsappURL =
        `https://wa.me/${businessNumber}?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL, "_blank", "noopener");
});