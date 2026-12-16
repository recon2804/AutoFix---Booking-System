const serviceTimeSlots = [
    { id: 1, time: "08:00", value: 8, type: "enabled" },
    { id: 2, time: "09:00", value: 9, type: "enabled" },
    { id: 3, time: "10:00", value: 10, type: "disabled" },
    { id: 4, time: "11:00", value: 11, type: "enabled" },
    { id: 5, time: "13:00", value: 13, type: "enabled" },
    { id: 6, time: "14:00", value: 14, type: "enabled" },
    { id: 7, time: "15:00", value: 15, type: "enabled" },
];

let selectedTimeSlot = null; 

const renderTimeSlots = () => {
    timeSlotsContainer.innerHTML = "";

    serviceTimeSlots.forEach((slot) => {
        const timeSlotButton = document.createElement("button");
        timeSlotButton.type = "button";
        timeSlotButton.textContent = slot.time;
        timeSlotButton.classList.add("time-slot-exact");
        
        timeSlotButton.dataset.id = slot.id;

        if (slot.type === "disabled") {
            timeSlotButton.disabled = true;
            timeSlotButton.classList.add("is-disabled-time"); 
        }

        timeSlotsContainer.appendChild(timeSlotButton);
    });
};

timeSlotsContainer.addEventListener("click", (e) => {
    const selectedButton = e.target.closest(".time-slot-exact");

    if (!selectedButton || selectedButton.disabled) return;

    const prevActive = timeSlotsContainer.querySelector(".is-selected-time");
    if (prevActive) {
        prevActive.classList.remove("is-selected-time");
    }

    selectedButton.classList.add("is-selected-time");

    const slotId = Number(selectedButton.dataset.id);
    selectedTimeSlot = serviceTimeSlots.find((slot) => slot.id === slotId);

    console.log(orderTime)
    orderTime.textContent = selectedTimeSlot.time;
    orderTimeModal.textContent = selectedTimeSlot.time
});

renderTimeSlots();