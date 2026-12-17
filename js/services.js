const servicesData = [
    { id: 1, serviceName: "Výměna oleje", serviceDescribe: "Olej a olejový filtr", serviceDuration: 45, servicePrice: 1490 },
    { id: 2, serviceName: "Diagnostika vozidla", serviceDescribe: "Kontrola řídících jednotek", serviceDuration: 30, servicePrice: 890 },
    { id: 3, serviceName: "Přezutí pneumatik", serviceDescribe: "Kompletní sada 4 kol", serviceDuration: 45, servicePrice: 1190 },
    { id: 4, serviceName: "Kontrola brzd", serviceDescribe: "Kontrola brzdového systému", serviceDuration: 30, servicePrice: 690 },
];

let selectedServices = [];

const servicesContainer = document.getElementById("services-container");
const selectedServiceInfo = document.getElementById("service-info-paragraph");

const updateSummary = () => {
    serviceItems.innerHTML = "";

    if (selectedServices.length === 0) {
        serviceError.textContent = "Zatím nebyla vybrána žádná služba";
        serviceItems.textContent = "Zatím nebyla vybrána žádná služba"
        serviceDuration.textContent = 0;
        serviceDurationModal.textContent = 0;
        orderPrice.textContent = 0;
        orderPriceModal.textContent = 0;
        return;
    }

    serviceError.textContent = "";
    selectedServiceInfo.textContent = "";

    selectedServices.forEach((item) => {
        const div = document.createElement("div")
        const p = document.createElement("p");
        const price = document.createElement("p")

        div.classList.add("selected-service-items")
        p.textContent = item.serviceName;
        price.textContent = item.servicePrice;

        serviceItems.appendChild(div);
        div.appendChild(p)
        div.appendChild(price)
    });

    const totalDuration = selectedServices.reduce((sum, item) => {
        return sum + Number(item.serviceDuration);
    }, 0);

    const totalCost = selectedServices.reduce((sum, item) => {
        return sum + Number(item.servicePrice);
    }, 0);

    serviceDuration.textContent = totalDuration;
    serviceDurationModal.textContent = totalDuration;
    orderPrice.textContent = totalCost;
    orderPriceModal.textContent = totalCost;
};

const renderServices = () => {
    servicesContainer.innerHTML = "";
    updateSummary();

    servicesData.forEach((service) => {
        const serviceDiv = document.createElement("div");
        serviceDiv.classList.add("one-service-card");

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        serviceDiv.appendChild(checkbox);
        
        serviceDiv.addEventListener("click", () => {
            const isSelected = serviceDiv.classList.toggle("is-selected-service");
            checkbox.checked = isSelected;

            if (isSelected) {
                selectedServices.push(service);
            } else {
                selectedServices = selectedServices.filter((name) => name.serviceName !== service.serviceName);
            }

            updateSummary();
            if (typeof renderTimeSlots === "function") {
                renderTimeSlots();
            }
        });

        const serviceName = document.createElement("p");
        serviceName.textContent = `${service.serviceName}`;

        const serviceDescribe = document.createElement("p");
        serviceDescribe.textContent = `${service.serviceDescribe} ${service.serviceDuration} min`;

        const servicePrice = document.createElement("p");
        servicePrice.textContent = `${service.servicePrice} Kč`;

        const serviceDivDescribe = document.createElement("div");
        serviceDivDescribe.classList.add("action-card-button-container");

        servicesContainer.appendChild(serviceDiv);
        serviceDiv.appendChild(serviceDivDescribe);
        serviceDivDescribe.appendChild(serviceName);
        serviceDivDescribe.appendChild(serviceDescribe);
        serviceDiv.appendChild(servicePrice);
    });
};

renderServices();