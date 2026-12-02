import type { BlogPost } from "./blogs"

export type BlogPostTranslation = Omit<BlogPost, "slug" | "image" | "featured">

// Los artículos se agregan aquí únicamente cuando su traducción editorial está
// revisada. Así la versión inglesa nunca presenta contenido español ni una
// traducción automática a los buscadores o a los visitantes.
export const englishBlogTranslations: Partial<Record<string, BlogPostTranslation>> = {
    "tour-manglares-tumbes": {
        title: "Tumbes mangrove tour: routes, duration and how to book",
        excerpt:
            "Compare the boat routes through the Tumbes mangroves from Puerto Pizarro: how long each one takes, which stops it includes, departure times and how to book.",
        category: "Tours",
        location: "Puerto Pizarro, Tumbes",
        readTime: "6 min read",
        date: "02 Dec 2026",
        author: "Avis Tours team",
        highlights: [
            "Departures every day from 8:00 am to 5:30 pm",
            "Routes of 1 to 3 hours from the Puerto Pizarro pier",
            "Book on WhatsApp and confirm the time based on the tide",
        ],
        body: [
            {
                type: "paragraph",
                text: "Tumbes mangrove tours leave by boat from the Puerto Pizarro tourist pier, about 20 minutes from the city. There are short 1-hour routes to see birds and channels, and trips of up to 3 hours that add islands, the crocodile breeding centre and the mouth of the sea. Here we compare each route so you can choose based on your time.",
            },
            { type: "heading", text: "Mangrove tour at a glance" },
            {
                type: "list",
                items: [
                    "Departure point: Puerto Pizarro tourist pier.",
                    "From Tumbes city: about 20 minutes by shared minibus (colectivo, S/ 5 per person).",
                    "From Tumbes airport: about 10 minutes by taxi (S/ 15 to S/ 20).",
                    "Departures every day, from 8:00 am to 5:30 pm.",
                    "Duration: 1 to 3 hours depending on the route.",
                    "Groups of up to 10 people per boat.",
                    "Entry to the crocodile breeding centre (S/ 3.50 per person) is paid separately.",
                ],
            },
            { type: "heading", text: "Mangrove routes and how long each one takes" },
            {
                type: "paragraph",
                text: "Every route cruises through the Puerto Pizarro mangrove channels. What changes is how many stops it adds and, therefore, how long it takes.",
            },
            {
                type: "list",
                items: [
                    "Birds & Mangroves (1 hour): mangrove channels and a stop to watch birds at Bird Island.",
                    "Mangroves & Crocodiles (1 hour): mangrove channels and a visit to the crocodile breeding centre.",
                    "Love Island, Bird Island & Mangroves (1 to 2 hours): adds a landing on Love Island to the bird route.",
                    "Love Island, Mangroves & Crocodiles (2 hours): mangroves, the breeding centre and a landing on Love Island.",
                    "Complete Puerto Pizarro Tour (2 to 3 hours): Love Island, Bird Island, mangroves, the breeding centre and the mouth of the sea.",
                ],
            },
            { type: "link", href: "/packages", text: "See every route with prices and details" },
            {
                type: "image",
                src: "/images-optimized/galeria/completo_galeria5.webp",
                alt: "Mangrove roots on an island in Puerto Pizarro at low tide, Tumbes",
                caption: "At low tide you can see the mangrove roots and the sandy banks.",
            },
            { type: "heading", text: "Which route should you choose?" },
            {
                type: "list",
                items: [
                    "Short on time or into birds: Birds & Mangroves.",
                    "Travelling with children or keen to see crocodiles: Mangroves & Crocodiles.",
                    "Want to get off the boat and walk on an island: any route with Love Island.",
                    "First time in Puerto Pizarro and want to see it all in one trip: Complete Puerto Pizarro Tour.",
                ],
            },
            { type: "link", href: "/promociones/pajaros-y-manglares", text: "See the short Birds & Mangroves route" },
            { type: "link", href: "/promociones/puerto-pizarro-completo", text: "See the complete Puerto Pizarro tour" },
            { type: "heading", text: "Departure times and the tide" },
            {
                type: "paragraph",
                text: "We head out every day between 8:00 am and 5:30 pm. Within those hours, the best time depends on the tide: it changes the water level in the channels and how the islands and banks look. When you book, we recommend a time based on that day’s tide.",
            },
            { type: "link", href: "/blog/mareas-en-puerto-pizarro", text: "Check today’s tide in Puerto Pizarro" },
            { type: "heading", text: "How to book your tour" },
            {
                type: "list",
                items: [
                    "Message us on WhatsApp with the date, the number of people and the route you like.",
                    "We confirm the departure time based on the tide and that day’s availability.",
                    "Arrive at the Puerto Pizarro tourist pier at the agreed time.",
                ],
            },
            {
                type: "paragraph",
                text: "Each route is priced per group: the more people in the boat, the less each person pays. On each tour page you can choose the number of travellers and see the amount per person before you message us.",
            },
            { type: "heading", text: "What to bring and what is not included" },
            {
                type: "paragraph",
                text: "Bring sunscreen, a cap, water and a bag to protect your phone. If your route includes the breeding centre, set aside S/ 3.50 per person for the entry fee, which is not included in the tour.",
            },
            { type: "link", href: "/blog/que-llevar-a-un-tour-por-los-manglares-de-puerto-pizarro", text: "Full list of what to bring on the tour" },
            { type: "link", href: "/blog/como-llegar-a-puerto-pizarro-desde-tumbes", text: "How to get to Puerto Pizarro from Tumbes or the airport" },
        ],
    },
    "isla-del-amor-tumbes": {
        title: "Isla del Amor in Tumbes: location and how to get there",
        updatedAt: "2026-12-02",
        excerpt:
            "Visit Isla del Amor from Puerto Pizarro: how to get there by boat, what to do, how to arrange your return and which tour to choose.",
        category: "Islands",
        location: "Puerto Pizarro, Tumbes",
        readTime: "4 min read",
        date: "5 Oct 2026",
        author: "Avis Tours team",
        highlights: [
            "Access is by boat from Puerto Pizarro",
            "Visit the island on its own or combine it with birds and mangroves",
            "Arrange departure and return times before boarding",
        ],
        body: [
            {
                type: "paragraph",
                text: "Isla del Amor, or Love Island, is in the Puerto Pizarro bay area in Tumbes, northern Peru. You reach it by boat from Puerto Pizarro. Visit it as your main destination or include it in a trip through the mangroves and Bird Island.",
            },
            { type: "heading", text: "Quick facts for visiting Isla del Amor" },
            {
                type: "list",
                items: [
                    "You reach it by boat from the Puerto Pizarro tourist pier.",
                    "Puerto Pizarro is about 20 minutes from Tumbes city (colectivo: S/ 5 per person).",
                    "From Tumbes airport it is about 10 minutes by taxi (S/ 15 to S/ 20).",
                    "Boat departures are coordinated around the tide on the day.",
                ],
            },
            { type: "heading", text: "How do you get to Isla del Amor?" },
            {
                type: "list",
                items: [
                    "Travel to Puerto Pizarro (about 20 minutes from Tumbes) and confirm the meeting point with your operator.",
                    "Tell the operator how many people are travelling and whether you want to visit only the island or make several stops.",
                    "Agree on the departure time, time on the island and return to the pier.",
                    "Wear a life jacket when boarding. Departures are coordinated around the tide and conditions on the day.",
                ],
            },
            {
                type: "image",
                src: "/images-optimized/galeria/solo_isla_galeria9.webp",
                alt: "Tour en lancha por los manglares de Puerto Pizarro durante marea alta",
                caption:
                    "Tide times change every day, so we always recommend confirming them before booking your tour.",
            },
            {
                type: "link",
                href: "/blog/como-llegar-a-puerto-pizarro-desde-tumbes",
                text: "How to reach Puerto Pizarro from Tumbes and the airport",
            },
            { type: "heading", text: "What can you do on Isla del Amor?" },
            {
                type: "paragraph",
                text: "Enjoy the beach setting, take photographs and spend time by the sea. If you also want to explore mangrove channels and watch birds, choose a route that includes those stops. Ask your guide which activities are possible on the day of your visit.",
            },
            { type: "heading", text: "Are Isla del Amor and Bird Island the same place?" },
            {
                type: "paragraph",
                text: "They are different places. Isla del Amor is a stop for enjoying the beach setting. Bird Island is visited for birdwatching from the boat, without going ashore. A tour can combine both, but check its itinerary before booking.",
            },
            {
                type: "link",
                href: "/blog/isla-de-los-pajaros-y-manglares",
                text: "Bird Island in Tumbes: location and boat visits",
            },
            { type: "heading", text: "Which tour includes Isla del Amor?" },
            {
                type: "paragraph",
                text: "Avis Tours' island visit includes a return boat trip and has a listed duration of 2 hours. The Isla del Amor, birds and mangroves route has a listed duration of 1 to 2 hours and adds birdwatching and travel through the channels. Ask how much time you will have on the island with each option: the total tour duration is not the same as the time spent ashore.",
            },
            {
                type: "link",
                href: "/promociones/solo-visita-a-la-isla",
                text: "View the Isla del Amor visit: price, duration and inclusions",
            },
            {
                type: "link",
                href: "/promociones/isla-pajaros-manglares",
                text: "View the Isla del Amor, birds and mangroves tour",
            },
            { type: "heading", text: "How much does visiting the island cost?" },
            {
                type: "paragraph",
                text: "The price depends on your route and group size. Avis Tours' tour pages show the group rate and its equivalent per person. Confirm the total for your number of travellers, the return trip and any personal expenses before booking.",
            },
            { type: "heading", text: "What to bring and what to confirm before leaving" },
            {
                type: "list",
                items: [
                    "Water, sunscreen, a hat and a bag to protect your phone.",
                    "Cash for personal expenses.",
                    "Your return time and the point where the boat will pick you up.",
                    "Sea conditions before entering the water, and your guide's instructions.",
                    "Take your rubbish back to the pier to protect the surroundings.",
                ],
            },
            { type: "heading", text: "Destination information" },
            {
                type: "link",
                href: "https://www.peru.travel/es/atractivos/puerto-pizarro",
                text: "Puerto Pizarro and its islands on the official Perú Travel website (in Spanish)",
            },
        ],
    },
    "mareas-en-puerto-pizarro": {
        title: "Tides in Puerto Pizarro: the best time for a mangrove tour",
        excerpt: "Learn how tides shape Puerto Pizarro and how to choose the best time for a Tumbes mangrove tour.",
        category: "Tides",
        location: "Puerto Pizarro, Tumbes",
        readTime: "7 min read",
        date: "7 Apr 2026",
        updatedAt: "2026-12-02",
        author: "Avis Tours team",
        highlights: [
            "Tides influence how boats travel through the mangroves",
            "The best time depends on the type of experience you want",
            "A local operator adjusts departures for the tide and weather",
        ],
        body: [
            {
                type: "paragraph",
                text: "Tides in Puerto Pizarro are a key part of any Tumbes mangrove tour. It is not simply a matter of getting on a boat: choosing the right time helps you enjoy the scenery, the ride and wildlife watching more fully. At Avis Tours, each departure is coordinated with the tide, weather and estuary conditions in mind.",
            },
            {
                type: "heading",
                text: "Why are tides important in Puerto Pizarro?",
            },
            {
                type: "paragraph",
                text: "Water level directly affects access to mangrove channels, how easy it is to navigate and what you can see along the way. On a Puerto Pizarro tour, understanding the tide can turn an average boat ride into a much more memorable experience.",
            },
            {
                type: "image",
                src: "/images-optimized/galeria/galeria31.webp",
                alt: "Boat tour through Puerto Pizarro mangroves at high tide",
                caption:
                    "Tide times change every day, so we always recommend confirming them before booking your tour.",
            },
            {
                type: "heading",
                text: "The difference between high tide and low tide",
            },
            {
                type: "paragraph",
                text: "At high tide, mangrove channels are deeper, making the boat ride smoother and more comfortable. It is a great choice for a relaxed cruise. At low tide, the scenery changes completely: mangrove roots, bird feeding areas and ecosystem details that are usually hidden become visible.",
            },
            {
                type: "list",
                items: [
                    "High tide: smoother boating and wider access to channels.",
                    "Low tide: better views of birds and mangrove roots.",
                    "Both options offer different and worthwhile experiences.",
                ],
            },
            {
                type: "heading",
                text: "What is the best time for a Puerto Pizarro tour?",
            },
            {
                type: "paragraph",
                text: "There is no single best time for everyone. The ideal time for a Puerto Pizarro mangrove tour depends on the experience you prefer. That is why it is best to check with a local operator who can recommend a time based on that day’s tide.",
            },
            {
                type: "heading",
                text: "Today's tide in Puerto Pizarro",
            },
            {
                type: "paragraph",
                text: "This chart shows the estimated sea level for today around Puerto Pizarro and updates every hour. Use it as a guide to choose your time, and confirm the departure on WhatsApp before heading to the pier.",
            },
            { type: "tides" },
            {
                type: "quote",
                text: "The best time for a Puerto Pizarro tour is not always the earliest one; it is the one that coincides with the best tide.",
                author: "Avis Tours team",
            },
            {
                type: "heading",
                text: "Recommendations before booking your tour",
            },
            {
                type: "list",
                items: [
                    "Check the tide time before choosing your tour.",
                    "Avoid booking without checking weather conditions.",
                    "Confirm boat availability.",
                    "Ask which experience suits your travel plans best.",
                ],
            },
            {
                type: "heading",
                text: "Book your tour at the best time",
            },
            {
                type: "paragraph",
                text: "At Avis Tours, we coordinate each departure around the tide, weather and daily conditions so you can enjoy the Tumbes mangroves to the fullest. If this is your first time in Puerto Pizarro, we can help you choose the best time for your tour.",
            },
            {
                type: "paragraph",
                text: "Ready to experience it? Contact us on WhatsApp and we will recommend the best time for your Puerto Pizarro boat trip.",
            },
        ],
    },
    "ruta-completa-islas-manglares-cocodrilos": {
        title: "Complete Puerto Pizarro tour: islands, mangroves and crocodiles",
        excerpt:
            "Discover Puerto Pizarro’s most complete tour: Bird Island, mangroves, crocodiles and the mouth of the sea in one experience.",
        category: "Tours",
        location: "Puerto Pizarro, Tumbes",
        readTime: "8 min read",
        date: "7 Apr 2026",
        author: "Avis Tours team",
        highlights: [
            "A complete Puerto Pizarro tour of mangroves and islands",
            "Includes birds, crocodiles and estuary cruising",
            "Ideal for first-time visitors to Tumbes",
        ],
        body: [
            {
                type: "paragraph",
                text: "If you are looking for the best Puerto Pizarro tour, the complete islands, mangroves and crocodiles route is the most comprehensive option. It brings together Tumbes’ main attractions in one experience, combining nature, wildlife and a cruise through the mangroves.",
            },
            {
                type: "heading",
                text: "What does the complete Puerto Pizarro tour include?",
            },
            {
                type: "paragraph",
                text: "This Tumbes mangrove tour is designed to offer a varied, dynamic experience. Along the route, you can explore several of Puerto Pizarro’s best-known stops, each with its own character.",
            },
            {
                type: "list",
                items: [
                    "Boat ride through the Puerto Pizarro mangroves.",
                    "A visit to Bird Island for birdwatching.",
                    "Entry to the crocodile breeding centre.",
                    "A panoramic view of the mouth of the sea.",
                    "Well-timed stops for photos and a break.",
                ],
            },
            {
                type: "image",
                src: "/images-optimized/galeria/completo_galeria8.webp",
                alt: "Complete tour of mangroves and islands in Puerto Pizarro",
                caption:
                    "The route may be adjusted for the tide, weather and conditions of the day to create a better experience.",
            },
            {
                type: "heading",
                text: "Why choose this Puerto Pizarro tour?",
            },
            {
                type: "paragraph",
                text: "Unlike shorter trips, the complete tour lets you experience Puerto Pizarro as a whole. It is ideal if you are visiting Tumbes for the first time and want to make the most of your time, because it combines several attractions in one departure.",
            },
            {
                type: "paragraph",
                text: "Cruising through the mangroves gives you a unique view of the ecosystem, while Bird Island lets you observe different species in their natural habitat.",
            },
            {
                type: "heading",
                text: "Who is this tour ideal for?",
            },
            {
                type: "list",
                items: [
                    "Travellers visiting Tumbes for the first time.",
                    "Families looking for a complete and varied experience.",
                    "Couples who would enjoy a relaxed nature-based trip.",
                    "Visitors who want to see the best of Puerto Pizarro in one day.",
                ],
            },
            {
                type: "heading",
                text: "Duration and recommendations",
            },
            {
                type: "paragraph",
                text: "Tour length can vary according to the tide and weather conditions. We therefore recommend arranging your departure time in advance to make the most of the Tumbes mangroves.",
            },
            {
                type: "list",
                items: [
                    "Ask about the best time based on the tide.",
                    "Arrive early at the tourist pier.",
                    "Bring sunscreen and water.",
                    "Keep your phone ready for photos along the route.",
                ],
            },
            {
                type: "heading",
                text: "Book your Puerto Pizarro tour",
            },
            {
                type: "paragraph",
                text: "At Avis Tours, we organise the complete Puerto Pizarro tour while adjusting each detail for the tide, weather and daily availability. Our goal is for you to have a safe, well-organised and memorable Tumbes mangrove experience.",
            },
            {
                type: "paragraph",
                text: "Contact us on WhatsApp to check availability and reserve your boat trip. We can help you choose the best time to make the most of your visit.",
            },
        ],
    },
    "isla-de-los-pajaros-y-manglares": {
        title: "Bird Island in Tumbes: location and boat visits",
        updatedAt: "2026-10-05",
        excerpt:
            "Bird Island in Tumbes: where it is, birdwatching from the boat, when to visit and tours departing from Puerto Pizarro.",
        category: "Nature",
        location: "Tumbes Mangroves",
        readTime: "7 min read",
        date: "7 Apr 2026",
        author: "Avis Tours team",
        highlights: [
            "Located in the Puerto Pizarro mangroves near Tumbes",
            "Ideal for observing birds in their natural habitat",
            "A great option for shorter Tumbes mangrove tours",
        ],
        body: [
            {
                type: "paragraph",
                text: "Bird Island lies within the Puerto Pizarro mangroves, near the city of Tumbes in northern Peru. It is one of the most visited places for travellers who want to observe birds and enjoy natural scenery on a boat trip.",
            },
            { type: "heading", text: "What is Bird Island?" },
            {
                type: "paragraph",
                text: "Bird Island is an area within the Puerto Pizarro mangroves where you can observe different bird species in their natural environment. It is a common stop on boat tours and one of Tumbes’ most recognisable nature attractions.",
            },
            { type: "heading", text: "Where is Bird Island in Tumbes?" },
            {
                type: "paragraph",
                text: "Bird Island is visited from Puerto Pizarro, a tourist area close to Tumbes city. The trip starts at the tourist pier and continues by boat through mangrove channels to the birdwatching areas.",
            },
            {
                type: "image",
                src: "/images-optimized/galeria/pajaros_galeria3.webp",
                alt: "Birds on Bird Island in Puerto Pizarro, Tumbes",
                caption: "Bird activity can vary with the time of day, season and tide.",
            },
            { type: "heading", text: "What can you see along the route?" },
            {
                type: "paragraph",
                text: "On a Puerto Pizarro mangrove tour, you can observe seabirds, travel through natural channels and enjoy a landscape shaped by mangrove vegetation. It is an ideal experience for photography, relaxation and time in nature.",
            },
            {
                type: "list",
                items: [
                    "Birdwatching on Bird Island.",
                    "Cruising through mangrove channels.",
                    "Unique natural Tumbes scenery.",
                    "A peaceful setting to disconnect.",
                ],
            },
            { type: "heading", text: "How long is the Bird Island tour?" },
            {
                type: "paragraph",
                text: "Avis Tours' route combining Isla del Amor, Bird Island and the mangroves has a listed duration of 1 to 2 hours. That is the duration of the whole trip, not just the birdwatching stop. Confirm the departure time according to the tide and check the tour page for the itinerary.",
            },
            {
                type: "link",
                href: "/promociones/isla-pajaros-manglares",
                text: "View the islands and mangroves tour: price, duration and inclusions",
            },
            { type: "heading", text: "Can you go ashore on Bird Island?" },
            {
                type: "paragraph",
                text: "Birdwatching takes place from the boat, without going ashore, to protect the habitat. Keep your distance from the birds, avoid noise and do not feed them. Bring a camera with a zoom lens or binoculars for a closer view.",
            },
            { type: "heading", text: "What is the best time for birdwatching?" },
            {
                type: "paragraph",
                text: "Perú Travel recommends the afternoon, when birds return to their nests. Coordinate the time with your operator: boating also depends on the tide and weather. Bird numbers vary, and sightings of a particular species cannot be guaranteed.",
            },
            {
                type: "link",
                href: "https://www.peru.travel/es/atractivos/puerto-pizarro",
                text: "Official Perú Travel information about Puerto Pizarro's islands (in Spanish)",
            },
            { type: "heading", text: "Who is this route ideal for?" },
            {
                type: "list",
                items: [
                    "Travellers with limited time in Tumbes.",
                    "People interested in nature photography.",
                    "Families looking for a peaceful trip.",
                    "Visitors who want their first mangrove experience.",
                ],
            },
            { type: "heading", text: "Recommendations for your visit" },
            {
                type: "list",
                items: [
                    "Check the tide-based time for a better experience.",
                    "Bring sunscreen and sunglasses.",
                    "Keep your phone or camera ready for bird photos.",
                    "Avoid carrying unnecessary luggage.",
                ],
            },
            {
                type: "quote",
                text: "Bird Island is one of those places where silence and nature do all the work.",
                author: "Avis Tours team",
            },
            { type: "heading", text: "Book your Bird Island tour" },
            {
                type: "paragraph",
                text: "At Avis Tours, we organise Puerto Pizarro tours around the tide and daily conditions, so you can make the most of your visit to Bird Island and the Tumbes mangroves.",
            },
            {
                type: "paragraph",
                text: "Contact us on WhatsApp and we will help you choose the best time for your boat trip. Enjoy an authentic experience in one of Tumbes’ most important natural destinations.",
            },
        ],
    },
    "como-llegar-a-puerto-pizarro-desde-tumbes": {
        title: "Where is Puerto Pizarro? Getting there from Tumbes and the airport",
        updatedAt: "2026-12-02",
        excerpt:
            "Puerto Pizarro is about 20 minutes from Tumbes city and 10 minutes from the airport in northern Peru. How to get there by colectivo or taxi, what it costs and where the tourist pier is.",
        category: "Planning",
        location: "Tumbes and Puerto Pizarro",
        readTime: "7 min read",
        date: "10 Apr 2026",
        author: "Avis Tours team",
        highlights: [
            "The location of Puerto Pizarro and its tourist pier",
            "Options from central Tumbes and the airport",
            "Tips for arriving on time for your tour",
        ],
        body: [
            {
                type: "paragraph",
                text: "Puerto Pizarro is about 20 minutes from Tumbes city and 10 minutes from the airport in northern Peru. It is a tourist area and the starting point for boat trips through the mangroves and islands.",
            },
            { type: "heading", text: "Quick facts for getting to Puerto Pizarro" },
            {
                type: "list",
                items: [
                    "From central Tumbes: about 20 minutes.",
                    "Shared taxi (colectivo) from Tumbes: S/ 5 per person.",
                    "From Tumbes airport: about 10 minutes by taxi, S/ 15 to S/ 20.",
                    "Tour departure point: the Puerto Pizarro tourist pier.",
                    "Reference prices as of December 2026; confirm before you get in.",
                ],
            },
            { type: "heading", text: "Where is Puerto Pizarro?" },
            {
                type: "paragraph",
                text: "Puerto Pizarro is a tourist area in the Tumbes region of northern Peru, very close to Tumbes city and its airport. Its tourist pier is where tours depart for the Tumbes mangroves, Bird Island, the crocodile breeding centre and the mouth of the sea.",
            },
            {
                type: "image",
                src: "/images-optimized/galeria/galeria30.webp",
                alt: "Access to the Puerto Pizarro tourist pier in Tumbes",
                caption: "The tourist pier is the main departure point for Puerto Pizarro tours.",
            },
            { type: "heading", text: "Getting there from central Tumbes" },
            {
                type: "paragraph",
                text: "The cheapest option is a colectivo (shared taxi): it costs S/ 5 per person and takes about 20 minutes. You can also take a private taxi; ask for the Puerto Pizarro tourist pier and agree on the fare before getting in. If you take a colectivo, confirm where it drops you off: you may need to walk a short way to your meeting point.",
            },
            {
                type: "link",
                href: "https://www.google.com/maps/dir/?api=1&destination=Muelle+turistico+Puerto+Pizarro+Tumbes+Peru",
                text: "Get directions to the Puerto Pizarro tourist pier on Google Maps",
            },
            {
                type: "list",
                items: [
                    "The trip from central Tumbes takes about 20 minutes.",
                    "Colectivo: S/ 5 per person. Taxi: agree on the fare before getting in.",
                    "Leave with enough time to avoid delays.",
                    "Locate the tourist pier in advance.",
                ],
            },
            { type: "heading", text: "Getting there from Tumbes airport" },
            {
                type: "paragraph",
                text: "Tumbes airport is only 10 minutes from Puerto Pizarro. A taxi to the tourist pier costs between S/ 15 and S/ 20. Share your flight arrival time with the operator and allow time to collect your luggage before setting the boat departure time. The land transfer and boat tour are separate services: confirm whether your booking includes transport or whether you need to arrange it separately.",
            },
            { type: "heading", text: "How much does the transfer cost, and how long does it take?" },
            {
                type: "paragraph",
                text: "From central Tumbes, a colectivo costs S/ 5 per person and takes about 20 minutes. From the airport, a taxi costs S/ 15 to S/ 20 and takes about 10 minutes. These are reference prices as of December 2026 and may vary by time of day and group size. The land transfer fare is separate from the boat price; also confirm how you will return to Tumbes after the tour.",
            },
            { type: "heading", text: "What can you visit from Puerto Pizarro?" },
            {
                type: "paragraph",
                text: "Routes from Puerto Pizarro visit the mangroves, Isla del Amor, Bird Island and the crocodile breeding centre. Each route includes different stops. Compare the itinerary and duration before choosing one that fits your arrival time.",
            },
            {
                type: "link",
                href: "/blog/isla-del-amor-tumbes",
                text: "How to visit Isla del Amor from Puerto Pizarro",
            },
            { type: "link", href: "/packages", text: "Compare Puerto Pizarro tours, prices and durations" },
            {
                type: "list",
                items: [
                    "Allow time to collect your luggage.",
                    "Arrange transport from the airport.",
                    "Avoid a very tight tour schedule.",
                    "Check availability before you travel.",
                ],
            },
            { type: "heading", text: "Tips for arriving without hassle" },
            {
                type: "paragraph",
                text: "Planning your transfer in advance is key to enjoying Puerto Pizarro without stress. A good time buffer lets you find the pier, confirm your booking and get ready for the trip.",
            },
            {
                type: "list",
                items: [
                    "Arrive at least 20 to 30 minutes early.",
                    "Save the pier location on your phone.",
                    "Check the schedule based on the tide.",
                    "Avoid travelling with no time to spare.",
                ],
            },
            {
                type: "quote",
                text: "Arriving in Puerto Pizarro with time to spare not only avoids stress; it also improves your experience from the start of the tour.",
                author: "Avis Tours team",
            },
            { type: "heading", text: "Plan your arrival and book your tour" },
            {
                type: "paragraph",
                text: "At Avis Tours, we can help you coordinate your Puerto Pizarro visit from the moment you arrive in Tumbes. We can guide you on the best time according to the tide and help you organise your tour efficiently.",
            },
            {
                type: "paragraph",
                text: "Contact us on WhatsApp to check availability and receive personalised recommendations for your arrival and Tumbes mangrove trip.",
            },
        ],
    },
    "que-llevar-a-un-tour-por-los-manglares-de-puerto-pizarro": {
        title: "What to bring on a Puerto Pizarro mangrove tour: a complete guide",
        excerpt:
            "Find out what to bring on a Puerto Pizarro tour: clothing, sun protection and practical tips for enjoying the Tumbes mangroves.",
        category: "Tips",
        location: "Puerto Pizarro, Tumbes",
        readTime: "6 min read",
        date: "10 Apr 2026",
        author: "Avis Tours team",
        highlights: [
            "A practical checklist for Puerto Pizarro tours",
            "Recommendations for the Tumbes climate",
            "Tips for a more enjoyable boat trip",
        ],
        body: [
            {
                type: "paragraph",
                text: "If you are planning a Puerto Pizarro tour, knowing what to bring will help you make the most of the Tumbes mangroves. The weather, sun exposure and boat ride make a few items essential for a comfortable, safe trip.",
            },
            { type: "heading", text: "Why is it important to prepare well?" },
            {
                type: "paragraph",
                text: "A Puerto Pizarro mangrove tour means time outdoors, sun exposure and travelling by boat. Bringing the right things helps you enjoy the route, take photos comfortably and avoid unnecessary discomfort.",
            },
            {
                type: "image",
                src: "/images-optimized/galeria/galeria26.webp",
                alt: "Visitors prepared for a Puerto Pizarro mangrove tour",
                caption: "Travelling light but prepared is key to enjoying a Tumbes mangrove tour.",
            },
            { type: "heading", text: "Basic checklist for your Puerto Pizarro tour" },
            {
                type: "list",
                items: [
                    "Sunscreen for the strong sun.",
                    "A cap or hat for comfort.",
                    "Sunglasses.",
                    "Water to stay hydrated.",
                    "A phone or camera with enough battery.",
                    "Light, comfortable clothing.",
                    "A small bag or practical backpack.",
                ],
            },
            { type: "heading", text: "Additional recommendations" },
            {
                type: "paragraph",
                text: "Beyond the basics, a few details can improve your Tumbes mangrove tour. Preparing beforehand lets you focus on the scenery and the boat ride.",
            },
            {
                type: "list",
                items: [
                    "Avoid unnecessary or heavy items.",
                    "Protect your devices if you bring a camera or phone.",
                    "Wear cool clothing suited to warm weather.",
                    "Check the weather before you leave.",
                ],
            },
            { type: "heading", text: "What should you not bring?" },
            {
                type: "list",
                items: [
                    "Large or awkward luggage.",
                    "Unnecessary valuables.",
                    "Heavy or poorly breathable clothing.",
                    "Accessories that could fall during the trip.",
                ],
            },
            { type: "heading", text: "A key tip for your experience" },
            {
                type: "paragraph",
                text: "The lighter you travel, the more comfortable your Puerto Pizarro boat ride will be. Bring only what you need to enjoy the natural surroundings without complications.",
            },
            {
                type: "quote",
                text: "You do not need to bring much to enjoy a Puerto Pizarro mangrove tour—just the right things.",
                author: "Avis Tours team",
            },
            { type: "heading", text: "Prepare and book your tour" },
            {
                type: "paragraph",
                text: "At Avis Tours, we help organise your Puerto Pizarro tour with the tide, weather and daily conditions in mind. Our goal is for you to have a comfortable, well-planned Tumbes mangrove experience.",
            },
            {
                type: "paragraph",
                text: "Contact us on WhatsApp to check availability and receive personalised recommendations before your trip.",
            },
        ],
    },
    "que-hacer-en-tumbes-en-1-dia": {
        title: "What to do in Tumbes in one day: a complete guide with Puerto Pizarro",
        updatedAt: "2026-12-02",
        excerpt:
            "What to do in Tumbes with one day: why to start with the Puerto Pizarro mangroves, a morning-to-afternoon plan and other places to visit if you stay longer.",
        category: "Guide",
        location: "Tumbes, Peru",
        readTime: "7 min read",
        date: "15 Apr 2026",
        author: "Avis Tours team",
        highlights: [
            "Puerto Pizarro is 20 minutes from the city",
            "A one-day plan: mangroves in the morning, the city in the afternoon",
            "Other places in Tumbes if you have more days",
        ],
        body: [
            {
                type: "paragraph",
                text: "If you only have one day in Tumbes, Puerto Pizarro gives you the most for your time. It is about 20 minutes from the city and 10 from the airport, and in a few hours you can cruise the mangroves by boat, watch birds at Bird Island and see crocodiles and islands. It is a landscape you will not find on the beaches further south, and you do not need a full-day trip to see it.",
            },
            { type: "heading", text: "Why start with Puerto Pizarro" },
            {
                type: "list",
                items: [
                    "It is close: about 20 minutes by shared minibus (colectivo) from Tumbes (S/ 5 per person) or 10 minutes by taxi from the airport (S/ 15 to S/ 20).",
                    "Boat tours run every day, from 8:00 am to 5:30 pm.",
                    "Routes take 1 to 3 hours, so you still have time for the rest of the day.",
                    "It is the closest place to the city to explore the Tumbes mangroves by boat.",
                ],
            },
            { type: "heading", text: "A one-day plan for Tumbes" },
            {
                type: "list",
                items: [
                    "Morning: travel to Puerto Pizarro and take a mangrove tour. Choose the route by your time and the departure by the tide.",
                    "Midday: have fish and seafood in Puerto Pizarro or back in the city.",
                    "Afternoon: stroll around central Tumbes, the main square (Plaza de Armas) and the Paseo de la Concordia with its mosaic murals.",
                    "If you prefer sunset on the water: take the tour in the afternoon. The last departure is at 5:30 pm.",
                ],
            },
            { type: "heading", text: "Which tour if you are short on time?" },
            {
                type: "list",
                items: [
                    "1 hour: Birds & Mangroves, or Mangroves & Crocodiles.",
                    "1 to 2 hours: Love Island, Bird Island & Mangroves.",
                    "2 to 3 hours: Complete Puerto Pizarro Tour, with islands, birds, crocodiles and the mouth of the sea.",
                ],
            },
            { type: "link", href: "/blog/tour-manglares-tumbes", text: "Compare the Tumbes mangrove routes" },
            {
                type: "image",
                src: "/images-optimized/galeria/galeria12.webp",
                alt: "Birds flying over Puerto Pizarro bay at sunset, Tumbes",
                caption: "Puerto Pizarro bay late in the afternoon.",
            },
            { type: "heading", text: "Other places in Tumbes if you have more days" },
            {
                type: "paragraph",
                text: "If you stay longer than a day, the region has more to see. We only run tours in Puerto Pizarro, so you will need to arrange these on your own, but they are worth a visit:",
            },
            {
                type: "list",
                items: [
                    "The beaches of Zorritos and Punta Sal, south of the city along the Pan-American Highway.",
                    "Los Manglares de Tumbes National Sanctuary, a protected natural area towards the border with Ecuador.",
                    "Cerros de Amotape National Park, with equatorial dry forest.",
                    "Máncora, across the border in Piura, if you want a beach town with nightlife.",
                ],
            },
            {
                type: "paragraph",
                text: "Still, if you can only pick one, Puerto Pizarro makes the most of a short day: it is right next to the city, and in one morning you see mangroves, islands and wildlife.",
            },
            { type: "link", href: "/blog/puerto-pizarro-o-mancora", text: "Puerto Pizarro or Máncora? Compare before you decide" },
            { type: "heading", text: "Tips to make the most of your day" },
            {
                type: "list",
                items: [
                    "Book the tour on WhatsApp with your date and number of people.",
                    "Check the day’s tide to choose your departure time.",
                    "If your route includes crocodiles, set aside S/ 3.50 per person for the breeding centre entry.",
                    "Bring light clothing, sunscreen, a cap and water.",
                ],
            },
            { type: "link", href: "/blog/como-llegar-a-puerto-pizarro-desde-tumbes", text: "How to get to Puerto Pizarro from Tumbes" },
            { type: "heading", text: "Book your Puerto Pizarro tour" },
            {
                type: "paragraph",
                text: "At Avis Tours we help you choose the route and time so your day in Tumbes counts. Message us on WhatsApp and we will confirm the departure based on the tide.",
            },
        ],
    },
    "puerto-pizarro-o-mancora": {
        title: "Puerto Pizarro or Máncora: which should you visit near Tumbes?",
        excerpt:
            "Find out whether Puerto Pizarro or Máncora better suits your travel style, budget and the experience you are looking for.",
        category: "Comparison",
        location: "Tumbes, Peru",
        readTime: "7 min read",
        date: "15 Apr 2026",
        author: "Avis Tours team",
        highlights: [
            "A clear comparison of two northern Peru destinations",
            "Useful for planning your Tumbes trip",
            "Helps you choose for your travel style",
        ],
        body: [
            {
                type: "paragraph",
                text: "If you are planning a trip to northern Peru, you may wonder whether to visit Puerto Pizarro or Máncora. Both destinations offer different experiences, so the right choice depends on the kind of trip you want.",
            },
            { type: "heading", text: "Puerto Pizarro: nature and mangroves" },
            {
                type: "paragraph",
                text: "Puerto Pizarro is ideal for travellers looking for nature, tranquillity and organised tours. Here you can explore the Tumbes mangroves, visit islands and enjoy boat trips.",
            },
            { type: "list", items: ["Mangrove tours.", "Birdwatching.", "Island visits.", "A peaceful atmosphere."] },
            { type: "heading", text: "Máncora: beach and nightlife" },
            {
                type: "paragraph",
                text: "Máncora is better known for its beaches, tourist atmosphere and nightlife. It is a good choice if you are looking for fun, surfing and beach activities.",
            },
            { type: "heading", text: "Which should you choose?" },
            {
                type: "list",
                items: [
                    "Choose Puerto Pizarro for nature and tours.",
                    "Choose Máncora if you prefer the beach and entertainment.",
                    "You can combine both if you have more time.",
                ],
            },
            { type: "heading", text: "Final recommendation" },
            {
                type: "paragraph",
                text: "If this is your first time in Tumbes, Puerto Pizarro is an excellent choice for discovering the mangroves and enjoying a unique nature experience.",
            },
            {
                type: "image",
                src: "/images-optimized/galeria/galeria17.webp",
                alt: "Birds on Bird Island in Puerto Pizarro, Tumbes",
                caption: "Bird activity can vary with the time of day, season and tide.",
            },
            { type: "heading", text: "Book your Puerto Pizarro experience" },
            {
                type: "paragraph",
                text: "At Avis Tours, we organise Puerto Pizarro tours to suit your travel style. We can help you choose the best option for your time and preferences.",
            },
            { type: "paragraph", text: "Message us on WhatsApp and plan your visit to the Tumbes mangroves." },
        ],
    },
    "zoocriadero-cocodrilos-puerto-pizarro": {
        title: "Puerto Pizarro crocodile breeding centre: visiting guide",
        updatedAt: "2026-12-02",
        excerpt:
            "Visit the Puerto Pizarro crocodile breeding centre: what you will see, the admission fee (S/ 3.50) and how to combine it with a Tumbes mangrove boat trip.",
        category: "Nature",
        location: "Puerto Pizarro, Tumbes",
        readTime: "7 min read",
        date: "11 Aug 2026",
        author: "Avis Tours team",
        highlights: [
            "One of Puerto Pizarro’s most visited attractions",
            "How to combine the stop with mangroves and islands",
            "Tips for planning your Puerto Pizarro route",
        ],
        body: [
            {
                type: "paragraph",
                text: "You can visit the crocodile breeding centre on a trip from Puerto Pizarro, in Tumbes. Choose a route that explicitly includes this stop: not every mangrove or island tour visits the centre.",
            },
            { type: "heading", text: "Quick facts about the crocodile breeding centre" },
            {
                type: "list",
                items: [
                    "Admission: S/ 3.50 per person (reference price as of December 2026).",
                    "Admission is not included in tour prices: you pay it separately at the entrance.",
                    "You reach it by boat from the Puerto Pizarro tourist pier, on routes that include this stop.",
                    "Puerto Pizarro is about 20 minutes from Tumbes city.",
                ],
            },
            { type: "heading", text: "How to plan a visit to the crocodile breeding centre" },
            {
                type: "list",
                items: [
                    "Confirm the meeting point in Puerto Pizarro and your boat departure time.",
                    "Check that the itinerary includes the crocodile breeding centre.",
                    "Have the admission fee ready (S/ 3.50 per person); it is not included in the tour.",
                    "Check opening times for your visit date and how long the stop lasts.",
                ],
            },
            { type: "heading", text: "How much is admission to the crocodile breeding centre?" },
            {
                type: "paragraph",
                text: "Admission to the breeding centre costs S/ 3.50 per person and is paid separately: it is not included in the boat tour price. To work out your group's total, add the tour price plus each person's admission. Avis Tours' business hours are not the breeding centre's opening times; confirm access for the day of your visit.",
            },
            {
                type: "link",
                href: "/promociones/manglares-y-cocodrilos",
                text: "View the mangroves and crocodiles tour: price, duration and inclusions",
            },
            {
                type: "link",
                href: "/blog/como-llegar-a-puerto-pizarro-desde-tumbes",
                text: "How to reach the departure point in Puerto Pizarro",
            },
            { type: "heading", text: "What is the Puerto Pizarro crocodile breeding centre?" },
            {
                type: "paragraph",
                text: "It is Puerto Pizarro's crocodile breeding centre, also known as the La Tuna Carranza Aquaculture Centre. It breeds the Tumbes crocodile (American crocodile), an endangered species in Peru, and can be visited on certain Puerto Pizarro tourist routes. It lets you see these animals up close and adds a different experience to the classic Tumbes mangrove boat trip.",
            },
            { type: "heading", text: "What can you see during the visit?" },
            {
                type: "paragraph",
                text: "Crocodiles are the main attraction. The experience is especially interesting for families, first-time Puerto Pizarro visitors and people who want to learn about animals that represent this part of northern Peru.",
            },
            {
                type: "list",
                items: [
                    "Crocodile viewing.",
                    "A walk through the visitor facilities.",
                    "A different stop within the Puerto Pizarro experience.",
                    "An opportunity to take photos along the route.",
                ],
            },
            { type: "heading", text: "How can you visit the crocodiles of Puerto Pizarro?" },
            {
                type: "paragraph",
                text: "A practical way to visit this attraction is to include it in a Puerto Pizarro tour. Some routes combine several points of interest, letting you see the mangroves, navigate among islands and visit crocodiles in one experience.",
            },
            {
                type: "image",
                src: "/images-optimized/galeria/manglares_cocodrilos_galeria2.webp",
                alt: "Tour to visit crocodiles and mangroves in Puerto Pizarro, Tumbes",
                caption: "The crocodile visit can be combined with a route through the Puerto Pizarro mangroves.",
            },
            { type: "heading", text: "Mangrove and crocodile tours in Puerto Pizarro" },
            {
                type: "paragraph",
                text: "To make the most of your visit, choose a route that combines islands, mangroves and crocodiles. You will not need to organise each attraction separately and can experience different parts of Puerto Pizarro in one departure.",
            },
            {
                type: "list",
                items: [
                    "Boat trip from Puerto Pizarro.",
                    "Route through mangrove areas.",
                    "Island visits depending on the route selected.",
                    "A stop to see the crocodiles.",
                    "An experience surrounded by Tumbes’ natural environment.",
                ],
            },
            { type: "heading", text: "When is the best time to take the route?" },
            {
                type: "paragraph",
                text: "Tide and weather conditions can affect Puerto Pizarro routes. Before choosing a departure time, check that day’s conditions and confirm which route is available.",
            },
            { type: "heading", text: "What should you bring?" },
            {
                type: "paragraph",
                text: "Puerto Pizarro has a warm climate for much of the year. For a more comfortable visit, bring the basics to protect yourself from the sun and enjoy the boat trip.",
            },
            {
                type: "list",
                items: [
                    "Sunscreen.",
                    "A cap or hat.",
                    "Water.",
                    "Cool, comfortable clothing.",
                    "A phone or camera for photos.",
                    "A bag or protection for water-sensitive belongings.",
                ],
            },
            { type: "heading", text: "Is the Puerto Pizarro crocodile visit worthwhile?" },
            {
                type: "paragraph",
                text: "It can be an interesting stop if you want more than a boat ride. Combining it with the mangroves and islands gives you a more varied experience and lets you discover different Puerto Pizarro attractions in one visit.",
            },
            {
                type: "quote",
                text: "Combining mangroves, islands and crocodiles lets you discover different sides of Puerto Pizarro in one departure.",
                author: "Avis Tours team",
            },
            { type: "heading", text: "Book a mangrove and crocodile tour" },
            {
                type: "paragraph",
                text: "At Avis Tours, we offer options for exploring Puerto Pizarro and its main attractions. We can advise you on available routes and the most suitable time based on tide, weather and boat availability.",
            },
            {
                type: "paragraph",
                text: "If you want to visit the Puerto Pizarro mangroves and crocodiles, check availability before you arrive to choose the route that best fits your time.",
            },
        ],
    },
    "manglares-de-puerto-pizarro": {
        title: "Puerto Pizarro mangroves: what to see, how to visit and tours",
        excerpt:
            "Discover what you can see in the Puerto Pizarro mangroves, how to visit them and what to consider before taking a tour in this part of Tumbes.",
        category: "Guide",
        location: "Puerto Pizarro, Tumbes",
        readTime: "9 min read",
        date: "11 Aug 2026",
        author: "Avis Tours team",
        highlights: [
            "A guide to visiting the mangroves from Puerto Pizarro",
            "Islands, birds, crocodiles and boat routes",
            "Advice for choosing your tour and timing",
        ],
        body: [
            {
                type: "paragraph",
                text: "The Puerto Pizarro mangroves are one of the main reasons to visit this part of Tumbes. Boat trips leave from the tourist pier, taking you through channels, to different islands and into a natural setting very different from northern Peru’s traditional beaches.",
            },
            { type: "heading", text: "Where are the Puerto Pizarro mangroves?" },
            {
                type: "paragraph",
                text: "Puerto Pizarro is near Tumbes city and is one of the main departure points for tourist trips through this mangrove area. Different boat routes are coordinated from its pier according to the places a visitor wants to see.",
            },
            {
                type: "paragraph",
                text: "If you are still unsure how to get there, see our specific guide to reaching Puerto Pizarro from Tumbes or the airport.",
            },
            { type: "heading", text: "What can you see on a mangrove tour?" },
            {
                type: "paragraph",
                text: "Routes can vary with the tour you choose, daily conditions and the stops included. Not every Puerto Pizarro trip therefore offers exactly the same experience.",
            },
            {
                type: "list",
                items: [
                    "Mangrove channels and areas.",
                    "Islands along the route.",
                    "Birds and other wildlife.",
                    "Bird Island on routes that include it.",
                    "Crocodiles on routes that include this stop.",
                    "The mouth of the sea on longer routes.",
                ],
            },
            {
                type: "image",
                src: "/images-optimized/galeria/completo_galeria2.webp",
                alt: "Puerto Pizarro mangroves on a Tumbes boat tour",
                caption: "Boat routes let you discover different parts of Puerto Pizarro.",
            },
            { type: "heading", text: "Bird Island" },
            {
                type: "paragraph",
                text: "Bird Island is one of the best-known natural attractions on Puerto Pizarro routes. Travellers who enjoy nature and birdwatching can choose tours that approach this area during the trip.",
            },
            { type: "heading", text: "Crocodiles in Puerto Pizarro" },
            {
                type: "paragraph",
                text: "Another option is to choose a tour that includes a crocodile visit. It is especially appealing for families or anyone who wants to combine nature, boating and different attractions in one departure.",
            },
            { type: "heading", text: "How do you visit the Puerto Pizarro mangroves?" },
            {
                type: "paragraph",
                text: "The usual way to explore this area is by boat from Puerto Pizarro. Before booking, check the places included in each option, as there are short routes and more complete alternatives.",
            },
            {
                type: "list",
                items: [
                    "Decide how much time you have available.",
                    "Check which islands the route includes.",
                    "Ask if you want to visit Bird Island.",
                    "Confirm whether the route includes crocodiles.",
                    "Ask about tide conditions before choosing a time.",
                ],
            },
            { type: "heading", text: "How long is a mangrove tour?" },
            {
                type: "paragraph",
                text: "Duration depends on the route selected. A trip focused on only a few attractions takes less time than a tour combining several islands, mangroves, crocodiles and other Puerto Pizarro stops. Choose based on your available time and the places you really want to see.",
            },
            { type: "link", href: "/blog/tour-manglares-tumbes", text: "See how long each mangrove route takes" },
            { type: "heading", text: "What is the best time to visit the mangroves?" },
            {
                type: "paragraph",
                text: "There is no single perfect time for every day. The tide can change navigation conditions and the experience in certain areas. Before booking, check the expected conditions for your visit date.",
            },
            { type: "heading", text: "What should you bring on a mangrove tour?" },
            {
                type: "paragraph",
                text: "Wear comfortable clothes and prepare for sun and a waterside environment. You do not need to bring many things, but a few items can make the trip much more comfortable.",
            },
            {
                type: "list",
                items: [
                    "Sunscreen.",
                    "A cap or hat.",
                    "Water.",
                    "Light clothing.",
                    "Comfortable footwear.",
                    "Protection for your phone, camera and personal belongings.",
                ],
            },
            { type: "heading", text: "Which mangrove tour should you choose?" },
            {
                type: "paragraph",
                text: "The best option depends on what you want to see. If you have little time, choose a shorter route. If this is your first visit and you want several attractions, a complete Puerto Pizarro tour lets you make the most of the trip and combine different stops in one experience.",
            },
            {
                type: "quote",
                text: "Before choosing a tour, review the stops included and the tide conditions to make the most of your visit.",
                author: "Avis Tours team",
            },
            { type: "heading", text: "Puerto Pizarro mangrove tours with Avis Tours" },
            {
                type: "paragraph",
                text: "At Avis Tours, we organise different routes from Puerto Pizarro. Choose between options focused on particular attractions or fuller trips to see islands, mangroves, crocodiles and other places of interest.",
            },
            {
                type: "paragraph",
                text: "Before you reserve your trip, we can advise you on the route and available time according to the tide, weather and daily navigation conditions.",
            },
        ],
    },
}
