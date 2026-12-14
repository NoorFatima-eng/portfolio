/* =====================================================
   PROJECT DATA
   To add a project: copy one object, change the text,
   put its screenshots in /img and list them in `shots`.
   ===================================================== */
const projects = [
  {
    id: "mentaxia",
    title: ["Mentaxia"],
    tech: ["Flutter", "Flask", "MongoDB", "Groq API", "Whisper"],
    desc: "An AI-powered mental health counseling platform. A Groq-based chatbot with custom safety guardrails, AI-assisted appointment booking, Whisper speech-to-text transcription and ZegoCloud live therapy sessions.",
    repo: "https://github.com/NoorFatima-eng",
    shots: [
      { img: "img/login_as.png", desc: "Choose whether to sign in as a counselor or a patient." },
      { img: "img/login.png", desc: "Sign in to your account." },
      { img: "img/patient_dashboard.png", desc: "The home screen, with quick access to everything. Book Now opens the counselor list, AI Support launches the chatbot, Relaxing Exercises opens guided activities, and the Learning Center offers mental health articles and wellness resources." },
      { img: "img/patient_account.png", desc: "Manage your personal information, update your profile and customize app preferences from one place." },
      { img: "img/available_counselor.png", desc: "Browse qualified counselors, view their specialization, ratings and consultation fee, then pick one to book a therapy session." },
      { img: "img/book.png", desc: "Select a date and time, describe your concern and confirm your appointment with the chosen counselor." },
      { img: "img/therapy_screen.png", desc: "View your therapy history, join upcoming sessions, open session transcripts and notes, or quickly rebook with the same counselor." },
      { img: "img/codered.png", desc: "An AI chatbot that gives real-time emotional support. If self-harm or suicide-related messages are detected, the Code Red mechanism activates, sending supportive notifications and keeping the user in conversation." },
      { img: "img/appointment.png", desc: "The chatbot can schedule therapy appointments from natural language requests, book the session with the selected counselor and confirm it right inside the chat." },
      { img: "img/chat.png", desc: "Chat securely with your counselor before and after sessions. A session stays marked Unpaid until the consultation fee is paid, after which voice and video calling become available for live counseling." },
      { img: "img/transcript.png", desc: "Open the transcript of completed sessions for future reference. Patients control transcript privacy and can give the counselor temporary access when needed." },
      { img: "img/doctor_dashboard.png", desc: "The doctor dashboard gives an overview of appointments, upcoming consultations and patient activity. Counselors can manage their schedule, track consultation statistics and upload mental health resources for patients." },
      { img: "img/appointment_screen.png", desc: "Manage daily appointments across pending, upcoming and rescheduled sessions. Doctors can accept or decline requests, check the patient's mood, start sessions and mark consultations as completed." },
      { img: "img/session_detail.png", desc: "See full patient information and session details, add private session notes, open transcripts and patient notes, or reschedule and manage sessions from a single screen." },
      { img: "img/doctor_availabilityscreen.png", desc: "Doctors set their available days and time slots. Patients only see the selected availability, so appointments can be booked only when the doctor is free." },
      { img: "img/doctor_profile.png", desc: "Doctors manage their professional profile: personal information, specialization, consultation fee, clinic location and profile picture. They can also log out securely or delete their account." }
    ]
  },
  {
    id: "automation",
    title: ["Workflow", "Automation"],
    tech: ["n8n", "OpenAI", "APIs", "Webhooks"],
    desc: "End-to-end n8n pipelines that bring in OpenAI and custom AI agents for email automation, YouTube Shorts generation and other scheduled business workflows.",
    repo: "https://github.com/NoorFatima-eng",
    shots: [
      { img: "img/email_automation.png", desc: "An email workflow that sends personalized emails to contacts stored in Google Sheets. It prevents duplicates by tracking delivery status and updates the sheet after every successful send." },
      { img: "img/post.png", desc: "A content workflow that writes professional LinkedIn posts from real-time web research and creates a matching AI-generated image. The full package is delivered to the user by email." },
      { img: "img/scrapping.png", desc: "A workflow that scrapes YouTube video data through the Apify API for a search query. The extracted insights are processed and stored in Google Sheets for content research." },
      { img: "img/copywritefree.png", desc: "An end-to-end automation that creates and publishes YouTube Shorts from copyright-free footage, background music and AI-generated motivational quotes, then tracks everything in Google Sheets." },
      { img: "img/quotes.png", desc: "A workflow that uses AI to generate motivational quotes and stores them in Google Sheets. The quotes later feed the YouTube Shorts pipeline with no manual work." },
      { img: "img/youtube.png", desc: "The full Shorts pipeline: AI quotes combined with copyright-free footage and music, uploaded to YouTube and tracked in Google Sheets without any manual editing." },
             { img: "img/booking_workflow.png", desc: "A booking workflow for an AI voice agent. A Retell AI webhook sends the request to n8n, Google Calendar is checked for availability, and if the slot is free an event is created and a confirmation is returned to the agent." }
    ]
  },
  {
    id: "lms",
    title: ["Lead Management", "System"],
    tech: ["n8n", "Groq AI", "Google Sheets", "Gmail", "Google Calendar"],
    desc: "A lead management system for a real estate agency. Website enquiries are saved to Google Sheets, a Groq-powered n8n workflow sorts each lead as buyer, seller or renter, rates how urgent it is, and sends a personal reply with a booking link. Hot leads alert the agent instantly, while follow-ups and booking tracking run on their own.",
    repo: "https://github.com/NoorFatima-eng",
    shots: [
      { img: "img/lead_site.png", desc: "EstateFlow, the real estate website that brings the leads in. Visitors browse properties and reach the agent through the Contact form." },
      { img: "img/lead_form.png", desc: "The enquiry form collects name, email, phone, whether the visitor is buying or renting, the property, timeline, budget and a message. Submitting it sends the lead straight into the n8n workflow." },
      { img: "img/lead_workflow.png", desc: "Three n8n workflows run the system. The main one takes the lead through a webhook, saves it to Google Sheets and hands it to a Groq LLM. A JavaScript step reads the AI answer, with a safe fallback if it fails, then Gmail sends the reply, the sheet is updated, and a Switch emails the agent when the lead is hot. Below it sit the follow-up flow and the booking tracker." },
      { img: "img/lead_sheet.png", desc: "Every lead lands in the EstateFlow Leads sheet, with AI-filled fields for lead type, urgency, budget, timeline and a short summary. It also tracks the status, when the reply went out, whether a call is booked and how many follow-ups were sent." },
      { img: "img/lead_email.png", desc: "The lead gets a friendly, personal reply written by AI from their own message, ending with a link to book a time on the agent's calendar. If they have not replied or booked after an hour, an automatic follow-up goes out." }
    ]
  },
  {
    id: "blockvote",
    title: ["BlockVote"],
    tech: ["Python", "AES", "RSA", "Blockchain"],
    desc: "An information security project: a blockchain voting system built to protect vote integrity. A custom chain with AES encryption and RSA cryptography flags any unauthorized tampering with votes the moment it happens.",
    repo: "https://github.com/NoorFatima-eng",
    shots: [
      { img: "img/register.png", desc: "Users register with their name and CNIC, which are combined to generate a unique Voter ID. The CNIC is used only to generate the ID and is not stored." },
      { img: "img/voteID.png", desc: "After registration, a unique Voter ID is generated and handed to the user. It is used for secure login and vote casting across the platform." },
      { img: "img/voterlogin.png", desc: "Voters sign in with their Voter ID and password, so only registered users can reach the blockchain voting portal and cast a vote." },
      { img: "img/castvote.png", desc: "After logging in, voters select a candidate from the ballot. Each vote is digitally signed with the voter's RSA private key before it is recorded on the blockchain, so it cannot be altered after submission." },
      { img: "img/casted.png", desc: "Once submitted, the vote is permanently recorded and cannot be modified or deleted. The system verifies the RSA signature, encrypts the vote with AES and validates voter authenticity through a Zero-Knowledge Proof, then returns a blockchain receipt as proof." },
      { img: "img/result.png", desc: "The results dashboard shows live vote counts straight from the blockchain, refreshing automatically. It highlights the current leader and offers both graph and table views for transparent, tamper-proof results." },
      { img: "img/admin.png", desc: "Administrators enter a secret access key along with their username and password. Every login attempt is logged and monitored to prevent unauthorized access." },
      { img: "img/adminp.png", desc: "A central admin panel for managing candidates, verifying RSA signatures and auditing every blockchain record. It validates each block to make sure all recorded votes stay intact." },
      { img: "img/test.png", desc: "Every vote is stored as its own blockchain transaction, linked to the previous block through cryptographic hashes. The audit panel checks block integrity, proof-of-work, encrypted votes and RSA signatures, so any attempt to alter election data is detected immediately." }
    ]
  }
];

