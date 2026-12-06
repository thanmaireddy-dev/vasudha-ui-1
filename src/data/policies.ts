/** Policy and FAQ copy from the current site (vasudhastayinn.com/policies). */
export const policyGroups = [
  {
    id: "hotel",
    label: "Hotel policies",
    title: "A comfortable stay, thoughtfully planned.",
    intro: "A few helpful details to know before your visit.",
    items: [
      "Standard check-in time is 12:00 PM.",
      "Standard check-out time is 11:00 AM.",
      "All guests must present a valid government-issued ID at check-in.",
      "Online payment and pay-at-hotel bookings are accepted.",
      "Rooms and room categories are subject to availability.",
      "Early check-in and late check-out depend on availability and may incur additional charges.",
    ],
  },
  {
    id: "booking",
    label: "Booking & cancellation",
    title: "Before you confirm your stay.",
    intro: "Please check the terms that apply to your particular booking with our team.",
    items: [
      "Room availability and rates depend on your selected dates and room category.",
      "Online payment and payment at the hotel are available booking options.",
      "Contact the hotel for cancellation, amendment, and refund terms before making a reservation.",
      "For group bookings or an extended stay, contact our team to discuss your requirements and the applicable terms.",
    ],
  },
  {
    id: "arrival",
    label: "Check-in / check-out",
    title: "Arrive with everything in place.",
    intro: "All times are local to Jagtial, India (IST).",
    items: [
      "Your room is available for standard check-in from 12:00 PM.",
      "Please plan to check out by 11:00 AM on your departure date.",
      "Bring a valid government-issued ID for each guest staying at the property.",
      "Speak with the front desk about early arrival or a later departure. These requests depend on availability and may involve additional charges.",
    ],
  },
  {
    id: "house",
    label: "House rules",
    title: "A welcoming space for everyone.",
    intro: "A little consideration helps every guest feel at home.",
    items: [
      "Please be considerate of other guests and keep noise at a comfortable level.",
      "Treat the rooms, shared spaces, and property with care.",
      "Follow guidance from our staff and let the front desk know if you need assistance.",
      "For any specific requirements or property rules, check with the hotel before your visit.",
    ],
  },
] as const;

export const faqs = [
  {
    q: "What are the check-in and check-out times?",
    a: "Standard check-in is from 12:00 PM and check-out is by 11:00 AM (IST). Early check-in and late check-out depend on availability and may carry an additional charge.",
  },
  {
    q: "Can I cancel or modify my booking?",
    a: "Cancellation, amendment and refund terms can vary by booking. Please contact the hotel on 98664 42727 or book@vasudhastayinn.com to confirm the terms for your dates before you reserve.",
  },
  {
    q: "Do you accept online payments?",
    a: "Yes. You can pay online or choose to pay at the hotel when you arrive.",
  },
  {
    q: "Is ID proof required at check-in?",
    a: "Yes. Every guest needs a valid government-issued photo ID at check-in.",
  },
  {
    q: "Are group bookings available?",
    a: "Yes. Contact our team with your dates, number of guests and room requirements, and they will discuss availability and the terms for a corporate or group stay.",
  },
  {
    q: "Is parking available?",
    a: "Yes, parking is available at the property, and the front desk is on hand 24/7 to help you on arrival.",
  },
] as const;
