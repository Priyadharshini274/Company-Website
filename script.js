
const WHATSAPP_NUMBER = "919790714293";

// WhatsApp message function
function sendWhatsApp(message) {

    if (WHATSAPP_NUMBER.includes("X")) {
        alert("Please add your WhatsApp number!");
        return;
    }

    const url =
        "https://wa.me/" +
        WHATSAPP_NUMBER +
        "?text=" +
        encodeURIComponent(message);

    window.open(url, "_blank");
}

// Floating WhatsApp button
document.getElementById("whatsappButton")
.addEventListener("click", function(e) {

    e.preventDefault();

    sendWhatsApp(
        "Hello, I would like to know more about Pearl Rock Star Trading (OPC) Private Limited."
    );
});

// Enquiry Form
document.getElementById("enquiryForm")
.addEventListener("submit", function(e) {

    e.preventDefault();

    const form = new FormData(this);

    const message = 
    `Hello Pearl Rock Star Trading (OPC) Private Limited,

I would like to make a business enquiry.

Name: ${form.get("name")}
Company: ${form.get("company")}
Email: ${form.get("email")}
Country: ${form.get("country")}
Product: ${form.get("product")}
Quantity: ${form.get("quantity")}

Requirement:
${form.get("message")}
`;

    sendWhatsApp(message);
});
