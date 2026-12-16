const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Dnešní datum ve formátu YYYY-MM-DD (použijeme pro omezení kalendáře i pro validaci)
const today = new Date();
const todayString = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;

// Zašedne minulé dny přímo v kalendáři při načtení stránky
serviceDateForm.min = todayString;

gdprButton.addEventListener("click", () => {
    const isChecked = gdprButton.dataset.status === "checked";
    gdprButton.dataset.status = isChecked ? "unchecked" : "checked";
});

const validateForm = () => {
    const manufacturer = carManufacturerForm.value.trim();
    const carModel = carModelForm.value.trim();
    const registerPlate = registerPlateForm.value.trim();
    const customerName = customerNameForm.value.trim();
    const customerEmail = customerEmailForm.value.trim();
    const customerPhone = customerPhoneForm.value.trim();
    const noteText = noteForService.value.trim(); 
    const reservationDate = serviceDateForm.value;
    const isChecked = gdprButton.dataset.status === "checked";

    let isValid = true;

    if (reservationDate === "") {
        dateError.textContent = "Vyberte prosím datum rezervace";
        isValid = false;
    } else if (reservationDate < todayString) {
        dateError.textContent = "Nelze vybrat datum v minulosti";
        isValid = false;
    } else {
        const selectedDay = new Date(reservationDate).getDay();
        if (selectedDay === 0 || selectedDay === 6) {
            dateError.textContent = "O víkendu máme zavřeno, vyberte prosím pracovní den";
            isValid = false;
        } else {
            dateError.textContent = "";
        }
    }

    if (manufacturer === "" || manufacturer === "Vyberte ze seznamu") {
        carManufacturerError.textContent = "Vyberte prosím značku svého vozu";
        isValid = false;
    } else {
        carManufacturerError.textContent = "";
        vehicleInfoManufacturer.textContent = manufacturer;
    }

    if (carModel.length === 0 || carModel.length > 50) {
        carModelError.textContent = "Prosím vyplňte model vašeho vozu 1 - 50 znaků";
        isValid = false;
    } else {
        carModelError.textContent = "";
        vehicleInfoModel.textContent = carModel;
    }

    if (registerPlate.length === 0 || registerPlate.length > 8) {
        registerPlateError.textContent = "Prosím vyplňte vaši SPZ (max 8 znaků)";
        isValid = false;
    } else {
        registerPlateError.textContent = "";
        vehicleRegister.textContent = registerPlate;
    }

    if (customerName.length < 2) {
        nameError.textContent = "Prosím vyplňte své jméno a příjmení";
        isValid = false;
    } else {
        nameError.textContent = "";
    }

    if (customerEmail.length < 2) {
        emailError.textContent = "Prosím vyplňte svůj e-mail";
        isValid = false;
    } else if (!emailRegex.test(customerEmail)) {
        emailError.textContent = "Zadejte platný e-mail (musí obsahovat @)";
        isValid = false;
    } else {
        emailError.textContent = "";
    }

    if (customerPhone.length < 9) {
        phoneError.textContent = "Prosím vyplňte váš telefon (min. 9 znaků)";
        isValid = false;
    } else {
        phoneError.textContent = "";
    }

    if (!isChecked) {
        gdprError.textContent = "Prosím potvrďte seznámení se se souhlasem GDPR";
        isValid = false;
    } else {
        gdprError.textContent = "";
    }

    if (reservationDate === "") {
        dateError.textContent = "Vyberte prosím datum rezervace";
        serviceDateSummary.textContent = "nevybrán";
        isValid = false;
    } else if (reservationDate < todayString) {
        dateError.textContent = "Nelze vybrat datum v minulosti";
        serviceDateSummary.textContent = "nevybrán";
        isValid = false;
    } else {
        const selectedDay = new Date(reservationDate).getDay();
        if (selectedDay === 0 || selectedDay === 6) {
            dateError.textContent = "O víkendu máme zavřeno, vyberte prosím pracovní den";
            serviceDateSummary.textContent = "nevybrán";
            isValid = false;
        } else {
            dateError.textContent = "";
            const [year, month, day] = reservationDate.split("-");
            serviceDateSummary.textContent = `${Number(day)}. ${Number(month)}. ${year}`;
        }
    }

    return isValid;
};

orderConfirm.addEventListener("click", (e) => {
    e.preventDefault();
    
    if (validateForm()) {
        modalWindow.showModal();
        sumbitButtonError.textContent = "";
    } else {
        sumbitButtonError.textContent = "Vyplňte prosím všechna povinná pole";
    }
});

createNewReservation.addEventListener("click", () => {
    location.reload();
});

serviceDateForm.addEventListener("change", () => {
    const val = serviceDateForm.value;
    if (val) {
    
        const [year, month, day] = val.split("-");
        serviceDateSummary.textContent = `${Number(day)}. ${Number(month)}. ${year}`;
        orderDateModal.textContent = `${Number(day)}. ${Number(month)}. ${year}`;
    } else {
        serviceDateSummary.textContent = "nevybrán";
    }
});