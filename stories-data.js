// ═══════════════════════════════════════════════════════════
//  stories-data.js  —  International Medical Corps
//  Single source of truth for ALL stories.
//  Each story has an `images` array. These replace the old
//  inline-stat-boxes and display as a gallery/slideshow inside
//  the article wherever you place an IMAGE_GALLERY marker.
//
//  HOW TO ADD YOUR OWN IMAGES:
//  Replace the `src` values with your own image paths or URLs.
//  e.g.  src: "images/ukraine/photo1.jpg"
//        src: "https://your-cdn.com/photo.jpg"
// ═══════════════════════════════════════════════════════════

const STORIES_DATA = [

  // ─────────────────────────────────────────────
  {
    id: "hhhhhhhhhhhhhhhhhhhhhhhhhhhhhh the Heart of GHR: Volunteers Week",
    type: "event",
    label: "event",
    title: "Honoring the Heart of GHR: Volunteers Week",
    subtitle: " A New Chapter for Mr. Mamuye",
    date: "April 20, 2026",
    location: "Tigray,Ethiopia",
    region: "Africa",
    color: "linear-gradient(135deg,#001530 0%,#0a2a6a 60%,#1a3a8b 100%)",
    thumbColor: "ph-navy",
    image: "images/kb_home_story2.jpg",
    featured: false,
    excerpt: "This Volunteers Week, we celebrate the incredible individuals who are the backbone of GHR. Our volunteers bring more than just their time; they bring the passion and expertise needed to support our community during its most challenging times.",
    tag: "Active Emergency",

    // ── IMAGES ──────────────────────────────────
    // Replace src with your own image paths/URLs.
    // caption is shown below the image.
    images: [
      {
        src: "images/kb_home_story2.jpg",      // ← your local file
        caption: "Volunteers Week, we celebrate the incredible individuals who are the backbone of GHR."
      },
      {
        src: "images/kbp9.jpg",
        caption: "Volunteers Week, we celebrate the incredible individuals who are the backbone of GHR."
      },
      {
        src: "images/v1 (1).jpg",      // ← your local file
        caption: "Volunteers Week, we celebrate the incredible individuals who are the backbone of GHR."
      },
      {
        src: "images/v1 (2).jpg",      // ← your local file
        caption: "Volunteers Week, we celebrate the incredible individuals who are the backbone of GHR."
      },

    ],

    stats: [
      { num: "18M+", lbl: "People needing humanitarian aid" },
      { num: "6.8M", lbl: "Internally displaced persons" },
      { num: "8.4M", lbl: "Ukrainian refugees abroad" },
      { num: "2022", lbl: "Year IMC first responded" }
    ],
    // accomplishements at the top
    facts: [
      { label: "Crisis Start", value: "Feb 24, 2022" },
      { label: "IMC Active Since", value: "Feb 28, 2022" },
      { label: "Region", value: "Eastern Europe" },
      { label: "Areas Served", value: "Kyiv, Kharkiv, Mykolayiv, Odesa, Dnipro" },
      { label: "Key Partners", value: "WHO, UNHCR, UNICEF, EU" }
    ],
    // Right ide facts card
    progress: [
      { label: "Medical consultations", pct: 87 },
      { label: "Mental health reach", pct: 64 },
      { label: "WASH coverage", pct: 72 }
    ],
    // Progress 
    intro: `Russia's full-scale invasion of Ukraine on February 24, 2022 triggered the largest displacement crisis in Europe since World War II. International Medical Corps was among the first international humanitarian organizations to deploy, reaching conflict-affected communities within days of the invasion. Today, our teams work across multiple oblasts — often in active conflict zones — providing medical care, mental health services and essential supplies to millions of people whose lives have been shattered by the war.`,
    // First paragraph
    sections: [
      {
        title: "The Crisis at a Glance",
        // Second paragraph title 
        body: `<p>The war has caused catastrophic damage to Ukraine's infrastructure, economy and healthcare system. Hospitals have been bombed, medical staff have fled or been mobilized, and supply chains for medicines and equipment have been severely disrupted. An estimated 18 million people — nearly half the country's pre-war population — are in need of humanitarian assistance.</p>
        <p>International Medical Corps is working across the full spectrum of the response: from emergency trauma care in frontline areas to long-term mental health support for survivors rebuilding their lives in safer regions.</p>
        IMAGE_GALLERY`
      },
      {
        title: "Emergency Medical Care",
        body: `<p>With healthcare infrastructure severely damaged in conflict-affected areas, International Medical Corps deploys mobile health units that bring care directly to communities where clinics and hospitals are damaged or inaccessible.</p>
        <h3>What Our Medical Teams Do</h3>
        <ul>
          <li>Deploy mobile medical teams to frontline communities and collective shelters</li>
          <li>Provide trauma and emergency care, including wound management and surgery support</li>
          <li>Supply essential medicines and medical equipment to damaged health facilities</li>
          <li>Deliver reproductive health care, including prenatal visits and safe delivery support</li>
          <li>Vaccinate children to prevent outbreaks of preventable diseases</li>
        </ul>
        <div class="pull-quote">
          <p>"Before the war, I was a nurse in a well-equipped hospital in Kharkiv. After the bombing, we had almost nothing. The IMC team brought supplies and helped us keep caring for our patients."</p>
          <cite>— Olena, 42, nurse, Kharkiv Oblast, Ukraine</cite>
        </div>`
      },
      // Third paragraph title 
      {
        title: "Mental Health & Psychosocial Support",
        body: `<p>International Medical Corps has established one of the largest mental health programs in Ukraine, with teams providing services across multiple oblasts tailored to Ukrainian communities' specific needs.</p>
        <ul>
          <li>Individual counseling and psychotherapy for adults, adolescents and children</li>
          <li>Group therapy and psychosocial support activities</li>
          <li>Psychological first aid training for frontline workers, teachers and volunteers</li>
          <li>Remote mental health services via telephone and online platforms</li>
        </ul>`
      },
      // {
      //   title: "Our Response Timeline",
      //   isTimeline: true,
      //   timeline: [
      //     { date: "Feb 28, 2022", title: "IMC Deploys Emergency Team", text: "Within 72 hours of the invasion, IMC deployed its first emergency response team to Ukraine." },
      //     { date: "March 2022", title: "Mobile Medical Units Launched", text: "IMC launched mobile health units to reach communities in Kyiv Oblast and eastern Ukraine." },
      //     { date: "June 2022", title: "Mental Health Program Established", text: "IMC established a dedicated mental health program, deploying psychologists and social workers." },
      //     { date: "October 2022", title: "Expanded to Kharkiv & Mykolayiv", text: "As conflict shifted, IMC expanded to Kharkiv and Mykolayiv oblasts." },
      //     { date: "March 2026", title: "Ongoing Response Continues", text: "IMC continues to operate across 12 oblasts, adapting to the evolving conflict." }
      //   ]
      // }
    ],
    relatedIds: ["gaza-crisis", "sudan-crisis", "ukraine-mental-health"]
  },

  {
    id: "Beyond Mobility",
    type: "story",
    label: "story",
    title: "Beyond Mobility",
    subtitle: " A New Chapter for Mr. Mamuye",
    date: "March 2026",
    location: "Tigray,Ethiopia",
    region: "Africa",
    color: "linear-gradient(135deg,#001530 0%,#0a2a6a 60%,#1a3a8b 100%)",
    thumbColor: "ph-navy",
    image: "images/kbp3.jpg",
    featured: false,
    excerpt: "Mr. Mamuye is a 60-year-old father of six who has spent the last four years receiving care at a medical rehabilitation facility. After losing his left arm and left lower leg, his world became very small. Without the means to move independently, he faced deep physical and social isolation from the community he loves.",
    tag: "Active Emergency",

    // ── IMAGES ──────────────────────────────────
    // Replace src with your own image paths/URLs.
    // caption is shown below the image.
    images: [
      {
        src: "images/kbp32.jpg",      // ← your local file
        caption: "The change was immediate. With his new mobility, Mr. Mamuye is no longer a spectator in his own lif"
      },
      {
        src: "images/kbp3.jpg",
        caption: "The change was immediate. With his new mobility, Mr. Mamuye is no longer a spectator in his own lif"
      },

    ],

    stats: [
      { num: "18M+", lbl: "People needing humanitarian aid" },
      { num: "6.8M", lbl: "Internally displaced persons" },
      { num: "8.4M", lbl: "Ukrainian refugees abroad" },
      { num: "2022", lbl: "Year IMC first responded" }
    ],
    facts: [
      { label: "Crisis Start", value: "Feb 24, 2022" },
      { label: "IMC Active Since", value: "Feb 28, 2022" },
      { label: "Region", value: "Eastern Europe" },
      { label: "Areas Served", value: "Kyiv, Kharkiv, Mykolayiv, Odesa, Dnipro" },
      { label: "Key Partners", value: "WHO, UNHCR, UNICEF, EU" }
    ],
    progress: [
      { label: "Medical consultations", pct: 87 },
      { label: "Mental health reach", pct: 64 },
      { label: "WASH coverage", pct: 72 }
    ],
    intro: `Russia's full-scale invasion of Ukraine on February 24, 2022 triggered the largest displacement crisis in Europe since World War II. International Medical Corps was among the first international humanitarian organizations to deploy, reaching conflict-affected communities within days of the invasion. Today, our teams work across multiple oblasts — often in active conflict zones — providing medical care, mental health services and essential supplies to millions of people whose lives have been shattered by the war.`,
    sections: [
      {
        title: "The Crisis at a Glance",
        body: `<p>The war has caused catastrophic damage to Ukraine's infrastructure, economy and healthcare system. Hospitals have been bombed, medical staff have fled or been mobilized, and supply chains for medicines and equipment have been severely disrupted. An estimated 18 million people — nearly half the country's pre-war population — are in need of humanitarian assistance.</p>
        <p>International Medical Corps is working across the full spectrum of the response: from emergency trauma care in frontline areas to long-term mental health support for survivors rebuilding their lives in safer regions.</p>
        IMAGE_GALLERY`
      },
      {
        title: "Emergency Medical Care",
        body: `<p>With healthcare infrastructure severely damaged in conflict-affected areas, International Medical Corps deploys mobile health units that bring care directly to communities where clinics and hospitals are damaged or inaccessible.</p>
        <h3>What Our Medical Teams Do</h3>
        <ul>
          <li>Deploy mobile medical teams to frontline communities and collective shelters</li>
          <li>Provide trauma and emergency care, including wound management and surgery support</li>
          <li>Supply essential medicines and medical equipment to damaged health facilities</li>
          <li>Deliver reproductive health care, including prenatal visits and safe delivery support</li>
          <li>Vaccinate children to prevent outbreaks of preventable diseases</li>
        </ul>
        <div class="pull-quote">
          <p>"Before the war, I was a nurse in a well-equipped hospital in Kharkiv. After the bombing, we had almost nothing. The IMC team brought supplies and helped us keep caring for our patients."</p>
          <cite>— Olena, 42, nurse, Kharkiv Oblast, Ukraine</cite>
        </div>`
      },
      {
        title: "Mental Health & Psychosocial Support",
        body: `<p>International Medical Corps has established one of the largest mental health programs in Ukraine, with teams providing services across multiple oblasts tailored to Ukrainian communities' specific needs.</p>
        <ul>
          <li>Individual counseling and psychotherapy for adults, adolescents and children</li>
          <li>Group therapy and psychosocial support activities</li>
          <li>Psychological first aid training for frontline workers, teachers and volunteers</li>
          <li>Remote mental health services via telephone and online platforms</li>
        </ul>`
      },
      {
        title: "Our Response Timeline",
        isTimeline: true,
        timeline: [
          { date: "Feb 28, 2022", title: "IMC Deploys Emergency Team", text: "Within 72 hours of the invasion, IMC deployed its first emergency response team to Ukraine." },
          { date: "March 2022", title: "Mobile Medical Units Launched", text: "IMC launched mobile health units to reach communities in Kyiv Oblast and eastern Ukraine." },
          { date: "June 2022", title: "Mental Health Program Established", text: "IMC established a dedicated mental health program, deploying psychologists and social workers." },
          { date: "October 2022", title: "Expanded to Kharkiv & Mykolayiv", text: "As conflict shifted, IMC expanded to Kharkiv and Mykolayiv oblasts." },
          { date: "March 2026", title: "Ongoing Response Continues", text: "IMC continues to operate across 12 oblasts, adapting to the evolving conflict." }
        ]
      }
    ],
    relatedIds: ["gaza-crisis", "sudan-crisis", "ukraine-mental-health"]
  },

  // ─────────────────────────────────────────────
  {
    id: "From Silence to Smiles",
    type: "event",
    label: "event",
    title: "From Silence to Smiles",
    subtitle: "In the crowded environment of the IDP sites in Adigrat, the sounds of childhood—laughter, running, and play—are often replaced by a heavy, uncertain silence. For many children and youth, the weight of displacement has stolen their sense of safety. To address this, Generous Hands of Relief (GHR) launched the “Play to Heal” initiative, transforming the open spaces within the camps into sanctuaries of recovery.",
    date: "March 2026",
    location: "Adigrat,Tigray",
    region: "Africa",
    color: "linear-gradient(135deg,#4a0000 0%,#8b0010 50%,#c8102e 100%)",
    thumbColor: "ph-red",
    image: "images/kbp8 (1).jpg",
    featured: false,
    excerpt: "In the crowded environment of the IDP sites in Adigrat, the sounds of childhood—laughter, running, and play—are often replaced by a heavy, uncertain silence. For many children and youth, the weight of displacement has stolen their sense of safety. To address this, Generous Hands of Relief (GHR) launched the “Play to Heal” initiative, transforming the open spaces within the camps into sanctuaries of recovery.",
    tag: "Critical Emergency",

    images: [
      {
        src: "images/kbp8 (1).jpg",
        caption: "The “Play to Heal” event in Adigrat proved that recreation is a powerful form of therapy. "
      },
      {
        src: "images/kbp8 (1).png",
        caption: "The “Play to Heal” event in Adigrat proved that recreation is a powerful form of therapy. "
      },
      {
        src: "images/kbp8 (2).jpg",
        caption: "Play to Heal” event in Adigrat proved that recreation is a powerful form of therapy. "
      },
    ],

    stats: [
      { num: "2.3M", lbl: "People in need of humanitarian aid" },
      { num: "90%+", lbl: "Health facilities damaged or destroyed" },
      { num: "80%+", lbl: "Of Gaza population displaced" },
      { num: "2023", lbl: "Year crisis escalated" }
    ],
    facts: [
      { label: "Crisis Escalated", value: "October 7, 2023" },
      { label: "IMC Active Since", value: "October 2023" },
      { label: "Region", value: "Middle East / Gaza Strip" },
      { label: "IMC Focus", value: "Trauma care, Primary health, WASH, MH" },
      { label: "Key Partners", value: "WHO, OCHA, UNRWA" }
    ],
    progress: [
      { label: "Health facilities supported", pct: 45 },
      { label: "Trauma cases treated", pct: 91 },
      { label: "WASH coverage", pct: 38 }
    ],
    intro: `The humanitarian crisis in Gaza is among the most acute and devastating the world has witnessed in decades. Since October 2023, International Medical Corps has been working under extraordinarily difficult and dangerous conditions to deliver lifesaving medical care, trauma services, mental health support and essential supplies to civilians who have lost nearly everything.`,
    sections: [
      {
        title: "The Scale of the Crisis",
        body: `<p>Gaza's 2.3 million people are living through a catastrophe of extraordinary scale. Nearly the entire population has been displaced at least once. Food, water, medicine and fuel are critically scarce. The healthcare system has essentially collapsed.</p>
        IMAGE_GALLERY`
      },
      {
        title: "Emergency Medical & Trauma Care",
        body: `<p>International Medical Corps has been working to restore critical healthcare capacity in Gaza, ensuring people can access emergency care despite enormous access and security challenges.</p>
        <ul>
          <li>Supporting field hospitals and trauma care facilities in Gaza City and southern Gaza</li>
          <li>Providing emergency medical supplies and medicines to functioning health centers</li>
          <li>Deploying mobile medical teams to displaced populations in schools, tents and shelters</li>
          <li>Training local health workers in emergency trauma care and mass casualty management</li>
          <li>Providing reproductive health services including safe delivery support</li>
        </ul>
        <div class="pull-quote">
          <p>"People are dying from war injuries, yes, but also from infections, from diarrhea, from diabetes without insulin. Every day we are here is a day we can make a difference."</p>
          <cite>— Dr. Ahmad Saleh, IMC Emergency Medical Coordinator, Gaza</cite>
        </div>`
      },
      {
        title: "Our Response Timeline",
        isTimeline: true,
        timeline: [
          { date: "October 7, 2023", title: "Crisis Escalates", text: "The conflict escalates dramatically, causing mass displacement and catastrophic damage to Gaza's healthcare system." },
          { date: "October 2023", title: "IMC Activates Emergency Response", text: "IMC immediately activates its emergency operations center and begins mobilizing staff and supplies." },
          { date: "November 2023", title: "Medical Teams Deploy to Southern Gaza", text: "IMC deploys medical teams to Rafah and Khan Younis, supporting field hospitals under dangerous conditions." },
          { date: "Early 2024", title: "Mental Health Programs Launch", text: "IMC launches psychosocial support activities for children and families in displacement sites." },
          { date: "Ongoing — 2026", title: "Sustained Presence Continues", text: "IMC continues to provide medical care, WASH and mental health support across Gaza." }
        ]
      }
    ],
    relatedIds: ["war-in-ukraine", "sudan-crisis", "vaccination-conflict"]
  },

  // ─────────────────────────────────────────────
  {
    id: "Empowering Local Healers",
    type: "event",
    label: "event",
    title: "Empowering Local Healers",
    subtitle: "Ongoing conflict in Sudan has triggered the world's largest internal displacement crisis. IMC is providing critical healthcare and nutrition assistance to millions in need.",
    date: "12 March, 2026",
    location: "Sudan",
    region: "Africa",
    color: "linear-gradient(135deg,#2a1800 0%,#6b3c00 50%,#b87800 100%)",
    thumbColor: "ph-amber",
    image: "images/kbp2.jpg",
    featured: true,
    excerpt: "On March 12, Generous Hands of Relief (GHR) gathered our dedicated volunteers in Adigrat for a transformative training on Trauma Recovery Awareness.At GHR, we believe that effective relief begins with a “Do No Harm” foundation. This training equipped our local first responders with the vital skills to recognize psychological distress and provide stabilizing Psychological First Aid.",
    tag: "Active Emergency",

    images: [
      {
        src: "images/kbp2.jpg",
        caption: " GHR Hosts Trauma Recovery Training in Adigrat"
      },
      {
        src: "images/kbp5.jpg",
        caption: " GHR Hosts Trauma Recovery Training in Adigrat"
      },
    ],

    stats: [
      { num: "11M+", lbl: "Internally displaced persons" },
      { num: "25M", lbl: "People in need of humanitarian aid" },
      { num: "70%", lbl: "Of health facilities non-functional" },
      { num: "2004", lbl: "Year IMC began working in Sudan" }
    ],
    facts: [
      { label: "Crisis Escalated", value: "April 15, 2023" },
      { label: "IMC in Sudan Since", value: "2004" },
      { label: "Region", value: "Sub-Saharan Africa" },
      { label: "States Served", value: "Khartoum, Gezira, N. Darfur, White Nile" },
      { label: "Key Partners", value: "UNHCR, WFP, UNICEF, OCHA" }
    ],
    progress: [
      { label: "Health consultations delivered", pct: 78 },
      { label: "Nutrition program coverage", pct: 61 },
      { label: "Clean water access restored", pct: 52 }
    ],
    intro: `International Medical Corps has been working in Sudan since 2004, but the escalation of armed conflict in April 2023 created a humanitarian catastrophe of unprecedented scale. More than 11 million people have been internally displaced — making Sudan home to the world's largest internal displacement crisis.`,
    sections: [
      {
        title: "A Crisis of Catastrophic Proportions",
        body: `<p>The conflict has devastated Sudan's already fragile healthcare system. An estimated 70–80% of health facilities in conflict-affected areas are non-functional — damaged, looted, abandoned by staff, or converted to military use.</p>
        IMAGE_GALLERY`
      },
      {
        title: "Primary Health Care",
        body: `<p>Our mobile health teams are often the only source of medical care for displaced communities across conflict-affected states in Sudan.</p>
        <ul>
          <li>Tens of thousands of health consultations every month through fixed and mobile facilities</li>
          <li>Emergency obstetric care and skilled birth attendance to prevent maternal and newborn deaths</li>
          <li>Vaccination campaigns against measles, polio and meningitis</li>
          <li>Treatment of malaria, acute watery diarrhea and other outbreak diseases</li>
          <li>Training community health workers to extend health services to remote communities</li>
        </ul>
        <div class="pull-quote">
          <p>"We walked for three days to escape the fighting. When we arrived, my youngest child was severely malnourished. The IMC health team found us and treated her. She is alive today because of them."</p>
          <cite>— Fatima, 34, displaced from Khartoum North, Sudan</cite>
        </div>`
      },
      {
        title: "Our Response Timeline",
        isTimeline: false,
        timeline: [
          { date: "2004", title: "IMC Begins Sudan Operations", text: "IMC first established operations in Sudan during the Darfur crisis." },
          { date: "April 15, 2023", title: "New Conflict Erupts", text: "Armed conflict breaks out between the Sudanese Armed Forces and Rapid Support Forces." },
          { date: "May 2023", title: "Emergency Response Scaled Up", text: "IMC dramatically scales up its emergency response, expanding into Khartoum, Gezira and White Nile states." },
          { date: "Late 2023", title: "Darfur Crisis Deepens", text: "Violence spreads to North Darfur. IMC expands its presence in the region." },
          { date: "Ongoing — 2026", title: "Response Continues", text: "IMC continues to provide lifesaving healthcare, nutrition and WASH services to millions." }
        ]
      }
    ],
    relatedIds: ["global-hunger-crisis", "somalia-families", "war-in-ukraine"]
  },

  // ─────────────────────────────────────────────
  {
    id: "Celebrating International Women’s Day",
    type: "event",
    label: "event",
    title: "Celebrating International Women’s Day",
    subtitle: "International Medical Corps rapidly deployed emergency response teams to Myanmar following the devastating 7.7-magnitude earthquake.",
    date: "March 8, 2025",
    location: "Mandalay, Myanmar",
    region: "Tigray,Ethiopia",
    color: "linear-gradient(135deg,#001f2a 0%,#003a4a 50%,#007080 100%)",
    thumbColor: "ph-teal",
    image: "images/kbp6 (1).jpg",
    featured: false,
    excerpt: "On March 8, Generous Hands of Relief (GHR) joined partners and communities across the region to celebrate International Women’s Day.",
    tag: "Emergency Response",

    images: [
      {
        src: "images/kbp6 (1).jpg",
        caption: "Generous Hands of Relief (GHR) joined partners and communities across the region to celebrate International Women’s Day."
      },
      {
        src: "images/kbp6 (2).jpg",
        caption: "Generous Hands of Relief (GHR) joined partners and communities across the region to celebrate International Women’s Day."
      },
      {
        src: "images/kbp6 (3).jpg",
        caption: "Generous Hands of Relief (GHR) joined partners and communities across the region to celebrate International Women’s Day."
      }
    ],

    stats: [
      { num: "3,800+", lbl: "Deaths confirmed" },
      { num: "5,000+", lbl: "People injured" },
      { num: "1M+", lbl: "People affected" },
      { num: "7.7", lbl: "Earthquake magnitude" }
    ],
    facts: [
      { label: "Earthquake Date", value: "March 28, 2025" },
      { label: "IMC Response", value: "Since March 30, 2025" },
      { label: "Epicenter", value: "Near Mandalay, Myanmar" },
      { label: "IMC Focus", value: "Trauma care, Emergency medical, WASH, MH" },
      { label: "Key Partners", value: "WHO, OCHA, Myanmar Red Cross" }
    ],
    progress: [
      { label: "Medical consultations", pct: 69 },
      { label: "Trauma cases treated", pct: 84 },
      { label: "Water access restored", pct: 47 }
    ],
    intro: `On March 28, 2025, a magnitude 7.7 earthquake struck central Myanmar near Mandalay, causing catastrophic damage across a wide area of the country. The disaster hit a nation already in the grip of years of armed conflict and a humanitarian crisis, overwhelming an already fragile health system. International Medical Corps deployed its emergency response team within 48 hours.`,
    sections: [
      {
        title: "The Earthquake and Its Impact",
        body: `<p>The March 28, 2025 earthquake was one of the most powerful to strike Myanmar in decades, striking at a shallow depth and causing widespread building collapses across Mandalay, Sagaing and nearby regions. Tens of thousands of homes were destroyed and hospitals were overwhelmed.</p>
        IMAGE_GALLERY`
      },
      {
        title: "Emergency Trauma & Medical Care",
        body: `<ul>
          <li>Deploying emergency medical teams with surgical support capacity to Mandalay and Sagaing</li>
          <li>Distributing critical medicines, surgical supplies and medical equipment to damaged hospitals</li>
          <li>Setting up field medical posts in areas where health facilities were destroyed</li>
          <li>Managing crush injuries, fractures and wound infections</li>
          <li>Providing first aid training to community volunteers</li>
        </ul>
        <div class="pull-quote">
          <p>"When the earthquake hit, our hospital's emergency ward was overwhelmed within hours. The IMC team arrived with medicines and equipment we desperately needed. They helped us save lives we could not have saved alone."</p>
          <cite>— Dr. Kyaw Thu, Mandalay General Hospital</cite>
        </div>`
      },
      {
        title: "Our Response Timeline",
        isTimeline: true,
        timeline: [
          { date: "March 28, 2025", title: "Earthquake Strikes", text: "A 7.7-magnitude earthquake strikes central Myanmar, causing catastrophic destruction." },
          { date: "March 30, 2025", title: "IMC Emergency Team Deploys", text: "IMC activates its emergency operations center and deploys the first response team to Mandalay within 48 hours." },
          { date: "Early April 2025", title: "Field Medical Posts Established", text: "IMC sets up field medical posts and begins distributing emergency medical supplies." },
          { date: "Ongoing — 2026", title: "Recovery Support Continues", text: "IMC continues supporting recovery of earthquake-affected communities." }
        ]
      }
    ],
    relatedIds: ["hurricane-melissa", "global-hunger-crisis", "war-in-ukraine"]
  },

  // ─────────────────────────────────────────────
  {
    id: "GHR’s Commitment to Polio Eradication in Tigray",
    type: "emergency",
    label: "emergency",
    title: "GHR’s Commitment to Polio Eradication in Tigray",
    subtitle: "Six months after Category 5 Hurricane Melissa devastated southwest Jamaica, International Medical Corps continues to deliver healthcare and support to communities still rebuilding.",
    date: "December 2025",
    location: "Tigray,Ethiopia",
    region: "Africa",
    color: "linear-gradient(135deg,#1a0a00 0%,#4a2000 50%,#8b4010 100%)",
    thumbColor: "ph-brown",
    image: "images/kbp7 (1).jpg",
    featured: true,
    excerpt: "Generous Hands of Relief (GHR) joined forces with the Tigray Regional Health Bureau (TRHB) and a dedicated network of local stakeholders to conduct a vital nOPV2 (novel Oral Polio Vaccine type 2) immunization campaign.",
    tag: "Recovery Response",

    images: [
      {
        src: "images/kbp7 (1).jpg",
        caption: "Generous Hands of Relief (GHR) joined forces with the Tigray Regional Health Bureau (TRHB)"
      },
      {
        src: "images/kbp7 (2).jpg",
        caption: "Generous Hands of Relief (GHR) joined forces with the Tigray Regional Health Bureau (TRHB)"
      },
      {
        src: "images/kbp7 (3).jpg",
        caption: "Generous Hands of Relief (GHR) joined forces with the Tigray Regional Health Bureau (TRHB)"
      },

    ],

    stats: [
      { num: "350K+", lbl: "People affected across Jamaica" },
      { num: "Cat 5", lbl: "Hurricane category at landfall" },
      { num: "$4.2B", lbl: "Estimated total damage" },
      { num: "6+", lbl: "Months of ongoing IMC response" }
    ],
    facts: [
      { label: "Hurricane Date", value: "October 28, 2025" },
      { label: "IMC Response Since", value: "October 31, 2025" },
      { label: "Hardest-Hit Area", value: "St. Elizabeth, Westmoreland, Hanover" },
      { label: "IMC Focus", value: "Mobile health, Mental health, WASH" },
      { label: "Key Partners", value: "MOH Jamaica, PAHO, UN agencies" }
    ],
    progress: [
      { label: "Communities reached", pct: 72 },
      { label: "Health facility restoration", pct: 58 },
      { label: "Water access restored", pct: 65 }
    ],
    intro: `On October 28, 2025, Hurricane Melissa made landfall in southwest Jamaica as a Category 5 storm with sustained winds exceeding 165 mph. The storm unleashed catastrophic rainfall and storm surge along the island's southern and western coastlines, causing widespread destruction of homes, infrastructure and public services.`,
    sections: [
      {
        title: "The Storm and Its Aftermath",
        body: `<p>Hurricane Melissa was one of the most destructive storms to hit Jamaica in living memory, causing severe flooding across southwestern parishes and destroying or damaging more than 40,000 homes and cutting off dozens of communities.</p>
        IMAGE_GALLERY`
      },
      {
        title: "Six Months On: Mobile Health Services",
        body: `<p>International Medical Corps continues to run mobile health clinics across the most severely affected communities, reaching thousands of patients each week.</p>
        <ul>
          <li>Mobile health clinics reaching thousands of patients every week</li>
          <li>Distributing essential medicines including chronic disease medications</li>
          <li>Wound care and infection treatment — critical after flooding</li>
          <li>Disease surveillance and outbreak response for leptospirosis</li>
          <li>Reproductive health care including prenatal visits and safe delivery support</li>
        </ul>
        <div class="pull-quote">
          <p>"We lost everything in the hurricane. The IMC team came to our neighborhood every week and helped us get medical care and clean water. Just knowing someone was there made a terrible situation bearable."</p>
          <cite>— Marcus, 55, resident of St. Elizabeth Parish, Jamaica</cite>
        </div>`
      },
      {
        title: "Our Response Timeline",
        isTimeline: true,
        timeline: [
          { date: "October 28, 2025", title: "Hurricane Melissa Makes Landfall", text: "Category 5 Hurricane Melissa strikes southwest Jamaica with catastrophic force." },
          { date: "October 31, 2025", title: "IMC Emergency Team Arrives", text: "IMC deploys its first emergency team to Jamaica within 72 hours of the hurricane." },
          { date: "November 2025", title: "Mobile Clinics Launched", text: "IMC launches mobile health clinics across the most severely affected communities." },
          { date: "December 2025", title: "Mental Health Program Begins", text: "IMC establishes a dedicated mental health program across three parishes." },
          { date: "April 2026", title: "Six-Month Response Continues", text: "IMC continues operating mobile health clinics, WASH programs and mental health services." }
        ]
      }
    ],
    relatedIds: ["myanmar-earthquake", "global-hunger-crisis", "somalia-families"]
  },

  // // ─────────────────────────────────────────────
  // {
  //   id: "somalia-families",
  //   type: "story",
  //   label: "Story",
  //   title: "Caring for Children and Displaced Families in Somalia",
  //   subtitle: "For millions of children in Somalia, life is shaped by death, displacement and uncertainty. Access to healthcare means the difference between life and death.",
  //   date: "April 5, 2026",
  //   location: "Somalia",
  //   region: "Africa",
  //   color: "linear-gradient(135deg,#2a1000,#7a3a10)",
  //   thumbColor: "ph-brown",
  //   image: "kbp1.jpg",
  //   featured: false,
  //   excerpt: "International Medical Corps teams reach the most vulnerable families in Somalia with lifesaving nutrition, health services and protection support.",
  //   tag: "Story",

  //   images: [
  //     {
  //       src: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=900&q=80",
  //       caption: "An IMC community health worker weighs a child at a nutrition screening site in Baidoa, Somalia."
  //     },
  //     {
  //       src: "https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?w=900&q=80",
  //       caption: "A mother and her malnourished child receive ready-to-use therapeutic food at an IMC outpatient feeding center."
  //     },
  //     {
  //       src: "https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=900&q=80",
  //       caption: "IMC nurses provide postnatal care to new mothers at a mobile health unit visiting a displacement camp outside Mogadishu."
  //     }
  //   ],

  //   stats: [
  //     { num: "7.8M",  lbl: "Somalis in need of humanitarian aid" },
  //     { num: "3.8M",  lbl: "Internally displaced people" },
  //     { num: "1.5M",  lbl: "Children acutely malnourished" },
  //     { num: "2007",  lbl: "Year IMC began working in Somalia" }
  //   ],
  //   facts: [
  //     { label: "IMC in Somalia Since", value: "2007" },
  //     { label: "Region",               value: "Horn of Africa" },
  //     { label: "Focus Areas",          value: "Baidoa, Mogadishu, Kismayo, Garowe" },
  //     { label: "IMC Programs",         value: "Health, Nutrition, WASH, Protection" },
  //     { label: "Key Partners",         value: "UNHCR, WFP, UNICEF, UNFPA" }
  //   ],
  //   progress: [
  //     { label: "Children screened for malnutrition", pct: 82 },
  //     { label: "Health consultations",               pct: 75 },
  //     { label: "Clean water access",                 pct: 58 }
  //   ],
  //   intro: `Somalia is one of the most complex and protracted humanitarian crises in the world. Decades of conflict, recurrent drought and flooding, and extreme poverty have left millions of Somalis — particularly children — in desperate need of healthcare, nutrition and protection.`,
  //   sections: [
  //     {
  //       title: "The Situation in Somalia",
  //       body: `<p>Nearly 7.8 million people — almost half of Somalia's population — need humanitarian assistance. The country faces a devastating combination of ongoing conflict, displacement, climate shocks and one of the world's worst malnutrition crises. Children bear the heaviest burden.</p>
  //       IMAGE_GALLERY`
  //     },
  //     {
  //       title: "Reaching Children with Lifesaving Nutrition",
  //       body: `<p>International Medical Corps runs therapeutic feeding programs across Somalia, treating severely malnourished children who would otherwise face a very high risk of death.</p>
  //       <ul>
  //         <li>Screening children under 5 for acute malnutrition using MUAC measurements</li>
  //         <li>Enrolling severely malnourished children in outpatient therapeutic programs</li>
  //         <li>Managing children with SAM and medical complications in stabilization centers</li>
  //         <li>Providing supplementary feeding for moderately malnourished children and pregnant women</li>
  //       </ul>
  //       <div class="pull-quote">
  //         <p>"My son was so small when we brought him to the IMC clinic. His arms were like sticks. After two months of treatment, he is running and playing again."</p>
  //         <cite>— Amina, 28, mother, Baidoa, Somalia</cite>
  //       </div>`
  //     },
  //     {
  //       title: "IMC's History in Somalia",
  //       isTimeline: true,
  //       timeline: [
  //         { date: "2007",           title: "IMC Begins Operations in Somalia",    text: "International Medical Corps establishes operations in Somalia, focused on emergency health and nutrition." },
  //         { date: "2011",           title: "Famine Response",                    text: "IMC massively scales up its response during the severe famine that struck the Horn of Africa." },
  //         { date: "2022–2023",      title: "Near-Famine Response",               text: "As Somalia approaches famine conditions, IMC dramatically expands its nutrition and health programming." },
  //         { date: "Ongoing — 2026", title: "Continued Presence",                 text: "IMC continues to provide lifesaving health, nutrition and WASH services across Somalia." }
  //       ]
  //     }
  //   ],
  //   relatedIds: ["global-hunger-crisis", "sudan-crisis", "vaccination-conflict"]
  // },

  // // ─────────────────────────────────────────────
  // {
  //   id: "vaccination-conflict",
  //   type: "story",
  //   label: "Story",
  //   title: "Providing Lifesaving Vaccinations in the Midst of Conflict",
  //   subtitle: "Despite active conflict and enormous access challenges, International Medical Corps vaccination teams are reaching children in Gaza with lifesaving immunizations.",
  //   date: "April 22, 2026",
  //   location: "Gaza Strip",
  //   region: "Middle East",
  //   color: "linear-gradient(135deg,#6b0000,#c8102e)",
  //   thumbColor: "ph-red",
  //   image: "kbp1.jpg",
  //   featured: false,
  //   excerpt: "Despite active conflict and enormous access challenges, IMC vaccination teams are reaching children in Gaza with lifesaving immunizations against diseases that thrive in displacement.",
  //   tag: "Story",

  //   images: [
  //     {
  //       src: "https://images.unsplash.com/photo-1631549916768-4119b2e5f926?w=900&q=80",
  //       caption: "An IMC health worker administers a measles vaccine to a child at a mobile vaccination point in southern Gaza."
  //     },
  //     {
  //       src: "https://images.unsplash.com/photo-1617791160505-6f00504e3519?w=900&q=80",
  //       caption: "Community health volunteers help IMC teams identify and reach unvaccinated children across displacement sites."
  //     },
  //     {
  //       src: "https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?w=900&q=80",
  //       caption: "An IMC nurse documents vaccination records as part of efforts to maintain immunization data during the conflict."
  //     }
  //   ],

  //   stats: [
  //     { num: "500K+", lbl: "Children vaccinated by IMC in conflict zones in 2025" },
  //     { num: "12",    lbl: "Countries where IMC runs vaccination programs" },
  //     { num: "95%",   lbl: "Target vaccination coverage rate in IMC programs" },
  //     { num: "15+",   lbl: "Disease antigens covered across IMC programs" }
  //   ],
  //   facts: [
  //     { label: "Focus Area",   value: "Gaza, Sudan, Yemen, Somalia, Syria" },
  //     { label: "Key Vaccines", value: "Measles, Polio, Meningitis, Cholera" },
  //     { label: "IMC Programs", value: "EPI support, Mass vaccination campaigns" },
  //     { label: "Key Partners", value: "WHO, UNICEF, Gavi, GPEI" },
  //     { label: "Updated",      value: "April 2026" }
  //   ],
  //   progress: [
  //     { label: "Coverage of target children", pct: 82 },
  //     { label: "Cold chain integrity",        pct: 94 },
  //     { label: "Community acceptance rate",   pct: 89 }
  //   ],
  //   intro: `Vaccination is one of the most powerful tools in global health. But in conflict zones and disaster settings, routine vaccination programs break down just as children become most vulnerable to disease outbreaks. International Medical Corps works to fill this gap, running vaccination campaigns in some of the world's most dangerous environments.`,
  //   sections: [
  //     {
  //       title: "Why Vaccination Matters Most in Crisis",
  //       body: `<p>When people are displaced, crowded together in camps and shelters, and malnourished, infectious diseases spread rapidly. Measles, polio, cholera and meningitis — all preventable with vaccines — can devastate communities that are already on their knees.</p>
  //       IMAGE_GALLERY`
  //     },
  //     {
  //       title: "Reaching Children in Gaza",
  //       body: `<p>In Gaza, vaccination has become almost impossibly difficult. IMC teams are working to reach children wherever they are — in tents, schools, shelters and on the streets.</p>
  //       <ul>
  //         <li>Deploying mobile vaccination teams to displacement sites and shelters across Gaza</li>
  //         <li>Supporting WHO and UNICEF-led mass vaccination campaigns against measles and polio</li>
  //         <li>Maintaining cold chain integrity for vaccines in a setting without reliable electricity</li>
  //         <li>Training community health volunteers to identify unvaccinated children</li>
  //       </ul>
  //       <div class="pull-quote">
  //         <p>"We carry vaccines in cool boxes and walk from shelter to shelter. The mothers are so grateful — they know what it means to protect their children from disease on top of everything else they are suffering."</p>
  //         <cite>— Rania, IMC community health volunteer, Gaza</cite>
  //       </div>`
  //     }
  //   ],
  //   relatedIds: ["gaza-crisis", "somalia-families", "ukraine-mental-health"]
  // },

  // // ─────────────────────────────────────────────
  // {
  //   id: "ukraine-mental-health",
  //   type: "story",
  //   label: "Story",
  //   title: "Mental Health Support in War-Torn Ukraine",
  //   subtitle: "Our teams are providing psychological first aid and long-term mental health support to civilians traumatized by ongoing conflict.",
  //   date: "April 18, 2026",
  //   location: "Ukraine",
  //   region: "Europe",
  //   color: "linear-gradient(135deg,#001a4a,#0a3a8b)",
  //   thumbColor: "ph-blue",
  //   image: "kbp1.jpg",
  //   featured: false,
  //   excerpt: "Millions of Ukrainians are living with profound psychological trauma. IMC has built one of the largest mental health programs in the country, reaching over 180,000 people with counseling and support services.",
  //   tag: "Story",

  //   images: [
  //     {
  //       src: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=900&q=80",
  //       caption: "An IMC psychologist conducts a group therapy session with women displaced by the war at a collective center in Odesa."
  //     },
  //     {
  //       src: "https://images.unsplash.com/photo-1591522810850-58128c5fb089?w=900&q=80",
  //       caption: "IMC mental health staff provide psychosocial support activities for children at a school in Dnipro Oblast."
  //     },
  //     {
  //       src: "https://images.unsplash.com/photo-1531983412531-1f49a365ffed?w=900&q=80",
  //       caption: "A community mental health worker trained by IMC provides psychological first aid to an elderly resident in Mykolayiv."
  //     }
  //   ],

  //   stats: [
  //     { num: "180K+", lbl: "Mental health consultations provided" },
  //     { num: "6,500+",lbl: "Health workers trained in psychological first aid" },
  //     { num: "40+",   lbl: "Mobile mental health teams deployed" },
  //     { num: "12",    lbl: "Oblasts where IMC provides MH services" }
  //   ],
  //   facts: [
  //     { label: "IMC MH Program Since",  value: "June 2022" },
  //     { label: "Region",                value: "Ukraine — multiple oblasts" },
  //     { label: "Primary Beneficiaries", value: "Adults, children, healthcare workers" },
  //     { label: "Services Provided",     value: "Counseling, PFA, group therapy, training" },
  //     { label: "Key Partners",          value: "WHO, UNHCR, MoH Ukraine" }
  //   ],
  //   progress: [
  //     { label: "Mental health coverage",         pct: 64 },
  //     { label: "Healthcare worker PFA training", pct: 78 },
  //     { label: "Community stigma reduction",     pct: 55 }
  //   ],
  //   intro: `The war in Ukraine has caused a psychological trauma crisis on a massive scale. Millions of people have experienced violence, displacement and loss — conditions that cause profound and lasting damage to mental health. International Medical Corps has built one of the largest mental health programs in Ukraine.`,
  //   sections: [
  //     {
  //       title: "The Scale of the Mental Health Crisis",
  //       body: `<p>Studies estimate that up to 30–40% of conflict-affected Ukrainians may be experiencing significant mental health conditions, including PTSD, depression and anxiety. Children who have grown up during the war face particular risks.</p>
  //       IMAGE_GALLERY`
  //     },
  //     {
  //       title: "Our Mental Health Programs",
  //       body: `<p>International Medical Corps provides a comprehensive range of mental health and psychosocial support services across Ukraine, working within a stepped-care framework.</p>
  //       <ul>
  //         <li>Psychological first aid for people in acute distress</li>
  //         <li>Individual counseling and psychotherapy sessions</li>
  //         <li>Group therapy and peer support activities</li>
  //         <li>Specialized services for children and adolescents affected by war</li>
  //         <li>Support groups for women who have experienced conflict-related violence</li>
  //         <li>Training of Ukrainian mental health professionals to build national capacity</li>
  //       </ul>
  //       <div class="pull-quote">
  //         <p>"I had not slept properly in months. I was having nightmares, flashbacks. The counselor from IMC helped me understand what was happening to me and gave me tools to cope."</p>
  //         <cite>— Iryna, 37, Kyiv, Ukraine</cite>
  //       </div>`
  //     }
  //   ],
  //   relatedIds: ["war-in-ukraine", "vaccination-conflict", "hurricane-melissa"]
  // },

  // // ─────────────────────────────────────────────
  // {
  //   id: "global-hunger-crisis",
  //   type: "report",
  //   label: "Report",
  //   title: "Global Hunger Crisis: IMC Response Overview 2025",
  //   subtitle: "An overview of International Medical Corps' global response to the worst hunger crisis in decades — covering 12 countries across Africa, Asia and the Middle East.",
  //   date: "March 10, 2026",
  //   location: "Global",
  //   region: "Global",
  //   color: "linear-gradient(135deg,#0a2a10 0%,#0d5c1a 50%,#1a8b4a 100%)",
  //   thumbColor: "ph-green",
  //   image: "kbp1.jpg",
  //   featured: false,
  //   excerpt: "733 million people face hunger worldwide. This report covers IMC's 2025 nutrition and food security response across 12 countries — reaching nearly 4 million people with lifesaving nutrition support.",
  //   tag: "Report",

  //   images: [
  //     {
  //       src: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=900&q=80",
  //       caption: "An IMC nutrition team screens children under 5 for acute malnutrition at a therapeutic feeding center in Ethiopia."
  //     },
  //     {
  //       src: "https://images.unsplash.com/photo-1569163139599-0f4517e36f51?w=900&q=80",
  //       caption: "Mothers collect ready-to-use therapeutic food (RUTF) for their malnourished children at an IMC outpatient site in South Sudan."
  //     },
  //     {
  //       src: "https://images.unsplash.com/photo-1506477331477-33d5d8b3dc85?w=900&q=80",
  //       caption: "IMC food security teams distribute vegetable seeds and agricultural tools to drought-affected families in Oromia, Ethiopia."
  //     }
  //   ],

  //   stats: [
  //     { num: "733M",  lbl: "People going hungry worldwide" },
  //     { num: "45M",   lbl: "Children acutely malnourished" },
  //     { num: "3.9M",  lbl: "People reached by IMC with nutrition support" },
  //     { num: "12",    lbl: "Countries with IMC nutrition programs" }
  //   ],
  //   facts: [
  //     { label: "Report Period",   value: "January–December 2025" },
  //     { label: "Primary Regions", value: "Africa, Asia, Middle East" },
  //     { label: "Key Countries",   value: "Ethiopia, Somalia, Sudan, Yemen, Syria, DRC" },
  //     { label: "IMC Focus",       value: "SAM treatment, Supplementary feeding, Food security" },
  //     { label: "Key Partners",    value: "WFP, FAO, UNICEF, Gavi" }
  //   ],
  //   progress: [
  //     { label: "Nutrition program reach",      pct: 74 },
  //     { label: "Therapeutic feeding coverage", pct: 82 },
  //     { label: "Food security improvement",    pct: 56 }
  //   ],
  //   intro: `The world is experiencing a hunger crisis of historic proportions — driven by a deadly combination of conflict, climate shocks, economic collapse and the lingering effects of the COVID-19 pandemic. This report summarizes International Medical Corps' global nutrition and food security response in 2025, covering 12 countries.`,
  //   sections: [
  //     {
  //       title: "The Global Hunger Situation in 2025",
  //       body: `<p>2025 saw no improvement in the global hunger situation. Conflict remains the single biggest driver of food insecurity — accounting for more than 60% of all people in food crisis. Climate shocks in East Africa and South Asia added to the misery of millions.</p>
  //       IMAGE_GALLERY`
  //     },
  //     {
  //       title: "IMC's 2025 Nutrition Response",
  //       body: `<p>International Medical Corps reached nearly 4 million people with nutrition support in 2025, treating malnourished children and building food security in vulnerable communities.</p>
  //       <h3>Key Achievements in 2025</h3>
  //       <ul>
  //         <li>Treated over 280,000 children with severe acute malnutrition across 12 countries</li>
  //         <li>Screened more than 1.8 million children for acute malnutrition</li>
  //         <li>Provided supplementary feeding to 620,000 moderately malnourished children and mothers</li>
  //         <li>Distributed cash and food vouchers to 340,000 food-insecure households</li>
  //         <li>Trained 8,200 community health workers in nutrition screening and counseling</li>
  //       </ul>
  //       <div class="pull-quote">
  //         <p>"My son was so small when we brought him to the IMC clinic. His arms were like sticks. After two months of treatment, he is running and playing again."</p>
  //         <cite>— Amina, 28, mother, Baidoa, Somalia</cite>
  //       </div>`
  //     }
  //   ],
  //   relatedIds: ["somalia-families", "sudan-crisis", "vaccination-conflict"]
  // }

];


// Helper
function getProgramById(id) { return PROGRAMS_DATA.find(p => p.id === id) || null; }

// ─────────────────────────────────────────────
//  HELPER FUNCTIONS
// ─────────────────────────────────────────────
function getStoryById(id) { return STORIES_DATA.find(s => s.id === id) || null; }
function getStories(type) { return type && type !== 'all' ? STORIES_DATA.filter(s => s.type === type) : STORIES_DATA; }
function getFeatured() { return STORIES_DATA.filter(s => s.featured); }
function getRelated(id) { const s = getStoryById(id); return s ? (s.relatedIds || []).map(getStoryById).filter(Boolean) : []; }
function storyUrl(id) { return `emergency-detail.html?id=${id}`; }
function programUrl(id) { return `emergency-detail.html?id=${id}`; }