
const timelineContainer =
    document.getElementById("timelineEvents");

const TIMELINE_START = 33;
const TIMELINE_END = 500;
const PIXELS_PER_YEAR = 5;
const CARD_WIDTH = 210;
const TIMELINE_PADDING = 80;

// Determine the approximate year of an event.
// For date ranges, use the midpoint.

function getEventYear(dateText) {
    const matches = [...dateText.matchAll(/\b(\d{1,4})\b/g)];

    const years = matches.map(match => Number(match[1]));

    if (years.length === 0) {
        return TIMELINE_START;
    }

    const total = years.reduce(function(sum, year) {
        return sum + year;
    }, 0);

    return total / years.length;
}

// Calculate the horizontal position of an event.

function getTimelinePosition(year) {
    const adjustedYear = Math.max(
        TIMELINE_START,
        Math.min(TIMELINE_END, year)
    );

    return TIMELINE_PADDING +
        (adjustedYear - TIMELINE_START) * PIXELS_PER_YEAR;
}

// Assign cards to vertical lanes so nearby events
// do not occupy the same horizontal space.

function assignLanes(events) {
    const laneEnds = {
        above: [],
        below: []
    };

    return events.map(function(event, index) {
        const year = getEventYear(event.date);
        const position = getTimelinePosition(year);

        const leftEdge = position - CARD_WIDTH / 2;
        const rightEdge = position + CARD_WIDTH / 2;

        const preferredSide =
            index % 2 === 0 ? "above" : "below";

        const otherSide =
            preferredSide === "above" ? "below" : "above";

        function findAvailableLane(side) {
            const lanes = laneEnds[side];

            for (let i = 0; i < lanes.length; i++) {
                if (lanes[i] <= leftEdge) {
                    lanes[i] = rightEdge;
                    return i;
                }
            }

            lanes.push(rightEdge);
            return lanes.length - 1;
        }

        let side = preferredSide;
        let lane = findAvailableLane(side);

        // If the preferred side needs an additional lane,
        // check whether the opposite side has room.

        if (
            lane > 0 &&
            laneEnds[otherSide].some(end => end <= leftEdge)
        ) {
            side = otherSide;
            lane = findAvailableLane(side);
        }

        return {
            event: event,
            year: year,
            position: position,

            // Use manual settings when provided.
            // Otherwise, use the automatic settings.

            side: event.layout?.side || side,

            lane: event.layout?.lane ?? lane,

            horizontalOffset:
                event.layout?.horizontalOffset ?? 0
        };
    });
}

// Load the historical events.

fetch("./events.json")
    .then(function(response) {
        if (!response.ok) {
            throw new Error("Could not load events.json");
        }

        return response.json();
    })

    .then(function(events) {

        // Sort events chronologically.

        events.sort(function(a, b) {
            return getEventYear(a.date) -
                getEventYear(b.date);
        });

        // Calculate the total timeline width.

        const timelineWidth =
            (TIMELINE_END - TIMELINE_START) *
            PIXELS_PER_YEAR +
            TIMELINE_PADDING * 2;

        timelineContainer.style.width =
            timelineWidth + "px";

        timelineContainer.style.position = "relative";
timelineContainer.style.display = "block";

// Calculate positions and vertical lanes.

const positionedEvents = assignLanes(events);

// Calculate the vertical space needed above and below the timeline.

const verticalSpacing = 180;
const verticalPadding = 160;

const maxAboveLane = Math.max(
    0,
    ...positionedEvents
        .filter(item => item.side === "above")
        .map(item => item.lane)
);

const maxBelowLane = Math.max(
    0,
    ...positionedEvents
        .filter(item => item.side === "below")
        .map(item => item.lane)
);

// Position the timeline line based on the highest event card.

const timelineLineY =
    verticalPadding + (maxAboveLane * verticalSpacing) + 160;

// Calculate the total height needed.

const timelineHeight =
    timelineLineY + (maxBelowLane * verticalSpacing) + 200;

timelineContainer.style.height = timelineHeight + "px";

timelineContainer.style.setProperty(
    "--timeline-line-y",
    timelineLineY + "px"
);

        positionedEvents.forEach(function(item) {

            const event = item.event;

            const eventCard = document.createElement("article");

            eventCard.className = "event-card";

            eventCard.dataset.side = item.side;
            eventCard.dataset.lane = item.lane;

            eventCard.style.left =
                (item.position - 120) + "px";

            eventCard.style.setProperty(
                "--card-offset",
                item.horizontalOffset + "px"
            );  

            eventCard.style.top = timelineLineY + "px";

            eventCard.style.setProperty(
                "--lane",
                item.lane
            );

            eventCard.innerHTML = `
                <button class="event-button" type="button"
                    aria-expanded="false">
                    <span class="event-date">${event.date}</span>
                    <span class="event-title">${event.title}</span>
                    <span class="event-toggle">+</span>
                </button>

                <div class="event-details" hidden>

                    <button class="event-close" type="button"
                        aria-label="Close event details">×</button>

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

            const button =
                eventCard.querySelector(".event-button");

            const details =
                eventCard.querySelector(".event-details");

            const toggle =
                eventCard.querySelector(".event-toggle");
            
            const closeButton =
                eventCard.querySelector(".event-close");

            // Close this individual event.

closeButton.addEventListener("click", function() {

    details.hidden = true;

    button.setAttribute("aria-expanded", "false");

    toggle.textContent = "+";

    eventCard.classList.remove("is-expanded");

    eventCard.style.zIndex = "1";

});

// Open or close this individual event.

button.addEventListener("click", function() {

    const isExpanded =
        button.getAttribute("aria-expanded") === "true";

    button.setAttribute(
        "aria-expanded",
        String(!isExpanded)
    );

    details.hidden = isExpanded;

    toggle.textContent =
        isExpanded ? "+" : "−";

    if (!isExpanded) {

        eventCard.classList.add("is-expanded");

        eventCard.style.zIndex = "1000";

    } else {

        eventCard.classList.remove("is-expanded");

        eventCard.style.zIndex = "1";

    }

});

            timelineContainer.appendChild(eventCard);
        });
    })

    .catch(function(error) {
        console.error("Timeline loading error:", error);

        timelineContainer.innerHTML =
            "<p>Sorry, the timeline could not be loaded. Please try again later.</p>";
    });
