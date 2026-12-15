let isValid = true;

carManufacturerForm.addEventListener("change", () => {
    if (carManufacturerForm.value === "Vyberte ze seznamu"){
        isValid = false
        carManufacturerError.textContent = "Vyberte prosím ze seznamu"
    }
})

carModelForm.addEventListener("change", () => {
    if (carModelForm.value.trim().length === 0 || carModelForm.value.length > 50) {
        isValid = false
        carModelError.textContent = "Prosím vepište model vašeho vozu 1 - 50 znaků"
    } else {
        isValid = true
        carModelError.textContent = ""
    }
})

registerPlateForm.addEventListener("change", () => {
    if (registerPlateForm.value.trim().length !== 8) {
        isValid = false
        registerPlateError.textContent = "Prosím vepište vaší SPZ max 8 znaků"
    } else {
        isValid = true
        registerPlateError.textContent = ""
    }
})

customerNameForm.addEventListener("change", () => {
    if (customerNameForm.value.trim().length <= 2 || customerNameForm.value.trim().length >= 100) {
        isValid = false
        nameError.textContent = "Prosím vepište vaše jméno a příjmení"
    } else {
        isValid = true
        nameError.textContent = ""
    }
})

customerEmailForm.addEventListener("change", () => {
    if (customerEmailForm.value.trim().length < 1) {
        isValid = false
        emailError.textContent = "Prosím vepište váš email"
    } else if (!customerEmailForm.value.includes("@")) {
        isValid = false
        emailError.textContent = "Email musí obsahovat @"
    } else {
        isValid = true
        emailError.textContent = ""
    }
})
