
// ==============================
// MOBILE NAVIGATION
// ==============================

const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector("nav");

if (menuToggle && nav) {
    menuToggle.addEventListener("click", () => {
        nav.classList.toggle("active");
    });
}


// ==============================
// FORMSPREE CONTACT FORM
// ==============================

const contactForm = document.querySelector("#contact-form");

const formStatus = document.querySelector("#form-status");

const submitButton = document.querySelector("#submit-btn");


if (contactForm) {

    contactForm.addEventListener("submit", async (event) => {

        event.preventDefault();

        // Prevent multiple submissions
        submitButton.disabled = true;

        submitButton.innerHTML = `
            <i class="fas fa-spinner fa-spin"></i>
            Sending...
        `;

        formStatus.textContent = "";
        formStatus.className = "";


        // Collect form information
        const formData = new FormData(contactForm);


        try {

            // Send message to Formspree
            const response = await fetch(contactForm.action, {

                method: "POST",

                body: formData,

                headers: {
                    "Accept": "application/json"
                }

            });


            const result = await response.json();


            if (response.ok) {

                // Successful submission
                formStatus.textContent =
                    "Message sent successfully! Thank you for reaching out. I'll get back to you soon.";

                formStatus.className = "success";

                // Clear form fields
                contactForm.reset();

            } else {

                // Formspree returned an error
                const errorMessage = result.errors
                    ? result.errors.map(error => error.message).join(", ")
                    : "Something went wrong. Please try again.";

                formStatus.textContent = errorMessage;

                formStatus.className = "error";

            }


        } catch (error) {

            // Network or connection error
            formStatus.textContent =
                "Unable to send your message. Please check your internet connection and try again.";

            formStatus.className = "error";

        }


        // Restore button
        submitButton.disabled = false;

        submitButton.innerHTML = `
            <i class="fas fa-paper-plane"></i>
            Send Message
        `;

    });

}
