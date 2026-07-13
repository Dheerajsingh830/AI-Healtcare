/* ==========================================================
   VITALIS AI — script.js
   Sections: Cursor & scroll fx | Reveal animations | Counters
   | Symptom Analysis Engine | BMI Calculator
   ========================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------------- Custom cursor ---------------- */
  const cursorDot = document.getElementById('cursorDot');
  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    window.addEventListener('mousemove', (e) => {
      cursorDot.style.left = e.clientX + 'px';
      cursorDot.style.top = e.clientY + 'px';
    });
    document.querySelectorAll('a, button, .quick-tag, input, select, textarea').forEach(el => {
      el.addEventListener('mouseenter', () => {
        cursorDot.style.width = '34px';
        cursorDot.style.height = '34px';
        cursorDot.style.background = 'rgba(74,222,156,0.15)';
      });
      el.addEventListener('mouseleave', () => {
        cursorDot.style.width = '18px';
        cursorDot.style.height = '18px';
        cursorDot.style.background = 'transparent';
      });
    });
  }

  /* ---------------- Scroll progress + navbar ---------------- */
  const scrollProgress = document.getElementById('scrollProgress');
  const navbar = document.getElementById('navbar');

  const onScroll = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    scrollProgress.style.width = pct + '%';
    navbar.classList.toggle('scrolled', scrollTop > 40);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------------- Reveal-on-scroll ---------------- */
  const revealEls = document.querySelectorAll('.reveal-up');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('visible'), i * 60);
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  revealEls.forEach(el => revealObserver.observe(el));

  /* ---------------- Vitals counters ---------------- */
  const counters = document.querySelectorAll('.vital-num');
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCount(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  counters.forEach(c => counterObserver.observe(c));

  function animateCount(el) {
    const target = parseInt(el.dataset.count, 10);
    const duration = 1400;
    const start = performance.now();
    function tick(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(eased * target);
      if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  /* ---------------- Quick tag chips ---------------- */
  const symptomInput = document.getElementById('symptomInput');
  document.querySelectorAll('.quick-tag').forEach(tag => {
    tag.addEventListener('click', () => {
      symptomInput.value = tag.dataset.tags;
      symptomInput.focus();
    });
  });

  /* ================================================
     SYMPTOM ANALYSIS ENGINE
     Curated by the developer (Dheeraj). Educational only.
     ================================================ */

  const EMERGENCY_KEYWORDS = [
    'chest pain', 'difficulty breathing', 'shortness of breath', 'chest tightness',
    'severe bleeding', 'unconscious', 'unresponsive', 'blue lips', 'slurred speech',
    'severe head injury', 'seizure', 'suicidal', 'coughing blood', 'can\'t breathe',
    'cannot breathe', 'paralysis', 'stroke', 'confusion', 'severe allergic reaction',
    'anaphylaxis', 'sudden weakness', 'weakness on one side', 'difficulty speaking',
    'face drooping', 'fainting repeatedly'
  ];

  const CONDITIONS = [
    {
      name: 'Common Cold',
      symptoms: ['runny nose', 'sneezing', 'sore throat', 'mild cough', 'congestion', 'cough', 'nasal congestion'],
      severity: 'mild',
      description: 'A common viral infection of the upper respiratory tract. Usually resolves on its own within a week.',
      cure: [
        'Rest and stay hydrated with warm fluids',
        'Use steam inhalation or a humidifier for congestion',
        'Gargle warm salt water for a sore throat',
        'Over-the-counter decongestants or antihistamines can ease symptoms'
      ],
      seeDoctor: 'If symptoms last beyond 10 days or fever exceeds 101.5°F (38.6°C).'
    },
    {
      name: 'Influenza (Flu)',
      symptoms: ['fever', 'chills', 'body ache', 'muscle ache', 'fatigue', 'cough', 'sore throat', 'headache'],
      severity: 'moderate',
      description: 'A viral infection that attacks the respiratory system, usually more intense than a common cold.',
      cure: [
        'Rest as much as possible and stay well hydrated',
        'Take paracetamol/acetaminophen for fever and body ache (as directed)',
        'Isolate from others for the first few days to avoid spreading it',
        'Eat light, warm, nutrient-dense meals'
      ],
      seeDoctor: 'If high fever persists beyond 3 days, or breathing becomes difficult.'
    },
    {
      name: 'Migraine',
      symptoms: ['headache', 'sensitivity to light', 'nausea', 'throbbing head pain', 'sensitivity to sound', 'blurred vision'],
      severity: 'moderate',
      description: 'A neurological condition causing intense, often one-sided, throbbing headaches, sometimes with visual disturbances.',
      cure: [
        'Rest in a dark, quiet room',
        'Apply a cold compress to the forehead or neck',
        'Stay hydrated and avoid known triggers (skipped meals, certain foods, stress)',
        'Over-the-counter pain relief can help early in an episode'
      ],
      seeDoctor: 'If migraines become frequent, severe, or are accompanied by vision loss or confusion.'
    },
    {
      name: 'Food Poisoning',
      symptoms: ['nausea', 'vomiting', 'diarrhea', 'stomach pain', 'stomach cramps', 'fever', 'abdominal pain'],
      severity: 'moderate',
      description: 'An intestinal infection typically caused by contaminated food or water.',
      cure: [
        'Sip clear fluids and oral rehydration solution frequently',
        'Eat bland foods (rice, toast, bananas) once vomiting subsides',
        'Avoid dairy, caffeine, alcohol, and fatty foods for a few days',
        'Rest and allow the digestive system to recover'
      ],
      seeDoctor: 'If there is blood in stool/vomit, high fever, or signs of dehydration (dizziness, dry mouth, little urination).'
    },
    {
      name: 'Acid Reflux (GERD)',
      symptoms: ['heartburn', 'acid reflux', 'chest burning', 'sour taste', 'burning in chest', 'indigestion', 'bloating'],
      severity: 'mild',
      description: 'Stomach acid flows back into the esophagus, causing a burning sensation in the chest or throat.',
      cure: [
        'Avoid large meals; eat smaller, more frequent portions',
        'Avoid lying down immediately after eating',
        'Cut back on spicy, fried, and acidic foods, caffeine, and alcohol',
        'Antacids can provide short-term relief'
      ],
      seeDoctor: 'If symptoms occur more than twice a week or interfere with swallowing.'
    },
    {
      name: 'Allergic Rhinitis',
      symptoms: ['sneezing', 'itchy eyes', 'watery eyes', 'runny nose', 'nasal congestion', 'itchy throat'],
      severity: 'mild',
      description: 'An allergic reaction, often to pollen, dust, or pet dander, causing inflammation of the nasal passages.',
      cure: [
        'Identify and avoid known allergens where possible',
        'Use saline nasal rinses to clear irritants',
        'Antihistamines can reduce sneezing and itching',
        'Keep windows closed during high-pollen periods'
      ],
      seeDoctor: 'If symptoms are persistent year-round or significantly affect sleep and daily life.'
    },
    {
      name: 'Urinary Tract Infection (UTI)',
      symptoms: ['burning urination', 'frequent urination', 'pelvic pain', 'cloudy urine', 'urgency to urinate', 'lower abdominal pain'],
      severity: 'moderate',
      description: 'A bacterial infection anywhere along the urinary tract, most often the bladder.',
      cure: [
        'Drink plenty of water to help flush bacteria',
        'Urinate frequently and avoid holding it in',
        'Avoid caffeine and alcohol which can irritate the bladder',
        'Cranberry products may help prevent recurrence'
      ],
      seeDoctor: 'UTIs generally need antibiotics — see a doctor promptly, especially with fever or back pain.'
    },
    {
      name: 'Dehydration',
      symptoms: ['dizziness', 'dry mouth', 'fatigue', 'dark urine', 'thirst', 'headache', 'low energy'],
      severity: 'mild',
      description: 'Occurs when the body loses more fluid than it takes in, affecting normal bodily functions.',
      cure: [
        'Sip water steadily throughout the day rather than large amounts at once',
        'Use oral rehydration solutions if dehydration is due to illness or heat',
        'Reduce caffeine and alcohol intake',
        'Rest in a cool environment'
      ],
      seeDoctor: 'If confusion, rapid heartbeat, or minimal urination occurs — seek care promptly.'
    },
    {
      name: 'Iron-Deficiency Anemia',
      symptoms: ['fatigue', 'pale skin', 'weakness', 'shortness of breath', 'dizziness', 'cold hands', 'brittle nails'],
      severity: 'moderate',
      description: 'A condition where the blood lacks enough healthy red blood cells due to low iron levels.',
      cure: [
        'Increase iron-rich foods: leafy greens, legumes, red meat, fortified cereals',
        'Pair iron-rich meals with vitamin C to improve absorption',
        'Iron supplements may be recommended after a blood test confirms deficiency',
        'Avoid tea/coffee immediately around meals as they reduce iron absorption'
      ],
      seeDoctor: 'A blood test is needed to confirm anemia — consult a doctor for proper diagnosis and dosage.'
    },
    {
      name: 'Generalized Anxiety',
      symptoms: ['anxiety', 'restlessness', 'racing thoughts', 'trouble sleeping', 'rapid heartbeat', 'excessive worry', 'irritability'],
      severity: 'moderate',
      description: 'A pattern of persistent, excessive worry that can affect daily functioning and physical wellbeing.',
      cure: [
        'Practice slow, deep breathing or grounding exercises during anxious moments',
        'Maintain a consistent sleep schedule and limit caffeine',
        'Regular physical activity can meaningfully reduce anxiety symptoms',
        'Talking to a trusted person or therapist can help process ongoing stress'
      ],
      seeDoctor: 'If anxiety persistently interferes with daily life, a mental health professional can help.'
    },
    {
      name: 'Insomnia',
      symptoms: ['trouble sleeping', 'difficulty falling asleep', 'waking up at night', 'daytime fatigue', 'restlessness'],
      severity: 'mild',
      description: 'Difficulty falling or staying asleep, often linked to stress, habits, or screen exposure.',
      cure: [
        'Keep a consistent sleep and wake time, even on weekends',
        'Avoid screens and caffeine for at least an hour before bed',
        'Keep the bedroom cool, dark, and quiet',
        'Try relaxation techniques like light stretching or reading before bed'
      ],
      seeDoctor: 'If insomnia persists beyond a few weeks and affects daily functioning.'
    },
    {
      name: 'Sinusitis',
      symptoms: ['facial pain', 'nasal congestion', 'headache', 'thick nasal discharge', 'reduced smell', 'pressure behind eyes'],
      severity: 'mild',
      description: 'Inflammation of the sinus cavities, often following a cold or allergy flare-up.',
      cure: [
        'Use steam inhalation and warm compresses on the face',
        'Saline nasal sprays or rinses can clear blocked passages',
        'Stay hydrated to thin mucus',
        'Rest and avoid irritants like smoke'
      ],
      seeDoctor: 'If symptoms last beyond 10 days or are accompanied by high fever.'
    },
    {
      name: 'Conjunctivitis (Pink Eye)',
      symptoms: ['red eyes', 'itchy eyes', 'watery eyes', 'eye discharge', 'gritty feeling in eyes'],
      severity: 'mild',
      description: 'Inflammation of the eye\'s outer membrane, often viral, bacterial, or allergic in origin.',
      cure: [
        'Apply a clean, cool compress to the eyes',
        'Avoid touching or rubbing the eyes; wash hands frequently',
        'Avoid sharing towels or pillowcases while symptomatic',
        'Discontinue contact lens use until symptoms clear'
      ],
      seeDoctor: 'If there is significant pain, vision changes, or thick discharge — bacterial cases may need antibiotics.'
    },
    {
      name: 'Bronchitis',
      symptoms: ['persistent cough', 'chest congestion', 'wheezing', 'mucus', 'mild fever', 'fatigue', 'cough'],
      severity: 'moderate',
      description: 'Inflammation of the bronchial tubes, often following a respiratory infection.',
      cure: [
        'Rest and stay well hydrated to loosen mucus',
        'Use a humidifier or warm steam to ease breathing',
        'Avoid smoke and other airway irritants',
        'Honey and warm fluids can soothe a persistent cough'
      ],
      seeDoctor: 'If cough lasts more than 3 weeks or is accompanied by high fever or blood.'
    },
    {
      name: 'Skin Allergy / Contact Dermatitis',
      symptoms: ['itchy skin', 'red rash', 'skin rash', 'swelling', 'hives', 'skin irritation'],
      severity: 'mild',
      description: 'An inflammatory skin reaction, often triggered by contact with an irritant or allergen.',
      cure: [
        'Identify and avoid the triggering substance',
        'Apply a fragrance-free moisturizer or calamine lotion',
        'A cool compress can reduce itching and swelling',
        'Antihistamines may help with itching and hives'
      ],
      seeDoctor: 'If swelling spreads to the face/throat or breathing is affected — seek urgent care immediately.'
    },
    {
      name: 'Muscle Strain',
      symptoms: ['muscle pain', 'muscle ache', 'joint pain', 'stiffness', 'swelling', 'limited movement', 'back pain'],
      severity: 'mild',
      description: 'Overstretching or tearing of muscle fibers, commonly from overexertion or poor posture.',
      cure: [
        'Rest the affected area and avoid strenuous activity for a few days',
        'Apply ice for the first 48 hours, then switch to gentle heat',
        'Gentle stretching once acute pain subsides',
        'Over-the-counter pain relief can ease discomfort'
      ],
      seeDoctor: 'If pain is severe, or a joint appears deformed or cannot bear weight.'
    },
    {
      name: 'Gastritis',
      symptoms: ['stomach pain', 'bloating', 'nausea', 'burning stomach', 'loss of appetite', 'indigestion', 'abdominal pain'],
      severity: 'moderate',
      description: 'Inflammation of the stomach lining, often from irritants, infection, or stress.',
      cure: [
        'Eat smaller, more frequent, bland meals',
        'Avoid spicy, fried, and acidic foods, alcohol, and NSAIDs',
        'Manage stress through relaxation techniques',
        'Antacids can offer temporary relief'
      ],
      seeDoctor: 'If pain is severe, persistent, or accompanied by vomiting blood or black stools.'
    },
    {
      name: 'Hypertension (High Blood Pressure) — Suspected',
      symptoms: ['headache', 'dizziness', 'blurred vision', 'nosebleed', 'chest discomfort', 'fatigue'],
      severity: 'urgent',
      description: 'Elevated blood pressure, which is often symptomless but can present with headaches or dizziness.',
      cure: [
        'Reduce salt intake and processed foods',
        'Engage in regular moderate exercise',
        'Limit alcohol and avoid smoking',
        'Blood pressure should be measured and monitored regularly'
      ],
      seeDoctor: 'Hypertension needs a proper diagnosis with a blood pressure monitor — please consult a doctor.'
    },
    {
      name: 'Viral Fever',
      symptoms: ['fever', 'body ache', 'weakness', 'chills', 'headache', 'fatigue', 'loss of appetite'],
      severity: 'moderate',
      description: 'A fever caused by a viral infection, usually self-limiting within a few days.',
      cure: [
        'Rest and monitor temperature regularly',
        'Stay hydrated with water, soups, and electrolyte drinks',
        'Use paracetamol/acetaminophen for fever as directed on the label',
        'Eat light, easily digestible food'
      ],
      seeDoctor: 'If fever exceeds 103°F (39.4°C), lasts more than 3 days, or is paired with rash or stiff neck.'
    },
    {
      name: 'Tension Headache',
      symptoms: ['headache', 'dull head pain', 'pressure around head', 'scalp tenderness', 'neck tightness'],
      severity: 'mild',
      description: 'A common headache type causing a dull, tight, band-like pressure around the head, often linked to stress or posture.',
      cure: [
        'Rest in a quiet space and gently massage the neck and shoulders',
        'Stay hydrated — even mild dehydration can trigger headaches',
        'Take short breaks from screens and correct posture during desk work',
        'Over-the-counter pain relief can help for occasional episodes'
      ],
      seeDoctor: 'If headaches become frequent, severe, or start disrupting daily life.'
    },
    {
      name: 'Asthma Flare-Up',
      symptoms: ['wheezing', 'shortness of breath', 'chest tightness', 'difficulty breathing', 'cough'],
      severity: 'urgent',
      description: 'A narrowing of the airways that makes breathing difficult, often triggered by allergens, cold air, or exercise.',
      cure: [
        'Use a prescribed inhaler/bronchodilator immediately if you have one',
        'Sit upright and try to stay calm to ease airflow',
        'Move away from potential triggers (smoke, dust, cold air)',
        'Track how often flare-ups happen to share with your doctor'
      ],
      seeDoctor: 'Seek urgent medical care if breathing does not improve with an inhaler or lips/nails turn blue.'
    },
    {
      name: 'Pneumonia — Suspected',
      symptoms: ['fever', 'cough', 'shortness of breath', 'chest pain when breathing', 'chills', 'fatigue'],
      severity: 'urgent',
      description: 'A lung infection that inflames the air sacs, which can fill with fluid and make breathing difficult.',
      cure: [
        'Rest and stay hydrated to help the body fight infection',
        'Monitor temperature and breathing rate closely',
        'Use a humidifier to ease chest congestion',
        'This condition typically needs prescription treatment — do not self-manage for long'
      ],
      seeDoctor: 'See a doctor promptly for chest examination; pneumonia often requires antibiotics or further testing.'
    },
    {
      name: 'Constipation',
      symptoms: ['constipation', 'difficulty passing stool', 'bloating', 'infrequent bowel movements', 'hard stool'],
      severity: 'mild',
      description: 'Infrequent or difficult bowel movements, often linked to low fiber intake or dehydration.',
      cure: [
        'Increase fiber intake through fruits, vegetables, and whole grains',
        'Drink more water throughout the day',
        'Stay physically active — even a daily walk helps',
        'Establish a regular bathroom routine'
      ],
      seeDoctor: 'If constipation lasts more than 2 weeks or comes with severe pain or blood in stool.'
    },
    {
      name: 'Appendicitis — Suspected',
      symptoms: ['stomach pain', 'localized abdominal pain', 'lower right abdominal pain', 'fever', 'nausea', 'loss of appetite'],
      severity: 'urgent',
      description: 'Inflammation of the appendix, often starting as pain near the navel that shifts to the lower right abdomen.',
      cure: [
        'Do not eat or drink in case surgery is needed',
        'Do not take pain relievers, which can mask worsening symptoms',
        'Avoid pressing on or massaging the abdomen',
        'This is a surgical condition — home care is not appropriate'
      ],
      seeDoctor: 'Go to an emergency room promptly — appendicitis usually requires urgent evaluation and possible surgery.'
    },
    {
      name: 'Arthritis (Joint Inflammation)',
      symptoms: ['joint pain', 'joint stiffness', 'joint swelling', 'reduced joint movement', 'morning stiffness'],
      severity: 'mild',
      description: 'Inflammation of one or more joints causing pain and stiffness, which can be short-term or chronic.',
      cure: [
        'Apply gentle heat to stiff joints and cold packs to swollen ones',
        'Stay gently active — motion helps keep joints flexible',
        'Maintain a healthy weight to reduce joint load',
        'Over-the-counter anti-inflammatories may help short term'
      ],
      seeDoctor: 'If joint swelling, pain, or stiffness persists beyond a few weeks.'
    },
    {
      name: 'Thyroid Disorder — Suspected',
      symptoms: ['unexplained fatigue', 'weight gain', 'weight loss', 'cold intolerance', 'hair thinning', 'mood changes'],
      severity: 'moderate',
      description: 'An imbalance in thyroid hormone production that can affect metabolism, energy, and weight.',
      cure: [
        'Keep a log of energy levels, weight changes, and other symptoms to share with a doctor',
        'Maintain balanced nutrition, including adequate iodine',
        'Prioritize consistent sleep, which supports hormonal balance',
        'Thyroid conditions are confirmed with a blood test, not self-diagnosis'
      ],
      seeDoctor: 'A blood test is required to diagnose thyroid issues — please consult a doctor.'
    },
    {
      name: 'Low Blood Pressure / Fainting Spell',
      symptoms: ['dizziness', 'fainting', 'lightheadedness', 'blurred vision', 'weakness', 'low blood pressure'],
      severity: 'moderate',
      description: 'A drop in blood pressure that can cause lightheadedness, blurred vision, or brief loss of consciousness.',
      cure: [
        'Sit or lie down immediately when feeling dizzy or faint',
        'Increase fluid and salt intake slightly (unless advised otherwise by a doctor)',
        'Rise slowly from sitting or lying positions',
        'Avoid standing for long periods in hot environments'
      ],
      seeDoctor: 'If fainting happens repeatedly or is unexplained — this needs prompt medical evaluation.'
    },
    {
      name: 'Ear Infection',
      symptoms: ['ear pain', 'ear ache', 'ear discharge', 'reduced hearing', 'ear pressure'],
      severity: 'mild',
      description: 'Inflammation or infection of the ear, often the middle ear, common after colds.',
      cure: [
        'Apply a warm compress to the affected ear for pain relief',
        'Over-the-counter pain relief can ease discomfort',
        'Avoid inserting anything into the ear canal',
        'Keep the ear dry while symptomatic'
      ],
      seeDoctor: 'If pain is severe, there is discharge, or symptoms last more than 2-3 days.'
    },
    {
      name: 'Diabetes — Suspected',
      symptoms: ['excessive thirst', 'excessive hunger', 'frequent urination', 'unexplained weight loss', 'blurred vision', 'fatigue'],
      severity: 'moderate',
      description: 'A metabolic condition where blood sugar levels are too high, needing confirmation through blood testing.',
      cure: [
        'Reduce refined sugar and processed carbohydrate intake',
        'Stay physically active with regular movement through the day',
        'Track symptoms like thirst, urination frequency, and energy levels',
        'Blood sugar testing is required to confirm — do not self-treat'
      ],
      seeDoctor: 'A fasting blood sugar or HbA1c test is needed — please see a doctor for proper diagnosis.'
    },
    {
      name: 'Dental Infection / Gingivitis',
      symptoms: ['tooth pain', 'swollen gums', 'bleeding gums', 'toothache', 'gum infection'],
      severity: 'mild',
      description: 'Infection or inflammation affecting the teeth or gums, often from plaque buildup or untreated cavities.',
      cure: [
        'Rinse with warm salt water to reduce irritation',
        'Maintain gentle but thorough brushing and flossing',
        'Avoid very hot, cold, or sugary foods on the affected tooth',
        'Over-the-counter pain relief can help temporarily'
      ],
      seeDoctor: 'See a dentist promptly — tooth and gum infections usually need professional treatment.'
    },
    {
      name: 'Nosebleed (Epistaxis)',
      symptoms: ['nosebleed', 'bleeding from nose', 'nasal bleeding'],
      severity: 'mild',
      description: 'Bleeding from the nasal passages, commonly caused by dry air, irritation, or minor trauma.',
      cure: [
        'Sit upright and lean slightly forward, pinching the soft part of the nose for 10 minutes',
        'Avoid tilting the head back, which can cause blood to be swallowed',
        'Use a humidifier if dry air is a frequent trigger',
        'Avoid picking or blowing the nose forcefully afterward'
      ],
      seeDoctor: 'If bleeding is heavy, lasts over 20 minutes, or happens frequently.'
    },
    {
      name: 'Unexplained Weight Loss',
      symptoms: ['unexplained weight loss', 'loss of appetite', 'fatigue', 'weakness'],
      severity: 'moderate',
      description: 'Losing weight without trying can stem from many causes — thyroid disorders, diabetes, digestive issues, or, less commonly, more serious underlying conditions.',
      cure: [
        'Keep a simple log of weight changes and appetite over the past weeks',
        'Maintain regular, nutrient-dense meals in the meantime',
        'Note any other symptoms (fatigue, fever, night sweats) to report to a doctor',
        'This symptom is best evaluated with proper tests rather than guessed at home'
      ],
      seeDoctor: 'Unexplained weight loss over several weeks should always be evaluated by a doctor promptly.'
    },
    {
      name: 'Persistent Night Sweats',
      symptoms: ['night sweats', 'excessive sweating at night', 'waking up drenched in sweat'],
      severity: 'moderate',
      description: 'Repeated episodes of heavy sweating during sleep, which can be linked to infection, hormonal changes, or other underlying causes.',
      cure: [
        'Keep the bedroom cool and use breathable bedding',
        'Track how often night sweats occur and any accompanying symptoms',
        'Avoid alcohol and spicy food close to bedtime, as these can worsen sweating',
        'Stay hydrated to replace fluids lost overnight'
      ],
      seeDoctor: 'If night sweats are frequent or paired with fever, weight loss, or fatigue, see a doctor for evaluation.'
    },
    {
      name: 'Swollen Lymph Nodes',
      symptoms: ['swollen lymph nodes', 'swollen glands', 'neck swelling', 'tender lumps'],
      severity: 'moderate',
      description: 'Enlarged lymph nodes usually signal the immune system responding to a nearby infection.',
      cure: [
        'Rest and allow the body to fight the underlying infection',
        'Apply a warm compress to tender areas for comfort',
        'Stay hydrated and monitor for fever alongside the swelling',
        'Avoid pressing or squeezing swollen nodes'
      ],
      seeDoctor: 'If swelling persists beyond 2 weeks, keeps growing, or is not linked to an obvious infection.'
    },
    {
      name: 'Jaundice — Suspected',
      symptoms: ['yellow skin', 'yellowing of eyes', 'jaundice', 'dark urine', 'pale stool', 'abdominal pain'],
      severity: 'urgent',
      description: 'A yellowing of the skin and eyes caused by a buildup of bilirubin, often linked to liver function.',
      cure: [
        'Avoid alcohol and any unnecessary medications until evaluated',
        'Stay hydrated and rest',
        'Eat light, easily digestible meals',
        'Liver-related symptoms need proper testing rather than home treatment'
      ],
      seeDoctor: 'Jaundice always warrants prompt medical evaluation to identify the underlying cause.'
    },
    {
      name: 'Swollen Legs — Suspected Heart/Kidney Involvement',
      symptoms: ['swollen legs', 'leg swelling', 'ankle swelling', 'shortness of breath', 'fatigue'],
      severity: 'urgent',
      description: 'Fluid retention in the legs can point to underlying heart, kidney, or circulatory issues, especially alongside breathlessness.',
      cure: [
        'Elevate the legs above heart level when resting',
        'Reduce salt intake, which can worsen fluid retention',
        'Monitor for accompanying shortness of breath or chest discomfort',
        'This combination of symptoms should not be managed at home alone'
      ],
      seeDoctor: 'See a doctor promptly, especially if swelling is paired with breathlessness or fatigue.'
    },
    {
      name: 'Palpitations',
      symptoms: ['palpitations', 'racing heart', 'irregular heartbeat', 'fluttering in chest', 'rapid heartbeat'],
      severity: 'moderate',
      description: 'A sensation of a fast, fluttering, or pounding heartbeat, which can stem from anxiety, caffeine, or, less often, a heart rhythm issue.',
      cure: [
        'Sit down, breathe slowly and deeply, and try to stay calm',
        'Reduce caffeine, nicotine, and stimulant intake',
        'Note when palpitations happen (exercise, stress, rest) to share with a doctor',
        'Stay hydrated, as dehydration can contribute to palpitations'
      ],
      seeDoctor: 'See a doctor if palpitations are frequent, prolonged, or accompanied by chest pain, dizziness, or fainting.'
    },
    {
      name: 'Loss of Smell or Taste',
      symptoms: ['loss of smell', 'loss of taste', 'reduced sense of smell', 'reduced sense of taste'],
      severity: 'mild',
      description: 'A reduced or absent sense of smell or taste, commonly linked to viral infections or sinus congestion.',
      cure: [
        'Try gentle smell training with distinct scents (coffee, citrus, mint) a few times a day',
        'Use saline nasal rinses if congestion is contributing',
        'Stay hydrated and rested to support recovery',
        'Be patient — for many viral causes, senses return gradually over weeks'
      ],
      seeDoctor: 'If loss of smell/taste persists beyond 2-3 weeks or occurs with other new symptoms.'
    },
    {
      name: 'Kidney Stone / Urinary Blood — Suspected',
      symptoms: ['blood in urine', 'severe side pain', 'flank pain', 'painful urination', 'lower back pain'],
      severity: 'urgent',
      description: 'Blood in the urine alongside sharp side or back pain can point to a kidney stone or urinary tract issue.',
      cure: [
        'Drink plenty of water unless a doctor has advised fluid restriction',
        'Use a warm compress on the back or side for pain relief',
        'Avoid excess salt and animal protein in the meantime',
        'Pain relief and stone management should be guided by a doctor'
      ],
      seeDoctor: 'Blood in the urine should always be evaluated by a doctor, especially with pain or fever.'
    },
    {
      name: 'Stroke — Emergency Warning Signs',
      symptoms: ['sudden weakness on one side', 'difficulty speaking', 'face drooping', 'confusion', 'slurred speech', 'sudden numbness'],
      severity: 'urgent',
      description: 'Sudden weakness, confusion, or trouble speaking can be signs of a stroke, where every minute of delay matters.',
      cure: [
        'Call emergency services immediately — do not wait to see if symptoms pass',
        'Note the exact time symptoms started; this affects treatment options',
        'Keep the person calm, seated or lying down, and do not give food or drink',
        'Do not attempt to self-treat — this requires emergency medical care'
      ],
      seeDoctor: 'This is a medical emergency. Call emergency services immediately.'
    }
  ];

  const resultArea = document.getElementById('resultArea');
  const analyzeBtn = document.getElementById('analyzeBtn');

  function normalize(str) {
    return str.toLowerCase().trim();
  }

  function analyzeSymptoms(rawInput) {
    const input = normalize(rawInput);

    // Emergency check first
    const isEmergency = EMERGENCY_KEYWORDS.some(k => input.includes(k));

    const userTokens = input.split(/[,.]/).map(s => s.trim()).filter(Boolean);
    if (userTokens.length === 0) return { none: true };

    let best = null;
    let bestScore = 0;

    CONDITIONS.forEach(cond => {
      let matches = 0;
      cond.symptoms.forEach(sym => {
        if (input.includes(sym)) matches++;
        else {
          // fuzzy: check if any user token is contained within a symptom phrase or vice versa
          userTokens.forEach(tok => {
            if (tok.length > 2 && (sym.includes(tok) || tok.includes(sym))) matches++;
          });
        }
      });
      const score = matches / cond.symptoms.length;
      if (score > bestScore) {
        bestScore = score;
        best = cond;
      }
    });

    return { isEmergency, best, score: Math.min(bestScore * 1.6, 1) };
  }

  function renderResult(rawInput) {
    const { isEmergency, best, score, none } = analyzeSymptoms(rawInput);

    if (none) {
      resultArea.innerHTML = `<p class="no-match">Please describe at least one symptom to analyze.</p>`;
      return;
    }

    if (isEmergency) {
      resultArea.innerHTML = `
        <div class="result-card urgent">
          <div class="result-top">
            <span class="result-disease">Emergency Signs Detected</span>
            <span class="severity-badge severity-urgent">Seek Help Now</span>
          </div>
          <p>The symptoms you described may indicate a medical emergency. Please contact emergency
          services or go to the nearest emergency room immediately — this tool cannot safely assess
          urgent conditions.</p>
        </div>`;
      return;
    }

    if (!best || score < 0.18) {
      resultArea.innerHTML = `
        <div class="result-card">
          <p class="no-match">No strong match found in the knowledge base. Try adding more specific
          symptoms, or consult a doctor for a proper diagnosis.</p>
        </div>`;
      return;
    }

    const severityClass = best.severity === 'urgent' ? 'severity-urgent' : best.severity === 'moderate' ? 'severity-moderate' : 'severity-mild';
    const cardClass = best.severity === 'urgent' ? 'result-card urgent' : 'result-card';
    const matchPct = Math.round(score * 100);

    resultArea.innerHTML = `
      <div class="${cardClass}">
        <div class="result-top">
          <span class="result-disease">${best.name}</span>
          <span class="severity-badge ${severityClass}">${best.severity}</span>
        </div>
        <div class="result-match">
          Symptom match: ${matchPct}%
          <div class="match-bar"><div class="match-fill" id="matchFill"></div></div>
        </div>
        <div class="result-block">
          <h4>What it is</h4>
          <p>${best.description}</p>
        </div>
        <div class="result-block">
          <h4>Suggested Cure &amp; Care</h4>
          <ul>${best.cure.map(c => `<li>${c}</li>`).join('')}</ul>
        </div>
        <div class="result-block">
          <h4>When to see a doctor</h4>
          <p>${best.seeDoctor}</p>
        </div>
      </div>
    `;

    requestAnimationFrame(() => {
      const fill = document.getElementById('matchFill');
      if (fill) fill.style.width = matchPct + '%';
    });
  }

  analyzeBtn.addEventListener('click', () => {
    const val = symptomInput.value;
    if (!val || !val.trim()) {
      symptomInput.focus();
      symptomInput.style.borderColor = 'var(--alert)';
      setTimeout(() => symptomInput.style.borderColor = '', 800);
      return;
    }
    renderResult(val);
    document.getElementById('resultArea').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });

  symptomInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      analyzeBtn.click();
    }
  });

  /* ================================================
     BMI CALCULATOR
     ================================================ */

  const heightInput = document.getElementById('heightInput');
  const heightUnit = document.getElementById('heightUnit');
  const heightInches = document.getElementById('heightInches');
  const weightInput = document.getElementById('weightInput');
  const weightUnit = document.getElementById('weightUnit');
  const bmiBtn = document.getElementById('bmiBtn');
  const bmiNumber = document.getElementById('bmiNumber');
  const bmiCategory = document.getElementById('bmiCategory');
  const bmiTip = document.getElementById('bmiTip');
  const gaugeArc = document.getElementById('gaugeArc');

  heightUnit.addEventListener('change', () => {
    if (heightUnit.value === 'ft') {
      heightInches.classList.add('show');
      heightInput.placeholder = '5 (feet)';
    } else {
      heightInches.classList.remove('show');
      heightInput.placeholder = '170';
    }
  });

  const GAUGE_CIRCUMFERENCE = 283; // approx length of the arc path

  function calculateBMI() {
    let heightM;
    const hVal = parseFloat(heightInput.value);
    if (!hVal || hVal <= 0) {
      flashError(heightInput);
      return;
    }

    if (heightUnit.value === 'cm') {
      heightM = hVal / 100;
    } else {
      const inches = parseFloat(heightInches.value) || 0;
      const totalInches = (hVal * 12) + inches;
      heightM = totalInches * 0.0254;
    }

    let weightKg;
    const wVal = parseFloat(weightInput.value);
    if (!wVal || wVal <= 0) {
      flashError(weightInput);
      return;
    }
    weightKg = weightUnit.value === 'kg' ? wVal : wVal * 0.453592;

    const bmi = weightKg / (heightM * heightM);
    displayBMI(bmi);
  }

  function flashError(el) {
    el.style.borderColor = 'var(--alert)';
    el.focus();
    setTimeout(() => el.style.borderColor = '', 800);
  }

  function displayBMI(bmi) {
    const rounded = bmi.toFixed(1);
    let category, color, tip, gaugeFraction;

    if (bmi < 18.5) {
      category = 'Underweight';
      color = '#6FB8FF';
      tip = 'Consider more calorie-dense, nutrient-rich meals and consult a doctor if weight loss is unexplained.';
      gaugeFraction = Math.max(bmi / 40, 0.05);
    } else if (bmi < 25) {
      category = 'Normal weight';
      color = '#4ADE9C';
      tip = 'Great range — maintain it with balanced meals and regular activity.';
      gaugeFraction = bmi / 40;
    } else if (bmi < 30) {
      category = 'Overweight';
      color = '#FFC15E';
      tip = 'Consider more regular physical activity and mindful portion sizes.';
      gaugeFraction = bmi / 40;
    } else {
      category = 'Obese';
      color = '#FF6B6B';
      tip = 'A doctor or dietitian can help build a safe, sustainable plan tailored to you.';
      gaugeFraction = Math.min(bmi / 40, 1);
    }

    bmiNumber.textContent = rounded;
    bmiNumber.style.color = color;
    bmiCategory.textContent = category;

    const offset = GAUGE_CIRCUMFERENCE - (GAUGE_CIRCUMFERENCE * Math.min(gaugeFraction, 1));
    gaugeArc.style.stroke = color;
    gaugeArc.style.strokeDashoffset = offset;

    bmiTip.textContent = tip;
  }

  bmiBtn.addEventListener('click', calculateBMI);
  [heightInput, heightInches, weightInput].forEach(el => {
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') { e.preventDefault(); calculateBMI(); }
    });
  });

  /* ================================================
     BLOOD PRESSURE METER
     Ranges reflect standard adult BP categories,
     compiled by Dheeraj for quick reference only.
     ================================================ */

  const systolicInput = document.getElementById('systolicInput');
  const diastolicInput = document.getElementById('diastolicInput');
  const bpBtn = document.getElementById('bpBtn');
  const bpNumber = document.getElementById('bpNumber');
  const bpCategory = document.getElementById('bpCategory');
  const bpTip = document.getElementById('bpTip');
  const bpNeedle = document.getElementById('bpNeedle');

  function categorizeBP(sys, dia) {
    if (sys > 180 || dia > 120) {
      return {
        label: 'Hypertensive Crisis',
        color: '#FF6B6B',
        tip: 'This reading needs immediate medical attention. Please contact emergency services or a doctor right away.'
      };
    }
    if (sys < 90 || dia < 60) {
      return {
        label: 'Low Blood Pressure',
        color: '#6FB8FF',
        tip: 'Stay hydrated, rise slowly from sitting or lying down, and see a doctor if dizziness or fainting occurs.'
      };
    }
    if (sys < 120 && dia < 80) {
      return {
        label: 'Normal',
        color: '#4ADE9C',
        tip: 'Great range — maintain it with regular activity, balanced meals, and low salt intake.'
      };
    }
    if (sys <= 129 && dia < 80) {
      return {
        label: 'Elevated',
        color: '#8FE3B0',
        tip: 'Not yet high blood pressure, but a good time to tighten up diet, salt intake, and activity levels.'
      };
    }
    if ((sys >= 130 && sys <= 139) || (dia >= 80 && dia <= 89)) {
      return {
        label: 'High Blood Pressure — Stage 1',
        color: '#FFC15E',
        tip: 'Lifestyle changes (less salt, more activity, stress management) are recommended — check in with a doctor.'
      };
    }
    return {
      label: 'High Blood Pressure — Stage 2',
      color: '#FF9F5A',
      tip: 'This is a meaningful elevation — please consult a doctor for evaluation and possible treatment.'
    };
  }

  function calculateBP() {
    const sys = parseFloat(systolicInput.value);
    const dia = parseFloat(diastolicInput.value);

    if (!sys || sys <= 0) { flashError(systolicInput); return; }
    if (!dia || dia <= 0) { flashError(diastolicInput); return; }

    const result = categorizeBP(sys, dia);

    bpNumber.textContent = `${sys}/${dia}`;
    bpNumber.style.color = result.color;
    bpCategory.textContent = result.label;
    bpTip.textContent = result.tip;

    // Needle angle: mapped across systolic range 60-200 mmHg over a 180° semicircle
    const p = Math.min(Math.max((sys - 60) / 140, 0), 1);
    const angle = (180 * p) - 90;
    bpNeedle.setAttribute('transform', `rotate(${angle},100,110)`);
  }

  bpBtn.addEventListener('click', calculateBP);
  [systolicInput, diastolicInput].forEach(el => {
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') { e.preventDefault(); calculateBP(); }
    });
  });

});