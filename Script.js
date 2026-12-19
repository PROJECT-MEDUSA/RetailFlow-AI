
async function extractDetails() {

    const message = document
        .getElementById("message")
        .value.trim();

    const button = document
        .getElementById("extractBtn");

    if (!message) {

        alert("Please enter a customer message.");

        return;
    }

    button.disabled = true;

    button.textContent = "Processing...";

    try {

        const response = await fetch("/extract", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                message: message
            })

        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error);
        }

        document.getElementById("product").value =
            data.product;

        document.getElementById("colour").value =
            data.colour;

        document.getElementById("size").value =
            data.size;

        document.getElementById("quantity").value =
            data.quantity;

        document.getElementById("location").value =
            data.location;

        document.getElementById("reply").value =
            data.reply;

        document.getElementById("mode").textContent =
            data.mode;

        document.getElementById("result")
            .classList.remove("hidden");

    } catch (error) {

        alert(error.message || "Something went wrong.");

    } finally {

        button.disabled = false;

        button.textContent = "Extract Order Details";

    }

}


async function saveOrder() {

    const feedback = document
        .getElementById("feedback");

    const data = {

        message: document
            .getElementById("message").value,

        product: document
            .getElementById("product").value,

        colour: document
            .getElementById("colour").value,

        size: document
            .getElementById("size").value,

        quantity: document
            .getElementById("quantity").value,

        location: document
            .getElementById("location").value,

        reply: document
            .getElementById("reply").value

    };

    try {

        const response = await fetch("/save", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(data)

        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.error);
        }

        feedback.textContent =
            "Order saved successfully!";

        feedback.style.color = "green";

        setTimeout(() => {
            location.reload();
        }, 700);

    } catch (error) {

        feedback.textContent =
            error.message || "Could not save order.";

        feedback.style.color = "red";

    }

}


async function updateStatus(id, status) {

    try {

        const response = await fetch(
            `/status/${id}`,
            {

                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    status: status
                })

            }
        );

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.error);
        }

    } catch (error) {

        alert(error.message);

    }

}
