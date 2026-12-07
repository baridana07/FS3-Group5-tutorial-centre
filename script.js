function toggleMenu() {
    document.getElementById("navMenu").classList.toggle("show");
}

// Automatically update the footer year
document.querySelectorAll("#year").forEach(function(element) {
    element.textContent = new Date().getFullYear();
});

// Student registration form
const form = document.getElementById("registrationForm");

if (form) {
    form.addEventListener("submit", function(event) {
        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const subjects = document.querySelectorAll(
            'input[name="subject"]:checked'
        );

        const message = document.getElementById("formMessage");

        if (name === "") {
            message.textContent = "Please enter your full name.";
            return;
        }

        if (subjects.length === 0) {
            message.textContent = "Please select at least one subject.";
            return;
        }

        const selectedSubjects = Array.from(subjects)
            .map(subject => subject.value)
            .join(", ");

        message.textContent =
            "Registration details received successfully! Selected subjects: "
            + selectedSubjects;

        form.reset();
    });

}