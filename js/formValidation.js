let isValid = false;

carManufacturerForm.addEventListener("change", () => {
    if (carManufacturerForm.value === "Vyberte ze seznamu"){
        isValid = false
        carManufacturerError.textContent = "Vyberte prosím ze seznamu zančku svého vozu"
    } else {
        isValid = true
        carManufacturerError.textContent = ""
        vehicleInfoManufacturer.textContent = `${carManufacturerForm.value}`
    }
})

carModelForm.addEventListener("change", () => {
    if (carModelForm.value.trim().length === 0 || carModelForm.value.length > 50) {
        isValid = false
        carModelError.textContent = "Prosím vyplňte model vašeho vozu 1 - 50 znaků"
    } else {
        isValid = true
        carModelError.textContent = ""
        vehicleInfoModel.textContent = `${carModelForm.value}`
    }
})

registerPlateForm.addEventListener("change", () => {
    if (registerPlateForm.value.trim().length === 0 && registerPlateForm.value.trim().length <= 8 ) {
        isValid = false
        registerPlateError.textContent = "Prosím vyplňte vaší SPZ max 8 znaků"
    } else {
        isValid = true
        registerPlateError.textContent = ""
        vehicleRegister.textContent = `${registerPlateForm.value.toUpperCase()}`
    }
})

customerNameForm.addEventListener("blur", () => {
    if (customerNameForm.value.trim().length <= 2 || customerNameForm.value.trim().length >= 100) {
        isValid = false
        nameError.textContent = "Prosím vyplňte své jméno a příjmení"
    } else {
        isValid = true
        nameError.textContent = ""
        customerName.textContent = `${customerNameForm.value}`
    }
})

customerEmailForm.addEventListener("change", () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (customerEmailForm.value.trim().length < 1) {
        isValid = false
        emailError.textContent = "Prosím vyplňtě svůj email"
    } else if (!emailRegex.test(customerEmailForm.value)) {
        isValid = false
        emailError.textContent = "Email musí obsahovat @"
    } else {
        isValid = true
        emailError.textContent = ""
    }
})

customerPhoneForm.addEventListener("change", () => {
    if (customerPhoneForm.value.trim().length < 9 || customerPhoneForm.value.trim().length > 16) {
        isValid = false
        phoneError.textContent = "Prosím vyplňtě váš telefon"
    } else  {
        isValid = true
        phoneError.textContent = ""
    }
})

noteForService.addEventListener("change", () => {
    console.log(noteForService.value.trim().length)
    if(noteForService.value.trim().length > 500) {
        isValid = false;
        noteError.textContent = "Byl překročen maximální limit délky poznámky 500"
    } else  {
        isValid = true
        noteError.textContent = ""
    }
})

gdprButton.addEventListener("click", () => {
    const isChecked = gdprButton.dataset.status === "checked";
    gdprButton.dataset.status = isChecked ? "unchecked" : "checked";
});


gdprButton.addEventListener("change", () => {
    if(gdprButton.dataset.status === "unchecked") {
        isValid = false;
        gdprError.textContent = "Prosím potvrďte seznámení se se souhlasem GDPR"
    } else {
        isValid = true
        gdprError.textContent = ""
    }
})

orderConfirm.addEventListener("click", () => {
    if(isValid) {
        modalWindow.showModal()
        sumbitButtonError.textContent = ""
    } else
        sumbitButtonError.textContent = "Vyplňte prosím všechna poviná pole"
})

createNewReservation.addEventListener("click", () => {
    location.reload()
})
