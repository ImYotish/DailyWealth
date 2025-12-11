# **App Name**: WealthWise Intelligence

## Core Features:

- Daily News Briefing Generation: Generate a structured JSON briefing from various RSS feeds, including market sentiment, key stats, and article summaries using Gemini 1.5 PRO, and save the summary in Firestore.
- Contextual Chatbot: Enable users to ask questions about the daily news or general finance topics using Gemini 1.5 FLASH, providing concise and relevant answers, using tool to use available context as part of its response.
- News Dashboard: Display the generated news briefing in a clear, well-organized dashboard with a sticky header, grid layout for news articles, and a sidebar for key statistics, styled with Tailwind CSS and Lucide React icons.
- Data Persistence: Store the generated news briefings in Firestore, organizing them by date, with appropriate fields.
- Historical Data Retrieval: Allow users to access past news briefings stored in Firestore based on date, enabling them to track trends and review historical data.

## Style Guidelines:

- Primary color: Emerald green (#34D399) to represent growth and positive market trends.
- Background color: Light slate gray (#F8FAFC) for a clean, professional look.
- Accent color: Blue (#3B82F6) to align with the brand's identity and highlight interactive elements.
- Body text: 'Inter' (sans-serif) for body text, and 'Space Grotesk' (sans-serif) for headings; providing a balance of readability and modern aesthetics.
- Utilize Lucide React icons for a consistent and visually appealing interface, using relevant financial and analytical symbols.
- Implement a grid layout for news articles and a sidebar for statistics, ensuring a responsive and user-friendly design.
- Incorporate subtle animations for loading states and user interactions to enhance the user experience, but do so sparingly.