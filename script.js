function toggleSkill() {
  const purpose = document.getElementById("purpose").value;
  const skill = document.getElementById("skill");

  if (purpose === "work") {
    skill.style.display = "block";
  } else {
    skill.style.display = "none";
    skill.value = "";
  }
}

function simulate() {
  const age = parseInt(document.getElementById("age").value);
  const purpose = document.getElementById("purpose").value;
  const skill = document.getElementById("skill").value;
  const country = document.getElementById("country").value;

  if (!age || !purpose || !country) {
    alert("Please fill all required fields");
    return;
  }

  if (purpose === "work" && !skill) {
    alert("Please select skill for work purpose");
    return;
  }

  let job="", cost="", culture="", language="";

  if (age < 30) {
    job="High (70%)"; cost="Medium"; culture="High"; language="Moderate";
  } else if (age < 40) {
    job="High (75%)"; cost="Medium"; culture="Medium"; language="Moderate";
  } else if (age < 50) {
    job="Medium (60%)"; cost="Low"; culture="Medium–Low"; language="Difficult";
  } else {
    job="Low"; cost="Low"; culture="Low"; language="Very Difficult";
  }

  if (purpose === "studies") job = "Student Visa Path";
  if (purpose === "others") job = "Visitor / Dependent Path";
  if (skill === "tech") job += " + Skill Bonus";

  if (country === "germany") language += " (German)";
  if (country === "canada" || country === "uk") language += " (English)";

  document.getElementById("job").innerHTML = `💼 Path: <b>${job}</b>`;
  document.getElementById("cost").innerHTML = `💰 Cost Stress: <b>${cost}</b>`;
  document.getElementById("culture").innerHTML = `🌍 Culture Shock: <b>${culture}</b>`;
  document.getElementById("language").innerHTML = `🗣️ Language: <b>${language}</b>`;

  // Timeline
  const timeline = document.getElementById("lifeTimeline");
  timeline.innerHTML = "";
  [
    "Month 1: Arrival & adjustment",
    "Month 3: Routine building",
    "Month 6: Financial stability",
    "Month 9: Social comfort",
    "Month 12: Fully adapted"
  ].forEach(m => {
    const li = document.createElement("li");
    li.textContent = m;
    timeline.appendChild(li);
  });

  // Documents
  let docs = [
    "Valid Passport",
    "Visa Application Form",
    "Proof of Funds",
    "Medical Certificate",
    "Police Clearance"
  ];

  if (country === "germany") docs.push("Blocked Account","German Language Certificate");
  if (country === "canada") docs.push("IELTS","ECA","Biometrics");
  if (country === "uk") docs.push("Certificate of Sponsorship");

  document.getElementById("docList").innerHTML =
    docs.map(d => `<li onclick="showDocInfo('${d}',this)">✔️ ${d}</li>`).join("");

  document.getElementById("result").style.display = "block";
  document.getElementById("lifeshift").style.display = "block";
  document.getElementById("documents").style.display = "block";
}

function showDocInfo(docName, el) {
  // Animation
  document.querySelectorAll("#docList li").forEach(li =>
    li.classList.remove("doc-active")
  );
  el.classList.add("doc-active");

  const title = document.getElementById("docTitle");
  const req = document.getElementById("docRequired");
  const lim = document.getElementById("docLimitations");
  const imp = document.getElementById("docImportance");
  const section = document.getElementById("docInfo");

  // Clear old content
  req.innerHTML = "";
  lim.innerHTML = "";
  imp.innerHTML = "";

  title.innerText = "📄 " + docName;

  // 🔥 DOCUMENT DATABASE
  const docsData = {
    "Medical Certificate": {
      required: [
        "Authorized hospital report",
        "Blood test results",
        "Chest X-ray",
        "Doctor signature & seal"
      ],
      limitations: [
        "Certain diseases may restrict entry",
        "Only approved medical centers allowed",
        "Certificate validity usually 3–6 months"
      ],
      importance: [
        "Ensures public health safety",
        "Mandatory for long-term visas",
        "Required for work & PR visas"
      ]
    },

    "Valid Passport": {
      required: [
        "Birth / SSLC Certificate",
        "Aadhaar Card",
        "Address proof",
        "Passport-size photographs"
      ],
      limitations: [
        "Police verification required",
        "Criminal cases may delay issue"
      ],
      importance: [
        "Mandatory for international travel",
        "Primary identity document"
      ]
    },

    "Visa Application Form": {
      required: [
        "Personal information",
        "Travel purpose",
        "Passport details"
      ],
      limitations: [
        "Incorrect info causes rejection",
        "Must match supporting documents"
      ],
      importance: [
        "Official visa request",
        "Used for background verification"
      ]
    },

    "Proof of Funds": {
      required: [
        "Bank statements (6 months)",
        "Income proof",
        "Sponsor affidavit (if any)"
      ],
      limitations: [
        "Minimum balance required",
        "Unverified funds rejected"
      ],
      importance: [
        "Shows financial stability",
        "Prevents visa overstay"
      ]
    },

    "Police Clearance": {
      required: [
        "Police verification",
        "Address proof",
        "Government ID"
      ],
      limitations: [
        "Criminal records affect approval",
        "Must be recent (usually < 6 months)"
      ],
      importance: [
        "Confirms good conduct",
        "Mandatory for work & PR visas"
      ]
    }
  };

  // ❗ If data not found
  if (!docsData[docName]) {
    req.innerHTML = "<li>No data available</li>";
    lim.innerHTML = "<li>No data available</li>";
    imp.innerHTML = "<li>No data available</li>";
  } else {
    docsData[docName].required.forEach(i => req.innerHTML += `<li>${i}</li>`);
    docsData[docName].limitations.forEach(i => lim.innerHTML += `<li>${i}</li>`);
    docsData[docName].importance.forEach(i => imp.innerHTML += `<li>${i}</li>`);
  }

  // Show panel
  section.style.display = "block";
  section.scrollIntoView({ behavior: "smooth" });
}
