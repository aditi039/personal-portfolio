const menuBtn = document.getElementById("menuBtn");
const navbar = document.getElementById("navbar");

if (menuBtn) {

    menuBtn.addEventListener("click", () => {

        navbar.classList.toggle("show");

        if (navbar.classList.contains("show")) {
            menuBtn.innerHTML = "✕";
        } else {
            menuBtn.innerHTML = "☰";
        }

    });

}


const navLinks = document.querySelectorAll(".navbar a");

navLinks.forEach(link => {

    link.addEventListener("click", () => {

        navbar.classList.remove("show");

        if (menuBtn) {
            menuBtn.innerHTML = "☰";
        }

    });

});


const year = document.getElementById("year");

if (year) {
    year.textContent = new Date().getFullYear();
}


const typingText = document.getElementById("typing-text");

if (typingText) {

    const words = [
        "Web Developer",
        "Frontend Developer",
        "UI/UX Enthusiast",
        "Creative Coder"
    ];

    let wordIndex = 0;
    let charIndex = 0;

    let deleting = false;


    function typeEffect() {

        const currentWord = words[wordIndex];

        if (!deleting) {

            typingText.textContent =
                currentWord.substring(0, charIndex + 1);

            charIndex++;

            if (charIndex === currentWord.length) {

                deleting = true;

                setTimeout(typeEffect, 1500);

                return;
            }

        } else {

            typingText.textContent =
                currentWord.substring(0, charIndex - 1);

            charIndex--;

            if (charIndex === 0) {

                deleting = false;

                wordIndex++;

                if (wordIndex === words.length) {
                    wordIndex = 0;
                }

            }

        }

        setTimeout(
            typeEffect,
            deleting ? 60 : 100
        );

    }


    typeEffect();

}


const skillBars =
    document.querySelectorAll(".skill-progress");


if (skillBars.length > 0) {

    const observer =
        new IntersectionObserver(
            entries => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        const width =
                            entry.target.dataset.width;

                        entry.target.style.width = width;

                    }

                });

            },
            {
                threshold: 0.5
            }
        );


    skillBars.forEach(bar => {
        observer.observe(bar);
    });

}


const contactForm =
    document.getElementById("contactForm");

const formMessage =
    document.getElementById("form-message");


if (contactForm) {

    contactForm.addEventListener(
        "submit",
        function(event) {

            event.preventDefault();


            const name =
                document.getElementById("name").value.trim();

            const email =
                document.getElementById("email").value.trim();

            const subject =
                document.getElementById("subject").value.trim();

            const message =
                document.getElementById("message").value.trim();


            if (
                name === "" ||
                email === "" ||
                subject === "" ||
                message === ""
            ) {

                formMessage.textContent =
                    "Please fill in all the fields.";

                return;

            }


            formMessage.textContent =
                `Thank you, ${name}! Your message has been received.`;


            contactForm.reset();

        }
    );

}


const revealElements =
    document.querySelectorAll(
        ".service-card, .project-card, .achievement-card, .timeline-item"
    );


const revealObserver =
    new IntersectionObserver(
        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.style.opacity = "1";

                    entry.target.style.transform =
                        "translateY(0)";

                }

            });

        },
        {
            threshold: 0.1
        }
    );


revealElements.forEach(element => {

    element.style.opacity = "0";

    element.style.transform =
        "translateY(25px)";

    element.style.transition =
        "opacity 0.6s ease, transform 0.6s ease";

    revealObserver.observe(element);

});