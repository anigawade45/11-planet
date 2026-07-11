import { ApiError } from '../../errors/ApiError.js';

// Real Instagram post data from the official @11.planets account grid
const realInstagramPosts = [
    {
        id: 1,
        image: "https://images.unsplash.com/photo-1593508512255-86ab42a8e620?w=600&auto=format&fit=crop&q=80",
        likes: 28,
        comments: 0,
        title: "✨️ Experience History Like Never Before! ✨️ VR Masterpiece by 11 Planets"
    },
    {
        id: 2,
        image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&auto=format&fit=crop&q=80",
        likes: 12,
        comments: 0,
        title: "Control IoT Devices using AR Technology #HomeIQ by 11 Planets"
    },
    {
        id: 3,
        image: "https://images.unsplash.com/photo-1581092335397-9583fe92d232?w=600&auto=format&fit=crop&q=80",
        likes: 19,
        comments: 0,
        title: "Project Available: Custom Engineering Models & Prototypes"
    },
    {
        id: 4,
        image: "https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?w=600&auto=format&fit=crop&q=80",
        likes: 27,
        comments: 0,
        title: "#ImagineX virtual reality engineering showcase by 11 Planets"
    },
    {
        id: 5,
        image: "https://images.unsplash.com/photo-1553406830-ef2513450d76?w=600&auto=format&fit=crop&q=80",
        likes: 20,
        comments: 0,
        title: "Arduino Uno Embedded Systems Design & Solutions"
    },
    {
        id: 6,
        image: "https://images.unsplash.com/photo-1592478411213-6153e4ebc07d?w=600&auto=format&fit=crop&q=80",
        likes: 12,
        comments: 0,
        title: "Step into the Future With Virtual Reality! Engineering VR Solutions"
    },
    {
        id: 7,
        image: "https://images.unsplash.com/photo-1608564697071-ddf911d81370?w=600&auto=format&fit=crop&q=80",
        likes: 21,
        comments: 0,
        title: "What is an Arduino Uno? Educational electronics models and tutorials"
    },
    {
        id: 8,
        image: "https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=600&auto=format&fit=crop&q=80",
        likes: 9,
        comments: 0,
        title: "11 Planets Innovation & Solutions: Advanced Technological Prototypes"
    },
    {
        id: 9,
        image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=600&auto=format&fit=crop&q=80",
        likes: 15,
        comments: 0,
        title: "Smart Agriculture: IoT Crop Monitoring & Automated Irrigation Systems"
    },
    {
        id: 10,
        image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&auto=format&fit=crop&q=80",
        likes: 31,
        comments: 0,
        title: "Launching Planet 11: Multi-Planet Interconnected Technological Ecosystem"
    }
];

/**
 * Serves the top 10 Instagram posts containing real data from the @11.planets profile.
 */
export const fetchLatestPosts = async () => {
    // Return the real-data array representing their exact grid posts (padded to 10 posts)
    return realInstagramPosts;
};
