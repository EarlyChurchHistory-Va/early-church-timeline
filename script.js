
const timelineContainer =
    document.getElementById("timelineEvents");

fetch("./events.json")
    .then(function(response) {
        if (!response.ok) {
            throw new Error("Could not load events.json");
        }

        return response.json();
    })
    .then(function(events) {
        events.forEach(function(event, index) {
            const eventCard = document.createElement("article");

            eventCard.className = "event-card";

            eventCard.innerHTML = `
                <button class="event-button" type="button"
                    aria-expanded="false">
                    <span class="event-date">${event.date}</span>
                    <span class="event-title">${event.title}</span>
                    <span class="event-toggle">+</span>
                </button>

                <div class="event-details" hidden>
                    <p>${event.description}</p>

                    <h4>Primary historical source</h4>
                    <p>${event.source}</p>

                    ${
                        event.sourceLinks && event.sourceLinks.length > 0
                            ? `
                                <ul class="source-links">
                                    ${event.sourceLinks.map(link => `
                                        <li>
                                            <a href="${link.url}"
                                               target="_blank"
                                               rel="noopener noreferrer">
                                                ${link.title}
                                            </a>
                                        </li>
                                    `).join("")}
                                </ul>
                            `
                            : ""
                    }

                    <h4>Historical significance</h4>
                    <p>${event.significance}</p>

                    <h4>Categories</h4>
                    <p>${event.categories.join(" · ")}</p>
                </div>
            `;

            const button = eventCard.querySelector(".event-button");
            const details = eventCard.querySelector(".event-details");
            const toggle = eventCard.querySelector(".event-toggle");

            button.addEventListener("click", function() {
                const isExpanded =
                    button.getAttribute("aria-expanded") === "true";

                button.setAttribute("aria-expanded", String(!isExpanded));
                details.hidden = isExpanded;
                toggle.textContent = isExpanded ? "+" : "−";
            });

            timelineContainer.appendChild(eventCard);
        });
    })
    .catch(function(error) {
        console.error("Timeline loading error:", error);

        timelineContainer.innerHTML =
            "<p>Sorry, the timeline could not be loaded. Please try again later.</p>";
    });
