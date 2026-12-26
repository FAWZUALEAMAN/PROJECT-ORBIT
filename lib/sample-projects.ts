// Example catalogue content only. No real owner numbers or registration URLs.
const entries = [
 ["AI Legal Research Assistant","Search Indian legal provisions and retrieve relevant documents using natural language queries.","Artificial Intelligence","Python, Flask, NLP, PostgreSQL","Final Year",true],
 ["Smart Exam Seat Allocation","Automate examination seating plans, room assignment and allocation reports.","Web Development","Python, Flask, PostgreSQL","Final Year",false],
 ["Cyber Risk Assessment Portal","Maintain a risk register, evaluate security risks and track mitigation priorities.","Cybersecurity","React, Express, PostgreSQL","Final Year",true],
 ["Student Performance Analytics","Discover academic trends and visualize student performance with interactive dashboards.","Data Science","Python, Pandas, Streamlit","Final Year",true],
 ["Emergency SOS Companion","Create a mobile-first interface for sending emergency alerts to trusted contacts.","Mobile Development","Flutter, Firebase, Dart","Final Year",true],
 ["Intelligent Energy Monitor","Track energy usage with connected sensors and visualize consumption.","Internet of Things","ESP32, MQTT, Python","Final Year",false],
 ["Campus Helpdesk Chatbot","Answer common campus questions using a searchable knowledge base and a conversational interface.","Artificial Intelligence","Python, FastAPI, NLP, SQLite","Mini Project",true],
 ["Crop Disease Image Classifier","Classify visible crop leaf disease symptoms from example images for educational analysis.","Artificial Intelligence","Python, TensorFlow, OpenCV","IEEE Project",true],
 ["Student Project Booking Portal","Browse academic projects, manage availability and submit registration requests.","Web Development","Java, Spring Boot, PostgreSQL","Major Project",true],
 ["Digital Library Management System","Catalogue books, manage issue and return records, and search library holdings.","Web Development","PERN, PostgreSQL, React","Mini Project",true],
 ["Security Awareness Quiz Platform","Provide interactive security training, practice quizzes and a learning progress dashboard.","Cybersecurity","Python, Django, PostgreSQL","Mini Project",true],
 ["Compliance Audit Tracker","Organize evidence, audit findings and remediation actions in one dashboard.","Cybersecurity","Flask, SQLAlchemy, Chart.js","Final Year",false],
 ["Retail Sales Forecasting","Analyze historical sales and estimate future demand using time-series models.","Data Science","Python, Pandas, scikit-learn","IEEE Project",true],
 ["Public Transport Analysis Dashboard","Explore routes, demand patterns and service availability using sample transport data.","Data Science","Python, Plotly, Streamlit","Major Project",true],
 ["Campus Event Companion","Explore upcoming college events, schedules and announcements from a mobile interface.","Mobile Development","Flutter, Firebase","Mini Project",false],
 ["Personal Expense Tracker","Record spending, set budgets and view category-wise expense summaries on mobile.","Mobile Development","Kotlin, Room, Android Studio","Final Year",true],
 ["Smart Irrigation Prototype","Monitor soil moisture and control a prototype watering schedule using sensor readings.","Internet of Things","ESP32, Arduino IDE, MQTT","Mini Project",true],
 ["Air Quality Monitoring Station","Collect environmental readings and display sensor trends on a web dashboard.","Internet of Things","Raspberry Pi, Python, MQTT","IEEE Project",true]
] as const;
export const sampleProjects=entries.map(([title,description,domain,stack,type,available],i)=>({
 id:"DEMO-"+String(i+1).padStart(3,"0"),title,description,domain,stack,type,available,published:true,
 phone:"",whatsapp:"",form:"",image:"",sample:true
}));
