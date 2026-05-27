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


const PROGRAMS_DATA = [
 {
    id: "Nutrition",
    icon: "🏥",
    title: "Nutrition",
    summary: "We rebuild and strengthen health systems, training local workers and providing essential equipment and medicines.",
    link: "#",
    type: "emergency",
    label: "Emergency Response",
    subtitle: "Preventing and treating Malnutrition",
    date: "March 30, 2025",
    location: "Mandalay, Myanmar",
    region: "Asia",
    color: "linear-gradient(135deg,#001f2a 0%,#003a4a 50%,#007080 100%)",
    thumbColor: "ph-teal",
    featured: false,
    excerpt: "A 7.7-magnitude earthquake struck central Myanmar near Mandalay. IMC deployed within 48 hours to provide trauma care and emergency medical services to thousands of survivors.",
    tag: "Emergency Response",
    intro: "Preventing and treating malnutrition through life-saving therapeutic feeding and community-based nutritional support for vulnerable mothers and children.",
    images: [
      {
        src: "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=900&q=80",
        caption: "IMC emergency medical responders arrive in Mandalay with trauma care supplies within 48 hours of the earthquake."
      },
      {
        src: "https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?w=900&q=80",
        caption: "An IMC nurse treats a patient with earthquake injuries at a field medical post in Sagaing Township."
      },
      {
        src: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=900&q=80",
        caption: "Psychological first aid teams meet with earthquake survivors at a temporary displacement shelter in Mandalay."
      }
    ],
    sections: [
      {
        title: "Preventing and Treating Malnutrition",
        body: `<p>Good nutrition is essential for growth, energy, immunity, and overall health. Malnutrition occurs when the body does not get the right amount of nutrients, including proteins, vitamins, minerals, and calories. It can affect children, adults, and older people, leading to weakness, disease, delayed growth, and poor recovery from illness. Preventing and treating malnutrition requires balanced diets, proper healthcare, hygiene, and nutrition education.</p>
        IMAGE_GALLERY`
      },
      {
        title: "Preventing and Treating Malnutrition",
        body: `<p>At Generous Hands of Relief, we are committed to improving the health and well-being of vulnerable communities through nutrition support, education, and humanitarian assistance. Malnutrition remains one of the major challenges affecting children, mothers, and low-income families, especially during times of poverty, drought, displacement, and food insecurity. Our mission is to provide sustainable nutrition solutions that restore hope, improve health, and strengthen communities.</p>
        <h3>Key Points</h3>
        <ul>
          <li>Eat a balanced diet that includes carbohydrates, proteins, fats, vitamins, and minerals.</li>
          <li>Increase intake of fruits and vegetables for essential nutrients.</li>
          <li>Ensure regular meals and healthy snacks throughout the day.</li>
          <li>Drink clean and safe water to maintain hydration and prevent disease.</li>
          <li>Encourage breastfeeding for infants and proper complementary feeding for young children.</li>
        </ul>
        <div class="pull-quote">
          <p>"Good nutrition creates health in all areas of our existence."</p>
          <cite>— T. Colin Campbell</cite>
        </div>`
      },
      {
        title: "Mental Health & Psychosocial Support",
        body: `<p>Proper nutrition is essential for healthy growth, strong immunity, learning ability, and overall development. Through community outreach programs, food support initiatives, health education, and partnerships with local stakeholders, we work to prevent and treat malnutrition among those most at risk.</p>
        <ul>
          <li>Providing emergency food assistance to vulnerable families.</li>
          <li>Supporting children suffering from acute and chronic malnutrition.</li>
          <li>Promoting balanced diets and healthy eating habits in communities.</li>
          <li>Educating mothers and caregivers on child feeding practices.</li>
        </ul>`
      },
      // {
      //   title: "Our Response Timeline",
      //   isTimeline: true,
      //   timeline: [
      //     { date: "Feb 28, 2022",   title: "IMC Deploys Emergency Team",        text: "Within 72 hours of the invasion, IMC deployed its first emergency response team to Ukraine." },
      //     { date: "March 2022",     title: "Mobile Medical Units Launched",      text: "IMC launched mobile health units to reach communities in Kyiv Oblast and eastern Ukraine." },
      //     { date: "June 2022",      title: "Mental Health Program Established",  text: "IMC established a dedicated mental health program, deploying psychologists and social workers." },
      //     { date: "October 2022",   title: "Expanded to Kharkiv & Mykolayiv",   text: "As conflict shifted, IMC expanded to Kharkiv and Mykolayiv oblasts." },
      //     { date: "March 2026",     title: "Ongoing Response Continues",         text: "IMC continues to operate across 12 oblasts, adapting to the evolving conflict." }
      //   ]
      // }
    ],


    
  },


  {
    id: "Health",
    icon: "🏥",
    title: "Health",
    summary: "Restoring essential healthcare services and providing medical supplies to ensure that every family in Tigray has access to life-saving clinical care",
    link: "#",
    type: "emergency",
    label: "Emergency Response",
    subtitle: "Preventing and treating Malnutrition",
    date: "March 30, 2025",
    location: "Mandalay, Myanmar",
    region: "Asia",
    color: "linear-gradient(135deg,#001f2a 0%,#003a4a 50%,#007080 100%)",
    thumbColor: "ph-teal",
    featured: false,
    excerpt: "A 7.7-magnitude earthquake struck central Myanmar near Mandalay. IMC deployed within 48 hours to provide trauma care and emergency medical services to thousands of survivors.",
    tag: "Emergency Response",
    intro: "At Generous Hands of Relief, we believe that access to quality healthcare is a basic human right. Many vulnerable communities continue to face serious health challenges due to poverty, limited medical services, lack of clean water, disease outbreaks, and inadequate healthcare infrastructure. Our mission is to help restore healthcare services and improve the well-being of individuals and families through compassionate care, health education, and community support initiatives.",
    images: [
      {
        src: "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=900&q=80",
        caption: "IMC emergency medical responders arrive in Mandalay with trauma care supplies within 48 hours of the earthquake."
      },
      {
        src: "https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?w=900&q=80",
        caption: "An IMC nurse treats a patient with earthquake injuries at a field medical post in Sagaing Township."
      },
      {
        src: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=900&q=80",
        caption: "Psychological first aid teams meet with earthquake survivors at a temporary displacement shelter in Mandalay."
      }
    ],
    sections: [
      {
        title: "Preventing and Treating Malnutrition",
        body: `<p>Healthy communities are stronger, more productive, and more resilient. Through healthcare outreach, medical assistance, awareness campaigns, and partnerships with local health providers, we work to ensure that people receive the care and support they need to live healthier lives..</p>
        IMAGE_GALLERY`
      },
      {
        title: "Preventing and Treating Malnutrition",
        body: `<p>We envision communities where every individual has access to safe, affordable, and quality healthcare services regardless of their background or circumstances. Through compassion, partnership, and sustainable action, Generous Hands of Relief continues working to restore.</p>
        <h3>Key Points</h3>
        <ul>
          <li>Providing access to basic healthcare services for underserved communities.</li>
          <li>Supporting mothers, infants, and children with essential healthcare programs.</li>
          <li>Organizing medical outreach and community health campaigns.</li>
          <li>Promoting disease prevention and health awareness education.</li>
          <li>Supporting vaccination and immunization initiatives.</li>
        </ul>
        <div class="pull-quote">
          <p>"Good nutrition creates health in all areas of our existence."</p>
          <cite>— T. Colin Campbell</cite>
        </div>`
      },
      {
        title: "Mental Health & Psychosocial Support",
        body: `<p>Proper nutrition is essential for healthy growth, strong immunity, learning ability, and overall development. Through community outreach programs, food support initiatives, health education, and partnerships with local stakeholders, we work to prevent and treat malnutrition among those most at risk.</p>
        <ul>
          <li>Providing emergency food assistance to vulnerable families.</li>
          <li>Supporting children suffering from acute and chronic malnutrition.</li>
          <li>Promoting balanced diets and healthy eating habits in communities.</li>
          <li>Educating mothers and caregivers on child feeding practices.</li>
        </ul>`
      },
      // {
      //   title: "Our Response Timeline",
      //   isTimeline: true,
      //   timeline: [
      //     { date: "Feb 28, 2022",   title: "IMC Deploys Emergency Team",        text: "Within 72 hours of the invasion, IMC deployed its first emergency response team to Ukraine." },
      //     { date: "March 2022",     title: "Mobile Medical Units Launched",      text: "IMC launched mobile health units to reach communities in Kyiv Oblast and eastern Ukraine." },
      //     { date: "June 2022",      title: "Mental Health Program Established",  text: "IMC established a dedicated mental health program, deploying psychologists and social workers." },
      //     { date: "October 2022",   title: "Expanded to Kharkiv & Mykolayiv",   text: "As conflict shifted, IMC expanded to Kharkiv and Mykolayiv oblasts." },
      //     { date: "March 2026",     title: "Ongoing Response Continues",         text: "IMC continues to operate across 12 oblasts, adapting to the evolving conflict." }
      //   ]
      // }
    ],

  },

  {
    id: "WASH",
    icon: "👨‍👩‍👧",
    title: "WASH",
    summary: "Providing clean water access, promoting hygiene education, and constructing sanitation facilities to prevent disease and restore dignity.",
    link: "#",
    type: "emergency",
    label: "Emergency Response",
    subtitle: "Preventing and treating Malnutrition",
    date: "March 30, 2025",
    location: "Mandalay, Myanmar",
    region: "Asia",
    color: "linear-gradient(135deg,#001f2a 0%,#003a4a 50%,#007080 100%)",
    thumbColor: "ph-teal",
    featured: false,
    excerpt: "A 7.7-magnitude earthquake struck central Myanmar near Mandalay. IMC deployed within 48 hours to provide trauma care and emergency medical services to thousands of survivors.",
    tag: "Emergency Response",
    intro: "At Generous Hands of Relief, we believe that access to quality healthcare is a basic human right. Many vulnerable communities continue to face serious health challenges due to poverty, limited medical services, lack of clean water, disease outbreaks, and inadequate healthcare infrastructure. Our mission is to help restore healthcare services and improve the well-being of individuals and families through compassionate care, health education, and community support initiatives.",
    images: [
      {
        src: "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=900&q=80",
        caption: "IMC emergency medical responders arrive in Mandalay with trauma care supplies within 48 hours of the earthquake."
      },
      {
        src: "https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?w=900&q=80",
        caption: "An IMC nurse treats a patient with earthquake injuries at a field medical post in Sagaing Township."
      },
      {
        src: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=900&q=80",
        caption: "Psychological first aid teams meet with earthquake survivors at a temporary displacement shelter in Mandalay."
      }
    ],
    sections: [
      {
        title: "Preventing and Treating Malnutrition",
        body: `<p>Healthy communities are stronger, more productive, and more resilient. Through healthcare outreach, medical assistance, awareness campaigns, and partnerships with local health providers, we work to ensure that people receive the care and support they need to live healthier lives..</p>
        IMAGE_GALLERY`
      },
      {
        title: "Preventing and Treating Malnutrition",
        body: `<p>We envision communities where every individual has access to safe, affordable, and quality healthcare services regardless of their background or circumstances. Through compassion, partnership, and sustainable action, Generous Hands of Relief continues working to restore.</p>
        <h3>Key Points</h3>
        <ul>
          <li>Providing access to basic healthcare services for underserved communities.</li>
          <li>Supporting mothers, infants, and children with essential healthcare programs.</li>
          <li>Organizing medical outreach and community health campaigns.</li>
          <li>Promoting disease prevention and health awareness education.</li>
          <li>Supporting vaccination and immunization initiatives.</li>
        </ul>
        <div class="pull-quote">
          <p>"Good nutrition creates health in all areas of our existence."</p>
          <cite>— T. Colin Campbell</cite>
        </div>`
      },
      {
        title: "Mental Health & Psychosocial Support",
        body: `<p>Proper nutrition is essential for healthy growth, strong immunity, learning ability, and overall development. Through community outreach programs, food support initiatives, health education, and partnerships with local stakeholders, we work to prevent and treat malnutrition among those most at risk.</p>
        <ul>
          <li>Providing emergency food assistance to vulnerable families.</li>
          <li>Supporting children suffering from acute and chronic malnutrition.</li>
          <li>Promoting balanced diets and healthy eating habits in communities.</li>
          <li>Educating mothers and caregivers on child feeding practices.</li>
        </ul>`
      },
      // {
      //   title: "Our Response Timeline",
      //   isTimeline: true,
      //   timeline: [
      //     { date: "Feb 28, 2022",   title: "IMC Deploys Emergency Team",        text: "Within 72 hours of the invasion, IMC deployed its first emergency response team to Ukraine." },
      //     { date: "March 2022",     title: "Mobile Medical Units Launched",      text: "IMC launched mobile health units to reach communities in Kyiv Oblast and eastern Ukraine." },
      //     { date: "June 2022",      title: "Mental Health Program Established",  text: "IMC established a dedicated mental health program, deploying psychologists and social workers." },
      //     { date: "October 2022",   title: "Expanded to Kharkiv & Mykolayiv",   text: "As conflict shifted, IMC expanded to Kharkiv and Mykolayiv oblasts." },
      //     { date: "March 2026",     title: "Ongoing Response Continues",         text: "IMC continues to operate across 12 oblasts, adapting to the evolving conflict." }
      //   ]
      // }
    ],
  },
  {
    id: "MHPSS",
    icon: "👶",
    title: "MHPSS",
    summary: "Healing the invisible wounds of conflict by providing trauma-informed counseling and psychosocial support for individuals and families.",
    link: "#",
    type: "emergency",
    label: "Emergency Response",
    subtitle: "Preventing and treating Malnutrition",
    date: "March 30, 2025",
    location: "Mandalay, Myanmar",
    region: "Asia",
    color: "linear-gradient(135deg,#001f2a 0%,#003a4a 50%,#007080 100%)",
    thumbColor: "ph-teal",
    featured: false,
    excerpt: "A 7.7-magnitude earthquake struck central Myanmar near Mandalay. IMC deployed within 48 hours to provide trauma care and emergency medical services to thousands of survivors.",
    tag: "Emergency Response",
    intro: "At Generous Hands of Relief, we believe that access to quality healthcare is a basic human right. Many vulnerable communities continue to face serious health challenges due to poverty, limited medical services, lack of clean water, disease outbreaks, and inadequate healthcare infrastructure. Our mission is to help restore healthcare services and improve the well-being of individuals and families through compassionate care, health education, and community support initiatives.",
    images: [
      {
        src: "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=900&q=80",
        caption: "IMC emergency medical responders arrive in Mandalay with trauma care supplies within 48 hours of the earthquake."
      },
      {
        src: "https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?w=900&q=80",
        caption: "An IMC nurse treats a patient with earthquake injuries at a field medical post in Sagaing Township."
      },
      {
        src: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=900&q=80",
        caption: "Psychological first aid teams meet with earthquake survivors at a temporary displacement shelter in Mandalay."
      }
    ],
    sections: [
      {
        title: "Preventing and Treating Malnutrition",
        body: `<p>Healthy communities are stronger, more productive, and more resilient. Through healthcare outreach, medical assistance, awareness campaigns, and partnerships with local health providers, we work to ensure that people receive the care and support they need to live healthier lives..</p>
        IMAGE_GALLERY`
      },
      {
        title: "Preventing and Treating Malnutrition",
        body: `<p>We envision communities where every individual has access to safe, affordable, and quality healthcare services regardless of their background or circumstances. Through compassion, partnership, and sustainable action, Generous Hands of Relief continues working to restore.</p>
        <h3>Key Points</h3>
        <ul>
          <li>Providing access to basic healthcare services for underserved communities.</li>
          <li>Supporting mothers, infants, and children with essential healthcare programs.</li>
          <li>Organizing medical outreach and community health campaigns.</li>
          <li>Promoting disease prevention and health awareness education.</li>
          <li>Supporting vaccination and immunization initiatives.</li>
        </ul>
        <div class="pull-quote">
          <p>"Good nutrition creates health in all areas of our existence."</p>
          <cite>— T. Colin Campbell</cite>
        </div>`
      },
      {
        title: "Mental Health & Psychosocial Support",
        body: `<p>Proper nutrition is essential for healthy growth, strong immunity, learning ability, and overall development. Through community outreach programs, food support initiatives, health education, and partnerships with local stakeholders, we work to prevent and treat malnutrition among those most at risk.</p>
        <ul>
          <li>Providing emergency food assistance to vulnerable families.</li>
          <li>Supporting children suffering from acute and chronic malnutrition.</li>
          <li>Promoting balanced diets and healthy eating habits in communities.</li>
          <li>Educating mothers and caregivers on child feeding practices.</li>
        </ul>`
      },
      // {
      //   title: "Our Response Timeline",
      //   isTimeline: true,
      //   timeline: [
      //     { date: "Feb 28, 2022",   title: "IMC Deploys Emergency Team",        text: "Within 72 hours of the invasion, IMC deployed its first emergency response team to Ukraine." },
      //     { date: "March 2022",     title: "Mobile Medical Units Launched",      text: "IMC launched mobile health units to reach communities in Kyiv Oblast and eastern Ukraine." },
      //     { date: "June 2022",      title: "Mental Health Program Established",  text: "IMC established a dedicated mental health program, deploying psychologists and social workers." },
      //     { date: "October 2022",   title: "Expanded to Kharkiv & Mykolayiv",   text: "As conflict shifted, IMC expanded to Kharkiv and Mykolayiv oblasts." },
      //     { date: "March 2026",     title: "Ongoing Response Continues",         text: "IMC continues to operate across 12 oblasts, adapting to the evolving conflict." }
      //   ]
      // }
    ],
  },
  {
    id: "Education",
    icon: "🧠",
    title: "Education",
    summary: "Restoring hope through learning by providing safe educational environments, teacher support, and essential school supplies for children.",
    link: "#",
        type: "emergency",
    label: "Emergency Response",
    subtitle: "Preventing and treating Malnutrition",
    date: "March 30, 2025",
    location: "Mandalay, Myanmar",
    region: "Asia",
    color: "linear-gradient(135deg,#001f2a 0%,#003a4a 50%,#007080 100%)",
    thumbColor: "ph-teal",
    featured: false,
    excerpt: "A 7.7-magnitude earthquake struck central Myanmar near Mandalay. IMC deployed within 48 hours to provide trauma care and emergency medical services to thousands of survivors.",
    tag: "Emergency Response",
    intro: "At Generous Hands of Relief, we believe that access to quality healthcare is a basic human right. Many vulnerable communities continue to face serious health challenges due to poverty, limited medical services, lack of clean water, disease outbreaks, and inadequate healthcare infrastructure. Our mission is to help restore healthcare services and improve the well-being of individuals and families through compassionate care, health education, and community support initiatives.",
    images: [
      {
        src: "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=900&q=80",
        caption: "IMC emergency medical responders arrive in Mandalay with trauma care supplies within 48 hours of the earthquake."
      },
      {
        src: "https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?w=900&q=80",
        caption: "An IMC nurse treats a patient with earthquake injuries at a field medical post in Sagaing Township."
      },
      {
        src: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=900&q=80",
        caption: "Psychological first aid teams meet with earthquake survivors at a temporary displacement shelter in Mandalay."
      }
    ],
    sections: [
      {
        title: "Preventing and Treating Malnutrition",
        body: `<p>Healthy communities are stronger, more productive, and more resilient. Through healthcare outreach, medical assistance, awareness campaigns, and partnerships with local health providers, we work to ensure that people receive the care and support they need to live healthier lives..</p>
        IMAGE_GALLERY`
      },
      {
        title: "Preventing and Treating Malnutrition",
        body: `<p>We envision communities where every individual has access to safe, affordable, and quality healthcare services regardless of their background or circumstances. Through compassion, partnership, and sustainable action, Generous Hands of Relief continues working to restore.</p>
        <h3>Key Points</h3>
        <ul>
          <li>Providing access to basic healthcare services for underserved communities.</li>
          <li>Supporting mothers, infants, and children with essential healthcare programs.</li>
          <li>Organizing medical outreach and community health campaigns.</li>
          <li>Promoting disease prevention and health awareness education.</li>
          <li>Supporting vaccination and immunization initiatives.</li>
        </ul>
        <div class="pull-quote">
          <p>"Good nutrition creates health in all areas of our existence."</p>
          <cite>— T. Colin Campbell</cite>
        </div>`
      },
      {
        title: "Mental Health & Psychosocial Support",
        body: `<p>Proper nutrition is essential for healthy growth, strong immunity, learning ability, and overall development. Through community outreach programs, food support initiatives, health education, and partnerships with local stakeholders, we work to prevent and treat malnutrition among those most at risk.</p>
        <ul>
          <li>Providing emergency food assistance to vulnerable families.</li>
          <li>Supporting children suffering from acute and chronic malnutrition.</li>
          <li>Promoting balanced diets and healthy eating habits in communities.</li>
          <li>Educating mothers and caregivers on child feeding practices.</li>
        </ul>`
      },
      // {
      //   title: "Our Response Timeline",
      //   isTimeline: true,
      //   timeline: [
      //     { date: "Feb 28, 2022",   title: "IMC Deploys Emergency Team",        text: "Within 72 hours of the invasion, IMC deployed its first emergency response team to Ukraine." },
      //     { date: "March 2022",     title: "Mobile Medical Units Launched",      text: "IMC launched mobile health units to reach communities in Kyiv Oblast and eastern Ukraine." },
      //     { date: "June 2022",      title: "Mental Health Program Established",  text: "IMC established a dedicated mental health program, deploying psychologists and social workers." },
      //     { date: "October 2022",   title: "Expanded to Kharkiv & Mykolayiv",   text: "As conflict shifted, IMC expanded to Kharkiv and Mykolayiv oblasts." },
      //     { date: "March 2026",     title: "Ongoing Response Continues",         text: "IMC continues to operate across 12 oblasts, adapting to the evolving conflict." }
      //   ]
      // }
    ],
  },
  {
    id: "Protection",
    icon: "💧",
    title: "Protection",
    summary: "Safeguarding the most vulnerable population including women, children, and the elderly by ensuring their safety, rights, and access to essential services.",
    link: "#",
            type: "emergency",
    label: "Emergency Response",
    subtitle: "Preventing and treating Malnutrition",
    date: "March 30, 2025",
    location: "Mandalay, Myanmar",
    region: "Asia",
    color: "linear-gradient(135deg,#001f2a 0%,#003a4a 50%,#007080 100%)",
    thumbColor: "ph-teal",
    featured: false,
    excerpt: "A 7.7-magnitude earthquake struck central Myanmar near Mandalay. IMC deployed within 48 hours to provide trauma care and emergency medical services to thousands of survivors.",
    tag: "Emergency Response",
    intro: "At Generous Hands of Relief, we believe that access to quality healthcare is a basic human right. Many vulnerable communities continue to face serious health challenges due to poverty, limited medical services, lack of clean water, disease outbreaks, and inadequate healthcare infrastructure. Our mission is to help restore healthcare services and improve the well-being of individuals and families through compassionate care, health education, and community support initiatives.",
    images: [
      {
        src: "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=900&q=80",
        caption: "IMC emergency medical responders arrive in Mandalay with trauma care supplies within 48 hours of the earthquake."
      },
      {
        src: "https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?w=900&q=80",
        caption: "An IMC nurse treats a patient with earthquake injuries at a field medical post in Sagaing Township."
      },
      {
        src: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=900&q=80",
        caption: "Psychological first aid teams meet with earthquake survivors at a temporary displacement shelter in Mandalay."
      }
    ],
    sections: [
      {
        title: "Preventing and Treating Malnutrition",
        body: `<p>Healthy communities are stronger, more productive, and more resilient. Through healthcare outreach, medical assistance, awareness campaigns, and partnerships with local health providers, we work to ensure that people receive the care and support they need to live healthier lives..</p>
        IMAGE_GALLERY`
      },
      {
        title: "Preventing and Treating Malnutrition",
        body: `<p>We envision communities where every individual has access to safe, affordable, and quality healthcare services regardless of their background or circumstances. Through compassion, partnership, and sustainable action, Generous Hands of Relief continues working to restore.</p>
        <h3>Key Points</h3>
        <ul>
          <li>Providing access to basic healthcare services for underserved communities.</li>
          <li>Supporting mothers, infants, and children with essential healthcare programs.</li>
          <li>Organizing medical outreach and community health campaigns.</li>
          <li>Promoting disease prevention and health awareness education.</li>
          <li>Supporting vaccination and immunization initiatives.</li>
        </ul>
        <div class="pull-quote">
          <p>"Good nutrition creates health in all areas of our existence."</p>
          <cite>— T. Colin Campbell</cite>
        </div>`
      },
      {
        title: "Mental Health & Psychosocial Support",
        body: `<p>Proper nutrition is essential for healthy growth, strong immunity, learning ability, and overall development. Through community outreach programs, food support initiatives, health education, and partnerships with local stakeholders, we work to prevent and treat malnutrition among those most at risk.</p>
        <ul>
          <li>Providing emergency food assistance to vulnerable families.</li>
          <li>Supporting children suffering from acute and chronic malnutrition.</li>
          <li>Promoting balanced diets and healthy eating habits in communities.</li>
          <li>Educating mothers and caregivers on child feeding practices.</li>
        </ul>`
      },
      // {
      //   title: "Our Response Timeline",
      //   isTimeline: true,
      //   timeline: [
      //     { date: "Feb 28, 2022",   title: "IMC Deploys Emergency Team",        text: "Within 72 hours of the invasion, IMC deployed its first emergency response team to Ukraine." },
      //     { date: "March 2022",     title: "Mobile Medical Units Launched",      text: "IMC launched mobile health units to reach communities in Kyiv Oblast and eastern Ukraine." },
      //     { date: "June 2022",      title: "Mental Health Program Established",  text: "IMC established a dedicated mental health program, deploying psychologists and social workers." },
      //     { date: "October 2022",   title: "Expanded to Kharkiv & Mykolayiv",   text: "As conflict shifted, IMC expanded to Kharkiv and Mykolayiv oblasts." },
      //     { date: "March 2026",     title: "Ongoing Response Continues",         text: "IMC continues to operate across 12 oblasts, adapting to the evolving conflict." }
      //   ]
      // }
    ],
  },
  {
    id: "Livelihood",
    icon: "🌾",
    title: "Livelihood",
    summary: "Empowering families to rebuild their independence through vocational training, agricultural support, and small-business grants.",
    link: "#",
                type: "emergency",
    label: "Emergency Response",
    subtitle: "Preventing and treating Malnutrition",
    date: "March 30, 2025",
    location: "Mandalay, Myanmar",
    region: "Asia",
    color: "linear-gradient(135deg,#001f2a 0%,#003a4a 50%,#007080 100%)",
    thumbColor: "ph-teal",
    featured: false,
    excerpt: "A 7.7-magnitude earthquake struck central Myanmar near Mandalay. IMC deployed within 48 hours to provide trauma care and emergency medical services to thousands of survivors.",
    tag: "Emergency Response",
    intro: "At Generous Hands of Relief, we believe that access to quality healthcare is a basic human right. Many vulnerable communities continue to face serious health challenges due to poverty, limited medical services, lack of clean water, disease outbreaks, and inadequate healthcare infrastructure. Our mission is to help restore healthcare services and improve the well-being of individuals and families through compassionate care, health education, and community support initiatives.",
    images: [
      {
        src: "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=900&q=80",
        caption: "IMC emergency medical responders arrive in Mandalay with trauma care supplies within 48 hours of the earthquake."
      },
      {
        src: "https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?w=900&q=80",
        caption: "An IMC nurse treats a patient with earthquake injuries at a field medical post in Sagaing Township."
      },
      {
        src: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=900&q=80",
        caption: "Psychological first aid teams meet with earthquake survivors at a temporary displacement shelter in Mandalay."
      }
    ],
    sections: [
      {
        title: "Preventing and Treating Malnutrition",
        body: `<p>Healthy communities are stronger, more productive, and more resilient. Through healthcare outreach, medical assistance, awareness campaigns, and partnerships with local health providers, we work to ensure that people receive the care and support they need to live healthier lives..</p>
        IMAGE_GALLERY`
      },
      {
        title: "Preventing and Treating Malnutrition",
        body: `<p>We envision communities where every individual has access to safe, affordable, and quality healthcare services regardless of their background or circumstances. Through compassion, partnership, and sustainable action, Generous Hands of Relief continues working to restore.</p>
        <h3>Key Points</h3>
        <ul>
          <li>Providing access to basic healthcare services for underserved communities.</li>
          <li>Supporting mothers, infants, and children with essential healthcare programs.</li>
          <li>Organizing medical outreach and community health campaigns.</li>
          <li>Promoting disease prevention and health awareness education.</li>
          <li>Supporting vaccination and immunization initiatives.</li>
        </ul>
        <div class="pull-quote">
          <p>"Good nutrition creates health in all areas of our existence."</p>
          <cite>— T. Colin Campbell</cite>
        </div>`
      },
      {
        title: "Mental Health & Psychosocial Support",
        body: `<p>Proper nutrition is essential for healthy growth, strong immunity, learning ability, and overall development. Through community outreach programs, food support initiatives, health education, and partnerships with local stakeholders, we work to prevent and treat malnutrition among those most at risk.</p>
        <ul>
          <li>Providing emergency food assistance to vulnerable families.</li>
          <li>Supporting children suffering from acute and chronic malnutrition.</li>
          <li>Promoting balanced diets and healthy eating habits in communities.</li>
          <li>Educating mothers and caregivers on child feeding practices.</li>
        </ul>`
      },
      // {
      //   title: "Our Response Timeline",
      //   isTimeline: true,
      //   timeline: [
      //     { date: "Feb 28, 2022",   title: "IMC Deploys Emergency Team",        text: "Within 72 hours of the invasion, IMC deployed its first emergency response team to Ukraine." },
      //     { date: "March 2022",     title: "Mobile Medical Units Launched",      text: "IMC launched mobile health units to reach communities in Kyiv Oblast and eastern Ukraine." },
      //     { date: "June 2022",      title: "Mental Health Program Established",  text: "IMC established a dedicated mental health program, deploying psychologists and social workers." },
      //     { date: "October 2022",   title: "Expanded to Kharkiv & Mykolayiv",   text: "As conflict shifted, IMC expanded to Kharkiv and Mykolayiv oblasts." },
      //     { date: "March 2026",     title: "Ongoing Response Continues",         text: "IMC continues to operate across 12 oblasts, adapting to the evolving conflict." }
      //   ]
      // }
    ],

  },
  {
    id: "Development Programs",
    icon: "🎓",
    title: "Development Programs",
    summary: "Investing in the future of Tigray by transitioning from emergency relief to sustainable, community-led projects that foster long-term resilience.",
    link: "#",
                    type: "emergency",
    label: "Emergency Response",
    subtitle: "Preventing and treating Malnutrition",
    date: "March 30, 2025",
    location: "Mandalay, Myanmar",
    region: "Asia",
    color: "linear-gradient(135deg,#001f2a 0%,#003a4a 50%,#007080 100%)",
    thumbColor: "ph-teal",
    featured: false,
    excerpt: "A 7.7-magnitude earthquake struck central Myanmar near Mandalay. IMC deployed within 48 hours to provide trauma care and emergency medical services to thousands of survivors.",
    tag: "Emergency Response",
    intro: "At Generous Hands of Relief, we believe that access to quality healthcare is a basic human right. Many vulnerable communities continue to face serious health challenges due to poverty, limited medical services, lack of clean water, disease outbreaks, and inadequate healthcare infrastructure. Our mission is to help restore healthcare services and improve the well-being of individuals and families through compassionate care, health education, and community support initiatives.",
    images: [
      {
        src: "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=900&q=80",
        caption: "IMC emergency medical responders arrive in Mandalay with trauma care supplies within 48 hours of the earthquake."
      },
      {
        src: "https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?w=900&q=80",
        caption: "An IMC nurse treats a patient with earthquake injuries at a field medical post in Sagaing Township."
      },
      {
        src: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=900&q=80",
        caption: "Psychological first aid teams meet with earthquake survivors at a temporary displacement shelter in Mandalay."
      }
    ],
    sections: [
      {
        title: "Preventing and Treating Malnutrition",
        body: `<p>Healthy communities are stronger, more productive, and more resilient. Through healthcare outreach, medical assistance, awareness campaigns, and partnerships with local health providers, we work to ensure that people receive the care and support they need to live healthier lives..</p>
        IMAGE_GALLERY`
      },
      {
        title: "Preventing and Treating Malnutrition",
        body: `<p>We envision communities where every individual has access to safe, affordable, and quality healthcare services regardless of their background or circumstances. Through compassion, partnership, and sustainable action, Generous Hands of Relief continues working to restore.</p>
        <h3>Key Points</h3>
        <ul>
          <li>Providing access to basic healthcare services for underserved communities.</li>
          <li>Supporting mothers, infants, and children with essential healthcare programs.</li>
          <li>Organizing medical outreach and community health campaigns.</li>
          <li>Promoting disease prevention and health awareness education.</li>
          <li>Supporting vaccination and immunization initiatives.</li>
        </ul>
        <div class="pull-quote">
          <p>"Good nutrition creates health in all areas of our existence."</p>
          <cite>— T. Colin Campbell</cite>
        </div>`
      },
      {
        title: "Mental Health & Psychosocial Support",
        body: `<p>Proper nutrition is essential for healthy growth, strong immunity, learning ability, and overall development. Through community outreach programs, food support initiatives, health education, and partnerships with local stakeholders, we work to prevent and treat malnutrition among those most at risk.</p>
        <ul>
          <li>Providing emergency food assistance to vulnerable families.</li>
          <li>Supporting children suffering from acute and chronic malnutrition.</li>
          <li>Promoting balanced diets and healthy eating habits in communities.</li>
          <li>Educating mothers and caregivers on child feeding practices.</li>
        </ul>`
      },
      // {
      //   title: "Our Response Timeline",
      //   isTimeline: true,
      //   timeline: [
      //     { date: "Feb 28, 2022",   title: "IMC Deploys Emergency Team",        text: "Within 72 hours of the invasion, IMC deployed its first emergency response team to Ukraine." },
      //     { date: "March 2022",     title: "Mobile Medical Units Launched",      text: "IMC launched mobile health units to reach communities in Kyiv Oblast and eastern Ukraine." },
      //     { date: "June 2022",      title: "Mental Health Program Established",  text: "IMC established a dedicated mental health program, deploying psychologists and social workers." },
      //     { date: "October 2022",   title: "Expanded to Kharkiv & Mykolayiv",   text: "As conflict shifted, IMC expanded to Kharkiv and Mykolayiv oblasts." },
      //     { date: "March 2026",     title: "Ongoing Response Continues",         text: "IMC continues to operate across 12 oblasts, adapting to the evolving conflict." }
      //   ]
      // }
    ],
  }
];

// Helper
function getProgramById(id) { return PROGRAMS_DATA.find(p => p.id === id) || null; }

// ─────────────────────────────────────────────
//  HELPER FUNCTIONS
// ─────────────────────────────────────────────

function programUrl(id) { return `emergency-detail2.html?id=${id}`; }