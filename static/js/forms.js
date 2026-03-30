console.log("FORMS JS LOADED 🔥");

// ❌ DOMContentLoaded REMOVE
const detailedForm = document.getElementById('detailedForm');
const successModal = document.getElementById('successModal');

if (detailedForm) {
    detailedForm.addEventListener('submit', function(e) {
        e.preventDefault();

        let isValid = true;
        const requiredFields = detailedForm.querySelectorAll('[required]');

        requiredFields.forEach(field => {
            if (field.value.trim() === "") {
                isValid = false;
                field.style.borderColor = "#ef4444";
            } else {
                field.style.borderColor = "#374151";
            }
        });

        if (!isValid) {
            alert("Please fill all required fields!");
            return;
        }

        const formData = new FormData(detailedForm);

        fetch(detailedForm.action, {
            method: "POST",
            body: formData,
            headers: {
                "X-CSRFToken": document.querySelector('[name=csrfmiddlewaretoken]').value
            }
        })
        .then(res => res.json())
        .then(data => {
            console.log("SERVER RESPONSE:", data);

            if (data.success) {
                successModal.classList.add('active');
                detailedForm.reset();
            }
        })
        .catch(err => console.log(err));
    });
}

// modal close
function closeModal() {
    successModal.classList.remove('active');
}
<script src="{% static 'js/script.js' %}"></script>
