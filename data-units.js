/* ==========================================================================
   IKS Study Hub — Easy-English Exam-Eve Notes (Units 1–4)
   Simple words • Short sentences • Zero hard grammar • Nothing missed
   ========================================================================== */

window.IKS_UNITS = window.IKS_UNITS || {};

/* --------------------------------------------------------------------------
   UNIT 1: History of IKS, Geography, Harappan Cities & Science Landmarks
   -------------------------------------------------------------------------- */
window.IKS_UNITS["unit-1"] = {
  id: "unit-1",
  number: "Unit 1",
  shortTitle: "History, Geography & Harappan Cities",
  title: "How India's Knowledge Started: Geography, Harappa & 6 Time Periods",
  subtitle:
    "Learn how old Indian cities, rivers, passes, science, and values grew step by step—explained in super simple words.",
  readTime: "~10 min read",
  sources: [
    "Class Modules 1.1 & 1.2",
    "Unit 1 Slides & Forum",
    "Revision Guide Unit 1"
  ],
  chips: ["Harappa 3 Stages", "Passes & Rivers", "6 Time Periods", "Aryabhata & Iron Pillar"],
  recap: [
    "IKS mixes outer science (Bahirmukhi / Jnana) with inner peace & values (Antarmukhi / Vijnana / Dharma).",
    "Harappan cities (6000–1500 BCE) grew right inside India (Mehergarh & Saraswati river basin). They had 1:2:4 bricks and covered street drains.",
    "India's mountains, rivers, and sea winds did NOT block India—they helped people trade and share ideas.",
    "India used TWO clocks: Cyclic Time (Mahayuga = 43.2 lakh / 4,320,000 years in 4:3:2:1 ratio) AND Linear Time (lists of kings).",
    "Great science heroes: Aryabhata (pi, Earth spin), Brahmagupta (Zero rules), Delhi Iron Pillar (misawite rust-proof skin), Charaka & Sushruta (medicine)."
  ],
  topics: [
    {
      id: "u1-nature",
      kicker: "1.1 Basic Idea",
      title: "What is IKS? Why Do Engineering Students Study It?",
      lead:
        "Indian Knowledge Systems (IKS) is like a giant library built over thousands of years. It covers science, math, medicine, buildings, farming, music, and how to live a good life.",
      bullets: [
        "<strong>Two Ways of Looking:</strong> IKS joins <strong>Bahirmukhi</strong> (looking outside at nature and science) with <strong>Antarmukhi</strong> (looking inside at your own mind and values).",
        "<strong>Facts vs. Real Wisdom:</strong> Just reading facts (<strong>Jnana</strong>) is not enough. It becomes real wisdom (<strong>Vijnana</strong>) only when you use it in real life.",
        "<strong>Why Engineers Need It:</strong> Normal engineering teaches speed, cost, and math. IKS adds <strong>Dharma</strong> (doing what is right), <strong>Lokasamgraha</strong> (helping all people), and protecting nature."
      ],
      examTip:
        "If the exam asks 'Why teach IKS to engineers?', write 4 simple points: (1) Mixes outer skill + inner values, (2) Teaches right vs wrong (Dharma & Lokasamgraha), (3) Builds eco-friendly systems, (4) Gives cool ideas like Panini's grammar & rust-free iron."
    },
    {
      id: "u1-harappa",
      kicker: "1.2 Earliest Cities",
      title: "Harappan (Indus-Sarasvati) Cities: 3 Stages, Town Planning & Crafts",
      lead:
        "Even before the Vedas, Harappan people built super clean, well-planned cities with bathrooms, drains, and standard weights.",
      bullets: [
        "<strong>Grew Right Inside India:</strong> Old books guessed outsiders brought farming to India. Digging at <strong>Mehergarh</strong> (near Bolan Pass, ~7000 BCE, studied by Jarrige) and <strong>Ghaggar-Saraswati</strong> sites in India (<strong>Bhirrana, Farmana, Girawad, Kunal</strong> — studied by Shinde) proved Harappans grew up locally!",
        "<strong>Who Found It:</strong> In the 1920s–30s, <strong>Sir John Marshall</strong> (ASI) dug up <strong>Mohenjo-daro</strong> (Sindh) and <strong>Harappa</strong> (Punjab)—both are now in Pakistan. This filled the gap between the Stone Age and later history.",
        "<strong>Smart City Plan:</strong> Cities had two parts: a high <strong>Citadel</strong> (food stores, public halls, Great Bath) and a <strong>Lower Town</strong> with straight streets crossing at 90 degrees (North–South, East–West).",
        "<strong>Clean Drains & Water Tanks:</strong> House bathrooms drained through clay pipes into covered brick drains on the street, with manholes and soak pits (so dirty water never caused disease). Dry <strong>Dholavira</strong> built big rock-cut water tanks and check dams to save rain.",
        "<strong>Same Sizes Everywhere:</strong> Every fired brick followed a <strong>1:2:4 size rule</strong> (height : width : length). Cube-shaped <strong>chert stone weights</strong> (doubling for small weights, 10x for big weights) kept trade fair.",
        "<strong>Secret Script:</strong> Harappans wrote on seals and pots, but nobody can read their script yet."
      ],
      diagram: {
        caption: "Harappan 3 Stages & Clean Drain Flow",
        svg: `<svg viewBox="0 0 760 220" width="740" height="214" xmlns="http://www.w3.org/2000/svg">
          <rect x="8" y="10" width="230" height="92" rx="10" fill="#fff2e8" stroke="#c25517" stroke-width="1.5"/>
          <text x="123" y="34" text-anchor="middle" font-size="13" font-weight="700" fill="#9c400c">1. Early Harappan (6000–2600 BCE)</text>
          <text x="123" y="56" text-anchor="middle" font-size="12" fill="#1c2438">Small farm villages (Mehergarh)</text>
          <text x="123" y="74" text-anchor="middle" font-size="12" fill="#1c2438">Wheat, barley, cows, sheep, goats</text>
          <text x="123" y="92" text-anchor="middle" font-size="11.5" fill="#535c73">Simple clay pots &amp; beads</text>

          <text x="247" y="61" font-size="16" font-weight="700" fill="#c25517">→</text>

          <rect x="265" y="10" width="230" height="92" rx="10" fill="#edf1fa" stroke="#233663" stroke-width="1.5"/>
          <text x="380" y="34" text-anchor="middle" font-size="13" font-weight="700" fill="#233663">2. Mature Harappan (2600–1900 BCE)</text>
          <text x="380" y="56" text-anchor="middle" font-size="12" fill="#1c2438">Big cities: Mohenjo-daro, Harappa,</text>
          <text x="380" y="74" text-anchor="middle" font-size="12" fill="#1c2438">Dholavira (water) &amp; Lothal (port)</text>
          <text x="380" y="92" text-anchor="middle" font-size="11.5" fill="#535c73">Straight roads, drains, 1:2:4 bricks</text>

          <text x="504" y="61" font-size="16" font-weight="700" fill="#233663">→</text>

          <rect x="522" y="10" width="230" height="92" rx="10" fill="#eaf6f1" stroke="#1f6d52" stroke-width="1.5"/>
          <text x="637" y="34" text-anchor="middle" font-size="13" font-weight="700" fill="#1f6d52">3. Late Harappan (1900–1500 BCE)</text>
          <text x="637" y="56" text-anchor="middle" font-size="12" fill="#1c2438">Cities shrink (weather &amp; river shifts)</text>
          <text x="637" y="74" text-anchor="middle" font-size="12" fill="#1c2438">People go back to small villages</text>
          <text x="637" y="92" text-anchor="middle" font-size="11.5" fill="#535c73">Local styles: Rangpur, Rojdi, Pirak</text>

          <rect x="8" y="122" width="744" height="86" rx="10" fill="#fcfaf6" stroke="#d3c6b0" stroke-width="1.2"/>
          <text x="380" y="144" text-anchor="middle" font-size="12.5" font-weight="700" fill="#233663">How Harappan Street Drains Kept People Healthy</text>
          <rect x="26" y="156" width="132" height="38" rx="6" fill="#edf1fa"/><text x="92" y="179" text-anchor="middle" font-size="11.5" fill="#1c2438">House Bathroom</text>
          <text x="170" y="179" font-size="15" fill="#535c73">→</text>
          <rect x="188" y="156" width="120" height="38" rx="6" fill="#edf1fa"/><text x="248" y="179" text-anchor="middle" font-size="11.5" fill="#1c2438">Clay Pipes</text>
          <text x="320" y="179" font-size="15" fill="#535c73">→</text>
          <rect x="338" y="156" width="144" height="38" rx="6" fill="#edf1fa"/><text x="410" y="179" text-anchor="middle" font-size="11.5" fill="#1c2438">Covered Brick Drain</text>
          <text x="494" y="179" font-size="15" fill="#535c73">→</text>
          <rect x="512" y="156" width="222" height="38" rx="6" fill="#fff7e2" stroke="#d3c6b0"/><text x="623" y="179" text-anchor="middle" font-size="11.5" font-weight="700" fill="#9c6200">Manholes &amp; Soak Pits (No Disease)</text>
        </svg>`
      },
      table: {
        headers: ["Craft Group", "Easy Meaning", "Harappan Examples"],
        rows: [
          [
            "Pyrotechnology (Made WITH Fire)",
            "Work that needs hot fire, ovens, or furnaces to change materials.",
            "1:2:4 baked bricks, painted clay pots, melting copper/bronze/gold/silver, lost-wax statues, shiny faience & steatite beads, lime."
          ],
          [
            "Non-Pyrotechnology (Made WITHOUT Fire)",
            "Work done by cutting, drilling, weaving, or farming without heat.",
            "Chert stone blades & weights, drilling carnelian beads, shell bangles, cotton cloth weaving, woodwork, river farming, water channels, ivory/bone work."
          ]
        ]
      },
      examTip:
        "Quick memory trick: Dholavira = Water tanks | Lothal = Ship port | 1:2:4 = Brick size | Mesopotamia & Persian Gulf = Main overseas trade friends."
    },
    {
      id: "u1-geography",
      kicker: "1.3 Land & Trade Routes",
      title: "Mountains, Rivers, South India & Changing Borders",
      lead:
        "India's mountains and oceans did NOT cut India off from the world. They actually worked like roads for trade, travel, and new ideas.",
      bullets: [
        "<strong>How India Formed:</strong> South India was part of an old super-land called <strong>Gondwanaland</strong>. When land plates crashed, the <strong>Himalayas</strong> rose up, and river mud filled old seas to form the flat, rich <strong>Indo-Gangetic Plain</strong>.",
        "<strong>1. Northern Mountains (Wall + Doors):</strong> The tall Himalayas blocked freezing cold winds from Central Asia. Meanwhile, mountain gaps (passes) worked like open doors—especially <strong>Khyber Pass</strong> (Afghanistan to Peshawar), <strong>Bolan Pass</strong> (Balochistan to Indus/Iran), <strong>Gomal Pass</strong>, plus <strong>Swat Valley</strong> (Alexander's path) and <strong>Hunza/Upper Indus</strong>.",
        "<strong>2. Indo-Gangetic Plain:</strong> Fed all year round by melting Himalayan ice (Indus, Ganga, Brahmaputra). Rivers brought rich mud that made farming super easy. Long ago it had thick forests with tigers and rhinos until farms grew. (Dry <strong>Thar Desert</strong> in Rajasthan is the dry exception; Indus area had fewer trees than Ganga area.)",
        "<strong>3. South / Peninsular India:</strong> Very old hard rocks on the <strong>Deccan Plateau</strong>, framed by Satpura hills, <strong>Western Ghats</strong> (famous UNESCO wildlife area; stops SW monsoon rain so the west side gets heavy rain and the east side stays drier), and broken <strong>Eastern Ghats</strong>.",
        "<strong>South Rivers & Coasts:</strong> Rivers here depend on rain (<strong>Godavari, Krishna, Kaveri, Mahanadi</strong>). <strong>West Coast</strong> has backwaters and the famous old port <strong>Muziris</strong> (Kerala, busy for 1,500 years, though sea pirates were a problem). <strong>East Coast</strong> has wide rice-growing river mouths and sent Buddhism & ships to Sri Lanka and SE Asia.",
        "<strong>Islands & Changing Coasts:</strong> Small coral islands (<strong>Lakshadweep & Maldives</strong>) slowed big monsoon waves and gave sailors safe rest stops; <strong>Andaman & Nicobar</strong> were used much less. Sea changes shaped low areas like the <strong>Sundarbans</strong> and river island <strong>Majuli</strong> (Assam).",
        "<strong>Soft Borders (Frontiers):</strong> Early kingdoms did not draw hard fence lines on maps. Borders were natural zones (forests, rivers, deserts) where languages mixed. Traveling traders, craftsmen, and pilgrims visited holy places (<strong>tirthas</strong> & <strong>ziarats</strong>)—like <strong>Somanatha</strong> in Gujarat, respected by many religions."
      ],
      diagram: {
        caption: "Easy Map: How India's Land & Sea Routes Connected Everything",
        svg: `<svg viewBox="0 0 760 230" width="740" height="224" xmlns="http://www.w3.org/2000/svg">
          <rect x="8" y="8" width="744" height="214" rx="12" fill="#fcfaf6" stroke="#d3c6b0"/>
          <rect x="26" y="24" width="210" height="58" rx="8" fill="#fff2e8" stroke="#c25517"/>
          <text x="131" y="47" text-anchor="middle" font-size="12.5" font-weight="700" fill="#9c400c">NW Mountain Doors</text>
          <text x="131" y="65" text-anchor="middle" font-size="11.5" fill="#1c2438">Khyber, Bolan, Gomal, Swat</text>

          <path d="M236 53 L285 72" stroke="#c25517" stroke-width="2" stroke-dasharray="4 3"/>
          <text x="195" y="102" font-size="11" fill="#9c400c">To Central &amp; West Asia ↔</text>

          <rect x="285" y="24" width="250" height="58" rx="8" fill="#edf1fa" stroke="#233663"/>
          <text x="410" y="47" text-anchor="middle" font-size="12.5" font-weight="700" fill="#233663">Northern Mountains (Himalayas)</text>
          <text x="410" y="65" text-anchor="middle" font-size="11.5" fill="#1c2438">Stops cold wind + feeds rivers</text>

          <rect x="245" y="96" width="330" height="46" rx="8" fill="#eaf6f1" stroke="#1f6d52"/>
          <text x="410" y="117" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1f6d52">Indo-Gangetic Plain (Rich River Soil)</text>
          <text x="410" y="133" text-anchor="middle" font-size="11.5" fill="#1c2438">Indus, Ganga, Brahmaputra → Farms &amp; Towns</text>

          <rect x="255" y="156" width="310" height="52" rx="8" fill="#fff7e2" stroke="#9c6200"/>
          <text x="410" y="177" text-anchor="middle" font-size="12.5" font-weight="700" fill="#9c6200">South India (Deccan + Ghats)</text>
          <text x="410" y="195" text-anchor="middle" font-size="11.5" fill="#1c2438">Godavari, Krishna, Kaveri, Mahanadi (Rain-fed)</text>

          <rect x="24" y="144" width="188" height="60" rx="8" fill="#edf1fa" stroke="#233663"/>
          <text x="118" y="166" text-anchor="middle" font-size="12" font-weight="700" fill="#233663">Arabian Sea (West Coast)</text>
          <text x="118" y="183" text-anchor="middle" font-size="11" fill="#1c2438">Lothal, Muziris, Lakshadweep</text>
          <text x="118" y="197" text-anchor="middle" font-size="11" fill="#535c73">→ Mesopotamia &amp; Rome</text>

          <rect x="596" y="144" width="142" height="60" rx="8" fill="#edf1fa" stroke="#233663"/>
          <text x="667" y="166" text-anchor="middle" font-size="12" font-weight="700" fill="#233663">Bay of Bengal</text>
          <text x="667" y="183" text-anchor="middle" font-size="11" fill="#1c2438">Rice Deltas &amp; Cholas</text>
          <text x="667" y="197" text-anchor="middle" font-size="11" fill="#535c73">→ Sri Lanka &amp; SE Asia</text>
        </svg>`
      },
      table: {
        headers: ["Era / Kingdom", "How Far Bharatvarsha Stretched"],
        rows: [
          ["Indus Cities", "NW: Punjab & Sindh | W: Makran coast | E: Ganga-Yamuna edge | S: Gujarat & parts of Maharashtra"],
          ["Vedic Period", "NW: Punjab & Sapta Sindhu (7 rivers) | W: E. Afghanistan/Balochistan | E: W. Ganga | S: North of Vindhya hills"],
          ["Maurya (Ashoka)", "NW: Afghanistan (Kandahar) & Iran | NE: Whole Ganga to Bangladesh | S: North Tamil Nadu & Karnataka"],
          ["Gupta Empire", "NW: Indus River | N: Nepal & Himalayas | E: Bengal & Assam | S: Narmada River | W: Gujarat & Rajasthan"],
          ["Chola Empire", "S: Tamil Nadu, Kerala, AP/Karnataka | E: Strong navy in Malaysia, Indonesia, Thailand | W: Maldives & Sri Lanka"]
        ]
      }
    },
    {
      id: "u1-economy",
      kicker: "1.4 Daily Life, Travel & Society",
      title: "How People Traveled, Farmed by Monsoon & Lived Together",
      lead:
        "How did old India move heavy goods, grow food without modern weather apps, and group people in society?",
      bullets: [
        "<strong>Animals Matched the Land:</strong> Oxen & mules (flat roads), elephants (forests), camels (dry deserts), yak/dzo/sheep/goats (high mountains). People crossed rivers using boats, boat bridges, and (from 800s CE) stone arch bridges.",
        "<strong>Good Roads:</strong> Around 250 BCE, <strong>King Ashoka</strong> built rest houses, dug wells, and planted shade trees along main roads. Heavy monsoon rains slowed travel for 3 months every year.",
        "<strong>Boats Were Best for Heavy Goods:</strong> Before the 1800s, river and sea boats carried bulk cargo easily—from small rafts and basket boats to big <strong>teakwood ships</strong>, coastal <strong>kattamarams</strong>, and ocean ships. Sailors watched the <strong>stars, water currents, and monsoon winds</strong>.",
        "<strong>Rain & Farming:</strong> <strong>SW Monsoon</strong> (June–Sept, big rains) and <strong>NE Monsoon</strong> (Dec–Feb, South/NE). Wet areas (Bengal, Odisha, Kerala) grew lush plants; dry areas (Deccan, Rajasthan) needed dry farming. NW India got drier after Harappan times. Farmers used <strong>sun-moon calendars</strong> to know when to plant and harvest.",
        "<strong>Old City Population Guesses:</strong> Experts guess how many people lived in cities like <strong>Kaushambi</strong> and <strong>Mohenjo-daro</strong>, though numbers aren't certain. Crowds grew or shrank based on good crops, floods, hunger, sickness, and wars.",
        "<strong>Groups in Ancient Society:</strong> <strong>Varna</strong> (4 job groups: priests/teachers Brahmins, warriors/kings Kshatriyas, traders/farmers Vaishyas, workers Shudras) and many <strong>Jatis</strong> (local job/family groups). People also differed by region (farm plains, busy port towns, Deccan), religion (Hindu, Buddhist, Jain, Sikh), forest tribes, city (Taxila, Varanasi) vs village life, and ruling kingdoms (Maurya, Gupta, Chola, Vijayanagara, Ahoms)."
      ]
    },
    {
      id: "u1-eras",
      kicker: "1.5 Six Time Periods",
      title: "Step-by-Step Timeline: From the Vedas to Modern India",
      lead:
        "Indian history did not happen in strict start-stop boxes. Eras overlapped, mixed, and kept adding new knowledge.",
      diagram: {
        caption: "Timeline of Indian Knowledge (Notice How Periods Overlap!)",
        svg: `<svg viewBox="0 0 760 118" width="740" height="114" xmlns="http://www.w3.org/2000/svg">
          <line x1="25" y1="54" x2="735" y2="54" stroke="#233663" stroke-width="3"/>
          <circle cx="55" cy="54" r="7" fill="#c25517"/><text x="55" y="34" text-anchor="middle" font-size="11" font-weight="700" fill="#1c2438">6000–1500 BCE</text><text x="55" y="80" text-anchor="middle" font-size="11" fill="#535c73">Harappan</text>
          <circle cx="170" cy="54" r="7" fill="#c25517"/><text x="170" y="34" text-anchor="middle" font-size="11" font-weight="700" fill="#1c2438">1500–500 BCE</text><text x="170" y="80" text-anchor="middle" font-size="11" fill="#535c73">Vedic</text>
          <circle cx="285" cy="54" r="7" fill="#233663"/><text x="285" y="34" text-anchor="middle" font-size="11" font-weight="700" fill="#1c2438">800–200 BCE</text><text x="285" y="80" text-anchor="middle" font-size="11" fill="#535c73">Upanishads</text>
          <circle cx="400" cy="54" r="7" fill="#233663"/><text x="400" y="34" text-anchor="middle" font-size="11" font-weight="700" fill="#1c2438">200 BCE–1200 CE</text><text x="400" y="80" text-anchor="middle" font-size="11" fill="#535c73">Classical</text>
          <circle cx="515" cy="54" r="7" fill="#1f6d52"/><text x="515" y="34" text-anchor="middle" font-size="11" font-weight="700" fill="#1c2438">1200–1700 CE</text><text x="515" y="80" text-anchor="middle" font-size="11" fill="#535c73">Medieval</text>
          <circle cx="625" cy="54" r="7" fill="#9c6200"/><text x="625" y="34" text-anchor="middle" font-size="11" font-weight="700" fill="#1c2438">1700–1947</text><text x="625" y="80" text-anchor="middle" font-size="11" fill="#535c73">Colonial</text>
          <circle cx="715" cy="54" r="7" fill="#1f6d52"/><text x="715" y="34" text-anchor="middle" font-size="11" font-weight="700" fill="#1c2438">1947–Now</text><text x="715" y="80" text-anchor="middle" font-size="11" fill="#535c73">Modern</text>
          <text x="380" y="106" text-anchor="middle" font-size="11" fill="#9c400c">Vedic (1500–500) &amp; Upanishads (800–200) overlap smoothly!</text>
        </svg>`
      },
      table: {
        headers: ["Period & Dates", "Easy Highlights to Remember"],
        rows: [
          [
            "1. Vedic Period (1500–500 BCE)",
            "Veda comes from 'Vid' (to know). 4 Vedas: Rigveda (oldest hymns to Agni, Indra, Varuna, Soma + creation questions), Yajurveda (ritual steps), Samaveda (songs/melodies), Atharvaveda (medicine, protection, daily life). Passed down by memory. Ideas: Rita (nature's rule), Dharma (duty), Vedic Sanskrit, Sulba Sutras (altar math)."
          ],
          [
            "2. Upanishadic Period (800–200 BCE)",
            "Moved from outer rituals to inner questions ('Who am I?'). Sits at the end of Vedas (Vedanta). Key words: Brahman (supreme cosmic reality), Atman (inner soul = Brahman), Maya (world's illusion), Karma & Samsara (actions & rebirth), Moksha (freedom). Built the base for Gita & Vedanta schools."
          ],
          [
            "3. Classical Period (200 BCE–1200 CE)",
            "Golden Age! Rishis did NOT separate science (Upa-Vedas, Vedangas) from philosophy (Vedanta). Math/Space: Aryabhata, Brahmagupta, Bhaskara. Medicine: Charaka Samhita & Sushruta Samhita (surgery). Grammar: Panini. Rust-free Delhi Iron Pillar. Stories & Plays: Ramayana, Mahabharata, Kalidasa (Shakuntala, Malavikagnimitram, Meghaduta), Amaru, Bhartrihari. Temples: Ajanta, Ellora, Khajuraho, Konark."
          ],
          [
            "4. Medieval Period (1200–1700 CE)",
            "Indian + Islamic cultures mixed! Delhi Sultanate (1206: Slave, Khalji, Tughlaq, Lodi), Mughal Empire (Babur 1526, Akbar's unity, Shah Jahan's Taj Mahal/Red Fort/Jama Masjid), and South/West kingdoms (Vijayanagara, Maratha, Bahmani). Scholars Al-Biruni & Ibn Sina. Bhakti (Kabir, Guru Nanak, Mirabai, Tulsidas) & Sufi poets sang about love & God in local languages. European traders arrived."
          ],
          [
            "5. Colonial Period (1700–1947 CE)",
            "British won Plassey (1757) & Buxar (1764); after 1857 took direct rule (British Raj). Native Indian schools & local crafts (cloth, handwork, metals) were pushed down. Indian reformers (Raja Ram Mohan Roy, Vidyasagar, Swami Vivekananda, Mahatma Gandhi) protected Indian culture. Freedom leaders (INC, Gandhi, Nehru, Patel, Bose) won independence on 15 Aug 1947 (with Partition). Modern institutes started (IISc, BARC, IITs, IIMs)."
          ],
          [
            "6. Modern / After 1947 (1947–Now)",
            "Democracy, Nehru's Five-Year Plans & mixed economy, Green Revolution (1960s–70s enough food), 1990s business opening, help for SC/ST/OBC groups, non-aligned world policy, big IT cities (Bengaluru, Hyderabad, Pune), and global return to Yoga, Ayurveda, organic farming & green living."
          ]
        ]
      }
    },
    {
      id: "u1-landmarks",
      kicker: "1.6 Global Reach & Science Heroes",
      title: "How Indian Ideas Spread, Math Heroes, Iron Pillar & Cosmic Clock",
      lead:
        "India shared ideas across Asia and Europe through trade and books—while making huge discoveries in zero, pi, Earth's spin, rust-free iron, and cosmic time.",
      bullets: [
        "<strong>7 Ways Ancient India Shared Culture Abroad:</strong> (1) <strong>Trade:</strong> Silk Road & ports (<strong>Lothal, Dwarka, Kaveripattinam</strong>). (2) <strong>Religion & Epics:</strong> Buddhism & Hinduism spread across Asia; Indian stories shaped temples like <strong>Angkor Wat</strong> (Cambodia) & <strong>Prambanan</strong> (Indonesia). (3) <strong>Science & Medicine:</strong> Zero, decimals & Charaka/Sushruta reached Arab & European thinkers. (4) <strong>Embassies & Navy:</strong> Talks with Rome, Persia, China + <strong>Chola navy</strong> in SE Asia. (5) <strong>Settlers:</strong> Traders/artisans lived in Thailand, Cambodia, Vietnam, Indonesia, Malaysia. (6) <strong>Temples:</strong> Nagara, Dravidian & Vesara styles. (7) <strong>Scripts & Words:</strong> <strong>Brahmi & Kharosthi</strong> shaped SE Asian writing; Sanskrit & Tamil words entered local tongues."
      ],
      table: {
        headers: ["Scientist & Book", "Math Breakthroughs", "Space & World Impact"],
        rows: [
          [
            "Aryabhata (476–550 CE)\nAryabhatiya (499 CE)",
            "Letter-based decimal place-value system using zero as a place; pi ≈ 3.1416; first sine (jya) tables; solved Kuttaka equations.",
            "Said Earth spins on its axis (why stars look like they move); explained eclipses as shadows (not monsters!); year length ≈ 365.258 days."
          ],
          [
            "Brahmagupta (598–668 CE)\nBrahmasphutasiddhanta (628 CE)",
            "First clear math rules for Zero as a real number (a+0=a, a−0=a, a×0=0) and negative numbers ('debts' vs 'money'); solved quadratic equations; area of cyclic 4-sided shapes.",
            "Improved planet math; his book took Indian numbers & algebra to Baghdad (Al-Khwarizmi) and then Europe."
          ]
        ]
      },
      bullets2: [
        "<strong>Iron Pillar of Delhi (Mehrauli):</strong> Gupta period (4th–5th c. CE), >7 m tall, >6 tons, ~98% pure hammered iron. Why NO rust for 1,600+ years? High <strong>phosphorus (~0.25%)</strong> + very low sulfur/manganese formed a thin rust-proof shield called <strong>misawite</strong> (iron-hydrogen-phosphate-hydrate).",
        "<strong>Two Clocks — Cyclic + Linear Time:</strong> India used BOTH <strong>Linear Time</strong> (king family lists & history) and <strong>Cyclic Time</strong> (repeating world ages). One <strong>Mahayuga</strong> = <strong>4,320,000 years</strong> split in a <strong>4 : 3 : 2 : 1</strong> ratio: (1) <strong>Satya/Krita Yuga</strong> (1,728,000 yrs — full goodness), (2) <strong>Treta Yuga</strong> (1,296,000 yrs — 3/4 goodness), (3) <strong>Dvapara Yuga</strong> (864,000 yrs — 1/2 goodness), (4) <strong>Kali Yuga</strong> (432,000 yrs — started 3102 BCE, 1/4 goodness). Picture: the <strong>Bull of Dharma</strong> losing one leg each age, or dice throws!"
      ],
      diagram: {
        caption: "Mahayuga 4:3:2:1 Ratio (Total = 4,320,000 Years)",
        svg: `<svg viewBox="0 0 760 92" width="740" height="88" xmlns="http://www.w3.org/2000/svg">
          <rect x="20" y="16" width="288" height="46" rx="6" fill="#eaf6f1" stroke="#1f6d52"/>
          <text x="164" y="36" text-anchor="middle" font-size="12" font-weight="700" fill="#1f6d52">1. Satya / Krita (4 parts)</text>
          <text x="164" y="53" text-anchor="middle" font-size="11" fill="#1c2438">1,728,000 yrs • Dharma 4/4</text>

          <rect x="314" y="16" width="216" height="46" rx="6" fill="#edf1fa" stroke="#233663"/>
          <text x="422" y="36" text-anchor="middle" font-size="12" font-weight="700" fill="#233663">2. Treta (3 parts)</text>
          <text x="422" y="53" text-anchor="middle" font-size="11" fill="#1c2438">1,296,000 yrs • 3/4</text>

          <rect x="536" y="16" width="144" height="46" rx="6" fill="#fff7e2" stroke="#9c6200"/>
          <text x="608" y="36" text-anchor="middle" font-size="11.5" font-weight="700" fill="#9c6200">3. Dvapara (2)</text>
          <text x="608" y="53" text-anchor="middle" font-size="10.5" fill="#1c2438">864,000 yrs • 1/2</text>

          <rect x="686" y="16" width="60" height="46" rx="6" fill="#fff2e8" stroke="#c25517"/>
          <text x="716" y="36" text-anchor="middle" font-size="10.5" font-weight="700" fill="#9c400c">Kali (1)</text>
          <text x="716" y="53" text-anchor="middle" font-size="9.5" fill="#1c2438">432k</text>
          <text x="380" y="82" text-anchor="middle" font-size="11" fill="#535c73">Easy picture: Like dice throws &amp; the Bull of Dharma losing 1 leg each age.</text>
        </svg>`
      },
      examTip:
        "Discussion Topics from PDF: (1) Explain travel and trade in old India with examples; (2) How did each historical era change India?"
    }
  ]
};

/* --------------------------------------------------------------------------
   UNIT 2: How India Checks Truth, Oral Memory, 9 Schools & Reality Rules
   -------------------------------------------------------------------------- */
window.IKS_UNITS["unit-2"] = {
  id: "unit-2",
  number: "Unit 2",
  shortTitle: "How We Know Truth & Knowledge Rules",
  title: "Types of Knowledge, Oral Memory, 9 Schools, 6 Proofs & Reality Building Blocks",
  subtitle:
    "Easy guide to how Indian thinkers test what is true, save books in memory, group reality into 9 items, and spot bad logic.",
  readTime: "~12 min read",
  sources: [
    "Class Modules 2.1, 2.2 & 2.3",
    "Unit 2 Slides",
    "Revision Guide Unit 2"
  ],
  chips: ["Para vs Apara", "6 Proofs (Pramanas)", "9 Schools", "9 Dravyas & Mistakes"],
  recap: [
    "Para Vidya = spiritual truth about Brahman; Apara Vidya = worldly school/job skills. Both matter.",
    "Oral memory was chosen ON PURPOSE (even though writing like Brahmi existed) because living memory lasts longer than paper!",
    "Knowledge Triangle = Shruti (heard/read wisdom) + Yukti (logic & questions) + Anubhava (personal life experience).",
    "6 Proofs (Pramanas): Eyes/senses (Pratyaksha), Guessing from clues (Anumana), Trusted expert (Shabda), Comparing (Upamana), Fixing a puzzle (Arthapatti), Seeing something is missing (Anupalabdhi).",
    "Vaisheshika builds everything from 9 basic items (Dravyas) made of tiny atoms (Paramanus). Doubt (Samshaya) starts learning; Logic (Anvikshiki) is the 'Lamp of All Sciences'."
  ],
  topics: [
    {
      id: "u2-nature",
      kicker: "2.1 Basic Ideas",
      title: "Para vs Apara Vidya, Jnana vs Vijnana & Main Features of IKS",
      lead:
        "In India, learning is not just cramming facts. It links how you see life (Darshana), gathering facts (Jnana), organized subjects (Vidya), and inner growth.",
      bullets: [
        "<strong>3 Key Words:</strong> <strong>Darshana</strong> (a 'way of seeing' life) leads to <strong>Jnana / Gyan</strong> (learning facts), sorted into a subject called <strong>Vidya</strong>.",
        "<strong>Para vs Apara Vidya (Mundaka Upanishad):</strong> <strong>Para Vidya</strong> = higher spiritual truth about Brahman (the supreme reality). <strong>Apara Vidya</strong> = lower/worldly skills like math, science, grammar, arts, and rituals needed for everyday life.",
        "<strong>Jnana vs Vijnana (Book vs Doing):</strong> <strong>Jnana</strong> = outer info from books or eyes (like reading how to swim). <strong>Vijnana</strong> = real wisdom from doing it yourself via practice/<strong>Sadhana</strong> (actually jumping in and swimming!). <em>(Lesson 2.1 p.11 also notes Jnana = unseen truth &amp; Vijnana = outer facts—both show surface info vs deeper truth.)</em>",
        "<strong>Bahirmukhi vs Antarmukhi:</strong> <strong>Bahirmukhi</strong> = mind looking outside at the world. <strong>Antarmukhi</strong> = mind looking inside at itself.",
        "<strong>Jain Two-Step View:</strong> <strong>Pratyaksha Jnana</strong> (direct inner knowing by the soul) vs <strong>Paroksha Jnana</strong> (indirect knowing through eyes and brain).",
        "<strong>Bhartrihari's Antarjnana:</strong> Outside signals enter senses (<em>indriya</em>), pass through mind (<em>manas</em>) and brain (<em>buddhi</em>), and wake up an alert self (<em>citta</em>).",
        "<strong>Main Traits of IKS:</strong> Respects <strong>many paths to truth</strong> (no single forced belief), sees <strong>unity in all things (Ekatvabuddhi)</strong>, aims for <strong>freedom (Moksha) + public good (Lokasamgraha)</strong>, shares stories openly with everyone (<strong>Katha-Pravachana</strong>), and wants <strong>peace with nature</strong> (not conquering nature like the West).",
        "<strong>Constructivist Style (How India Builds Ideas):</strong> Believes time runs in circles, sees big differences (<em>Bheda</em>) as lack of clear sight (<em>avidya</em>), uses one big core idea (<em>Brahman, Sabda-Brahman, Rasa</em>), Advaita oneness (even inspired Western thinker Ferdinand de Saussure), looks at the whole picture together, checks ideas in daily life (<em>loka</em>), debates fairly (<em>Purva Paksha</em>), and moves from solid facts to deep ideas."
      ]
    },
    {
      id: "u2-oral",
      kicker: "2.2 Living Memory",
      title: "Oral Tradition ('Library in the Mind'), Commentaries & Text Types",
      lead:
        "Old India used oral memory NOT because people couldn't write (Ashoka had Brahmi, Kharosthi & proto-Dravidian scripts!). They chose memory because minds last longer and recall faster than palm leaves or hard drives.",
      bullets: [
        "<strong>Why Memory Beat Paper:</strong> Leaves, paper, and CDs rot or burn. Knowledge saved in trained human minds + teacher–student chains (<em>Guru-Shishya</em>) keeps exact voice pitch (<em>svara</em>), and friends catch slips right away.",
        "<strong>4 Memory Tricks:</strong> (1) <strong>Four-Point Address System</strong> (Rigveda, Mahabharata, Arthashastra find any exact verse down to <em>sutra</em> &amp; <em>karika</em>). (2) <strong>Short Formula Style (Sutra)</strong> (e.g., Panini's <em>Ashtadhyayi</em> = 8 chapters / <em>Adhyayas</em>, 4 <em>Padas</em> each). (3) <strong>Word Weaving (Patha)</strong> (<em>Padapatha, Krama, Jata, Ghana</em> recite words forward, backward, and woven so nothing gets lost). (4) <strong>Instant Recall</strong> ('library in the mind' pulls up facts faster than flipping pages).",
        "<strong>7 Ways Old Books Stayed Fresh:</strong> (1) <strong>Explaining</strong> (Katyayana, Patanjali, Shankara), (2) <strong>Updating Versions</strong> (Buddhist <em>Chandra Vyakarana</em>, Jain <em>Jainendra Vyakarana</em>), (3) <strong>Shortening/Reordering</strong> (<em>Siddhanta Kaumudi</em>), (4) <strong>Adapting</strong> (Hemacandra; Bhasa's plays on Mahabharata), (5) <strong>Translating</strong>, (6) <strong>Public Talks</strong>, (7) <strong>Retelling Stories</strong>.",
        "<strong>Tika-Parampara (Chain of Commentaries):</strong> Keeps old books <em>easy to get, clear to read, and useful today</em>—from short notes (<em>panjika</em>) to big explainers (<em>bhashya</em>). Great writers: <strong>Yaska</strong> (9th c. BCE), <strong>Sabarasvamin</strong> (1st c. CE), <strong>Kumarila Bhatta</strong> (6th c.), <strong>Adi Shankara</strong> (7th/8th c.), <strong>Ramanuja</strong> (11th c.), <strong>Madhvacarya</strong> (13th c.), <strong>Sayanacarya</strong> (14th c.), <strong>Jnanesvara</strong> (14th–15th c.), plus modern leaders <strong>Sri Aurobindo, Gandhi, Radhakrishnan, Vinoba Bhave</strong>."
      ],
      table: {
        headers: ["How Spoken/Oral Texts (Vanmaya) Are Grouped", "Simple Meaning"],
        rows: [
          ["1. Purpose", "Shastra / Astra (study books for learning a skill) vs Kavya (poems/stories for joy)"],
          ["2. Writer", "Apaurusheya (Vedas — not written by any human) vs Paurusheya (written by humans)"],
          ["3. Source", "Sruti (heard/revealed truth) • Smriti (remembered/saved rules) • Kavya (personal creative writing)"],
          ["4. Panini's 5 Types", "Drishta (directly seen by seers) • Prokta (passed down by teachers) • Upajnata (newly discovered) • Krita (written by an author, e.g. Mahabharata) • Vyakhyana (notes/commentary)"],
          ["5. Three Ways Books Talk to You", "Prabhu Sammita (talks like a Boss — follow exact words, e.g. law/Sruti) • Suhrid Sammita (talks like a Friend — focus on good advice, e.g. Puranas/Epics) • Kanta Sammita (talks like a Loved One — teaches gently with beauty, e.g. poetry/Kavya)"]
        ]
      }
    },
    {
      id: "u2-schools",
      kicker: "2.3 Philosophy Schools & Triangle",
      title: "Astika vs Nastika (9 Schools) & The Knowledge Triangle",
      lead:
        "All 9 Indian philosophy schools divide cleanly by ONE question: Do they accept the Vedas as true? Yes = Astika (6 schools). No = Nastika (3 schools).",
      diagram: {
        caption: "The Knowledge Triangle: 3 Ways India Built True Knowledge",
        svg: `<svg viewBox="0 0 740 186" width="720" height="182" xmlns="http://www.w3.org/2000/svg">
          <polygon points="370,18 140,152 600,152" fill="#fcfaf6" stroke="#233663" stroke-width="2.2"/>
          <rect x="275" y="6" width="190" height="44" rx="8" fill="#edf1fa" stroke="#233663"/>
          <text x="370" y="26" text-anchor="middle" font-size="13" font-weight="700" fill="#233663">ŚRUTI (Teachings)</text>
          <text x="370" y="42" text-anchor="middle" font-size="11" fill="#535c73">Wise books passed down</text>

          <rect x="30" y="130" width="215" height="48" rx="8" fill="#fff2e8" stroke="#c25517"/>
          <text x="137" y="151" text-anchor="middle" font-size="13" font-weight="700" fill="#9c400c">YUKTI (Logic)</text>
          <text x="137" y="168" text-anchor="middle" font-size="11" fill="#535c73">Testing, asking &amp; debating</text>

          <rect x="495" y="130" width="215" height="48" rx="8" fill="#eaf6f1" stroke="#1f6d52"/>
          <text x="602" y="151" text-anchor="middle" font-size="13" font-weight="700" fill="#1f6d52">ANUBHAVA (Experience)</text>
          <text x="602" y="168" text-anchor="middle" font-size="11" fill="#535c73">Trying it in real life</text>

          <text x="370" y="114" text-anchor="middle" font-size="12" font-weight="700" fill="#233663">Prashnena Prati-Prashnena</text>
          <text x="370" y="130" text-anchor="middle" font-size="11" fill="#535c73">Asking honest questions was praised (Amartya Sen)</text>
        </svg>`
      },
      table: {
        headers: ["School (Group)", "Founder & Book", "Main Idea & Proofs Used"],
        rows: [
          ["Nyaya (Astika)", "Sage Gautama • Nyaya Sutras", "Pure logic, debate & 5-step proof. Uses 4 Proofs (Eyes, Clues, Comparing, Experts)."],
          ["Vaisheshika (Astika)", "Sage Kanada • Vaisheshika Sutras", "Sorts reality into categories & tiny atoms (Paramanus). Uses 2 Proofs (Eyes, Clues)."],
          ["Samkhya (Astika)", "Sage Kapila • Samkhya Karika (Ishvarakrishna)", "Says world has 2 sides: Pure Mind (Purusha) + Matter (Prakriti) = 25 parts. Uses 3 Proofs (Eyes, Clues, Experts)."],
          ["Yoga (Astika)", "Sage Patanjali • Yoga Sutras", "Same 25 parts as Samkhya + God/Ishvara ('Seshvara Samkhya'); 8 steps to calm body & mind. Uses 3 Proofs."],
          ["Purva Mimamsa (Astika)", "Sage Jaimini • Mimamsa Sutras", "Explains Vedic rules, right duty (Dharma) & rituals; trusts Vedic words most. Uses all 6 Proofs."],
          ["Vedanta (Astika)", "Badarayana / Veda Vyas • Brahma Sutras", "Focuses on Upanishads, Brahman & Atman. Branches: Advaita (Adi Shankara: all is ONE + inner insight Aparokshanubhuti), Vishishtadvaita (Ramanuja: united with small difference), Dvaita (Madhvacharya: soul & God are 2). Uses all 6 Proofs."],
          ["Buddhism (Nastika)", "Buddha • Tripitaka (Pali Canon)", "Everything connects & changes (Pratitya-samutpada), emptiness (Shunyata), 4 Noble Truths, 8-Fold Path. Focuses on Eyes & Clues (some texts list up to 4)."],
          ["Jainism (Nastika)", "Agamas & Siddhanta", "Non-violence (Ahimsa), many-sided truth (Anekantavada), 'maybe' view (Syadvada), Naya angles. Uses Eyes, Clues, Experts + Syadvada/Prabhava."],
          ["Charvaka / Lokayata (Nastika)", "Old fragments", "Believes ONLY in physical matter—no soul, no afterlife, no Vedas. Accepts ONLY 1 Proof: Direct Eyes/Senses (Pratyaksha)."]
        ]
      },
      bullets: [
        "<strong>Extra Paths in Module 2.3:</strong> <strong>Pratyabhijna</strong> (Kashmir Shaivism — waking up to your own inner divine nature), <strong>Jnana Yoga</strong> (path of wise thinking), <strong>Buddhist Epistemology</strong>, and <strong>Tantra</strong> (hands-on inner meditation)."
      ]
    },
    {
      id: "u2-pramana",
      kicker: "2.4 The 6 Proofs (Pramana Shastra)",
      title: "4 Parts of Knowing (Pramana Chatushtaya) & The 6 Valid Proofs",
      lead:
        "Pramana means a trustworthy way to prove something is true (Prama), instead of guessing or getting fooled.",
      diagram: {
        caption: "Pramana Chatushtaya — 4 Pieces Needed for Any True Knowledge",
        svg: `<svg viewBox="0 0 740 100" width="720" height="96" xmlns="http://www.w3.org/2000/svg">
          <rect x="14" y="18" width="155" height="62" rx="10" fill="#edf1fa" stroke="#233663"/>
          <text x="91" y="42" text-anchor="middle" font-size="13" font-weight="700" fill="#233663">1. Pramata</text>
          <text x="91" y="61" text-anchor="middle" font-size="11.5" fill="#1c2438">The Knower (You)</text>
          <text x="180" y="54" font-size="18" fill="#535c73">+</text>
          <rect x="200" y="18" width="155" height="62" rx="10" fill="#fff2e8" stroke="#c25517"/>
          <text x="277" y="42" text-anchor="middle" font-size="13" font-weight="700" fill="#9c400c">2. Prameya</text>
          <text x="277" y="61" text-anchor="middle" font-size="11.5" fill="#1c2438">Thing You Study</text>
          <text x="366" y="54" font-size="18" fill="#535c73">+</text>
          <rect x="386" y="18" width="155" height="62" rx="10" fill="#fff7e2" stroke="#9c6200"/>
          <text x="463" y="42" text-anchor="middle" font-size="13" font-weight="700" fill="#9c6200">3. Pramana</text>
          <text x="463" y="61" text-anchor="middle" font-size="11.5" fill="#1c2438">Proof / Method Used</text>
          <text x="552" y="54" font-size="18" fill="#535c73">=</text>
          <rect x="572" y="18" width="155" height="62" rx="10" fill="#eaf6f1" stroke="#1f6d52"/>
          <text x="649" y="42" text-anchor="middle" font-size="13" font-weight="700" fill="#1f6d52">4. Prama (Pramiti)</text>
          <text x="649" y="61" text-anchor="middle" font-size="11.5" fill="#1c2438">True Proven Answer</text>
        </svg>`
      },
      table: {
        headers: ["Proof Name (Pramana)", "Easy Meaning", "Daily & Engineering Example"],
        rows: [
          [
            "1. Pratyaksha\n(Direct Senses)",
            "Knowing directly via 5 outer senses OR your inner mind (Manas). Two quick steps: Nirvikalpaka (first raw sight before naming) -> Savikalpaka (brain names it & spots details).",
            "Seeing fire with your eyes; saying 'that is a red clay cup'; feeling happy or sad inside."
          ],
          [
            "2. Anumana\n(Clue / Logic)",
            "Figuring out an unseen truth (Sadhya) from a visible clue (Hetu) using a steady rule (Vyapti). For yourself (Svartha) or explained in 5 steps to others (Parartha).",
            "Seeing smoke on a hill -> guessing fire; seeing wet roads in the morning -> guessing it rained last night."
          ],
          [
            "3. Shabda\n(Trusted Word)",
            "Learning from an Apta (honest expert who knows the truth and has no reason to lie) or Shruti (trusted texts).",
            "Trusting your doctor, a lab manual, or official BIS building load rules."
          ],
          [
            "4. Upamana\n(Comparison)",
            "Understanding a new thing because it looks or acts like something you already know (Sadrisya).",
            "Spotting a wild ox (gavaya) because a friend said 'it looks like a cow'; learning voltage/current by comparing to water pressure/flow."
          ],
          [
            "5. Arthapatti\n(Smart Guess / Puzzle Fix)",
            "Guessing the ONLY missing reason that explains two facts that seem to clash.",
            "Devadatta never eats in the day yet gets fat -> he MUST eat at night! Solar battery is full & wires look fine, yet no lights turn on -> a breaker tripped."
          ],
          [
            "6. Anupalabdhi\n(Seeing Absence)",
            "Knowing something is NOT there because you would clearly see it if it were there.",
            "Looking at a bright empty room -> 'no elephant here'; noticing a missing part on a clean bright desk."
          ]
        ]
      },
      examTip:
        "Memorize Proof Counts: Charvaka = 1 | Vaisheshika & Buddhism = 2 | Samkhya & Yoga = 3 | Nyaya = 4 | Vedanta & Mimamsa = all 6!"
    },
    {
      id: "u2-vaisheshika",
      kicker: "2.5 Reality Blocks, Doubt & Logic Mistakes",
      title: "Vaisheshika (Padarthas & 9 Dravyas), Doubt (Samshaya) & 10 Bad Arguments",
      lead:
        "Vaisheshika breaks down everything in the universe into 9 building blocks, while Indian logic shows how healthy doubt sparks discovery—and lists 10 reasoning traps to avoid.",
      bullets: [
        "<strong>Padarthas (Groups of Reality):</strong> Vaisheshika sorts everything into 6 main groups (later 7 with Absence/Abhava; Module 2.3 lists 9 including Artha & Pratyaksha): <strong>Dravya</strong> (Stuff/Substance), <strong>Guna</strong> (24 Qualities like color, taste, weight), <strong>Karma</strong> (Motion/Action that joins or splits things under cause-effect <em>karya-karana-sambandha</em>), <strong>Samanya</strong> (Shared group trait, e.g. 'cow-ness' in all cows), <strong>Vishesha</strong> (What makes one item unique), <strong>Samavaya</strong> (Unbreakable bond—you can't pull heat out of fire [Amarakosha has 34 words for fire, all tied to heat] or separate cloth from threads), plus <strong>Abhava</strong> (Absence).",
        "<strong>Atomic Idea:</strong> Every physical thing is built from tiny unbreakable specks called <strong>Paramanus</strong> (atoms).",
        "<strong>9 Dravyas (Main Building Blocks):</strong> (1) <strong>Prithvi</strong> (Earth/solid), (2) <strong>Ap</strong> (Water/liquid), (3) <strong>Tejas</strong> (Fire/heat), (4) <strong>Vayu</strong> (Air/motion), (5) <strong>Akasha</strong> (Space/sound carrier), (6) <strong>Kala</strong> (Time), (7) <strong>Dik</strong> (Direction/space), (8) <strong>Atman</strong> (Self/soul), (9) <strong>Manas</strong> (Mind).",
        "<strong>Samshaya (Healthy Doubt):</strong> Feeling unsure when clues clash or look blurry ('Is that shape in the dark a tree or a thief?'). In India, doubt is GOOD—it pushes us to check facts, ask questions, and stay humble.",
        "<strong>Deductive vs Inductive Logic:</strong> Deductive starts with big rules and tests examples; Inductive looks at real examples first, spots patterns, and forms a general rule.",
        "<strong>Siddhanta (Proven Rules):</strong> Trusted core rules of any subject—like <em>Nyaya, Vedanta, Ayurveda</em> (3 doshas + 5 elements), <em>Jyotisha</em> (stars), <em>Yoga</em> (8 steps), and <em>Alankara</em> (beauty in art/writing).",
        "<strong>Modern Classification Tools (Module 2.3):</strong> Taxonomy, Ontology, Epistemology, Hierarchies, Typologies, Library systems (Dewey Decimal & <strong>Dr. S.R. Ranganathan's Colon Classification</strong>), Models, Interdisciplinary links. (Hard parts: knowledge keeps growing, bias, complexity.)"
      ],
      table: {
        headers: ["10 Common Logic Mistakes (Fallacies)", "Easy Meaning"],
        rows: [
          ["1. Appeal to Tradition", "'People have done this for years, so it MUST be right.'"],
          ["2. Appeal to Authority", "'A famous person said it, so don't ask for proof.'"],
          ["3. Argument from Ignorance", "'Nobody proved it wrong, so it MUST be true.'"],
          ["4. Ad Hominem", "Attacking or insulting the person instead of answering their point."],
          ["5. False Analogy", "Saying two things work alike just because they look similar."],
          ["6. Equivocation", "Using tricky words that have two different meanings."],
          ["7. Begging the Question", "Going in circles—assuming your answer is already true."],
          ["8. Confirmation Bias", "Only keeping facts that agree with you and ignoring opposite facts."],
          ["9. Appeal to Emotion", "Using fear or strong feelings instead of real evidence."],
          ["10. Red Herring", "Changing the topic to hide from the real point."]
        ]
      }
    },
    {
      id: "u2-society",
      kicker: "2.6 Rule, Skills & Good Living",
      title: "Kautilya's 4 Branches (Chaturvidya), 18 Vidyas & 64 Crafts, and Ethics",
      lead:
        "Indian knowledge connected smart thinking with fair government, skilled hands-on work, and living a kind, honest life.",
      table: {
        headers: ["Kautilya's 4 Knowledge Branches (Arthashastra)", "What Each Does"],
        rows: [
          ["1. Anvikshiki (Philosophy & Logic — Samkhya, Yoga, Lokayata)", "Called 'Pradipah sarvavidyanam' (The Lamp of All Sciences)! Checks the other 3 branches so they don't go wrong; keeps the mind steady in hard & good times."],
          ["2. Trayi (3 Vedas: Rig, Yajur, Sama)", "Teaches moral rules (Dharma). Without Anvikshiki, it turns into blind rules."],
          ["3. Varta (Money & Work)", "Farming, cattle care, trade & resources. Without Anvikshiki, it turns into pure greed."],
          ["4. Dandaniti (Law & Ruling)", "Police, courts & government. Without Anvikshiki, power turns into unfair force."]
        ]
      },
      bullets: [
        "<strong>18 Vidyas (Study Subjects) & 64 Kalas (Hands-on Skills):</strong> 18 Vidyas = 4 Vedas, 6 Vedangas, 4 Upangas, 4 Upavedas (like Ayurveda, music, weaponry, architecture). 64 <em>Kalas</em> = carpentry, pottery, metalwork, weaving, waterworks, cooking, painting, music, dance (e.g., <em>Sribasavarajendra</em> list).",
        "<strong>Respect for Craftspeople:</strong> Old India did NOT look down on manual skills. Workers (<em>sadhakas</em>) saw craft as worship (<em>tapa</em>) needing total focus (<em>ekagrata</em>). Students watched a master (<em>guru/ustad</em>) and practiced daily (<em>abhyasa</em>), forming strong trade groups (<em>Shrenis</em>).",
        "<strong>Core Life Values:</strong> <strong>4 Purusharthas</strong> (goals of life: <em>Dharma</em> [goodness/duty], <em>Artha</em> [earning wealth], <em>Kama</em> [enjoyment], <em>Moksha</em> [freedom] — NOT ego/Ahamkara!), <strong>Dharma</strong> (right duty for your role), <strong>Ahimsa</strong> (no hurting), <strong>Karma & Samsara</strong>, Yoga <strong>Yamas & Niyamas</strong> (5 don'ts: non-violence, truth, no stealing, self-control, non-greed + 5 do's: cleanliness, happiness, discipline, self-study, trust in higher power), Buddhist 8-Fold Path & 5 Precepts, Jain 5 Vows, and <strong>Atithi Devo Bhava</strong> (treat guests with respect)."
      ]
    }
  ]
};

/* --------------------------------------------------------------------------
   UNIT 3: Holy Books, 6 Vedangas, Upanishads & Stories/Canons
   -------------------------------------------------------------------------- */
window.IKS_UNITS["unit-3"] = {
  id: "unit-3",
  number: "Unit 3",
  shortTitle: "Sacred Books, 6 Vedangas & Literature",
  title: "Vedas, Sruti vs Smriti, Six Vedangas, Upanishads & Cultural Books",
  subtitle:
    "How ancient India saved holy and science books without typos using 4 Vedic parts, 6 helper sciences, epics, Puranas, and Buddhist/Jain books.",
  readTime: "~9 min read",
  sources: ["Revision Guide SHSBT26101 (Unit 3)", "Unit 2 Text Groups"],
  chips: ["Sruti vs Smriti", "4 Vedic Parts", "6 Vedangas & Panini", "Epics, Tripitaka & Jain"],
  recap: [
    "Sruti ('heard') = timeless Vedas not written by one human (unchanging core); Smriti ('remembered') = sage-written epics, Puranas & laws (can adapt).",
    "Each Veda has 4 parts matching 4 stages of life (Ashramas): Samhita (Student) -> Brahmana (Householder) -> Aranyaka (Forest life) -> Upanishad (Peace/Moksha).",
    "6 Vedangas keep oral texts error-free: Shiksha (voice), Chandas (beat/Pingala binary), Vyakarana (Panini's computer-like grammar), Nirukta (word meanings), Kalpa (rituals/Sulba math), Jyotisha (sky/calendars).",
    "Upanishads (Vedanta) teach: Brahman = Atman, Karma, Samsara, Moksha, and Rita/Dharma.",
    "Stories & manuals: Ramayana (24k), Mahabharata (100k + Gita 700), 18 Mahapuranas (5 themes), Agamas (4 parts), Tripitaka (3 baskets), Jain Agamas (many-sided truth)."
  ],
  topics: [
    {
      id: "u3-sruti-vedas",
      kicker: "3.1 Sruti, Smriti & 4 Vedic Parts",
      title: "Sruti vs Smriti, the 4 Vedas & 4 Parts Linked to Life Stages",
      lead:
        "The word 'Veda' comes from 'vid' (meaning 'to know'). Indian books fall into two big groups: timeless revealed truths (Sruti) and human-written explainers (Smriti).",
      table: {
        headers: ["Point", "Sruti ('What Was Heard')", "Smriti ('What Was Remembered')"],
        rows: [
          [
            "Who Made It",
            "Timeless wisdom (Apaurusheya = not written by any single human); saved strictly by word of mouth.",
            "Written by wise human sages to explain eternal rules for changing times."
          ],
          [
            "Importance",
            "Main, top-level authority that never changes.",
            "Helper authority that updates with law, society, and daily life."
          ],
          [
            "Examples",
            "Four Vedas (Rig, Yajur, Sama, Atharva) including Samhitas, Brahmanas, Aranyakas & Upanishads.",
            "Epics/Itihasas (Ramayana, Mahabharata), Puranas, Law books/Dharmashastras (Manusmriti, Yajnavalkya Smriti), Sutras, Vedangas."
          ]
        ]
      },
      bullets: [
        "<strong>4 Vedas in One Line Each:</strong> (1) <strong>Rigveda</strong> = oldest prayers & questions on how the universe began; (2) <strong>Yajurveda</strong> = step-by-step ritual rules; (3) <strong>Samaveda</strong> = musical chants & songs; (4) <strong>Atharvaveda</strong> = healing, medicine, safety & everyday life."
      ],
      diagram: {
        caption: "4 Parts of Every Veda Match the 4 Stages of Human Life (Ashramas)",
        svg: `<svg viewBox="0 0 760 156" width="740" height="152" xmlns="http://www.w3.org/2000/svg">
          <rect x="10" y="12" width="174" height="130" rx="10" fill="#fff2e8" stroke="#c25517"/>
          <text x="97" y="34" text-anchor="middle" font-size="13" font-weight="700" fill="#9c400c">1. Samhita</text>
          <text x="97" y="52" text-anchor="middle" font-size="11" font-weight="700" fill="#535c73">Karma Kanda (Action)</text>
          <text x="97" y="74" text-anchor="middle" font-size="11.5" fill="#1c2438">Prayers &amp; hymns</text>
          <line x1="25" y1="90" x2="169" y2="90" stroke="#e5dccd"/>
          <text x="97" y="109" text-anchor="middle" font-size="11.5" font-weight="700" fill="#233663">Brahmacharya</text>
          <text x="97" y="127" text-anchor="middle" font-size="11" fill="#535c73">Student (Memorizing)</text>

          <rect x="198" y="12" width="174" height="130" rx="10" fill="#fff7e2" stroke="#9c6200"/>
          <text x="285" y="34" text-anchor="middle" font-size="13" font-weight="700" fill="#9c6200">2. Brahmana</text>
          <text x="285" y="52" text-anchor="middle" font-size="11" font-weight="700" fill="#535c73">Karma Kanda (Action)</text>
          <text x="285" y="74" text-anchor="middle" font-size="11.5" fill="#1c2438">Ritual how-to guides</text>
          <line x1="213" y1="90" x2="357" y2="90" stroke="#e5dccd"/>
          <text x="285" y="109" text-anchor="middle" font-size="11.5" font-weight="700" fill="#233663">Grihastha</text>
          <text x="285" y="127" text-anchor="middle" font-size="11" fill="#535c73">Family &amp; job duties</text>

          <rect x="386" y="12" width="174" height="130" rx="10" fill="#edf1fa" stroke="#233663"/>
          <text x="473" y="34" text-anchor="middle" font-size="13" font-weight="700" fill="#233663">3. Aranyaka</text>
          <text x="473" y="52" text-anchor="middle" font-size="11" font-weight="700" fill="#535c73">Jnana Kanda (Wisdom)</text>
          <text x="473" y="74" text-anchor="middle" font-size="11.5" fill="#1c2438">'Forest' deep meanings</text>
          <line x1="401" y1="90" x2="545" y2="90" stroke="#e5dccd"/>
          <text x="473" y="109" text-anchor="middle" font-size="11.5" font-weight="700" fill="#233663">Vanaprastha</text>
          <text x="473" y="127" text-anchor="middle" font-size="11" fill="#535c73">Quiet forest thinking</text>

          <rect x="574" y="12" width="174" height="130" rx="10" fill="#eaf6f1" stroke="#1f6d52"/>
          <text x="661" y="34" text-anchor="middle" font-size="13" font-weight="700" fill="#1f6d52">4. Upanishad</text>
          <text x="661" y="52" text-anchor="middle" font-size="11" font-weight="700" fill="#535c73">Jnana Kanda (Wisdom)</text>
          <text x="661" y="74" text-anchor="middle" font-size="11.5" fill="#1c2438">Talks on soul &amp; truth</text>
          <line x1="589" y1="90" x2="733" y2="90" stroke="#e5dccd"/>
          <text x="661" y="109" text-anchor="middle" font-size="11.5" font-weight="700" fill="#233663">Sannyasa</text>
          <text x="661" y="127" text-anchor="middle" font-size="11" fill="#535c73">Letting go &amp; Moksha</text>
        </svg>`
      }
    },
    {
      id: "u3-vedangas",
      kicker: "3.2 Six Vedangas (Veda Helpers)",
      title: "Six Helper Sciences That Protected Oral Texts Without Any Mistakes",
      lead:
        "To make sure not even one sound or meaning changed over thousands of years, sages made 6 helper subjects (Vedangas). Each is pictured as a body part.",
      table: {
        headers: ["Vedanga", "Body Part", "What It Protects (Easy Explanation)"],
        rows: [
          ["1. Shiksha", "Nose (Breath)", "Sounds, voice tone, pitch & clear speaking—keeps chanting 100% accurate."],
          ["2. Chandas", "Feet (Beat)", "Poem rhythm & syllable beat—stops missed or swapped words. Pingala's Chandahshastra invented binary patterns (laghu/guru) & Meru Prastara!"],
          ["3. Vyakarana", "Mouth", "Sanskrit grammar. Panini's Ashtadhyayi (~450 BCE, ~4,000 short rules/sutras) works like computer rules (Backus-Naur Form / BNF & compilers)!"],
          ["4. Nirukta", "Ears", "Word roots & meanings (by Yaska)—keeps the real meaning of very old words clear."],
          ["5. Kalpa", "Arms (Action)", "How to do ceremonies, home rules & altar shapes—includes Sulba Sutras with geometry and early Pythagorean theorem ideas."],
          ["6. Jyotisha", "Eyes (Vision)", "Stars & calendars—tracks sun, moon, seasons, and best dates for farming and rituals."]
        ]
      },
      examTip:
        "Likely exam question: Why is Panini's Ashtadhyayi famous in computer science? Because its ~4,000 short rules work step-by-step like modern Backus-Naur Form (BNF) and compilers!"
    },
    {
      id: "u3-upanishads",
      kicker: "3.3 Upanishad Ideas",
      title: "Sitting Next to the Teacher: Brahman, Atman, Karma, Moksha & Rita",
      lead:
        "Upanishad ('upa' = near, 'ni' = down, 'shad' = sit) means a student sitting beside a teacher for honest talks. Also called Vedanta ('top/end of Vedas'), it teaches 5 simple life ideas.",
      bullets: [
        "<strong>Brahman & Atman:</strong> <strong>Brahman</strong> is the endless universal truth behind everything (NOT the creator deity Brahma). <strong>Atman</strong> is the deathless inner soul in every living being. Knowing they are ONE (<em>'Aham Brahmasmi'</em>, <em>'Tat Tvam Asi'</em>) teaches kindness and honesty to everyone.",
        "<strong>Karma, Samsara & Moksha:</strong> <strong>Karma</strong> = you get back what you choose to do (cause & effect). <strong>Samsara</strong> = the cycle of birth and rebirth. <strong>Moksha</strong> = true freedom from pain and ignorance through wisdom and good living.",
        "<strong>Rita & Dharma:</strong> <strong>Rita</strong> is nature's smooth natural balance (seasons, planet paths, earth). <strong>Dharma</strong> is human duty following Rita—telling the truth, self-control, and caring for nature."
      ]
    },
    {
      id: "u3-literature",
      kicker: "3.4 Epics, Puranas & Other Books",
      title: "Ramayana, Mahabharata, Puranas, Agamas, Tripitaka & Jain Books",
      lead:
        "Beyond the Vedas, ancient India used grand stories, building guides, and Buddhist/Jain books to teach values, art, and open thinking to common people.",
      bullets: [
        "<strong>Epics / Itihasas ('It Really Happened'):</strong> (1) <strong>Valmiki's Ramayana</strong> (24,000 verses, 7 Kandas) shows ideal duty, family care, and fair rule (<em>Ramrajya</em>). (2) <strong>Vyasa's Mahabharata</strong> (100,000 verses, 18 Parvas) shows hard moral choices & leadership; its <em>Bhishma Parva</em> holds the <strong>Bhagavad Gita</strong> (700 verses, 18 chapters) teaching <strong>Karma Yoga</strong> (selfless work), <strong>Jnana Yoga</strong> (wisdom), and <strong>Bhakti Yoga</strong> (love/devotion).",
        "<strong>Puranas ('Old Yet Always Fresh'):</strong> 18 big Mahapuranas teach history and values using <strong>5 Topics (Pancha Lakshana)</strong>: (1) <em>Srishti</em> (creation), (2) <em>Pratisrishti</em> (ending & new creation), (3) <em>Vamsha</em> (family trees), (4) <em>Manvantara</em> (world ages), (5) <em>Vamshanucharita</em> (king stories).",
        "<strong>Agamas & Tantras:</strong> Practical guides for Shaiva, Vaishnava (Pancharatra), and Shakta groups in <strong>4 Parts (Padas)</strong>: <em>Jnana</em> (philosophy), <em>Yoga</em> (meditation & breath), <em>Kriya</em> (temple building, Vastu sizes, statues), and <em>Charya</em> (daily prayers & festivals).",
        "<strong>Buddhist Tripitaka (Pali Canon = 'Three Baskets'):</strong> (1) <strong>Vinaya Pitaka</strong> (monk & nun rules), (2) <strong>Sutta Pitaka</strong> (Buddha's talks, including <em>Dhammapada</em>), (3) <strong>Abhidhamma Pitaka</strong> (deep study of the mind & reality).",
        "<strong>Jain Agamas & Umasvati's Tattvartha Sutra:</strong> Teach <strong>Anekantavada</strong> (truth has many sides—no one sees everything alone) and <strong>Syadavada</strong> (saying 'from this side, maybe'), helping people stay humble and respectful."
      ],
      examTip:
        "Quick number check: Ramayana = 24,000 verses (7 Kandas) | Mahabharata = 100,000 verses (18 Parvas) | Gita = 700 verses (18 Chapters) | Mahapuranas = 18 | Tripitaka = 3 Baskets."
    }
  ]
};

/* --------------------------------------------------------------------------
   UNIT 4: Gurukula, Debates, Old Universities, Health & Green Campuses
   -------------------------------------------------------------------------- */
window.IKS_UNITS["unit-4"] = {
  id: "unit-4",
  number: "Unit 4",
  shortTitle: "Schools, Debates, Health & Sustainability",
  title: "Gurukula, Debate Rules, Big Universities, Sciences, Ayurveda & Green Life",
  subtitle:
    "How ancient schools trained students, ran fair debates, built giant universities, studied energy & speech, and stayed healthy and eco-friendly.",
  readTime: "~10 min read",
  sources: ["Revision Guide SHSBT26101 (Unit 4)"],
  chips: ["Gurukula & Women", "Vada / Jalpa / Vitanda", "Takshashila, Nalanda, Vallabhi", "Tridoshas & Mahayajnas"],
  recap: [
    "Gurukula built 4 sides: Spiritual (Adhyatmika), Brain (Bauddhika), Character (Naitika), Job Skill (Vyavaharika)—starting at Upanayana and ending at Samavartana.",
    "5 Teacher Levels: Rishi, Acharya (teaches FREE + role model), Upadhyaya (paid specialist), Adhyapaka, Shikshaka. Famous women: Gargi, Maitreyi, Lopamudra, Ghosha.",
    "4 Study Steps fit Engineering: Shravana (lecture) -> Manana (tutorial) -> Nididhyasana (lab/project) -> Shastrartha (design review). 3 Debates: Vada, Jalpa, Vitanda.",
    "3 Universities: Takshashila (independent masters, ~16+ yrs, Panini/Chanakya/Charaka), Nalanda (main campus, gate oral test, 10k students, Dharma Gunj library), Vallabhi (Gujarat, practical admin/economics).",
    "Ayurveda balances 3 Doshas (Vata, Pitta, Kapha) + fresh Sattvic food (Ahara) + Dinacharya + Ritucharya, while Rita + 5 Mahayajnas keep campuses green."
  ],
  topics: [
    {
      id: "u4-gurukula",
      kicker: "4.1 Gurukula & Teachers",
      title: "Living in a Gurukula, 5 Teacher Ranks & Famous Women Scholars",
      lead:
        "Old Indian schools wanted students to grow in 4 ways: Spiritual (Adhyatmika), Brain Power (Bauddhika), Good Character (Naitika), and Work Skills (Vyavaharika).",
      bullets: [
        "<strong>Student Life (Upanayana to Samavartana):</strong> Schooling began with <strong>Upanayana</strong> (a welcome ceremony marking a new start, <em>Dvija</em>, with sacred thread <em>Yajnopavita</em> and <em>Gayatri Mantra</em>). Living in the teacher's home (<strong>Gurukula</strong>) with no rich-or-poor difference, the student (<strong>Brahmacharin</strong>) woke before sunrise, prayed (<em>Sandhyavandanam</em>), helped with chores (<em>Guru-seva</em>—wood, water, cows), exercised, and learned by talking. At graduation (<strong>Samavartana</strong>), students got the title <strong>Snataka</strong> and gave a voluntary thank-you gift (<strong>Guru Dakshina</strong>).",
        "<strong>5 Ranks of Teachers:</strong> (1) <strong>Rishi / Maharishi</strong> (wise seer), (2) <strong>Acharya</strong> (top teacher who taught Vedas & values <em>for free</em> and led by example), (3) <strong>Upadhyaya</strong> (specialist paid to teach specific texts), (4) <strong>Adhyapaka</strong> (general teacher), (5) <strong>Shikshaka</strong> (voice or practical skill coach).",
        "<strong>Famous Women Scholars:</strong> Girls also took Upanayana and studied as <strong>Brahmavadinis</strong> (lifelong learners) or <strong>Sadyodvahas</strong> (studied until marriage). Famous names: <strong>Gargi Vachaknavi</strong> (asked tough cosmic questions to Sage Yajnavalkya in King Janaka's court), <strong>Maitreyi</strong> (picked wisdom over money in <em>Brihadaranyaka Upanishad</em>), and Rigveda poets <strong>Lopamudra</strong> &amp; <strong>Ghosha</strong>."
      ]
    },
    {
      id: "u4-pedagogy",
      kicker: "4.2 Study Steps & Debates",
      title: "4 Active Learning Steps & 3 Debate Styles (Vada, Jalpa, Vitanda)",
      lead:
        "Old Indian classes were NOT boring memorization. Students listened carefully, asked tough questions, practiced hands-on, and defended ideas in open halls (Sabhas).",
      diagram: {
        caption: "4 Ancient Study Steps = Modern Engineering Classes",
        svg: `<svg viewBox="0 0 760 112" width="740" height="108" xmlns="http://www.w3.org/2000/svg">
          <rect x="10" y="14" width="168" height="82" rx="10" fill="#edf1fa" stroke="#233663"/>
          <text x="94" y="38" text-anchor="middle" font-size="13" font-weight="700" fill="#233663">1. Shravana</text>
          <text x="94" y="57" text-anchor="middle" font-size="11" fill="#1c2438">Careful listening</text>
          <text x="94" y="79" text-anchor="middle" font-size="11" font-weight="700" fill="#c25517">= Class Lectures</text>
          <text x="184" y="58" font-size="15" fill="#535c73">→</text>

          <rect x="200" y="14" width="168" height="82" rx="10" fill="#fff2e8" stroke="#c25517"/>
          <text x="284" y="38" text-anchor="middle" font-size="13" font-weight="700" fill="#9c400c">2. Manana</text>
          <text x="284" y="57" text-anchor="middle" font-size="11" fill="#1c2438">Asking &amp; thinking</text>
          <text x="284" y="79" text-anchor="middle" font-size="11" font-weight="700" fill="#233663">= Tutorials &amp; Doubts</text>
          <text x="374" y="58" font-size="15" fill="#535c73">→</text>

          <rect x="390" y="14" width="168" height="82" rx="10" fill="#eaf6f1" stroke="#1f6d52"/>
          <text x="474" y="38" text-anchor="middle" font-size="13" font-weight="700" fill="#1f6d52">3. Nididhyasana</text>
          <text x="474" y="57" text-anchor="middle" font-size="11" fill="#1c2438">Deep practice</text>
          <text x="474" y="79" text-anchor="middle" font-size="11" font-weight="700" fill="#1f6d52">= Labs, Coding &amp; Projects</text>
          <text x="564" y="58" font-size="15" fill="#535c73">→</text>

          <rect x="580" y="14" width="168" height="82" rx="10" fill="#fff7e2" stroke="#9c6200"/>
          <text x="664" y="38" text-anchor="middle" font-size="13" font-weight="700" fill="#9c6200">4. Shastrartha</text>
          <text x="664" y="57" text-anchor="middle" font-size="11" fill="#1c2438">Fair debate</text>
          <text x="664" y="79" text-anchor="middle" font-size="11" font-weight="700" fill="#9c6200">= Design Reviews</text>
        </svg>`
      },
      table: {
        headers: ["Debate Style", "Main Aim", "How It Worked"],
        rows: [
          ["Vada (Truth Search)", "Finding truth together (Tattva-bubhutsa).", "Friendly talk between teacher & student or equals using proof (Pramanas) & logic (Tarka) with NO tricks. Best kind!"],
          ["Jalpa (Win Debate)", "Winning the argument & defending your side.", "Uses real logic PLUS word tricks (Chhala), weak replies (Jati) & knockouts (Nigrahasthana) in public contests."],
          ["Vitanda (Only Attacking)", "Finding mistakes in the other person without giving your own answer.", "Spots weak ideas, though not helpful unless paired with real solutions."]
        ]
      },
      bullets: [
        "<strong>Fair Rules in Debates (Sabhas):</strong> Fair judges watched, everyone had to give proof (Pramanas), dirty tricks/fallacies (<em>Hetvabhasa</em> like personal insults) were banned, and losers accepted defeat gracefully."
      ]
    },
    {
      id: "u4-universities",
      kicker: "4.3 Great Old Universities",
      title: "Takshashila, Nalanda & Vallabhi Side-by-Side",
      lead:
        "Centuries ago, India ran world-famous universities—from independent master-led schools to huge walled residential campuses.",
      table: {
        headers: ["Point", "Takshashila (Gandhara, NW)", "Nalanda (Bihar, East)", "Vallabhi (Gujarat, West)"],
        rows: [
          ["Time & Setup", "c. 6th c. BCE – 5th c. CE. Separate independent masters (no single central campus).", "5th – 12th c. CE (Gupta support). One big walled residential campus (Mahavihara).", "6th – 12th c. CE (Maitraka support). Big residential rival to Nalanda."],
          ["Entry & Crowd", "Older students (~16+) picked directly by masters; NO single entrance test.", "Tough oral entry interview by gate teachers (Dvarapanditas); ~10,000 students & 2,000 teachers.", "Students came from all over India; paid for by kings & trade guilds."],
          ["Main Subjects & Stars", "Medicine, surgery, grammar, politics, archery & Vedas. Famous alumni: Panini, Chanakya, Charaka, Jivaka.", "Many subjects: Mahayana Buddhism, Vedas, Nyaya logic, medicine, space, arts.", "Practical job/state skills: public administration, law, economics, diplomacy & Hinayana Buddhism."],
          ["Libraries & Visitors", "Teachers' own manuscript sets; visitors from Greece, Persia & Central Asia.", "Giant 3-building library 'Dharma Gunj' (Ratnasagara, 9-floor Ratnodadhi, Ratnaranjaka). Hosted Xuanzang, I-Tsing, Tibetan & Korean monks.", "Rich archives praised by Xuanzang & I-Tsing."]
        ]
      }
    },
    {
      id: "u4-sciences",
      kicker: "4.4 Mind, Energy & Speech",
      title: "Prakriti & Purusha, Prana & Bhartrihari's 4 Steps of Speech (Vak)",
      lead:
        "Modern physics measures physical matter super well, but leaves out the person watching (consciousness). Indian science puts BOTH together—and maps how a quiet thought turns into spoken words.",
      bullets: [
        "<strong>Prakriti vs Purusha:</strong> <strong>Prakriti</strong> = active physical nature (body, mind, matter, laws of nature). <strong>Purusha</strong> = quiet conscious awareness (the 'knower' watching it). Complete science needs both.",
        "<strong>Prana (Life Energy):</strong> Physics measures outside energy (like electricity). Indian science also studies <strong>Prana</strong>—the life energy inside living things—using breath training (<strong>Pranayama</strong>) and a calm mind."
      ],
      diagram: {
        caption: "Bhartrihari's 4 Steps of Speech (Vakyapadiya): Thought -> Sound",
        svg: `<svg viewBox="0 0 760 102" width="740" height="98" xmlns="http://www.w3.org/2000/svg">
          <rect x="10" y="14" width="168" height="72" rx="10" fill="#edf1fa" stroke="#233663"/>
          <text x="94" y="38" text-anchor="middle" font-size="13" font-weight="700" fill="#233663">1. Para Vak</text>
          <text x="94" y="57" text-anchor="middle" font-size="11" fill="#1c2438">Deep hidden seed</text>
          <text x="94" y="73" text-anchor="middle" font-size="11" fill="#535c73">before any thought</text>
          <text x="184" y="54" font-size="15" fill="#535c73">→</text>

          <rect x="200" y="14" width="168" height="72" rx="10" fill="#fff7e2" stroke="#9c6200"/>
          <text x="284" y="38" text-anchor="middle" font-size="13" font-weight="700" fill="#9c6200">2. Pashyanti</text>
          <text x="284" y="57" text-anchor="middle" font-size="11" fill="#1c2438">Instant whole spark</text>
          <text x="284" y="73" text-anchor="middle" font-size="11" fill="#535c73">of meaning (no words yet)</text>
          <text x="374" y="54" font-size="15" fill="#535c73">→</text>

          <rect x="390" y="14" width="168" height="72" rx="10" fill="#fff2e8" stroke="#c25517"/>
          <text x="474" y="38" text-anchor="middle" font-size="13" font-weight="700" fill="#9c400c">3. Madhyama</text>
          <text x="474" y="57" text-anchor="middle" font-size="11" fill="#1c2438">Silent words &amp; grammar</text>
          <text x="474" y="73" text-anchor="middle" font-size="11" fill="#535c73">inside your head</text>
          <text x="564" y="54" font-size="15" fill="#535c73">→</text>

          <rect x="580" y="14" width="168" height="72" rx="10" fill="#eaf6f1" stroke="#1f6d52"/>
          <text x="664" y="38" text-anchor="middle" font-size="13" font-weight="700" fill="#1f6d52">4. Vaikhari</text>
          <text x="664" y="57" text-anchor="middle" font-size="11" fill="#1c2438">Spoken aloud or</text>
          <text x="664" y="73" text-anchor="middle" font-size="11" fill="#535c73">written words</text>
        </svg>`
      },
      examTip:
        "In quick 3-step summaries, people write: Para -> Madhyama -> Vaikhari."
    },
    {
      id: "u4-wellness",
      kicker: "4.5 Ayurveda & Green Campuses",
      title: "Tridoshas, Good Food (Ahara), Daily Habits & Pancha Mahayajnas",
      lead:
        "Ayurveda ('Science of Life') says health means keeping your body, mind, and nature in balance—giving college students simple fixes for stress and green campuses.",
      table: {
        headers: ["Dosha", "Elements", "Normal Job", "When Off-Balance -> Easy Student Fix"],
        rows: [
          ["Vata", "Air + Space", "Movement, nerves, breathing, creative thoughts, blood flow.", "Worry, poor sleep, scattered mind -> Warm cooked food, regular sleep time, calm routine."],
          ["Pitta", "Fire + Water", "Digestion, body heat, sharp thinking.", "Anger, stomach acid, exam burnout -> Cool fresh foods, more water, less coffee & spicy junk."],
          ["Kapha", "Earth + Water", "Body strength, immunity, joints, calm endurance.", "Laziness, heavy sleepiness -> Light warm meals, morning sports, active study breaks."]
        ]
      },
      bullets: [
        "<strong>Ahara (Healthy Eating):</strong> Fresh, warm, seasonal <strong>Sattvic meals</strong> (not stale or ultra-processed junk) keep focus sharp and immunity strong.",
        "<strong>Dinacharya (Daily Clock):</strong> Match habits with the sun—wake early (<em>Brahma Muhurta</em>), wash up, morning yoga/sports, focused morning study, regular meal times, and good sleep.",
        "<strong>Ritucharya (Season Changes):</strong> Change food, water, clothes, and exercise across summer, monsoon, and winter.",
        "<strong>Pancha Mahayajnas (5 Daily Duties for a Green Campus):</strong> (1) <strong>Brahma Yajna</strong> (learning & sharing -> peer tutoring, open research), (2) <strong>Deva Yajna</strong> (respecting sun, air & water -> solar panels & saving water), (3) <strong>Pitri Yajna</strong> (honoring elders -> senior mentorship), (4) <strong>Manushya Yajna</strong> (helping people -> community service), (5) <strong>Bhuta Yajna</strong> (caring for animals, plants & earth -> rainwater harvesting, zero-waste hostel food, composting, planting local trees).",
        "<strong>Rita in Nature:</strong> Only take what nature can safely regrow instead of using up everything too fast."
      ],
      examTip:
        "Q30 (8-Mark Easy Plan): Organize a campus wellness plan in 3 neat parts: (1) Hostel Sattvic food + Tridosha fixes, (2) Dinacharya & Ritucharya timetables, (3) Rita + all 5 Pancha Mahayajnas!"
    }
  ]
};