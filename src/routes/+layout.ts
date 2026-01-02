import type { LayoutLoad } from './$types';

export const load: LayoutLoad = () => {
    return {
        // Music Data (Shared across Home & Blog)
        currentTrack: {
            audioSrc: "/godzilla-rises.mp3",
            albumCover: "/eels-cover.jpg",
            artist: "Being Dead",
            trackTitle: "Godzilla Rises"
        },

        // Profile Data
        profile: {
            name: "Kirabo Payne",
            title: "Creative Developer & Designer",
            status: "Available for Projects",
            capabilities: [
                "Frontend Architecture", "Motion Design", "Creative Coding",
                "UI/UX Engineering", "WebGL / Three.js"
            ]
        },

        // Map Data (Moved here so it's accessible to the Blog route)
        travelLogs: {
            visitedLocations: [
                { id: "DEU", name: "Germany", image: "/photos/munich.jpg" },
                { id: "FRA", name: "France", image: "/photos/paris.jpg" },
                { id: "CAN", name: "Canada", image: "/photos/toronto.jpg" },
                { id: "JPN", name: "Japan", image: "/photos/tokyo.jpg" },
                { id: "NY", name: "New York", image: "/photos/nyc.jpg" },
                { id: "CA", name: "California", image: "/photos/sf.jpg" },
                { id: "TX", name: "Texas", image: "/photos/austin.jpg" },
                { id: "PA", name: "Pennsylvania", image: "/photos/philidelphia.jpg" },
                { id: "MA", name: "Massachusetts", image: "/photos/boston.jpg" },
                { id: "CT", name: "Connecticut", image: "/photos/hartford.jpg" },
                { id: "VT", name: "Vermont", image: "/photos/burlington.jpg" },
                { id: "WV", name: "West Virginia", image: "/photos/wv.jpg" },
                { id: "VA", name: "Virginia", image: "/photos/richmond.jpg" },
                { id: "NJ", name: "New Jersey", image: "/photos/jersey.jpg" },
                { id: "MD", name: "Maryland", image: "/photos/baltimore.jpg" },
                { id: "DE", name: "Delaware", image: "/photos/wilmington.jpg" },
                { id: "KY", name: "Kentucky", image: "/photos/louisville.jpg" },
                { id: "TN", name: "Tennessee", image: "/photos/nashville.jpg" },
                { id: "OH", name: "Ohio", image: "/photos/cleveland.jpg" },
                { id: "NC", name: "North Carolina", image: "/photos/raleigh.jpg" },
                { id: "SC", name: "South Carolina", image: "/photos/charleston.jpg" },
                { id: "GA", name: "Georgia", image: "/photos/atlanta.jpg" }
            ],
            activeCodes: ["NYC", "CDG", "MUC", "TKY", "SFO"],
            visitedCodes: ["NYC", "CDG", "MUC", "TKY", "SFO", "BER", "YYZ"]
        },

        // Navigation Links
        navigation: [
            { label: 'PROJECTS', color: '#00ffcc', url: '/projects' },
            { label: 'WORK', color: '#ff00ff', url: '/work' },
            { label: 'ABOUT', color: '#ffcc00', url: '/about' },
            { label: 'CONTACT', color: '#ff3366', url: '/contact' },
            { label: 'BLOG', color: '#3366ff', url: '/blog' },
            { label: 'RESUME', color: '#66ff33', url: '/resume' }
        ]
    };
};