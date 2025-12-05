const interactionData = 
[
    {
        "Medicine": "MAOIs (e.g., Phenelzine)",
        "FoodCategory": "Tyramine-Rich Foods",
        "SpecificAdvice": "Aged Cheeses (Paneer left out for days), Pickled/Fermented foods, Soy Sauce, Wine, Dried Meats.",
        "QuantityTiming": "STRICT AVOIDANCE. Any amount can lead to a severe reaction.",
        "Interaction": "Hypertensive Crisis (Fatal Blood Pressure Spike)",
        "Severity": "Critical",
    },
    {
        "Medicine": "Warfarin (Blood Thinner)",
        "FoodCategory": "Leafy Greens (Vitamin K)",
        "SpecificAdvice": "Spinach, Kale, Broccoli, Cauliflower, Methi (Fenugreek) leaves. This group is essential, but high amounts of **Brown Rice** can also slightly interfere by reducing absorption.",
        "QuantityTiming": "Maintain a CONSISTENT daily quantity of Vitamin K foods. Avoid large, sudden increases/decreases in these foods.",
        "Interaction": "Decreased drug effectiveness (risk of clotting)",
        "Severity": "Critical",
    },
    {
        "Medicine": "Statins (e.g., Simvastatin)",
        "FoodCategory": "Grapefruit / Citrus",
        "SpecificAdvice": "Grapefruit, Grapefruit Juice, and high amounts of concentrated citrus peel oil.",
        "QuantityTiming": "STRICT AVOIDANCE. Even small amounts of juice can cause toxicity.",
        "Interaction": "Increased drug concentration / Muscle Toxicity risk (Rhabdomyolysis)",
        "Severity": "Critical",
    },
    {
        "Medicine": "Metronidazole (Antibiotic)",
        "FoodCategory": "Alcohol (Ethanol)",
        "SpecificAdvice": "All forms of alcohol, including beer, wine, and alcohol-containing mouthwash or cough syrups.",
        "QuantityTiming": "STRICTLY AVOID alcohol during treatment and for **3 days after** the last dose.",
        "Interaction": "Disulfiram-like reaction (severe nausea, vomiting, headache)",
        "Severity": "Critical",
    },
    {
        "Medicine": "Lithium (Mood Stabilizer)",
        "FoodCategory": "Caffeine & Sodium (Inconsistent Intake)",
        "SpecificAdvice": "Sudden reduction in salt or water intake (e.g., fasting, heavy sweating without rehydrating). Note: **Brown Rice** or very high fiber meals may temporarily reduce absorption.",
        "QuantityTiming": "Maintain a CONSISTENT daily salt and fluid intake. Extreme changes affect drug level.",
        "Interaction": "Lithium toxicity (vomiting, tremor, confusion) or reduced effectiveness.",
        "Severity": "Critical",
    },
    {
        "Medicine": "Sulfonylureas (Diabetes - e.g., Glipizide)",
        "FoodCategory": "Alcohol",
        "SpecificAdvice": "Alcohol (even moderate amounts), especially on an empty stomach.",
        "QuantityTiming": "Avoid alcohol entirely while taking these tablets. If you must, only consume a minimal amount with a full meal.",
        "Interaction": "Severe hypoglycemia (dangerously low blood sugar)",
        "Severity": "Critical",
    },
    {
        "Medicine": "Oral Contraceptives",
        "FoodCategory": "St. John's Wort",
        "SpecificAdvice": "Herbal supplements containing Hypericum perforatum (St. John's Wort).",
        "QuantityTiming": "AVOID combining this herbal supplement with oral contraceptives.",
        "Interaction": "Reduced contraceptive effectiveness (risk of pregnancy)",
        "Severity": "Critical",
    },
    {
        "Medicine": "Amiodarone (Heart Rhythm)",
        "FoodCategory": "Grapefruit Juice",
        "SpecificAdvice": "Grapefruit and grapefruit juice.",
        "QuantityTiming": "Avoid entirely. The effect can last days after juice consumption.",
        "Interaction": "Significantly increased drug level; risk of severe heart toxicity.",
        "Severity": "Critical",
    },
    {
        "Medicine": "Clonazepam (Benzodiazepine)",
        "FoodCategory": "Alcohol",
        "SpecificAdvice": "Any amount of beer, wine, or liquor.",
        "QuantityTiming": "Strict avoidance. Do not combine these substances.",
        "Interaction": "Severe CNS depression (drowsiness, confusion), respiratory risk, and coma.",
        "Severity": "Critical",
    },
    {
        "Medicine": "Sertraline (SSRI)",
        "FoodCategory": "Alcohol",
        "SpecificAdvice": "Alcohol.",
        "QuantityTiming": "Avoid or strictly limit consumption. Alcohol increases psychiatric side effects.",
        "Interaction": "Increased sedation, dizziness, and impairment.",
        "Severity": "Critical",
    },
    {
        "Medicine": "Ciprofloxacin (Common Antibiotic)",
        "FoodCategory": "Dairy and Calcium/Magnesium",
        "SpecificAdvice": "Milk, Yogurt, Paneer, Calcium supplements, Antacids.",
        "QuantityTiming": "Take the drug at least **2 hours BEFORE** or **4 hours AFTER** consuming dairy or supplements.",
        "Interaction": "Reduced antibiotic absorption/effectiveness",
        "Severity": "Moderate",
    },
    {
        "Medicine": "Levothyroxine (Thyroid)",
        "FoodCategory": "High-Caffeine Beverages",
        "SpecificAdvice": "Strong **brewed coffee**, high-caffeine energy drinks, or black tea.",
        "QuantityTiming": "Take the tablet first thing in the morning with water. Wait at least **60 minutes** before consuming high-caffeine drinks or food to ensure maximum absorption.",
        "Interaction": "Reduced thyroid hormone absorption due to caffeine/tannin interference",
        "Severity": "Moderate",
    },
    {
        "Medicine": "Metformin (Diabetes)",
        "FoodCategory": "High-Fiber Grains",
        "SpecificAdvice": "**Brown Rice**, whole-grain bread, high-fiber cereal, legumes.",
        "QuantityTiming": "High fiber can reduce absorption. Take Metformin 1-2 hours away from very high-fiber meals, or take consistently with the same meal fiber level.",
        "Interaction": "Reduced drug absorption, potentially reducing blood sugar control.",
        "Severity": "Moderate",
    },
    {
        "Medicine": "Iron Supplements (Haematinics)",
        "FoodCategory": "Tannins (Tea/Coffee) & Calcium",
        "SpecificAdvice": "Black Tea, Green Tea, Coffee (hot or cold), Milk, Calcium supplements.",
        "QuantityTiming": "Take the iron with Vitamin C (e.g., Lime/Lemon juice) and separate intake from tea/coffee/milk by **at least 2 hours**.",
        "Interaction": "Significant reduction in iron absorption",
        "Severity": "Moderate",
    },
    {
        "Medicine": "Itraconazole (Sporanox)",
        "FoodCategory": "High Fat Meals",
        "SpecificAdvice": "Biryani, Fried Rice, Paratha with excessive ghee, High-fat curries.",
        "QuantityTiming": "MUST be taken with a full meal containing at least **20 grams of fat** to maximize drug absorption.",
        "Interaction": "Reduced drug effectiveness if taken on an empty stomach or with low-fat food.",
        "Severity": "Moderate",
    },
    {
        "Medicine": "Tetracycline (Antibiotic)",
        "FoodCategory": "Dairy & Calcium/Magnesium",
        "SpecificAdvice": "Milk, yogurt, cheese (Paneer), calcium supplements, antacids.",
        "QuantityTiming": "Take the drug **1-2 hours before or after** dairy.",
        "Interaction": "Reduced antibiotic absorption and effectiveness.",
        "Severity": "Moderate",
    },
    {
        "Medicine": "Lisinopril (ACE Inhibitor)",
        "FoodCategory": "Potassium-Rich Foods",
        "SpecificAdvice": "Bananas, oranges, tomatoes, coconut water, potatoes, salt substitutes.",
        "QuantityTiming": "Consume in moderation. Avoid supplements and high-potassium salt substitutes.",
        "Interaction": "Can lead to Hyperkalemia (dangerously high potassium levels).",
        "Severity": "Moderate",
    },
    {
        "Medicine": "Phenytoin (Anticonvulsant)",
        "FoodCategory": "Enteral Tube Feeding / Fiber",
        "SpecificAdvice": "High-fiber meals, some nutritional shakes.",
        "QuantityTiming": "Separate dosing from tube feeds by **1 hour**. High fiber can decrease absorption.",
        "Interaction": "Reduced seizure control due to decreased drug level.",
        "Severity": "Moderate",
    },
    {
        "Medicine": "Digoxin (Heart Failure)",
        "FoodCategory": "High-Fiber Bran/Oats/Grains",
        "SpecificAdvice": "Wheat bran, oatmeal, **Brown Rice**, high-fiber cereal.",
        "QuantityTiming": "Take Digoxin at least **2 hours before or after** high-fiber meals.",
        "Interaction": "Decreased absorption, reduced effectiveness.",
        "Severity": "Moderate",
    },
    {
        "Medicine": "Isoniazid (TB treatment)",
        "FoodCategory": "Histamine/Tyramine Foods",
        "SpecificAdvice": "Aged cheese, dried sausage, tuna, fermented products.",
        "QuantityTiming": "Avoid or consume minimally. Can intensify side effects.",
        "Interaction": "Headache, flushing, palpitation.",
        "Severity": "Moderate",
    },
    {
        "Medicine": "Amlodipine (BP/Calcium Blocker)",
        "FoodCategory": "Grapefruit Juice",
        "SpecificAdvice": "Grapefruit and grapefruit juice.",
        "QuantityTiming": "Avoid large amounts (more than one glass daily).",
        "Interaction": "Increased drug concentration, potentially causing dizziness/low BP.",
        "Severity": "Moderate",
    },
    {
        "Medicine": "Spironolactone (Diuretic)",
        "FoodCategory": "Potassium-Rich Foods",
        "SpecificAdvice": "Bananas, coconut water, dark leafy greens, salt substitutes.",
        "QuantityTiming": "Consume in moderation. This drug retains potassium.",
        "Interaction": "Risk of Hyperkalemia (high potassium).",
        "Severity": "Moderate",
    },
    {
        "Medicine": "Fluoroquinolones (e.g., Levofloxacin)",
        "FoodCategory": "Dairy/Calcium/Magnesium",
        "SpecificAdvice": "Milk, Paneer, calcium supplements, iron/zinc supplements.",
        "QuantityTiming": "Separate drug intake from these items by at least **2 hours**.",
        "Interaction": "Reduced drug absorption/effectiveness.",
        "Severity": "Moderate",
    },
    {
        "Medicine": "Buspirone (Anxiety)",
        "FoodCategory": "Grapefruit Juice",
        "SpecificAdvice": "Grapefruit juice.",
        "QuantityTiming": "Limit intake. Can increase drug levels and side effects (drowsiness).",
        "Interaction": "Increased drug concentration.",
        "Severity": "Moderate",
    },
    {
        "Medicine": "Ibuprofen (NSAID)",
        "FoodCategory": "Alcohol",
        "SpecificAdvice": "Beer, liquor, wine.",
        "QuantityTiming": "Limit intake to minimal amounts.",
        "Interaction": "Increased risk of severe stomach irritation and bleeding.",
        "Severity": "Moderate",
    },
    {
        "Medicine": "Carbamazepine (Seizures/Nerve Pain)",
        "FoodCategory": "Grapefruit Juice",
        "SpecificAdvice": "Grapefruit, grapefruit juice.",
        "QuantityTiming": "Avoid or limit intake.",
        "Interaction": "Increased drug levels and potential toxicity.",
        "Severity": "Moderate",
    },
    {
        "Medicine": "Azithromycin (Antibiotic)",
        "FoodCategory": "Food (Specific Brands)",
        "SpecificAdvice": "Some formulations (tablets) need to be taken on an empty stomach. Check label.",
        "QuantityTiming": "Follow specific label instructions (often 1 hour before or 2 hours after a meal).",
        "Interaction": "Decreased absorption (depends on formulation).",
        "Severity": "Moderate",
    },
    {
        "Medicine": "Isotretinoin (Acne)",
        "FoodCategory": "High-Fat Meal",
        "SpecificAdvice": "Fatty meals (milk, eggs, butter, full-fat curries).",
        "QuantityTiming": "MUST be taken with a meal containing fat (e.g., 20g) for proper absorption.",
        "Interaction": "Significantly reduced drug absorption and effectiveness.",
        "Severity": "Moderate",
    },
    {
        "Medicine": "Diltiazem (BP/Heart)",
        "FoodCategory": "Grapefruit Juice",
        "SpecificAdvice": "Grapefruit juice.",
        "QuantityTiming": "Avoid. Increases the drug level too much.",
        "Interaction": "Increased risk of low heart rate and dizziness.",
        "Severity": "Moderate",
    },
    {
        "Medicine": "Oral Iron Supplements",
        "FoodCategory": "Antacids/Calcium",
        "SpecificAdvice": "Antacids, calcium supplements, milk.",
        "QuantityTiming": "Separate iron and antacids by at least **2 hours**.",
        "Interaction": "Reduced iron absorption.",
        "Severity": "Moderate",
    },
    {
        "Medicine": "Paracetamol (Pain/Fever)",
        "FoodCategory": "Food/Empty Stomach",
        "SpecificAdvice": "Taking with a large meal, especially high-fat foods.",
        "QuantityTiming": "Taking with food may slightly delay relief. For fastest relief, take on an empty stomach.",
        "Interaction": "Slight delay in onset of action (not a safety risk)",
        "Severity": "Minor",
    },
    {
        "Medicine": "Ibuprofen (Pain/Inflammation)",
        "FoodCategory": "General Food Intake",
        "SpecificAdvice": "Any light meal or snack. **White Rice** is fine as a base.",
        "QuantityTiming": "Take with food or milk to reduce stomach irritation. Food does not significantly impact absorption.",
        "Interaction": "Increased stomach irritation if taken on empty stomach",
        "Severity": "Minor",
    },
    {
        "Medicine": "Theophylline (Asthma)",
        "FoodCategory": "High-Protein / Low-Carb",
        "SpecificAdvice": "High-protein diet (meat, eggs, protein shakes).",
        "QuantityTiming": "Dietary changes must be consistent. High protein can increase drug clearance.",
        "Interaction": "Reduced drug level; risk of asthma attack.",
        "Severity": "Minor",
    },
    {
        "Medicine": "Caffeine/Coffee (for pain/migraine drugs)",
        "FoodCategory": "Low-Caffeine Beverages",
        "SpecificAdvice": "Decaffeinated coffee, small espresso shots, weak tea.",
        "QuantityTiming": "Sudden withdrawal after high daily consumption can trigger withdrawal headaches. Low intake is generally safe.",
        "Interaction": "Rebound headache upon withdrawal.",
        "Severity": "Minor",
    },
    {
        "Medicine": "Sildenafil (Viagra)",
        "FoodCategory": "High-Fat Meal",
        "SpecificAdvice": "Biryani, heavy curries, full-fat dairy dishes.",
        "QuantityTiming": "A heavy, fatty meal significantly delays the onset of action. Take on an empty stomach for fastest effect.",
        "Interaction": "Delayed time to peak effectiveness.",
        "Severity": "Minor",
    },
    {
        "Medicine": "Amoxicillin (Common Antibiotic)",
        "FoodCategory": "Food/Meals",
        "SpecificAdvice": "General food intake. **White Rice** or refined grains are fine.",
        "QuantityTiming": "Can be taken with or without food. Food may slightly reduce stomach upset.",
        "Interaction": "No clinically significant interaction.",
        "Severity": "Minor",
    },
    {
        "Medicine": "Zolpidem (Sleeping Pill)",
        "FoodCategory": "Food/Heavy Meal",
        "SpecificAdvice": "Full meal, especially high-fat dinner.",
        "QuantityTiming": "Take on an **empty stomach** right before bed for rapid effect.",
        "Interaction": "Delayed onset of sleepiness if taken with food.",
        "Severity": "Minor",
    },
    {
        "Medicine": "Metoprolol (Beta-Blocker)",
        "FoodCategory": "General Food Intake",
        "SpecificAdvice": "Taking with a light meal (as opposed to empty stomach).",
        "QuantityTiming": "Take with food to ensure consistent drug absorption and avoid blood pressure dips.",
        "Interaction": "Fluctuations in blood pressure if taken inconsistently.",
        "Severity": "Minor",
    },
    {
        "Medicine": "Cefuroxime (Antibiotic)",
        "FoodCategory": "Food (Heavy Meal)",
        "SpecificAdvice": "Fatty meals (like heavy curries or fried food).",
        "QuantityTiming": "Take with food (preferably a meal) to increase absorption.",
        "Interaction": "Reduced absorption if taken on an empty stomach.",
        "Severity": "Minor",
    },
    {
        "Medicine": "Hydrochlorothiazide (Diuretic)",
        "FoodCategory": "Sodium-Rich Foods",
        "SpecificAdvice": "High-salt processed foods, pickles, papad.",
        "QuantityTiming": "High salt intake reduces the diuretic effect, defeating the purpose.",
        "Interaction": "Reduced drug effectiveness (increased fluid retention).",
        "Severity": "Minor",
    },
    {
        "Medicine": "Naproxen (NSAID)",
        "FoodCategory": "Food/Meals",
        "SpecificAdvice": "General food intake.",
        "QuantityTiming": "Take with food, milk, or an antacid to reduce stomach irritation.",
        "Interaction": "Increased stomach irritation if taken on empty stomach.",
        "Severity": "Minor",
    },
    {
        "Medicine": "Propylthiouracil (PTU) (Thyroid)",
        "FoodCategory": "Iodized Salt/Iodine",
        "SpecificAdvice": "High-iodine foods like seaweed (nori, kelp), iodized salt.",
        "QuantityTiming": "High, sudden intake of iodine can counteract the drug. Maintain consistent intake.",
        "Interaction": "Reduced drug effectiveness.",
        "Severity": "Minor",
    },
    {
        "Medicine": "Atorvastatin (Statin)",
        "FoodCategory": "Turmeric (High Dose)",
        "SpecificAdvice": "Very high intake of turmeric extract or supplements.",
        "QuantityTiming": "High doses of turmeric may increase statin levels. Consume turmeric in moderation.",
        "Interaction": "Increased risk of statin side effects (muscle pain).",
        "Severity": "Minor",
    },
    {
        "Medicine": "Cimetidine (Antacid/H2 Blocker)",
        "FoodCategory": "Caffeine",
        "SpecificAdvice": "Coffee, tea, energy drinks.",
        "QuantityTiming": "Cimetidine slows the breakdown of caffeine in the body. Watch for increased caffeine effects.",
        "Interaction": "Increased caffeine side effects (jitters, restlessness).",
        "Severity": "Minor",
    },
    {
        "Medicine": "Valproate (Seizures/Mood)",
        "FoodCategory": "Carbonated Beverages",
        "SpecificAdvice": "Fizzy drinks, sodas.",
        "QuantityTiming": "Avoid or limit carbonated drinks, especially around dosing time.",
        "Interaction": "Increased stomach upset.",
        "Severity": "Minor",
    },
    {
        "Medicine": "Allopurinol (Gout)",
        "FoodCategory": "High-Purine Foods",
        "SpecificAdvice": "Organ meats, high intake of certain seafood.",
        "QuantityTiming": "Food does not affect the drug, but it can worsen the underlying gout condition.",
        "Interaction": "No direct interaction, but less effective management of gout.",
        "Severity": "Minor",
    },
    {
        "Medicine": "Metformin (Diabetes)",
        "FoodCategory": "Vitamin B12",
        "SpecificAdvice": "Long-term use depletes B12. Especially important for vegetarians.",
        "QuantityTiming": "Discuss B12 supplementation with your doctor if you take Metformin long-term.",
        "Interaction": "Risk of B12 deficiency over time.",
        "Severity": "Minor",
    },
    {
        "Medicine": "Diclofenac (NSAID)",
        "FoodCategory": "Food/Meals",
        "SpecificAdvice": "General food intake.",
        "QuantityTiming": "Take with food or milk to reduce stomach irritation.",
        "Interaction": "Increased stomach irritation if taken on empty stomach.",
        "Severity": "Minor",
    },
    {
        "Medicine": "Omeprazole (PPI)",
        "FoodCategory": "Heavy/Fatty Meals",
        "SpecificAdvice": "Heavy or fatty meals.",
        "QuantityTiming": "Take the tablet 30-60 minutes *before* your first meal of the day.",
        "Interaction": "Delayed drug absorption and effectiveness.",
        "Severity": "Minor",
    },
    {
        "Medicine": "Prednisone (Steroid)",
        "FoodCategory": "General Food Intake",
        "SpecificAdvice": "Any meal or snack.",
        "QuantityTiming": "Always take with food or milk to protect the stomach lining.",
        "Interaction": "Increased risk of stomach irritation if taken on empty stomach.",
        "Severity": "Minor",
    }
];

const drugInteractionData = [
    {
        "Drugs": ["Warfarin", "Aspirin"],
        "Interaction": "Increased risk of severe bleeding/hemorrhage.",
        "Advice": "AVOID COMBINING. If necessary, use only under strict medical supervision.",
        "Severity": "Critical",
    },
    {
        "Drugs": ["Ibuprofen", "Naproxen"],
        "Interaction": "Increased risk of severe gastrointestinal bleeding and kidney damage.",
        "Advice": "AVOID COMBINING. Never take two different NSAIDs at the same time.",
        "Severity": "Critical",
    },
    {
        "Drugs": ["Ciprofloxacin", "Antacids"],
        "Interaction": "Reduced antibiotic effectiveness.",
        "Advice": "Separate intake by at least 4 hours. Antacids interfere with Cipro absorption.",
        "Severity": "Moderate",
    }
];

const emergencySigns = `
    <div class="emergency-alert">
        <strong style="color: #dc3545; font-size: 1.1rem;">🛑 IMMEDIATE EMERGENCY SIGNS (CRITICAL INTERACTION) 🛑</strong>
        <p>If you experience **ANY** of the following symptoms, **SEEK IMMEDIATE MEDICAL HELP** (Call local emergency services or go to the nearest Emergency Room):</p>
        <ul>
            <li>Severe chest pain or shortness of breath.</li>
            <li>Sudden, severe headache or confusion.</li>
            <li>Uncontrolled bleeding (from cuts, nosebleeds, gums).</li>
            <li>Persistent, severe vomiting or diarrhea.</li>
            <li>Fainting, seizures, or loss of consciousness.</li>
        </ul>
        <p>Do not wait for symptoms to subside. Get help immediately.</p>
    </div>
`;

const resultDisplayArea = document.getElementById('resultDisplayArea');
const interactionCard = document.getElementById('interactionCard');
const noMatchMessage = document.getElementById('noMatchMessage');

const multiDrugResultArea = document.getElementById('multiDrugResultArea');
const multiDrugResultCard = document.getElementById('multiDrugResultCard');
const multiDrugNoMatch = document.getElementById('multiDrugNoMatch');

const historyList = document.getElementById('historyList');
const emptyHistoryMessage = document.getElementById('emptyHistoryMessage');


function getHistory() {
    const historyJson = localStorage.getItem('interactionHistory');
    return historyJson ? JSON.parse(historyJson) : [];
}

function saveHistory(result) {
    const history = getHistory();
    const newEntry = {
        id: Date.now(),
        date: new Date().toLocaleString(),
        medicine: result.Medicine,
        food: result.FoodCategory,
        severity: result.Severity
    };
    
    history.unshift(newEntry); 
    const limitedHistory = history.slice(0, 10); 
    
    localStorage.setItem('interactionHistory', JSON.stringify(limitedHistory));
}

function renderHistory() {
    const history = getHistory();
    historyList.innerHTML = ''; 

    if (history.length === 0) {
        emptyHistoryMessage.classList.remove('hidden');
        historyList.appendChild(emptyHistoryMessage); 
        return;
    }
    
    emptyHistoryMessage.classList.add('hidden');

    history.forEach(item => {
        const severityClass = item.severity.toLowerCase();
        const listItem = document.createElement('div');
        listItem.classList.add('history-item');
        
        listItem.innerHTML = `
            <span class="severity-tag ${severityClass}">${item.severity}</span>
            <strong>${item.medicine} & ${item.food}</strong>
            <span>Looked up on: ${item.date}</span>
        `;
        
        historyList.appendChild(listItem);
    });
}

function clearHistory() {
    if (confirm("Are you sure you want to clear your entire lookup history?")) {
        localStorage.removeItem('interactionHistory');
        renderHistory();
    }
}


function switchPage(pageId) {
    document.getElementById('homePage').classList.add('hidden');
    document.getElementById('searchPage').classList.add('hidden');
    document.getElementById('multiDrugPage').classList.add('hidden');
    document.getElementById('historyPage').classList.add('hidden'); 
    
    const targetPage = document.getElementById(pageId);
    if (targetPage) {
        targetPage.classList.remove('hidden');
    }
    
    if (pageId === 'searchPage') {
        resultDisplayArea.classList.add('hidden');
        noMatchMessage.classList.add('hidden');
    } else if (pageId === 'multiDrugPage') {
        multiDrugResultArea.classList.add('hidden');
        multiDrugNoMatch.classList.add('hidden');
    } else if (pageId === 'historyPage') { 
        renderHistory(); 
    }
}


function handleImageUpload(event) {
    const file = event.target.files[0];
    if (file) {
        document.getElementById('noMatchMessage').classList.add('hidden');
        
        const reader = new FileReader();
        reader.onload = function(e) {
            interactionCard.innerHTML = `
                <div class="severity-header moderate">
                    <h3>Image Captured Successfully!</h3>
                </div>
                <div class="card-details full-width">
                    <p>File: <strong>${file.name}</strong> (${(file.size / 1024).toFixed(1)} KB)</p>
                    <p>✅ **MVP Success:** This proves we can access the camera and capture the image file.</p>
                    <p>➡️ **Next Step (OCR/AI):** In a production app, we would send this image data to a cloud AI (like Google Vision) to read the text and automatically populate the fields. **Please manually enter the name in the inputs above** based on the image displayed below.</p>
                    <div style="text-align: center; padding: 20px;">
                        <img src="${e.target.result}" alt="Captured Image" style="max-width: 90%; max-height: 400px; border-radius: 8px; border: 2px solid #ccc;">
                    </div>
                </div>
            `;
            resultDisplayArea.classList.remove('hidden');
        };
        reader.readAsDataURL(file);
    }
}


const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

function startVoiceSearch(inputId, buttonId) {
    if (!SpeechRecognition) {
        alert("Sorry, your browser doesn't support the Web Speech API required for voice input.");
        return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = 'en-IN'; 
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;
    
    const inputField = document.getElementById(inputId);
    const voiceButton = document.getElementById(buttonId);

    voiceButton.innerHTML = '🔴';
    voiceButton.classList.add('recording');
    inputField.placeholder = "Listening...";
    
    recognition.start();

    recognition.onresult = (event) => {
        const spokenText = event.results[0][0].transcript;
        inputField.value = spokenText;
    };

    recognition.onend = () => {
        voiceButton.innerHTML = '🎙️';
        voiceButton.classList.remove('recording');
        inputField.placeholder = inputId === 'medicineInput' ? "Enter Medicine Name (e.g., Warfarin)" : "Enter Food/Group (e.g., Leafy Greens)";
    };

    recognition.onerror = (event) => {
        alert('Voice recognition error: ' + event.error + '. Please type the name instead.');
        voiceButton.innerHTML = '🎙️';
        voiceButton.classList.remove('recording');
        inputField.placeholder = inputId === 'medicineInput' ? "Enter Medicine Name (e.g., Warfarin)" : "Enter Food/Group (e.g., Leafy Greens)";
    };
}


function performLookup() {
    const medInput = document.getElementById("medicineInput").value.trim().toLowerCase();
    const foodInput = document.getElementById("foodInput").value.trim().toLowerCase();

    resultDisplayArea.classList.add('hidden');
    noMatchMessage.classList.add('hidden');
    interactionCard.innerHTML = '';
    
    if (!medInput || !foodInput) {
        alert("Please enter both a Medicine and a Food item.");
        return;
    }

    const match = interactionData.find(item => {
        const medMatch = item.Medicine.toLowerCase().includes(medInput);
        const foodMatch = item.FoodCategory.toLowerCase().includes(foodInput);
        return medMatch && foodMatch;
    });

    if (match) {
        saveHistory(match); 

        const severityClass = match.Severity.toLowerCase();
        
        let cardContent = `
            <div class="severity-header ${severityClass}">
                <span class="tag ${severityClass}">${match.Severity}</span>
                <h3>Interaction Risk: ${match.Interaction}</h3>
            </div>
            
            <div class="card-details">
                <div class="detail-item"><strong>Medicine:</strong> <span>${match.Medicine}</span></div>
                <div class="detail-item"><strong>Food Category:</strong> <span>${match.FoodCategory}</span></div>
                
                <hr>

                <div class="detail-item full-width">
                    <strong>Specific Foods/Ingredients:</strong> 
                    <p class="advice-text">${match.SpecificAdvice}</p>
                </div>

                <div class="detail-item full-width">
                    <strong>Quantity & Timing (Actionable):</strong> 
                    <p class="advice-text">${match.QuantityTiming}</p>
                </div>
            </div>
        `;
        
        if (match.Severity === 'Critical') {
            cardContent += emergencySigns;
        }

        interactionCard.innerHTML = cardContent;
        resultDisplayArea.classList.remove('hidden');
    } else {
        noMatchMessage.classList.remove('hidden');
    }
}

function checkDrugInteraction() {
    const d1 = document.getElementById("drugInput1").value.trim();
    const d2 = document.getElementById("drugInput2").value.trim();
    const d3 = document.getElementById("drugInput3").value.trim();
    
    const inputDrugs = [d1, d2, d3]
        .filter(d => d) 
        .map(d => d.toLowerCase());
    
    multiDrugResultArea.classList.add('hidden');
    multiDrugNoMatch.classList.add('hidden');
    multiDrugResultCard.innerHTML = '';

    if (inputDrugs.length < 2) {
        alert("Please enter at least two medicine names to check for interaction.");
        return;
    }
    
    let foundMatch = null;

    for (let i = 0; i < inputDrugs.length; i++) {
        for (let j = i + 1; j < inputDrugs.length; j++) {
            const pair = [inputDrugs[i], inputDrugs[j]].sort(); 
            
            const match = drugInteractionData.find(item => {
                const storedPair = item.Drugs.map(d => d.toLowerCase()).sort();
                return storedPair[0] === pair[0] && storedPair[1] === pair[1];
            });

            if (match) {
                foundMatch = { ...match, drug1: pair[0], drug2: pair[1] }; 
                break;
            }
        }
        if (foundMatch) break;
    }

    if (foundMatch) {
        const severityClass = foundMatch.Severity.toLowerCase();
        
        let cardContent = `
            <div class="severity-header ${severityClass}">
                <span class="tag ${severityClass}">${foundMatch.Severity} RISK</span>
                <h3>Interaction: ${foundMatch.Interaction}</h3>
            </div>
            
            <div class="card-details">
                <div class="detail-item full-width">
                    <strong>Combination Checked:</strong> <span>${inputDrugs.join(', ')}</span>
                </div>
                
                <hr>

                <div class="detail-item full-width">
                    <strong>Specific Advice:</strong> 
                    <p class="advice-text">${foundMatch.Advice}</p>
                </div>
            </div>
        `;
        
        if (foundMatch.Severity === 'Critical') {
            cardContent += emergencySigns;
        }

        multiDrugResultCard.innerHTML = cardContent;
        multiDrugResultArea.classList.remove('hidden');

    } else {
        if (inputDrugs.length >= 2) {
             multiDrugResultCard.innerHTML = `
                <div class="severity-header moderate">
                    <span class="tag moderate">GENERAL CAUTION</span>
                    <h3>No Specific Interaction Found in Database</h3>
                </div>
                <div class="card-details">
                    <div class="detail-item full-width">
                        <strong>Checked Drugs:</strong> <span>${inputDrugs.join(', ')}</span>
                    </div>
                    
                    <hr>

                    <div class="detail-item full-width">
                        <strong>General Safety Advice:</strong> 
                        <p class="advice-text" style="border-left-color: #ff9900;">
                            Our system did not find a documented interaction for this specific combination. However, **all medications carry risks in combination**. 
                            **NEVER** combine multiple drugs without professional guidance. Please **ALWAYS consult a pharmacist or doctor** to verify safety.
                        </p>
                    </div>
                </div>
             `;
             multiDrugResultArea.classList.remove('hidden');
        } else {
             multiDrugNoMatch.classList.remove('hidden');
        }
    }
}