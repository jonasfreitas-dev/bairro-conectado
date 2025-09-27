# **App Name**: BairroConectado

## Core Features:

- User Authentication: Enable user registration and login using Firebase Authentication (email/password, Google, Facebook).
- Demand Submission: Allow residents to submit demands with descriptions, categories, location data and photos, saved to Firestore.
- Real-time Demand Updates: Utilize Firestore's onSnapshot to provide real-time updates on demands for both residents and leadership.
- Role-Based Access: Implement Vue Router navigation guards to restrict access to admin routes based on the user's role ('morador' or 'lideranca') stored in Firestore.
- Admin Dashboard: Provide a dashboard for leadership to manage demands, update statuses, and add comments.
- Automated Protocol Number: Generate unique protocol numbers for new demands using a Firebase Cloud Function tool. The protocol number may be generated automatically by inspecting existing protocols to maintain sequential integrity.
- Push Notifications: Send push notifications to residents via Firebase Cloud Messaging (FCM) when the status of their demand is updated.

## Style Guidelines:

- Primary color: #5F9EA0 (CadetBlue), a calming and trustworthy blue-green, reflecting community and reliability.
- Background color: #F0F8FF (AliceBlue), a light, desaturated tint of CadetBlue for a clean, airy feel.
- Accent color: #A0522D (Sienna), a contrasting earth tone to draw attention to key interactive elements.
- Body font: 'PT Sans', a humanist sans-serif providing a modern and warm feel for readability.
- Headline font: 'Playfair', a modern serif adding an elegant and high-end feel, complementing 'PT Sans'.
- Use clear, modern icons from Quasar's icon library to represent demand categories and actions.
- Maintain a clean, grid-based layout using Quasar's responsive grid system for optimal viewing on all devices.