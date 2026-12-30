
document.addEventListener("DOMContentLoaded", () => {

    // =====================================
    // 1. MOBILE NAVIGATION
    // =====================================

    const menuToggle = document.getElementById("menu-toggle");
    const navMenu = document.getElementById("nav-menu");

    if (menuToggle && navMenu) {

        menuToggle.addEventListener("click", () => {

            const isOpen = navMenu.classList.toggle("active");

            menuToggle.setAttribute("aria-expanded", isOpen);

        });

        const navLinks = navMenu.querySelectorAll("a");

        navLinks.forEach((link) => {

            link.addEventListener("click", () => {

                navMenu.classList.remove("active");
                menuToggle.setAttribute("aria-expanded", "false");

            });

        });

        // Escape key se mobile menu close karna
        document.addEventListener("keydown", (event) => {

            if (event.key === "Escape") {

                navMenu.classList.remove("active");
                menuToggle.setAttribute("aria-expanded", "false");

            }

        });

    }


    // =====================================
    // 2. SERVICE FILTER
    // =====================================

    const filterButtons = document.querySelectorAll(".filter-btn");
    const serviceCards = document.querySelectorAll(".service-card");

    filterButtons.forEach((button) => {

        button.addEventListener("click", () => {

            // Active button update
            filterButtons.forEach((btn) => {
                btn.classList.remove("active");
            });

            button.classList.add("active");

            const selectedFilter = button.dataset.filter;

            // Services show / hide
            serviceCards.forEach((card) => {

                const category = card.dataset.category;

                if (
                    selectedFilter === "all" ||
                    selectedFilter === category
                ) {

                    card.classList.remove("hide");

                } else {

                    card.classList.add("hide");

                }

            });

        });

    });


    // =====================================
    // 3. BOOKING FORM DATE VALIDATION
    // =====================================

    const bookingForm = document.getElementById("booking-form");
    const appointmentDate = document.getElementById("appointment-date");

    // Today's date - form aur validation dono ke liye
    const today = new Date();

    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");

    const todayDate = `${year}-${month}-${day}`;

    // Past dates disable
    if (appointmentDate) {

        appointmentDate.min = todayDate;

    }


    // =====================================
    // 4. WHATSAPP BOOKING
    // =====================================

    if (bookingForm) {

        bookingForm.addEventListener("submit", (event) => {

            event.preventDefault();

            // Form values
            const customerName =
                document.getElementById("customer-name")?.value.trim();

            const customerPhone =
                document.getElementById("customer-phone")?.value.trim();

            const customerService =
                document.getElementById("customer-service")?.value;

            const selectedDate =
                document.getElementById("appointment-date")?.value;

            const selectedTime =
                document.getElementById("appointment-time")?.value;

            const customerMessage =
                document.getElementById("customer-message")?.value.trim();


            // Required fields validation
            if (
                !customerName ||
                !customerPhone ||
                !customerService ||
                !selectedDate ||
                !selectedTime
            ) {

                alert("Please fill in all required fields.");
                return;

            }


            // Phone number validation
            const phonePattern = /^[0-9+\-\s()]{7,20}$/;

            if (!phonePattern.test(customerPhone)) {

                alert("Please enter a valid phone number.");
                return;

            }


            // Date validation
            if (selectedDate < todayDate) {

                alert("Please select today or a future date.");
                return;

            }


            // Booking message
            const whatsappNumber = "971585865070";

            const whatsappMessage = `
Hello Hollywood Ladies Salon!

I would like to request an appointment.

Name: ${customerName}
Phone: ${customerPhone}
Service: ${customerService}
Date: ${selectedDate}
Time: ${selectedTime}

Additional Message: ${customerMessage || "No additional message"}

Thank you!
            `;


            // WhatsApp URL
            const whatsappURL =
                `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;


            // Open WhatsApp
            window.open(whatsappURL, "_blank");

        });

    }


    // =====================================
    // 5. AUTOMATIC FOOTER YEAR
    // =====================================

    const footerYear = document.querySelector(".footer-bottom p");

    if (footerYear) {

        footerYear.innerHTML = footerYear.innerHTML.replace(
            /2026|2027/,
            new Date().getFullYear()
        );

    }


    // =====================================
    // 6. CONSOLE MESSAGE
    // =====================================

    console.log("Hollywood Ladies Salon website loaded successfully!");

});
