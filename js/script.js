// === DOM Elements === //
const timeDuration = document.querySelectorAll(".time-duration")

const serviceItems = document.getElementById("services-summarize")

const timeSlotsContainer = document.querySelector(".avaiable-times-container")
const serviceDateSummary = document.getElementById("service-date-summary");

const reservationNumber = document.getElementById("reservation-number");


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
const sumbitButtonError = document.getElementById("submit-error")

/* Summarize Card */
const serviceDuration = document.getElementById("service-duration-time")
const orderDate = document.getElementById("service-date")
const orderTime = document.getElementById("service-date-time-summary")
const orderPrice = document.getElementById("order-suggested-price")
const orderConfirm = document.getElementById("confirmation-button")

let finallOrderPrice = 0
let finalDurationTime = 0

/*PopUp window */
const modalWindow = document.getElementById("popUp")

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

const generateReservationNumber = () => {
    const currentYear = new Date().getFullYear();
    const randomDigits = Math.floor(100 + Math.random() * 900); 
    return `AF-${currentYear}-${randomDigits}`;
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