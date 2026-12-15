// === DOM Elements === //
const servicesSelectorAll = document.querySelectorAll(".action-card-buttons")
const serviceContainer = document.querySelector("#services-container")

const timeDuration = document.querySelectorAll(".time-duration")

const serviceItems = document.getElementById("service-summarize-items")
const serviceInfo = document.getElementById("service-info-paragraph")

const timeSlotsContainer = document.querySelector(".avaiable-times-container")

/* Form */
const carManufacturerForm = document.getElementById("manufacturer")
const carModelForm = document.getElementById("car-model-form")
const registerPlateForm = document.getElementById("car-register-plate")
const serviceDateForm = document.getElementById("service-date-form")
const selectedTimeExact = document.querySelectorAll(".time-slot-exact")
const customerNameForm = document.getElementById("customer-name-form")
const customerEmailForm = document.getElementById("customer-email-form")
const customerPhoneForm = document.getElementById("customer-tel-form")
const noteForService = document.getElementById("customer-note-form")
const gdprButton = document.getElementById("gdpr-form")

/* Summarize Card */
const serviceDuration = document.getElementById("service-duration-time")
const orderDate = document.getElementById("service-date")
const orderTime = document.getElementById("service-date-time")
const orderPrice = document.getElementById("order-suggested-price")
const orderConfirm = document.getElementById("confirmation-button")

let finallOrderPrice = 0
let finalDurationTime = 0

/*PopUp window */
const modalWindow = document.getElementById("popup-window-section")

const customerName = document.getElementById("customer-name")
const orderDateModal = document.getElementById("order-date-modal")
const orderTimeModal = document.getElementById("order-time-modal")
const vehicleInfoManufacturer = document.getElementById("car-manufacturer")
const vehicleInfoModel= document.getElementById("car-model")
const vehicleRegister = document.getElementById("register-plate")
const serviceDurationModal = document.getElementById("service-duration-modal")
const orderPriceModal = document.getElementById("order-price-modal")

const createNewReservation = document.getElementById("new-reservation")

/* Form Errors */
const serviceError = document.getElementById("service-error")
const carManufacturerError = document.getElementById("car-manufacturer-error")
const carModelError = document.getElementById("car-model-error")
const registerPlateError = document.getElementById("register-plate-error")
const dateError = document.getElementById("date-error")
const timeError = document.getElementById("time-error")
const nameError =  document.getElementById("name-error")
const emailError =  document.getElementById("email-error")
const phoneError =  document.getElementById("phone-error")
const noteError = document.getElementById("note-error")
const gdprError =  document.getElementById("gdpr-error")

gdprButton.addEventListener("click", () => {
    const isChecked = gdprButton.dataset.status === "checked";
    gdprButton.dataset.status = isChecked ? "unchecked" : "checked";
});

/* Service selector active service*/
servicesSelectorAll.forEach( (oneButton) =>{
    oneButton.addEventListener("click",(event) => {
        oneButton.classList.toggle("is-selected-service")

        const data = event.currentTarget.dataset

        if(oneButton.classList.contains("is-selected-service")) {
            serviceInfo.style.display = "none"
            const serviceItemParagraph = document.createElement("p")
            serviceItemParagraph.textContent = data.service

            serviceItemParagraph.dataset.serviceName = data.service;

            orderPrice.textContent = finallOrderPrice += Number(data.price)
            serviceDuration.textContent = finalDurationTime += Number(data.time)

            serviceItems.appendChild(serviceItemParagraph)

            return finalDurationTime
    } else {
        orderPrice.textContent = finallOrderPrice -= Number(data.price)
        serviceDuration.textContent = finalDurationTime -= Number(data.time)

        const removeServiceItems = serviceItems.querySelector(`p[data-service-name]`)
            if(removeServiceItems) {
                removeServiceItems.remove()
    }
}  
    })
    
})

/*Time selector active */
timeSlotsContainer.addEventListener("click",(e) => {
    const selectedSlot = e.target.closest(".time-slot-exact")

    const timeHandler = Number(selectedSlot.dataset.time.slice(0,2))
        console.log(timeHandler)

        if(timeHandler + (finalDurationTime / 60) >= 16) {
        console.log("nedostatek času pro servis, zvolte jiný čas, nebo odebrte služby")
        console.log(timeHandler + (finalDurationTime / 60))
       }

    if(!selectedSlot || selectedSlot.disabled) return

    const activeSlot = timeSlotsContainer.querySelector(".is-selected-time")
    if(activeSlot) {
        activeSlot.classList.remove("is-selected-time")
    }

    selectedSlot.classList.add("is-selected-time")
})



/*selectedTimeExact.forEach( (timeSlot) => {
    timeSlot.addEventListener("click", (event) => {
        const activeSlot = timeSlot.querySelector(".is-selected-time")
        if(activeSlot) {
            activeSlot.classList.remove((".is-selected-time"))
        }

        timeSlot.classList.add("is-selected-time")

        const timeHandler = Number(timeSlot.dataset.time.slice(0,2))
        console.log(timeHandler)


       if(timeHandler + (finalDurationTime / 60) >= 16) {
        console.log("nedostatek času pro servis, zvolte jiný čas, nebo odebrte služby")
        console.log(timeHandler + (finalDurationTime / 60))
       }

        const selectedTime = event.currentTarget.dataset
        orderTime.textContent = selectedTime.time

    })
})*/

/* Date select */
serviceDateForm.addEventListener("change", (event) => {
    orderDate.textContent = event.target.value
})


// === Modal Window === //

/* Modal window controling */
orderConfirm.addEventListener("click", () => {
    let isValid = true;
    const selectedService = serviceContainer.querySelectorAll(".is-selected-service")

    const toDay = new Date()
    const selectedDay = new Date(serviceDateForm.value)
    const day = selectedDay.getDay()

    if(selectedService.length === 0) {
        isValid = false;
        serviceError.textContent = "Vyberete alespoň jednu službu"
        return
    }

    if(carManufacturerForm.value === "Vyberte ze seznamu") {
        isValid = false;
        carManufacturerError.textContent = "Vyberete výrobce vašeho vozidla"
        return
    }

    const carModelTextLength = carModelForm.value.trim().length


    if(carModelTextLength === 0 || carModelTextLength > 51) {
        isValid = false;
        carModelError.textContent = "Nepovolený počet znaků 1-50"
        return
    }

    if(registerPlateForm.value.length === 0 || registerPlateForm.value.length < 7) {
        isValid = false;
        registerPlateError.textContent = "Nepovolený počet znaků 1-8"
        return
    }

    if (day === 0 || day === 6) {
        isValid = false;
        dateError.textContent = "Nelze vybrat víkenodvý den"
    }

    if (toDay > selectedDay) {
        isValid = false;
        dateError.textContent = "Vyberte prosím budoucí datum"
    }
        
    if(customerNameForm.value.length === 0) {
        isValid = false;
        nameError.textContent = "Zadejte vaše jméno"
    }

    if(customerEmailForm.value.length === 0) {
        isValid = false;
        emailError.textContent = "Zadejte váš email"
    } 

    if(!customerEmailForm.value.includes("@")) {
        isValid = false;
        emailError.textContent = "Email musí obsahovat @"
    }

    if(customerPhoneForm.value.trim().length < 9){
        isValid = false;
        phoneError.textContent = " Zadejte vaše telefonní číslo"
    } 

    if(noteForService.value.trim().length > 500) {
        isValid = false;
        noteError.textContent = "Byl překročen maximální limit délky poznámky 500"
    }

    if(gdprButton.dataset.status === "unchecked") {
        isValid = false;
        gdprError.textContent = "Prosím potvrďte seznámení se se souhlasem GDPR"
    }

    if (isValid) {
        modalWindow.style.display = "block"

        customerName.textContent = customerNameForm.textContent
        orderDateModal.textContent = orderDate.textContent
        orderTimeModal.textContent = orderTime.textContent
        orderPriceModal.textContent = `${orderPrice.textContent} Kč`
        vehicleInfoManufacturer.textContent = `${carManufacturerForm.value}`
        vehicleInfoModel.textContent = `${carModelForm.value}`
        vehicleRegister.textContent = `${registerPlateForm.value.toUpperCase()}`
        serviceDurationModal.textContent = `${finalDurationTime} min`
    }
})

createNewReservation.addEventListener("click", () => {
    location.reload()
})

