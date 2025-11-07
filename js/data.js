// Demo data for Colorado Square Dance Clubs
const clubsData = [
    {
        id: 1,
        name: "Denver Square Dance Club",
        city: "Denver",
        zipCode: "80203",
        area: "central",
        coordinates: [39.7392, -104.9903],
        description: "Welcome to Denver's premier square dance club! We meet every Friday evening and welcome dancers of all skill levels.",
        phone: "(303) 555-0101",
        email: "info@denversquaredance.org",
        website: "www.denversquaredance.org",
        level: "mainstream",
        events: [
            {
                id: 101,
                name: "Friday Night Dance",
                date: "2024-01-12",
                time: "7:00 PM - 10:00 PM",
                type: "mainstream",
                description: "Join us for our weekly mainstream dance with caller John Smith. All dancers welcome!",
                price: "$8 per person"
            },
            {
                id: 102,
                name: "Beginner Workshop",
                date: "2024-01-15",
                time: "6:00 PM - 8:00 PM",
                type: "beginner",
                description: "New to square dancing? This workshop is perfect for you! Learn the basics in a fun, friendly environment.",
                price: "Free"
            },
            {
                id: 103,
                name: "Valentine's Dance Social",
                date: "2024-02-14",
                time: "7:00 PM - 11:00 PM",
                type: "mainstream",
                description: "Special Valentine's themed dance with live music and refreshments.",
                price: "$12 per person"
            }
        ]
    },
    {
        id: 2,
        name: "Colorado Springs Rounders",
        city: "Colorado Springs",
        zipCode: "80903",
        area: "southern",
        coordinates: [38.8339, -104.8214],
        description: "Colorado Springs' friendliest round and square dance club. Dancing every Tuesday and Thursday.",
        phone: "(719) 555-0202",
        email: "rounders@cospringsdance.org",
        website: "www.cospringsdance.org",
        level: "plus",
        events: [
            {
                id: 201,
                name: "Tuesday Plus Dance",
                date: "2024-01-16",
                time: "7:30 PM - 9:30 PM",
                type: "plus",
                description: "Plus level dancing with caller Mary Johnson. Refreshments provided.",
                price: "$7 per person"
            },
            {
                id: 202,
                name: "Round Dance Workshop",
                date: "2024-01-20",
                time: "6:00 PM - 9:00 PM",
                type: "beginner",
                description: "Learn round dancing basics. No partner required!",
                price: "$5 per person"
            }
        ]
    },
    {
        id: 3,
        name: "Boulder Footloose Dancers",
        city: "Boulder",
        zipCode: "80302",
        area: "northern",
        coordinates: [40.0150, -105.2705],
        description: "Boulder's vibrant square dance community. We emphasize fun, friendship, and fantastic dancing!",
        phone: "(303) 555-0303",
        email: "footloose@boulderdance.org",
        website: "www.boulderfootloose.org",
        level: "mainstream",
        events: [
            {
                id: 301,
                name: "Saturday Night Dance",
                date: "2024-01-13",
                time: "7:00 PM - 10:00 PM",
                type: "mainstream",
                description: "Join us for a fun evening of mainstream square dancing in beautiful Boulder.",
                price: "$10 per person"
            },
            {
                id: 302,
                name: "New Dancer Class",
                date: "2024-01-17",
                time: "6:30 PM - 8:30 PM",
                type: "beginner",
                description: "First class is free! Come learn square dancing in a welcoming environment.",
                price: "Free for first class"
            },
            {
                id: 303,
                name: "Advanced Workshop",
                date: "2024-01-25",
                time: "7:00 PM - 9:00 PM",
                type: "advanced",
                description: "Advanced level workshop focusing on complex choreography.",
                price: "$12 per person"
            }
        ]
    },
    {
        id: 4,
        name: "Fort Collins Twirlers",
        city: "Fort Collins",
        zipCode: "80524",
        area: "northern",
        coordinates: [40.5853, -105.0844],
        description: "Fort Collins' longest-running square dance club since 1965. Join us for traditional and modern square dancing.",
        phone: "(970) 555-0404",
        email: "twirlers@fortcollinsdance.org",
        website: "www.fctwirlers.org",
        level: "mainstream",
        events: [
            {
                id: 401,
                name: "Wednesday Night Dance",
                date: "2024-01-17",
                time: "7:00 PM - 9:30 PM",
                type: "mainstream",
                description: "Weekly mainstream dance with visiting caller Bob Wilson.",
                price: "$8 per person"
            },
            {
                id: 402,
                name: "Family Dance Night",
                date: "2024-01-20",
                time: "6:00 PM - 8:00 PM",
                type: "beginner",
                description: "Bring the whole family! Kid-friendly dancing and snacks.",
                price: "$5 per family"
            }
        ]
    },
    {
        id: 5,
        name: "Pueblo Promenaders",
        city: "Pueblo",
        zipCode: "81003",
        area: "southern",
        coordinates: [38.2544, -104.6091],
        description: "Southern Colorado's premier square dance club. We dance every Monday evening with occasional weekend specials.",
        phone: "(719) 555-0505",
        email: "promenaders@pueblodance.org",
        website: "www.pueblopromenaders.org",
        level: "mainstream",
        events: [
            {
                id: 501,
                name: "Monday Mainstream",
                date: "2024-01-15",
                time: "7:00 PM - 9:00 PM",
                type: "mainstream",
                description: "Regular Monday night mainstream dance. Visitors welcome!",
                price: "$6 per person"
            }
        ]
    },
    {
        id: 6,
        name: "Grand Junction Swingers",
        city: "Grand Junction",
        zipCode: "81501",
        area: "western",
        coordinates: [39.0639, -108.5506],
        description: "Western Colorado's friendliest square dance club. Dancing on the Western Slope since 1972.",
        phone: "(970) 555-0606",
        email: "swingers@gjdance.org",
        website: "www.gjswingers.org",
        level: "plus",
        events: [
            {
                id: 601,
                name: "Thursday Plus Night",
                date: "2024-01-18",
                time: "7:30 PM - 9:30 PM",
                type: "plus",
                description: "Plus level dancing in Grand Junction. Air-conditioned hall.",
                price: "$7 per person"
            },
            {
                id: 602,
                name: "Western Slope Festival",
                date: "2024-02-03",
                time: "1:00 PM - 10:00 PM",
                type: "mainstream",
                description: "All-day dance festival featuring multiple callers from across Colorado!",
                price: "$15 per person"
            }
        ]
    },
    {
        id: 7,
        name: "Aspen Mountain Dancers",
        city: "Aspen",
        zipCode: "81611",
        area: "western",
        coordinates: [39.1911, -106.8175],
        description: "High-altitude dancing in the heart of the Rockies. Our club combines square dancing with mountain hospitality.",
        phone: "(970) 555-0707",
        email: "mountain@aspendance.org",
        website: "www.aspenmountaindancers.org",
        level: "mainstream",
        events: [
            {
                id: 701,
                name: "Friday Mountain Dance",
                date: "2024-01-19",
                time: "7:00 PM - 9:30 PM",
                type: "mainstream",
                description: "Dance at 8,000 feet! Spectacular mountain views and great dancing.",
                price: "$10 per person"
            }
        ]
    },
    {
        id: 8,
        name: "Durango Desert Dancers",
        city: "Durango",
        zipCode: "81301",
        area: "southern",
        coordinates: [37.2753, -107.8801],
        description: "Southwest Colorado's square dance community. We celebrate traditional dancing with a southwestern flair.",
        phone: "(970) 555-0808",
        email: "desert@durangodance.org",
        website: "www.durangodesertdancers.org",
        level: "mainstream",
        events: [
            {
                id: 801,
                name: "Saturday Southwestern Dance",
                date: "2024-01-20",
                time: "7:00 PM - 10:00 PM",
                type: "mainstream",
                description: "Mainstream dancing with a southwestern theme. Potluck at 6:00 PM.",
                price: "$8 per person"
            }
        ]
    },
    {
        id: 9,
        name: "Loveland Hearts & Flowers Club",
        city: "Loveland",
        zipCode: "80538",
        area: "northern",
        coordinates: [40.3977, -105.0749],
        description: "Loveland's sweetheart square dance club. Family-friendly dancing in the Valentine capital of Colorado.",
        phone: "(970) 555-0909",
        email: "hearts@lovelanddance.org",
        website: "www.lovelandhearts.org",
        level: "beginner",
        events: [
            {
                id: 901,
                name: "Beginner-Friendly Dance",
                date: "2024-01-18",
                time: "6:30 PM - 9:00 PM",
                type: "beginner",
                description: "Perfect for new dancers! Teaching tips provided throughout the evening.",
                price: "$6 per person"
            },
            {
                id: 902,
                name: "Valentine Sweetheart Ball",
                date: "2024-02-10",
                time: "6:00 PM - 10:00 PM",
                type: "mainstream",
                description: "Special Valentine's celebration with dinner and dancing!",
                price: "$20 per couple"
            }
        ]
    },
    {
        id: 10,
        name: "Aurora Circle Promenaders",
        city: "Aurora",
        zipCode: "80012",
        area: "central",
        coordinates: [39.7294, -104.8319],
        description: "Metro Denver's east side square dance club. Modern facility with great sound system and friendly dancers.",
        phone: "(303) 555-1010",
        email: "circle@auroradance.org",
        website: "www.auroracircle.org",
        level: "mainstream",
        events: [
            {
                id: 1001,
                name: "Thursday Night Dance",
                date: "2024-01-18",
                time: "7:00 PM - 9:30 PM",
                type: "mainstream",
                description: "Regular Thursday mainstream dance. Climate-controlled facility.",
                price: "$7 per person"
            }
        ]
    }
];

// Calculate total events
const totalEvents = clubsData.reduce((sum, club) => sum + club.events.length, 0);
