const servicesData = [
    { id: 1, serviceName: "Výměna oleje", serviceDescribe: "Olej a olejový filtr", serviceDuration: 45, servicePrice: 1490},
    { id: 2, serviceName: "Diagnostika vozidla", serviceDescribe: "Kontrola řídících jednotek", serviceDuration: 30, servicePrice: 890},
    { id: 3, serviceName: "Přezutí pneumatik", serviceDescribe: "Kompletní sada 4 kol", serviceDuration: 45, servicePrice: 1190},
    { id: 4, serviceName: "Kontrola brzd", serviceDescribe: "Kontrola brzdového systému", serviceDuration: 45, servicePrice: 690}
]

/* Selected services */
let selectedIds = []

const servicesContainer = document.getElementById("services-container")

const renderServices = ()=> {
    servicesContainer.innerHTML = ""

    servicesData.forEach( (service) => {
        const serviceDiv = document.createElement("div")
        serviceDiv.classList.add("one-service-card")

        const checkbox = document.createElement("input")
        checkbox.type = "checkbox"

        const serviceName = document.createElement("p")
        serviceName.textContent = `${service.serviceName}`

        const serviceDescribe = document.createElement("p")
        serviceDescribe.textContent =  `${service.serviceDescribe} ${service.serviceDuration} min`

         const servicePrice = document.createElement("p")
        servicePrice.textContent =  `${service.servicePrice} Kč`

        const serviceDivDescribe = document.createElement("div")
        serviceDivDescribe.classList.add("action-card-button-container")

        servicesContainer.appendChild(serviceDiv);
        serviceDiv.appendChild(checkbox)
        serviceDiv.appendChild(serviceDivDescribe)
        serviceDivDescribe.appendChild(serviceName)
        serviceDivDescribe.appendChild(serviceDescribe)
        serviceDiv.appendChild(servicePrice)
    })
}

renderServices()