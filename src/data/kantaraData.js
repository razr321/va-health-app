export const healthSummary = {
  title: "Comprehensive Patient Health Summary and Lab Results (2015-2025)",
  date: "Nov 14, 2025",
  type: "Patient Health Summary",
  preview:
    "The document comprises two patient health summaries, one generated on September 10, 2025, from Weill Cornell Medicine, Columbia P...",
  body: `Here is a summary of your recent health reports, explained in simple terms to help you and your family understand them better. It's a lot of information, so let's focus on the most important points.`,
  keyPoints: [
    {
      title: "Prediabetes",
      text: "Your recent blood tests show your A1c sugar levels are a bit high (5.8% and 6.3% in recent years), indicating prediabetes. This means your blood sugar is higher than normal but not yet at diabetes levels. It's a key area for us to focus on together.",
    },
    {
      title: "Cholesterol and Heart Health",
      text: 'Your latest tests show your "bad" cholesterol (LDL) and triglycerides (another type of fat in your blood) are a little high, and your "good" cholesterol (HDL) is a bit low. This suggests a need to pay attention to your heart health.',
    },
    {
      title: "Colon Health",
      text: "You've had colon polyps removed in the past, and one was a tubular adenoma. It's important to continue regular screenings as advised by your doctor to keep an eye on this.",
    },
    {
      title: "Vitamin B12",
      text: "While your very latest B12 level (657 pg/mL) is normal, it was low in the past. Continue monitoring this with your doctor.",
    },
  ],
};

export const goals = [
  {
    category: "APPOINTMENT",
    priority: "HIGH",
    description:
      "Schedule a follow-up appointment with your doctor to discuss recent lab results, particularly focusing on prediabetes and cholesterol levels.",
    timeline: "Immediate",
    status: "Pending",
    created: "December 5, 2025",
  },
  {
    category: "LIFESTYLE",
    priority: "HIGH",
    description:
      "Increase daily physical activity by incorporating a 30-minute walk or light exercise routine to help manage blood sugar and cholesterol.",
    timeline: "Immediate",
    status: "Pending",
    created: "December 5, 2025",
  },
  {
    category: "DIET",
    priority: "HIGH",
    description:
      "Adopt a heart-healthy diet focusing on reducing saturated fats, increasing fiber intake, and incorporating more fruits and vegetables.",
    timeline: "Immediate",
    status: "Pending",
    created: "December 5, 2025",
  },
];

export const medications = {
  unknown: [
    {
      name: "IPRATROPIUM 0.06% nasal spray",
      dosage: "1-2 sprays",
      frequency: "3 times a day",
      prescriber: "Dr. Richard Ellison",
    },
    {
      name: "albuterol 108 (90 BASE) mcg/act inhaler",
      dosage: "1-2 puffs",
      frequency: "Q6H PRN",
      prescriber: "Dr. Richard Ellison",
    },
  ],
  active: [
    {
      name: "Metformin 500mg tablet",
      dosage: "1 tablet",
      frequency: "Twice daily with meals",
      prescriber: "Dr. Richard Ellison",
    },
    {
      name: "Lisinopril 10mg tablet",
      dosage: "1 tablet",
      frequency: "Once daily",
      prescriber: "Dr. Richard Ellison",
    },
  ],
  inactive: [
    {
      name: "Amoxicillin 500mg capsule",
      dosage: "1 capsule",
      frequency: "3 times a day for 10 days",
      prescriber: "Dr. Richard Ellison",
    },
  ],
};

export const careTeam = {
  doctors: [
    {
      name: "Dr. David Hernandez",
      specialty: "Orthopaedic Specialist",
      location: "New York",
      rating: 4.9,
      experience: "22 years",
      practices: [
        "VA New York Harbor Healthcare System",
        "Manhattan Orthopedic Associates",
      ],
      about:
        "Dr. David Hernandez is a highly experienced orthopaedic specialist with over 22 years of experience in joint replacement surgery, sports medicine, and spinal disorders. He completed his fellowship in advanced joint replacement at the Hospital for Special Surgery.",
      expertise: [
        "Joint Replacement Surgery",
        "Sports Medicine",
        "Spinal Disorders",
        "Arthroscopic Surgery",
        "Trauma & Fracture Management",
      ],
    },
  ],
};

export const labCategories = [
  {
    name: "Blood",
    count: 23,
    biomarkers: [
      { name: "White Blood Cell Count", value: 6.6, unit: "Thousand/uL", status: "normal", refMin: 3.8, refMax: 10.8, rangeMax: 14, date: "September 7, 2025" },
      { name: "Red Blood Cell Count", value: 4.75, unit: "Million/uL", status: "normal", refMin: 4.0, refMax: 5.5, rangeMax: 7, date: "September 7, 2025" },
      { name: "Hemoglobin", value: 13.5, unit: "g/dL", status: "normal", refMin: 12.0, refMax: 16.0, rangeMax: 20, date: "September 7, 2025" },
      { name: "Hematocrit", value: 41.2, unit: "%", status: "normal", refMin: 36, refMax: 46, rangeMax: 60, date: "September 7, 2025" },
      { name: "MCV", value: 86.7, unit: "fL", status: "normal", refMin: 80, refMax: 100, rangeMax: 120, date: "September 7, 2025" },
      { name: "MCH", value: 28.4, unit: "pg", status: "normal", refMin: 27, refMax: 33, rangeMax: 40, date: "September 7, 2025" },
    ],
  },
  { name: "Bone Health", count: 10, biomarkers: [] },
  { name: "Diabetes Panel", count: 4, biomarkers: [] },
  { name: "Electrolytes", count: 9, biomarkers: [] },
  { name: "Heart", count: 8, biomarkers: [] },
  { name: "Infections", count: 1, biomarkers: [] },
];

export const healthNotes = [
  {
    category: "General",
    priority: "HIGH",
    text: "ECG taken on 29-Jun-25. Will need to share via whatsapp with Dr. A this week",
    date: "6/29/2024",
    author: "Patient",
  },
  {
    category: "Medical",
    priority: "HIGH",
    text: "Saturation probe readings are showing below 97% since yesterday. I have a mild wheeze too. Need to consult a Respiratory Medicine specialist. Can you help",
    date: "6/28/2024",
    author: "Patient",
  },
  {
    category: "General",
    priority: "MEDIUM",
    text: "I have to meet the dietician on 6-Jul-25. This is a self reminder",
    date: "6/25/2024",
    author: "Patient",
  },
  {
    category: "Feedback",
    priority: "LOW",
    text: "I had my first call with the PCA. The call lasted for 10 mins. I am finding this very engaging and motivating to stay on top of my health. Kudos to the team!",
    date: "",
    author: "Patient",
  },
];

export const vitalSigns = [
  { label: "Heart Rate", value: "91bpm", icon: "heart" },
  { label: "Oxygen Saturation", value: "99%", icon: "wind" },
  { label: "Height", value: "175.3cm", icon: "ruler" },
  { label: "Weight", value: "77.6kg", icon: "scale" },
  { label: "Blood Pressure", value: "Not recorded", icon: "gauge" },
  { label: "Temperature", value: "Not recorded", icon: "thermometer" },
];

export const environmentData = {
  location: "New York, United States",
  date: "Monday, April 6th, 2026",
  temp: 9,
  high: 12,
  condition: "Partly Cloudy",
  precipitation: "0 mm",
  precipChance: "Low",
  aqi: 40,
  aqiLabel: "Good (US EPA AQI)",
  aqiDriver: "O₃",
  radiation: "22.41 MJ",
  pollutants: [
    { name: "PM₂.₅", value: "2 μg/m³", status: "Within WHO 24h" },
    { name: "PM₁₀", value: "2 μg/m³", status: "Within WHO 24h" },
    { name: "O₃", value: "95 μg/m³", status: "Within WHO 8h" },
    { name: "NO₂", value: "7 μg/m³", status: "Within WHO 24h" },
  ],
  tempHistory: [23, 27, 20, 13, 22, 19, 14],
  tempForecast: [12, 8, 9],
  historyLabels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
  forecastLabels: ["Mon", "Tue", "Wed"],
};

export const chatMessages = [
  {
    role: "user",
    text: "What levels should I watch for",
    time: "11:56 AM",
  },
  {
    role: "ai",
    text: `Certainly, here's a summary of important health metrics for this patient:\n\n**Key Health Metrics to Watch:**\n\n· **Hemoglobin A1c (HbA1c):**\n  · Recent Level: 5.8% (Sept 2025), indicating **prediabetes**\n  · Trend: Was 6.3% (July 2023); monitoring for diabetes risk is important.\n\n· **Cholesterol Levels:**\n  · LDL ("bad" cholesterol) is elevated\n  · HDL ("good" cholesterol) is below optimal\n  · Triglycerides are higher than recommended\n  · Continue monitoring and consider dietary adjustments.`,
    time: "11:56 AM",
  },
];

export const cannedAIResponses = [
  "Based on your health records, I'd recommend discussing your prediabetes management plan with your care team. Your A1c levels have shown improvement from 6.3% to 5.8%, which is encouraging. Keep monitoring your diet and exercise routine.",
  "Looking at your lab results, your blood cell counts are all within normal range. Your white blood cell count of 6.6 Thousand/uL and hemoglobin of 13.5 g/dL indicate healthy blood function. Continue your regular check-ups.",
  "Your vital signs show a heart rate of 91bpm and oxygen saturation of 99%, both within acceptable ranges. I'd recommend tracking your blood pressure regularly since we don't have recent readings on file.",
];
