// Main application logic
let filteredClubs = [...clubsData];

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    // Initialize map
    initMap();

    // Initialize club list
    updateClubList(clubsData);

    // Update stats
    updateStats(clubsData);

    // Setup event listeners
    setupEventListeners();
});

// Setup all event listeners
function setupEventListeners() {
    // Search input
    const searchInput = document.getElementById('searchInput');
    const searchBtn = document.getElementById('searchBtn');

    searchInput.addEventListener('input', debounce(handleSearch, 300));
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            handleSearch();
        }
    });
    searchBtn.addEventListener('click', handleSearch);

    // Filter dropdowns
    document.getElementById('areaFilter').addEventListener('change', handleFilter);
    document.getElementById('eventTypeFilter').addEventListener('change', handleFilter);

    // Clear filters button
    document.getElementById('clearFilters').addEventListener('click', clearFilters);

    // Modal close
    const modal = document.getElementById('eventModal');
    const closeBtn = document.querySelector('.close-modal');

    closeBtn.addEventListener('click', () => {
        modal.style.display = 'none';
    });

    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });
}

// Handle search functionality
function handleSearch() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase().trim();
    
    if (searchTerm === '') {
        handleFilter();
        return;
    }

    const areaFilter = document.getElementById('areaFilter').value;
    const eventTypeFilter = document.getElementById('eventTypeFilter').value;

    filteredClubs = clubsData.filter(club => {
        // Search in name, city, and zip code
        const matchesSearch = 
            club.name.toLowerCase().includes(searchTerm) ||
            club.city.toLowerCase().includes(searchTerm) ||
            club.zipCode.includes(searchTerm) ||
            club.description.toLowerCase().includes(searchTerm);

        // Apply area filter
        const matchesArea = areaFilter === 'all' || club.area === areaFilter;

        // Apply event type filter
        const matchesEventType = eventTypeFilter === 'all' || 
            club.level === eventTypeFilter ||
            club.events.some(event => event.type === eventTypeFilter);

        return matchesSearch && matchesArea && matchesEventType;
    });

    updateDisplay(filteredClubs);
}

// Handle filter changes
function handleFilter() {
    const areaFilter = document.getElementById('areaFilter').value;
    const eventTypeFilter = document.getElementById('eventTypeFilter').value;
    const searchTerm = document.getElementById('searchInput').value.toLowerCase().trim();

    filteredClubs = clubsData.filter(club => {
        // Apply search
        const matchesSearch = searchTerm === '' ||
            club.name.toLowerCase().includes(searchTerm) ||
            club.city.toLowerCase().includes(searchTerm) ||
            club.zipCode.includes(searchTerm) ||
            club.description.toLowerCase().includes(searchTerm);

        // Apply area filter
        const matchesArea = areaFilter === 'all' || club.area === areaFilter;

        // Apply event type filter
        const matchesEventType = eventTypeFilter === 'all' || 
            club.level === eventTypeFilter ||
            club.events.some(event => event.type === eventTypeFilter);

        return matchesSearch && matchesArea && matchesEventType;
    });

    updateDisplay(filteredClubs);
}

// Clear all filters
function clearFilters() {
    document.getElementById('searchInput').value = '';
    document.getElementById('areaFilter').value = 'all';
    document.getElementById('eventTypeFilter').value = 'all';
    
    filteredClubs = [...clubsData];
    updateDisplay(clubsData);
}

// Update the display (map and list)
function updateDisplay(clubs) {
    updateClubList(clubs);
    addClubMarkers(clubs);
    updateStats(clubs);

    if (clubs.length > 0) {
        fitMapToMarkers();
    }
}

// Update the club list in sidebar
function updateClubList(clubs) {
    const clubCards = document.getElementById('clubCards');

    if (clubs.length === 0) {
        clubCards.innerHTML = `
            <div class="no-results">
                <i class="fas fa-search"></i>
                <p>No clubs found matching your criteria.</p>
                <p class="no-results-hint">Try adjusting your search or filters.</p>
            </div>
        `;
        return;
    }

    clubCards.innerHTML = clubs.map(club => `
        <div class="club-card" onclick="flyToClub(clubsData.find(c => c.id === ${club.id}))">
            <div class="club-card-header">
                <h4>${club.name}</h4>
                <span class="club-level ${club.level}">${club.level}</span>
            </div>
            <div class="club-card-body">
                <p class="club-location">
                    <i class="fas fa-map-marker-alt"></i> 
                    ${club.city}, CO ${club.zipCode}
                </p>
                <p class="club-area">
                    <i class="fas fa-compass"></i> 
                    ${formatArea(club.area)}
                </p>
                <p class="club-events-count">
                    <i class="fas fa-calendar-alt"></i> 
                    ${club.events.length} upcoming event${club.events.length !== 1 ? 's' : ''}
                </p>
            </div>
            <div class="club-card-footer">
                <button class="view-map-btn">
                    <i class="fas fa-map-marked-alt"></i> View on Map
                </button>
            </div>
        </div>
    `).join('');
}

// Update statistics bar
function updateStats(clubs) {
    const totalClubs = clubs.length;
    const totalEvents = clubs.reduce((sum, club) => sum + club.events.length, 0);

    document.getElementById('clubCount').textContent = totalClubs;
    document.getElementById('eventCount').textContent = totalEvents;
}

// Format area name
function formatArea(area) {
    const areaNames = {
        'northern': 'Northern Colorado',
        'central': 'Central Colorado',
        'southern': 'Southern Colorado',
        'western': 'Western Colorado',
        'eastern': 'Eastern Colorado'
    };
    return areaNames[area] || area;
}

// Debounce function for search input
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Make showClubEvents globally accessible for onclick handlers
window.showClubEvents = showClubEvents;
window.flyToClub = flyToClub;
