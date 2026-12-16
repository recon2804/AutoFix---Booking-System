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

const getTotalDuration = () => {
    return selectedServices.reduce(
        (sum, service) => sum + service.serviceDuration,
        0
    );
};

const getTodayDateString = () => {
    const now = new Date();
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
};

const renderTimeSlots = () => {
    timeSlotsContainer.innerHTML = "";

    const totalDuration = getTotalDuration();
    const selectedDate = serviceDateForm.value;
    const isToday = selectedDate === getTodayDateString();

    const now = new Date();
    const currentMinutes = now.getHours() * 60 + now.getMinutes();

    serviceTimeSlots.forEach((slot) => {
        const timeSlotButton = document.createElement("button");
        timeSlotButton.type = "button";
        timeSlotButton.classList.add("time-slot-exact");
        timeSlotButton.dataset.id = slot.id;

        const slotStartMinutes = slot.value * 60;
        const endTime = slotStartMinutes + totalDuration;
        const isOccupied = slot.type === "disabled";
        const exceedsOpeningHours = endTime > 16 * 60;
        const isPastTime = isToday && slotStartMinutes <= currentMinutes;

        if (isOccupied) {
            timeSlotButton.disabled = true;
            timeSlotButton.classList.add("is-disabled-time");
        } else if (exceedsOpeningHours || isPastTime) {
            timeSlotButton.disabled = true;
            timeSlotButton.classList.add("is-disabled-time");
        } else {
            if (selectedTimeSlot && selectedTimeSlot.id === slot.id) {
                timeSlotButton.classList.add("is-selected-time");
            }
        }

        if (timeSlotButton.disabled && selectedTimeSlot && selectedTimeSlot.id === slot.id) {
            selectedTimeSlot = null;
            orderTime.textContent = "nevybrán";
            orderTimeModal.textContent = "nevybrán";
        }

        timeSlotButton.innerHTML = `
            <span class="slot-time">${slot.time}</span>
        `;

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

    orderTime.textContent = selectedTimeSlot.time;
    orderTimeModal.textContent = selectedTimeSlot.time;
});

serviceDateForm.addEventListener("change", () => {
    renderTimeSlots();
});

renderTimeSlots();
