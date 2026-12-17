const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const plateRegex = /^(?=(?:[A-Z0-9]* ){0,1}[A-Z0-9]*$)[A-Z0-9 ]{5,9}$/;
const phoneRegex = /^(\+420\s?)?(\d{3}\s?\d{3}\s?\d{3}|\d{10})$/;

const today = new Date();
const todayString = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;

serviceDateForm.min = todayString;

registerPlateForm.addEventListener("input", () => {
    registerPlateForm.value = registerPlateForm.value.toUpperCase();
});

const validateDate = () => {
    const reservationDate = serviceDateForm.value;

    if (reservationDate === "") {
        dateError.textContent = "Vyberte prosím datum rezervace";
        serviceDateSummary.textContent = "nevybrán";
        return false;
    }

    if (!selectedTimeSlot) {
        timeError.textContent = "Vyberte prosím čas návštěvy";
        isValid = false;
    } else {
        timeError.textContent = "";
    }

    if (reservationDate < todayString) {
        dateError.textContent = "Nelze vybrat datum v minulosti";
        serviceDateSummary.textContent = "nevybrán";
        return false;
    }

    const selectedDay = new Date(reservationDate).getDay();
    if (selectedDay === 0 || selectedDay === 6) {
        dateError.textContent = "O víkendu máme zavřeno, vyberte prosím pracovní den";
        serviceDateSummary.textContent = "nevybrán";
        return false;
    }

    dateError.textContent = "";
    const [year, month, day] = reservationDate.split("-");
    const formattedDate = `${Number(day)}. ${Number(month)}. ${year}`;
    serviceDateSummary.textContent = formattedDate;
    orderDateModal.textContent = formattedDate;
    return true;
};

serviceDateForm.addEventListener("change", validateDate);

const validateForm = () => {
    const manufacturer = carManufacturerForm.value.trim();
    const carModel = carModelForm.value.trim();
    const registerPlate = registerPlateForm.value.trim().toUpperCase();
    const customerNameValue = customerNameForm.value.trim();
    const customerEmail = customerEmailForm.value.trim();
    const customerPhone = customerPhoneForm.value.trim();
    const noteText = noteForService.value.trim(); 
    const reservationDate = serviceDateForm.value;

    let isValid = true;

     if (selectedServices.length === 0) {
        serviceError.textContent = "Zatím nebyla vybrána žádná služba";
        isValid = false;
    } else {
        serviceError.textContent = "";
    }

    if (!validateDate()) {
        isValid = false;
    }

    if (manufacturer === "" || manufacturer === "Vyberte ze seznamu") {
        carManufacturerForm.classList.add("is-invalid")
        carManufacturerError.textContent = "Vyberte prosím značku svého vozu";
        isValid = false;
    } else {
        carManufacturerForm.classList.remove("is-invalid")
        carManufacturerError.textContent = "";
        vehicleInfoManufacturer.textContent = manufacturer;
    }

    if (carModel.length === 0 || carModel.length > 50) {
        carModelForm.classList.add("is-invalid")
        carModelError.textContent = "Prosím vyplňte model vašeho vozu 1 - 50 znaků";
        isValid = false;
    } else {
        carModelForm.classList.remove("is-invalid")
        carModelError.textContent = "";
        vehicleInfoModel.textContent = carModel;
    }

    if (!plateRegex.test(registerPlate)) {
        registerPlateForm.classList.add("is-invalid")
        registerPlateError.textContent = "Zadejte platnou SPZ (5–8 znaků, pouze velká písmena a číslice bez mezer)";
        isValid = false;
    } else {
        registerPlateForm.classList.remove("is-invalid")
        registerPlateError.textContent = "";
        vehicleRegister.textContent = registerPlate;
    }

    if (customerName.length < 2 || customerName.length > 100) {
        customerNameForm.classList.add("is-invalid")
        nameError.textContent = "Prosím vyplňte své jméno a příjmení";
        isValid = false;
    } else {
        customerNameForm.classList.remove("is-invalid")
        nameError.textContent = "";
        customerName.textContent = customerNameValue;
    }

    if (customerEmail.length < 2) {
        customerEmailForm.classList.add("is-invalid")
        emailError.textContent = "Prosím vyplňte svůj e-mail";
        isValid = false;
    } else if (!emailRegex.test(customerEmail)) {
        customerEmailForm.classList.add("is-invalid")
        emailError.textContent = "Zadejte platný e-mail (musí obsahovat @)";
        isValid = false;
    } else {
        customerEmailForm.classList.remove("is-invalid")
        emailError.textContent = "";
    }

    const cleanPhone = customerPhone.replace(/\s+/g, "");
    if (!phoneRegex.test(customerPhone) || cleanPhone.length < 9) {
        customerPhoneForm.classList.add("is-invalid")
        phoneError.textContent = "Zadejte platné telefonní číslo (pouze číslice, min. 9 znaků)";
        isValid = false;
    } else {
        customerPhoneForm.classList.remove("is-invalid")
        phoneError.textContent = "";
    }

    if (noteText.length > 500) {
        noteForService.classList.add("is-invalid")
        noteError.textContent = "Poznámka nesmí překročit 500 znaků.";
        isValid = false;
    } else {
        noteForService.classList.remove("is-invalid")
        noteError.textContent = "";
    }

    if (!gdprButton.checked) {
        gdprError.textContent = "Prosím potvrďte seznámení se se souhlasem GDPR";
        isValid = false;
    } else {
        gdprError.textContent = "";
    }

    return isValid;
};

orderConfirm.addEventListener("click", (e) => {
    e.preventDefault();
    
    if (validateForm()) {
        reservationNumber.textContent = generateReservationNumber();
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