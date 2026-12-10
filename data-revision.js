/* ==========================================================================
   IKS Study Hub — Whole Revision Guide Hub (SHSBT26101 Handbook)
   Flowcharts + Spacious 1-Sentence Points + Tables + 60-Second Cheat Sheet
   ========================================================================== */

window.IKS_REVISION_GUIDE = {
  meta: {
    code: "SHSBT26101",
    semester: "Semester I",
    title: "End-Semester Revision Guide (Units 1 – 4)",
    programs: "Integrated-CIEPM / Integrated-EEEM / Integrated-CSAMCC",
    outcomes: [
      { id: "CO1", text: "What IKS means, its scope, and its sources" },
      { id: "CO2", text: "Contributions to science, technology, and society" },
      { id: "CO3", text: "How knowledge passed down through texts, habits, and institutions" },
      { id: "CO4", text: "Modern uses in sustainability, wellness, and systems thinking" }
    ]
  },
  units: [
    {
      id: "rg-u1",
      unitLabel: "RG Unit 1",
      title: "Unit 1: Origin, Geography, Harappa & Science Heritage",
      summary: "Point-wise flowchart + beginner-friendly points for SHSBT26101 Unit 1.",
      sections: [
        {
          heading: "1.1 Nature, Scope & Value for Engineers",
          flowchart: {
            caption: "Flowchart: How IKS Helps Modern Engineers",
            steps: [
              { title: "Bahirmukhi (Outer)", sub: "Observe nature & STEM (Jnana)", tone: "indigo" },
              { title: "Antarmukhi (Inner)", sub: "Reflection → Wisdom (Vijnana)", tone: "accent" },
              { title: "Ethics Filter", sub: "Dharma + Lokasamgraha (public good)", tone: "amber" },
              { title: "Better Tech", sub: "Safe, fair & eco-friendly engineering", tone: "sage" }
            ]
          },
          groups: [
            {
              heading: "Key Points",
              pts: [
                "IKS covers math, astronomy, metalwork, medicine, grammar, architecture, ecology, governance, and philosophy.",
                "Learning is complete only when observational info (<strong>Jnana</strong>) turns into lived wisdom (<strong>Vijnana</strong>).",
                "IKS helps engineers judge technology not only by cost and speed, but also by social welfare (<strong>Lokasamgraha</strong>) and nature balance."
              ]
            }
          ]
        },
        {
          heading: "1.2 Historical Evolution of IKS (6 Periods)",
          flowchart: {
            caption: "Flowchart: 6 Overlapping Historical Periods",
            steps: [
              { title: "Harappan (6000–1500 BCE)", sub: "Grid cities, drains, 1:2:4 bricks", tone: "accent" },
              { title: "Vedic (1500–500 BCE)", sub: "4 Vedas, oral chanting, Sulba Sutras", tone: "amber" },
              { title: "Upanishads (800–200 BCE)", sub: "Brahman, Atman, Karma, Moksha", tone: "indigo" },
              { title: "Classical (200 BCE–1200 CE)", sub: "Aryabhata, Sushruta, Panini, Iron Pillar", tone: "indigo" },
              { title: "Medieval (1200–1700 CE)", sub: "Indo-Islamic mix, Bhakti & Sufi", tone: "sage" },
              { title: "Colonial & Modern (1700+)", sub: "1947 → IITs, Green Rev, Yoga/Ayurveda", tone: "sage" }
            ]
          },
          table: {
            headers: ["Period", "Timeline", "Key Highlights"],
            rows: [
              ["Harappan Civilization", "6000 – 1500 BCE", "Grid cities, covered drains, Dholavira reservoirs, standard bricks/weights, copper-bronze, Mesopotamia sea trade."],
              ["Vedic Period", "1500 – 500 BCE", "Four Vedas (Rig, Yajur, Sama, Atharva), strict oral memory, early calendars, Sulba Sutras, cosmic order (Rita)."],
              ["Upanishadic Period", "800 – 200 BCE", "Inward inquiry: Brahman, Atman, Karma, Maya, Moksha, and study of consciousness."],
              ["Classical Period", "200 BCE – 1200 CE", "Golden Age: Aryabhata, Brahmagupta, Bhaskara; Charaka & Sushruta; Panini; Iron Pillar; Kalidasa; Ajanta & Ellora."],
              ["Medieval Period", "1200 – 1700 CE", "Indian + Islamic synthesis (buildings, music, astronomy); Bhakti (Kabir, Mirabai, Tulsidas, Guru Nanak) & Sufi."],
              ["Colonial & Modern Era", "1700 CE – Present", "Native institutions weakened under British rule → post-1947 modern science (IITs, Green Revolution, IT) + Yoga/Ayurveda."]
            ]
          }
        },
        {
          heading: "1.3 Harappan Stages, Engineering & Crafts",
          flowchart: {
            caption: "Flowchart: 3 Harappan Stages + Craft Split",
            steps: [
              { title: "Early (6000–2600 BCE)", sub: "Wheat/barley farm villages", tone: "accent" },
              { title: "Mature (2600–1900 BCE)", sub: "Harappa, Mohenjo-daro, Dholavira, Lothal", tone: "indigo" },
              { title: "Late (1900–1500 BCE)", sub: "Climate/river shift → smaller villages", tone: "sage" }
            ],
            branches: [
              { title: "Pyrotechnology (Uses Fire)", tone: "accent", pts: ["1:2:4 fired bricks, painted terracotta pottery", "Copper/bronze smelting (lost-wax), faience & glazed steatite beads"] },
              { title: "Non-Pyrotechnology (No Fire)", tone: "sage", pts: ["Chert blades & cube weights, carnelian bead drilling", "Shell bangles, cotton spinning/weaving, woodwork, river farming"] }
            ]
          },
          groups: [
            {
              heading: "Civic & Public Health Highlights",
              pts: [
                "Cities separated an elevated <strong>Citadel</strong> (granaries, public halls, Great Bath) from a <strong>Lower Town</strong> with straight grid streets.",
                "Home baths drained through terracotta pipes into covered brick street drains with manholes and soak pits.",
                "Dry <strong>Dholavira</strong> built stepped rock-cut rainwater reservoirs, check dams, and rain channels.",
                "Kiln-fired bricks used a uniform <strong>1:2:4 ratio</strong> (thickness:width:length); chert weights used binary and decimal steps."
              ]
            }
          ]
        },
        {
          heading: "1.4 Geography as a Channel for Trade & Ideas",
          flowchart: {
            caption: "Flowchart: Three Geographic Corridors",
            branches: [
              { title: "NW Passes (Overland)", tone: "accent", pts: ["Khyber Pass (Afghanistan–Peshawar)", "Bolan Pass (Balochistan–Indus)", "Linked Central Asia, Persia & West Asia"] },
              { title: "Perennial Rivers (Inland)", tone: "sage", pts: ["Indus, Sarasvati, Ganga-Yamuna & Peninsular rivers", "Fertile soil → crop surpluses, cities & inland boats"] },
              { title: "Monsoon Winds (Maritime)", tone: "indigo", pts: ["Predictable monsoon wind cycles", "Sea trade with Mesopotamia, Persian Gulf & SE Asia"] }
            ]
          }
        },
        {
          heading: "1.5 Landmarks: Aryabhata, Brahmagupta, Iron Pillar & Mahayuga",
          flowchart: {
            caption: "Flowchart: Iron Pillar Secret + 4:3:2:1 Cosmic Time",
            branches: [
              { title: "Iron Pillar of Delhi (4th–5th c. CE)", tone: "amber", pts: [">7m tall, >6 tons, ~98% pure wrought iron", "High Phosphorus (~0.25%) + Low Sulfur/Manganese", "→ Formed passive crystal film: MISAWITE", "→ Rust-free for 1,600+ years"] },
              { title: "Mahayuga (4,320,000 yrs — 4:3:2:1)", tone: "indigo", pts: ["1. Satya/Krita: 1,728,000 yrs (4 parts, full Dharma)", "2. Treta: 1,296,000 yrs (3 parts, 3/4 Dharma)", "3. Dvapara: 864,000 yrs (2 parts, 1/2 Dharma)", "4. Kali: 432,000 yrs (1 part, 1/4 Dharma)"] }
            ]
          },
          table: {
            headers: ["Scholar & Work", "Math Contributions", "Astronomy & Transmission"],
            rows: [
              ["Aryabhata (476–550 CE)\nAryabhatiya (499 CE)", "Alphabetical decimal place-value with positional zero; pi ≈ 3.1416; first sine (jya) tables; Kuttaka linear equations.", "Earth's axial spin; eclipses explained scientifically via shadows; sidereal year ≈ 365.258 days."],
              ["Brahmagupta (598–668 CE)\nBrahmasphutasiddhanta (628 CE)", "First arithmetic rules for Zero (a+0=a, a−0=a, a×0=0) & negative numbers ('debts/fortunes'); quadratic equations; cyclic quadrilateral area.", "Refined planet & eclipse math; sent Indian numerals & algebra to Islamic world (Al-Khwarizmi) → Europe."]
            ]
          }
        }
      ]
    },
    {
      id: "rg-u2",
      unitLabel: "RG Unit 2",
      title: "Unit 2: Indian Epistemology (Pramana) & Knowledge Frameworks",
      summary: "Point-wise flowchart + beginner-friendly points for SHSBT26101 Unit 2.",
      sections: [
        {
          heading: "2.1 Classification of Knowledge & Schools",
          flowchart: {
            caption: "Flowchart: Para/Apara Vidya & Veda Criterion",
            branches: [
              { title: "Mundaka Upanishad Split", tone: "amber", pts: ["Apara Vidya = Worldly science, grammar, arts & skills", "Para Vidya = Direct realization of eternal Brahman", "Both work together"] },
              { title: "Accept Vedas? → Astika (6)", tone: "indigo", pts: ["Nyaya (logic) • Vaisheshika (atoms)", "Samkhya (dualism) • Yoga (mind discipline)", "Purva Mimamsa (rituals) • Vedanta (Upanishads)"] },
              { title: "Reject Vedas? → Nastika (3)", tone: "accent", pts: ["Buddhism • Jainism • Charvaka (Lokayata materialism)"] }
            ]
          }
        },
        {
          heading: "2.2 Pramana Chatushtaya & Six Classical Pramanas",
          flowchart: {
            caption: "Flowchart: 4 Knowing Pillars",
            steps: [
              { title: "Pramata (Knower)", sub: "Observer", tone: "indigo" },
              { title: "Prameya (Object)", sub: "Thing studied", tone: "accent" },
              { title: "Pramana (Tool)", sub: "Valid proof method", tone: "amber" },
              { title: "Prama / Pramiti", sub: "Verified true result", tone: "sage" }
            ]
          },
          groups: [
            {
              heading: "Six Classical Pramanas (Charvaka = 1 | Nyaya = 4 | Vedanta/Mimamsa = 6)",
              pts: [
                "<strong>1. Pratyaksha (Direct Perception):</strong> 5 senses + Manas. <em>Nirvikalpaka</em> (raw look before naming) → <em>Savikalpaka</em> (named with traits, e.g. 'red clay vessel').",
                "<strong>2. Anumana (Inference):</strong> Deducing unseen truth from an observed sign (<em>Hetu</em>) via steady link (<em>Vyapti</em>) — smoke → fire; wet streets → night rain.",
                "<strong>3. Shabda (Verbal Testimony):</strong> Word of an honest expert (<em>Apta</em>) — BIS load codes, lab manuals, specialist doctor.",
                "<strong>4. Upamana (Comparison):</strong> Knowing a new thing via similarity — wild ox (<em>gavaya</em>) looks like cow; electricity = water pressure/flow.",
                "<strong>5. Arthapatti (Postulation):</strong> Guessing hidden fact to fix a contradiction — Devadatta skips day meals yet stays stout → eats at night; intact power, dead machine → blown fuse.",
                "<strong>6. Anupalabdhi (Non-Perception):</strong> Direct knowing of absence in clear conditions — missing component on a bright workbench."
              ]
            }
          ]
        },
        {
          heading: "2.3 Kautilya's Chaturvidya & Anvikshiki",
          flowchart: {
            caption: "Flowchart: Anvikshiki ('Pradipah sarvavidyanam' — Lamp of All Sciences)",
            steps: [
              { title: "Anvikshiki (Logic)", sub: "Samkhya, Yoga, Lokayata — evaluates all limits", tone: "accent" },
              { title: "→ Guides Trayi", sub: "3 Vedas (Dharma) — prevents blind dogma", tone: "indigo" },
              { title: "→ Guides Varta", sub: "Economics — prevents short-sighted greed", tone: "amber" },
              { title: "→ Guides Dandaniti", sub: "Law & Statecraft — prevents arbitrary force", tone: "sage" }
            ]
          }
        },
        {
          heading: "2.4 18 Vidyas & 64 Practical Arts (Chatush-Shashthi Kalas)",
          flowchart: {
            caption: "Flowchart: Theory + Hands-On Work",
            branches: [
              { title: "18 Formal Vidyas", tone: "indigo", pts: ["4 Vedas + 6 Vedangas + 4 Upangas + 4 Upavedas (Ayurveda, Sthapatyaveda)"] },
              { title: "64 Practical Kalas", tone: "sage", pts: ["Architecture, metallurgy, weaving, hydraulics, carpentry, cooking, music", "Elevated dignity of labor → craft = devotion (Sadhana/Tapa) → artisan guilds"] }
            ]
          }
        }
      ]
    },
    {
      id: "rg-u3",
      unitLabel: "RG Unit 3",
      title: "Unit 3: Sacred Texts, Linguistic Heritage & Literature",
      summary: "Point-wise flowchart + beginner-friendly points for SHSBT26101 Unit 3.",
      sections: [
        {
          heading: "3.1 Sruti vs Smriti & Four Functional Vedic Layers",
          flowchart: {
            caption: "Flowchart: 4 Vedic Layers ↔ 4 Ashramas",
            steps: [
              { title: "1. Samhita (Karma)", sub: "Mantras/hymns → Brahmacharya (Student)", tone: "accent" },
              { title: "2. Brahmana (Karma)", sub: "Ritual guides → Grihastha (Householder)", tone: "amber" },
              { title: "3. Aranyaka (Jnana)", sub: "Forest meanings → Vanaprastha (Retreat)", tone: "indigo" },
              { title: "4. Upanishad (Jnana)", sub: "Truth talks → Sannyasa (Moksha)", tone: "sage" }
            ],
            branches: [
              { title: "Sruti ('Heard')", tone: "indigo", pts: ["Timeless, Apaurusheya (not single-human authored)", "Primary unchanging authority: 4 Vedas (Rig, Yajur, Sama, Atharva)"] },
              { title: "Smriti ('Remembered')", tone: "accent", pts: ["Human-authored by sages; secondary adaptable authority", "Itihasas, Puranas, Dharmashastras (Manu/Yajnavalkya), Sutras, Vedangas"] }
            ]
          }
        },
        {
          heading: "3.2 The Six Vedangas (Auxiliary Limbs)",
          flowchart: {
            caption: "Flowchart: 6 Limbs Protecting the Vedas",
            branches: [
              { title: "1. Shiksha (Nose)", tone: "accent", pts: ["Phonetics, pitch & accent"] },
              { title: "2. Chandas (Feet)", tone: "amber", pts: ["Metre & prosody; Pingala's binary (laghu/guru) & Meru Prastara"] },
              { title: "3. Vyakarana (Mouth)", tone: "indigo", pts: ["Panini's Ashtadhyayi (~5th c. BCE, ~4,000 sutras) = BNF/compiler style"] },
              { title: "4. Nirukta (Ears)", tone: "sage", pts: ["Etymology & meanings (by Yaska)"] },
              { title: "5. Kalpa (Arms)", tone: "indigo", pts: ["Rituals, law & Sulba Sutras geometry (early Pythagorean theorem)"] },
              { title: "6. Jyotisha (Eyes)", tone: "amber", pts: ["Astronomy, solstices & lunar-solar calendars"] }
            ]
          }
        },
        {
          heading: "3.3 Upanishadic Philosophy",
          flowchart: {
            caption: "Flowchart: Upanishad Ethics Path",
            steps: [
              { title: "Karma & Samsara", sub: "Actions shape future outcomes & rebirth", tone: "accent" },
              { title: "Rita & Dharma", sub: "Follow nature's order with truth", tone: "amber" },
              { title: "Atman = Brahman", sub: "'Aham Brahmasmi' / 'Tat Tvam Asi'", tone: "indigo" },
              { title: "Moksha", sub: "Freedom from ignorance & suffering", tone: "sage" }
            ]
          }
        },
        {
          heading: "3.4 Itihasas, Puranas, Agamas, Tripitaka & Jain Canons",
          flowchart: {
            caption: "Flowchart: 5 Branches of Cultural Literature",
            branches: [
              { title: "Itihasas (Epics)", tone: "accent", pts: ["Ramayana (Valmiki): 24k shlokas, 7 Kandas → Ramrajya", "Mahabharata (Vyasa): 100k shlokas, 18 Parvas + Bhagavad Gita (700 verses, 18 ch → Karma/Jnana/Bhakti Yoga)"] },
              { title: "18 Mahapuranas (Pancha Lakshana)", tone: "amber", pts: ["Srishti, Pratisrishti, Vamsha, Manvantara, Vamshanucharita"] },
              { title: "Agamas & Tantras (4 Padas)", tone: "indigo", pts: ["Shaiva, Vaishnava (Pancharatra), Shakta", "Jnana (philosophy), Yoga (breath), Kriya (Vastu temples/statues), Charya (worship)"] },
              { title: "Buddhist Tripitaka ('3 Baskets')", tone: "sage", pts: ["Vinaya (monk rules), Sutta (talks + Dhammapada), Abhidhamma (psychology/metaphysics)"] },
              { title: "Jain Agamas & Tattvartha Sutra", tone: "indigo", pts: ["By Umasvati: Anekantavada (many-sided truth) & Syadavada ('maybe')"] }
            ]
          }
        }
      ]
    },
    {
      id: "rg-u4",
      unitLabel: "RG Unit 4",
      title: "Unit 4: Ancient Education, Debate, Wellness & Sustainability",
      summary: "Point-wise flowchart + beginner-friendly points for SHSBT26101 Unit 4.",
      sections: [
        {
          heading: "4.1 Gurukula, Teacher Ranks & Women Scholars",
          flowchart: {
            caption: "Flowchart: Gurukula Journey + Teacher Grades + Women Scholars",
            steps: [
              { title: "Upanayana", sub: "Initiation (Dvija), Yajnopavita & Gayatri", tone: "accent" },
              { title: "Brahmacharin", sub: "Pre-dawn wake, Sandhyavandanam, Guru-seva, no class gap", tone: "indigo" },
              { title: "4 Aims", sub: "Adhyatmika, Bauddhika, Naitika, Vyavaharika", tone: "amber" },
              { title: "Samavartana", sub: "Snataka graduation + voluntary Guru Dakshina", tone: "sage" }
            ],
            branches: [
              { title: "5 Teacher Ranks", tone: "indigo", pts: ["1. Rishi/Maharishi (seer)", "2. Acharya (teaches FREE + role model)", "3. Upadhyaya (paid) • 4. Adhyapaka • 5. Shikshaka"] },
              { title: "Women Scholars", tone: "sage", pts: ["Brahmavadinis (lifelong) & Sadyodvahas (until marriage)", "Gargi Vachaknavi, Maitreyi, Lopamudra, Ghosha"] }
            ]
          }
        },
        {
          heading: "4.2 Pedagogy & Classical Debate (Nyaya Tradition)",
          flowchart: {
            caption: "Flowchart: 4 Learning Steps + 3 Debate Formats",
            steps: [
              { title: "1. Shravana", sub: "Listen = Lectures", tone: "indigo" },
              { title: "2. Manana", sub: "Reflect = Tutorials", tone: "accent" },
              { title: "3. Nididhyasana", sub: "Practice = Labs/Projects", tone: "sage" },
              { title: "4. Shastrartha", sub: "Defend = Design Reviews", tone: "amber" }
            ],
            branches: [
              { title: "Vada (Truth Dialogue)", tone: "sage", pts: ["Collaborative truth search (Tattva-bubhutsa)", "Valid Pramanas & Tarka, no tricks"] },
              { title: "Jalpa (Competitive)", tone: "amber", pts: ["Win debate using proof + Chhala, Jati, Nigrahasthana"] },
              { title: "Vitanda (Pure Criticism)", tone: "accent", pts: ["Only attack flaws without your own counter-thesis", "Sabhas enforced neutral judges & banned Hetvabhasa"] }
            ]
          }
        },
        {
          heading: "4.3 Ancient Universities: Takshashila, Nalanda & Vallabhi",
          flowchart: {
            caption: "Flowchart: 3 Famous Universities",
            branches: [
              { title: "Takshashila (NW, ~6th BCE–5th CE)", tone: "accent", pts: ["Decentralized masters • Age 16+, no gate exam", "Medicine, grammar, politics (Panini, Chanakya, Charaka, Jivaka)"] },
              { title: "Nalanda (Bihar, 5th–12th CE)", tone: "indigo", pts: ["Centralized Gupta campus • Oral gate test (Dvarapanditas)", "~10k students, 2k teachers • 3-bldg library Dharma Gunj (9-floor Ratnodadhi)"] },
              { title: "Vallabhi (Gujarat, 6th–12th CE)", tone: "sage", pts: ["Maitraka residential rival • Funded by kings & guilds", "Admin, law, economics, diplomacy & Hinayana Buddhism (Xuanzang/I-Tsing)"] }
            ]
          }
        },
        {
          heading: "4.4 Educating Sciences: Prakriti, Purusha, Prana & Speech",
          flowchart: {
            caption: "Flowchart: Matter + Mind + Speech Levels (Vakyapadiya)",
            steps: [
              { title: "1. Para", sub: "Unmanifest potential", tone: "indigo" },
              { title: "2. Pashyanti", sub: "Intuitive meaning flash", tone: "amber" },
              { title: "3. Madhyama", sub: "Inner mental words", tone: "accent" },
              { title: "4. Vaikhari", sub: "Audible/written speech", tone: "sage" }
            ],
            branches: [
              { title: "Prakriti + Purusha + Prana", tone: "indigo", pts: ["Prakriti (matter/body/mind) + Purusha (conscious witness) fixes mechanistic gap", "Prana = subtle life energy studied via Pranayama & calm mind"] }
            ]
          }
        },
        {
          heading: "4.5 Ayurveda, Wellness & Campus Sustainability",
          flowchart: {
            caption: "Flowchart: 3 Doshas + Daily Habits + 5 Mahayajnas",
            branches: [
              { title: "Vata (Air + Space)", tone: "indigo", pts: ["Movement, nerves, breath, creativity", "Fix anxiety/insomnia → Warm cooked meals & fixed sleep"] },
              { title: "Pitta (Fire + Water)", tone: "accent", pts: ["Digestion, heat, sharp intellect", "Fix anger/burnout → Cool fresh food, water, less caffeine"] },
              { title: "Kapha (Earth + Water)", tone: "sage", pts: ["Strength, immunity, calm", "Fix laziness → Light warm food, morning exercise, breaks"] },
              { title: "Campus Habits & 5 Mahayajnas", tone: "amber", pts: ["Sattvic Ahara + Dinacharya (Brahma Muhurta) + Ritucharya (seasons)", "Rita + Brahma (tutoring), Deva (solar/water), Pitri (mentors), Manushya (service), Bhuta (zero-waste, rainwater, trees)"] }
            ]
          }
        }
      ]
    }
  ],
  cheatSheet: {
    title: "Last-Hour 60-Second Cheat Sheet",
    subtitle: "Look over these numbers and simple meanings right before walking into the exam!",
    numbers: [
      ["Harappan Brick Size", "1 : 2 : 4 (height : width : length)"],
      ["Early / Mature / Late Harappa", "6000–2600 BCE / 2600–1900 BCE / 1900–1500 BCE"],
      ["1 Mahayuga & Ratio", "4,320,000 years | 4 : 3 : 2 : 1 (Satya 1.728M, Treta 1.296M, Dvapara 864k, Kali 432k from 3102 BCE)"],
      ["Aryabhata & Brahmagupta", "Aryabhatiya (499 CE): pi = 3.1416, jya, Earth spin, year 365.258d | Brahmasphutasiddhanta (628 CE): Zero rules & negatives"],
      ["Iron Pillar of Delhi", "4th–5th c. CE (Gupta), >7m, >6 tons, ~98% iron, ~0.25% Phosphorus → rust-proof Misawite film"],
      ["How Many Proofs (Pramanas)", "Charvaka = 1 | Vaisheshika & Buddhism = 2 | Samkhya & Yoga = 3 | Nyaya = 4 | Vedanta & Mimamsa = 6"],
      ["Vidyas & Kalas", "18 Study Subjects (4 Vedas + 6 Vedangas + 4 Upangas + 4 Upavedas) & 64 Practical Crafts"],
      ["Vaisheshika Dravyas", "9 Main Substances (Earth, Water, Fire, Air, Space, Time, Direction, Self, Mind) built from Paramanus"],
      ["Ramayana / Mahabharata / Gita", "24,000 verses (7 Kandas) / 100,000 verses (18 Parvas) / 700 verses (18 Chapters in Bhishma Parva)"],
      ["Mahapuranas & 5 Themes", "18 Mahapuranas | Pancha Lakshana: Srishti, Pratisrishti, Vamsha, Manvantara, Vamshanucharita"],
      ["Nalanda Facts", "5th–12th c. CE | ~10,000 students, 2,000 teachers | Dharma Gunj 3-building library (Ratnodadhi = 9 floors)"]
    ],
    glossary: [
      ["Bahirmukhi / Antarmukhi", "Looking outside at the world / Looking inside at your mind"],
      ["Jnana / Vijnana", "Book/sensory info / Real wisdom learned by doing"],
      ["Para Vidya / Apara Vidya", "Spiritual truth of Brahman / Worldly sciences & skills (Mundaka Upanishad)"],
      ["Sruti / Smriti", "'Heard' timeless non-human Vedas (Apaurusheya) / 'Remembered' sage-written adaptable books"],
      ["Pramata / Prameya / Pramana / Prama", "Knower / Thing studied / Valid proof tool / True answer"],
      ["Nirvikalpaka / Savikalpaka", "Raw first look before naming / Clear named look with details"],
      ["Arthapatti / Anupalabdhi", "Guessing hidden reason to solve a puzzle / Knowing something is missing in clear light"],
      ["Samshaya / Siddhanta", "Healthy doubt that starts questions / Proven main rule of a subject"],
      ["Anvikshiki", "Logic & smart thinking—called 'Pradipah sarvavidyanam' (Lamp of all sciences) by Kautilya"],
      ["Tika-Parampara / Vanmaya", "Unbroken chain of commentaries keeping books fresh / Spoken oral literature"],
      ["Anekantavada / Syadavada", "Jain many-sided truth / Saying 'from this side, maybe'"],
      ["Vada / Jalpa / Vitanda", "Honest truth talk / Debate to win / Only attacking without your own answer"],
      ["Upanayana / Samavartana", "Welcome ceremony into Gurukula (Dvija) / Graduation ceremony (Snataka + Guru Dakshina)"]
    ]
  }
};
