// Map initialization and management
let map;
let markers = [];
let markerClusterGroup;

// Initialize the map
function initMap() {
    // Create map centered on Colorado
    map = L.map('map').setView([39.0, -105.5], 7);

    // Add tile layer (OpenStreetMap)
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors',
        maxZoom: 18,
        minZoom: 6
    }).addTo(map);

    // Add Colorado state bounds (approximate)
    const coloradoBounds = [
        [37.0, -109.05], // Southwest corner
        [41.0, -109.05], // Northwest corner
        [41.0, -102.05], // Northeast corner
        [37.0, -102.05]  // Southeast corner
    ];

    // Draw Colorado boundary
    L.polygon(coloradoBounds, {
        color: '#2563eb',
        weight: 2,
        fillOpacity: 0.05,
        dashArray: '5, 10'
    }).addTo(map);

    // Initialize markers
    addClubMarkers(clubsData);
}

// Custom marker icon
function createCustomIcon(level) {
    const colors = {
        'beginner': '#10b981',
        'mainstream': '#3b82f6',
        'plus': '#f59e0b',
        'advanced': '#ef4444'
    };

    const color = colors[level] || '#3b82f6';

    return L.divIcon({
        className: 'custom-marker',
        html: `
            <div style="
                background-color: ${color};
                width: 30px;
                height: 30px;
                border-radius: 50% 50% 50% 0;
                transform: rotate(-45deg);
                border: 3px solid white;
                box-shadow: 0 3px 6px rgba(0,0,0,0.3);
            ">
                <div style="
                    color: white;
                    font-size: 14px;
                    transform: rotate(45deg);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    height: 100%;
                    font-weight: bold;
                ">
                    <i class="fas fa-music"></i>
                </div>
            </div>
        `,
        iconSize: [30, 30],
        iconAnchor: [15, 30],
        popupAnchor: [0, -30]
    });
}

// Add markers for all clubs
function addClubMarkers(clubs) {
    // Clear existing markers
    markers.forEach(marker => marker.remove());
    markers = [];

    clubs.forEach(club => {
        const marker = L.marker(club.coordinates, {
            icon: createCustomIcon(club.level)
        }).addTo(map);

        // Create popup content
        const popupContent = createPopupContent(club);
        marker.bindPopup(popupContent, {
            maxWidth: 350,
            className: 'custom-popup'
        });

        // Store club data with marker
        marker.clubData = club;

        // Add click event to show events in modal
        marker.on('click', () => {
            showClubEvents(club);
        });

        markers.push(marker);
    });
}

// Create popup content for a club
function createPopupContent(club) {
    const eventCount = club.events.length;
    const nextEvent = club.events[0];

    return `
        <div class="popup-content">
            <h3><i class="fas fa-music"></i> ${club.name}</h3>
            <div class="popup-details">
                <p><i class="fas fa-map-marker-alt"></i> ${club.city}, CO ${club.zipCode}</p>
                <p><i class="fas fa-star"></i> Level: ${club.level.charAt(0).toUpperCase() + club.level.slice(1)}</p>
                <p class="popup-description">${club.description}</p>
            </div>
            <div class="popup-contact">
                <p><i class="fas fa-phone"></i> ${club.phone}</p>
                <p><i class="fas fa-envelope"></i> ${club.email}</p>
                <p><i class="fas fa-globe"></i> ${club.website}</p>
            </div>
            <div class="popup-events">
                <p><strong><i class="fas fa-calendar-alt"></i> ${eventCount} Upcoming Event${eventCount !== 1 ? 's' : ''}</strong></p>
                ${nextEvent ? `
                    <div class="next-event">
                        <p class="event-name">${nextEvent.name}</p>
                        <p class="event-date">${formatDate(nextEvent.date)} at ${nextEvent.time}</p>
                    </div>
                ` : ''}
            </div>
            <button class="view-events-btn" onclick="showClubEvents(clubsData.find(c => c.id === ${club.id}))">
                View All Events <i class="fas fa-arrow-right"></i>
            </button>
        </div>
    `;
}

// Show club events in modal
function showClubEvents(club) {
    const modal = document.getElementById('eventModal');
    const modalBody = document.getElementById('modalBody');

    let eventsHtml = `
        <div class="modal-header">
            <h2><i class="fas fa-music"></i> ${club.name}</h2>
            <p class="modal-location"><i class="fas fa-map-marker-alt"></i> ${club.city}, Colorado</p>
        </div>
        <div class="modal-club-info">
            <p>${club.description}</p>
            <div class="contact-row">
                <span><i class="fas fa-phone"></i> ${club.phone}</span>
                <span><i class="fas fa-envelope"></i> ${club.email}</span>
            </div>
        </div>
        <div class="modal-events">
            <h3><i class="fas fa-calendar-alt"></i> Upcoming Events (${club.events.length})</h3>
            <div class="events-grid">
    `;

    club.events.forEach(event => {
        eventsHtml += `
            <div class="event-card">
                <div class="event-header">
                    <h4>${event.name}</h4>
                    <span class="event-badge ${event.type}">${event.type}</span>
                </div>
                <div class="event-details">
                    <p><i class="fas fa-calendar"></i> ${formatDate(event.date)}</p>
                    <p><i class="fas fa-clock"></i> ${event.time}</p>
                    <p><i class="fas fa-dollar-sign"></i> ${event.price}</p>
                </div>
                <p class="event-description">${event.description}</p>
                <button class="learn-more-btn">Learn More <i class="fas fa-external-link-alt"></i></button>
            </div>
        `;
    });

    eventsHtml += `
            </div>
        </div>
    `;

    modalBody.innerHTML = eventsHtml;
    modal.style.display = 'block';
}

// Format date for display
function formatDate(dateString) {
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', options);
}

// Fly to a specific club on the map
function flyToClub(club) {
    map.flyTo(club.coordinates, 12, {
        duration: 1.5
    });

    // Find and open the marker popup
    const marker = markers.find(m => m.clubData.id === club.id);
    if (marker) {
        setTimeout(() => {
            marker.openPopup();
        }, 1500);
    }
}

// Fit map to show all visible markers
function fitMapToMarkers() {
    if (markers.length === 0) return;

    const group = L.featureGroup(markers);
    map.fitBounds(group.getBounds().pad(0.1));
}
