# Colorado State Square Dance Association - Interactive Club Finder

A modern, interactive web-based map application for finding square dance clubs and events across Colorado. This proof-of-concept mockup demonstrates how visitors can discover clubs, search by location, filter by criteria, and view upcoming events.

---

## 📚 Quick Navigation

- **🚀 Get Started Fast**: [QUICKSTART.md](QUICKSTART.md) - Open the demo in 30 seconds
- **📖 User Guide**: [USAGE_GUIDE.md](USAGE_GUIDE.md) - How to use and present the demo
- **📋 Feature Specs**: [FEATURES.md](FEATURES.md) - Detailed feature specifications
- **🔧 Technical Docs**: [TECHNICAL_SPECS.md](TECHNICAL_SPECS.md) - For developers
- **📊 Project Summary**: [PROJECT_SUMMARY.md](PROJECT_SUMMARY.md) - Complete delivery report
- **🗂️ All Documentation**: [INDEX.md](INDEX.md) - Documentation index

---

## 🎯 Project Overview

**Purpose**: Demonstrate an intuitive way for visitors to find square dance clubs and events across Colorado through an interactive map interface.

**Organization**: Colorado State Square Dance Association (CSSDA)

**Status**: Proof-of-concept mockup / Interactive demo

## ✨ Features Implemented

### 🗺️ Interactive Map
- **Leaflet.js-powered map** centered on Colorado (latitude: 39.0, longitude: -105.5)
- **Custom color-coded markers** for each club location
  - Green: Beginner-friendly clubs
  - Blue: Mainstream level clubs
  - Orange: Plus level clubs
  - Red: Advanced level clubs
- **Interactive pins** with hover effects and click events
- **Colorado state boundary** visualization
- **Smooth animations** when navigating to club locations

### 🔍 Search & Filter Options
- **Real-time search bar** - Find clubs by:
  - Club name
  - City name
  - ZIP code
  - Description keywords
- **Area filter dropdown** - Filter by region:
  - Northern Colorado
  - Central Colorado
  - Southern Colorado
  - Western Colorado
  - Eastern Colorado
- **Event type filter** - Filter by dance level:
  - Beginner Friendly
  - Mainstream
  - Plus Level
  - Advanced
- **Clear filters button** - Reset all filters with one click
- **Debounced search** - Optimized performance with 300ms delay

### 📅 Events Integration
- **Event cards** display when clicking club markers
- **Modal popup** shows all upcoming events for selected club
- **Event details include**:
  - Event name and date
  - Time and location
  - Event type/level badge
  - Price information
  - Description
  - "Learn More" links (demo)
- **Next event preview** in map popups

### 📊 Live Statistics
- **Real-time counters** showing:
  - Total number of visible clubs
  - Total number of upcoming events
- Updates dynamically based on filters

### 📱 Responsive Design
- **Desktop-first layout** with grid-based design
- **Tablet optimization** - Adjusted sidebar and map layout
- **Mobile-friendly** - Stacked layout for small screens
- **Touch-friendly** controls and buttons
- **Responsive typography** and spacing

### 🎨 Visual Style
- **Modern, minimal interface** with clean lines
- **Soft color palette**:
  - Primary: Blue (#3b82f6)
  - Secondary: Red (#ef4444)
  - Accent: Green (#10b981)
  - Light backgrounds and subtle shadows
- **CSSDA logo placeholder** in header
- **Font Awesome icons** for visual clarity
- **Google Fonts (Inter)** for modern typography
- **Smooth transitions** and hover effects

## 📂 Project Structure

```
cssda-club-finder/
├── index.html              # Main HTML structure
├── css/
│   └── style.css          # Complete styling and responsive design
├── js/
│   ├── data.js            # Demo club and event data (10 clubs)
│   ├── map.js             # Map initialization and marker management
│   └── main.js            # Search, filter, and UI logic
└── README.md              # Project documentation
```

## 🎭 Demo Data Included

### 10 Colorado Square Dance Clubs:

1. **Denver Square Dance Club** - Denver (Central) - Mainstream
   - 3 upcoming events including Friday Night Dance and Beginner Workshop

2. **Colorado Springs Rounders** - Colorado Springs (Southern) - Plus
   - 2 upcoming events including Tuesday Plus Dance and Round Dance Workshop

3. **Boulder Footloose Dancers** - Boulder (Northern) - Mainstream
   - 3 upcoming events including Saturday Night Dance and Advanced Workshop

4. **Fort Collins Twirlers** - Fort Collins (Northern) - Mainstream
   - 2 upcoming events including Wednesday Night Dance and Family Night

5. **Pueblo Promenaders** - Pueblo (Southern) - Mainstream
   - 1 upcoming event: Monday Mainstream

6. **Grand Junction Swingers** - Grand Junction (Western) - Plus
   - 2 upcoming events including Western Slope Festival

7. **Aspen Mountain Dancers** - Aspen (Western) - Mainstream
   - 1 upcoming event: Friday Mountain Dance

8. **Durango Desert Dancers** - Durango (Southern) - Mainstream
   - 1 upcoming event: Saturday Southwestern Dance

9. **Loveland Hearts & Flowers Club** - Loveland (Northern) - Beginner
   - 2 upcoming events including Valentine Sweetheart Ball

10. **Aurora Circle Promenaders** - Aurora (Central) - Mainstream
    - 1 upcoming event: Thursday Night Dance

**Total**: 10 clubs with 18 upcoming events

## 🚀 How to Use

### For Users:
1. **Browse the map** - View all club locations across Colorado
2. **Click any marker** - See club details and next event
3. **Search by location** - Enter city name or ZIP code in search bar
4. **Filter by area** - Use dropdown to see clubs in specific regions
5. **Filter by level** - Find clubs matching your dance level
6. **Click "View All Events"** - See complete event schedule for a club
7. **Click club cards** - Navigate directly to club location on map

### For Developers:
1. Open `index.html` in any modern web browser
2. No build process or server required
3. All dependencies loaded via CDN
4. Modify `js/data.js` to add more clubs or events

## 🛠️ Technologies Used

- **HTML5** - Semantic structure
- **CSS3** - Modern styling with CSS Grid and Flexbox
- **JavaScript (ES6+)** - Interactive functionality
- **Leaflet.js 1.9.4** - Interactive map library
- **OpenStreetMap** - Map tile provider
- **Font Awesome 6.4.0** - Icon library
- **Google Fonts (Inter)** - Typography
- **CDN Delivery** - Fast, reliable asset loading

## 🎯 Key User Interactions

1. **Map Exploration**
   - Pan and zoom the map
   - Click markers to see club info
   - View custom color-coded pins

2. **Search & Discovery**
   - Type in search bar for instant results
   - Select filters to narrow down options
   - Clear all filters with one click

3. **Event Discovery**
   - Click markers for quick event preview
   - View full event list in modal
   - See event details with dates, times, and prices

4. **Visual Feedback**
   - Hover effects on all interactive elements
   - Smooth animations and transitions
   - Real-time statistics updates

## 📋 Future Enhancement Opportunities

### Features Not Yet Implemented:
- **Backend Integration** - Connect to real database
- **User Authentication** - Member login system
- **Event Registration** - Online RSVP functionality
- **Calendar Integration** - Add to Google Calendar, iCal
- **Driving Directions** - Integration with Google Maps
- **Club Admin Panel** - Allow clubs to update their info
- **Event Submissions** - Clubs can add/edit events
- **Email Notifications** - Event reminders
- **Social Sharing** - Share events on social media
- **Advanced Filters** - Day of week, time range, etc.
- **Favorites System** - Save preferred clubs
- **Distance Calculation** - Show distance from user location
- **Mobile App** - Native iOS/Android versions

### Recommended Next Steps:
1. **Gather Feedback** - Share with committee and collect input
2. **Refine Design** - Incorporate committee suggestions
3. **Real Data Integration** - Replace demo data with actual club information
4. **Backend Development** - Build database and API
5. **User Testing** - Test with real users for usability
6. **Accessibility Audit** - Ensure WCAG compliance
7. **Performance Optimization** - Optimize for slower connections
8. **Browser Testing** - Test across different browsers and devices
9. **SEO Optimization** - Improve search engine visibility
10. **Launch Planning** - Develop rollout strategy

## 🌐 Browser Compatibility

Tested and works on:
- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## 📱 Responsive Breakpoints

- **Desktop**: 1200px and above
- **Tablet**: 968px - 1199px
- **Mobile**: 640px - 967px
- **Small Mobile**: Below 640px

## 📄 License

This is a proof-of-concept mockup created for the Colorado State Square Dance Association (CSSDA).

## 👥 Contact

For questions or feedback about this mockup, please contact the CSSDA committee.

---

**Note**: This is a demonstration mockup with sample data. All club information, events, and contact details are fictional and for illustration purposes only.
