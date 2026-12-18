/* SECURITY / LAB — project interactions. No libraries or backend. */
"use strict";

const projects = {
  "file-monitor": {
    number: "PROJECT 01",
    category: "PYTHON / FILE INTEGRITY MONITORING",
    title: "Secure File Transfer Monitoring System",
    lead: "A practical file-monitoring project that records file activity, calculates SHA-256 hashes, and flags potentially sensitive content for review.",
    technologies: ["Python", "Watchdog", "SHA-256", "JSON", "File monitoring"],
    details: [
      {heading:"What was the project?", text:"A Python-based monitoring project designed to observe file activity and produce security-oriented logs and reports. It combines file-event monitoring with hashing and keyword-based checks."},
      {heading:"Why I built it", text:"To explore how file activity can be monitored and documented, and how simple automated checks can help bring potentially sensitive data movement to an analyst's attention."},
      {heading:"Objective", text:"Track file activity, calculate file hashes for integrity comparison, and flag content containing configured sensitive keywords for further review."},
      {heading:"What I implemented", bullets:["Used Python and Watchdog for file-system event monitoring.","Applied SHA-256 hashing to support file-integrity checks.","Added keyword-based checks for terms such as confidential, secret, password, budget, and salary.","Used JSON logs and reports to structure recorded information."]},
      {heading:"Skills developed", bullets:["Python-based automation and file-system monitoring.","Hashing and file-integrity concepts.","Structured logging and JSON data handling.","Thinking about sensitive-data indicators and investigation records."]},
      {heading:"Outcome", text:"Created a practical security project that brings together file monitoring, hashing, keyword checks, and structured logging. Specific detection accuracy and performance metrics have not been independently documented here."},
      {heading:"Real-world relevance", text:"These concepts are relevant to file-integrity monitoring, data-loss prevention workflows, audit trails, and investigations into unexpected file activity. This learning project is not presented as a production DLP system."}
    ],
    evidence: [
      {title:"GitHub repository",description:"Source code and project files.",type:"link",url:"https://github.com/komalbrar023/secure-file-transfer-monitoring-system",label:"Open repository ↗"},
      {title:"Screenshots",description:"Add a monitoring run, sample log, or report screenshot.",type:"placeholder"},
      {title:"Technical write-up",description:"Add setup instructions, workflow, and example findings.",type:"placeholder"},
      {title:"Demo",description:"Add a short demonstration when one is available.",type:"placeholder"}
    ],
    note:"For a stronger evidence trail, add a README explaining setup and expected behaviour, a sample JSON log, a screenshot of a monitored event, and a short discussion of the project's limitations."
  },
  "sentinel": {
    number: "PROJECT 02",
    category: "WEB APPLICATION / SECURITY MONITORING",
    title: "Sentinel Shield — Web Protection and Monitoring",
    lead: "A Flask-based application that records web request activity and uses request-rate limiting to help restrict excessive traffic.",
    technologies: ["Python", "Flask", "HTTP", "Security logging", "Rate limiting"],
    details: [
      {heading:"What was the project?",text:"A small web protection and monitoring application developed with Flask. It focuses on request activity, logging, and a basic control for excessive request rates."},
      {heading:"Why I built it",text:"To connect web application fundamentals with security monitoring, and to explore how application activity can be recorded and reviewed when investigating potentially suspicious behaviour."},
      {heading:"Objective",text:"Record request-related activity, maintain security logs, and apply a request-rate threshold that restricts excessive traffic."},
      {heading:"What I implemented",bullets:["Built a Python web application using Flask.","Recorded web request and IP-related activity in security logs.","Implemented rate limiting for more than 10 requests within a 10-second window.","Used HTTP 429 responses when the rate limit is exceeded.","Explored common web-testing scenarios in a controlled learning context."]},
      {heading:"Skills developed",bullets:["Flask application structure and HTTP request handling.","Security-oriented application logging.","Basic request-rate controls and HTTP status codes.","Understanding how request records support investigation."]},
      {heading:"Outcome",text:"Built a local web-monitoring project with logging and a rate-limiting mechanism. A formal performance benchmark or independent security assessment is not claimed."},
      {heading:"Real-world relevance",text:"Request logging and rate limits are useful components of web service monitoring and abuse mitigation. A production system would also need broader validation, robust client identification, appropriate deployment controls, and additional security testing."}
    ],
    evidence: [
      {title:"GitHub repository",description:"Source code and project files.",type:"link",url:"https://github.com/komalbrar023/sentinel-shield-ids-web-protection",label:"Open repository ↗"},
      {title:"Application screenshots",description:"Add a normal request, rate-limit response, or log screenshot.",type:"placeholder"},
      {title:"Technical write-up",description:"Document the request flow, rate-limit logic, and log fields.",type:"placeholder"},
      {title:"Demo",description:"Add a safe local demonstration or recorded walkthrough.",type:"placeholder"}
    ],
    note:"A useful next evidence item is a controlled test showing ordinary requests, a rate-limit response, and the corresponding log entries. Avoid exposing private IP information, tokens, or other sensitive data in published screenshots."
  },
  "windows-logs": {
    number: "PROJECT 03",
    category: "SOC PRACTICE / WINDOWS EVENT INVESTIGATION",
    title: "Windows Security Log Investigation",
    lead: "A hands-on investigation exercise focused on reviewing Windows security events, understanding event details, and checking process metadata.",
    technologies: ["Windows Event Viewer", "Windows Security logs", "Event details", "Process metadata"],
    details: [
      {heading:"What was the exercise?",text:"A practical learning exercise using Windows Event Viewer and Security logs to examine security-related events, login activity, event properties, and process information."},
      {heading:"Why I did it",text:"SOC analysts need to interpret events in context rather than treat every event as an incident. This exercise helped me practise finding evidence and deciding what additional validation an event might require."},
      {heading:"Objective",text:"Review recorded event details, understand relevant metadata, examine login-related activity, and practise an evidence-led investigation workflow."},
      {heading:"What I practised",bullets:["Navigated Windows Event Viewer and the Security log.","Reviewed event records and their available properties.","Examined login-related activity and supporting event context.","Inspected executable metadata for svchost.exe, including its file description and digital-signature status.","Practised identifying evidence that needs further investigation rather than jumping to a conclusion."]},
      {heading:"Skills developed",bullets:["Navigating Windows event logs.","Reading event properties and relevant metadata.","Correlating observations with available evidence.","Documenting investigation steps and identifying follow-up questions."]},
      {heading:"Outcome",text:"Completed a guided Windows event investigation exercise. A polished incident report, exported event files, and screenshots have not yet been added to this portfolio."},
      {heading:"Real-world relevance",text:"Windows event review is a foundational SOC task used when triaging account activity, understanding system behaviour, and collecting context for potential incidents. An individual event alone is not sufficient to establish malicious intent."}
    ],
    evidence: [
      {title:"Investigation screenshots",description:"Add redacted Event Viewer screenshots and event properties.",type:"placeholder"},
      {title:"Investigation write-up",description:"Document the question, evidence, observations, and next steps.",type:"placeholder"},
      {title:"Sample event export",description:"Add a sanitised EVTX or text export if appropriate and safe.",type:"placeholder"},
      {title:"Investigation checklist",description:"Add the repeatable steps used to review an event.",type:"placeholder"}
    ],
    note:"For a strong SOC portfolio case study, record the investigation question, the relevant event IDs and timestamps, the fields examined, your findings, and the next action. Do not claim an event was malicious without supporting evidence."
  }
,

  "email-security": {
    number: "PRACTICAL EXERCISE",
    category: "EMAIL SECURITY / PHISHING ANALYSIS",
    title: "Email Security & Phishing Analysis",
    lead: "A guided learning exercise exploring sender authentication, email-header clues, and URL reputation checks. This is documented as training, not production incident response.",
    technologies: ["SPF", "DKIM", "DMARC", "VirusTotal", "URLhaus", "Email headers"],
    details: [
      {heading:"Objective",text:"Practise examining email authentication results, comparing sender domains, reviewing message-header fields, and checking suspicious URLs using public analysis services."},
      {heading:"What I practised",bullets:["Reviewed the purpose of SPF, DKIM, and DMARC and how DMARC evaluates authentication and domain alignment.","Examined email-header fields including From, Return-Path, and Received.","Used VirusTotal to review a training URL report and considered the limits of reputation results.","Looked up URLhaus as an additional URL-threat intelligence source.","Recorded suspicious indicators and practised separating observations from conclusions."]},
      {heading:"Observed training result",text:"The VirusTotal report shared during the exercise showed 0/93 detections at the time of the check and the tested URL returned HTTP 404. A zero-detection result does not prove a URL is safe, and a 404 response only describes the response observed during that check."},
      {heading:"Authentication exercise",text:"In the PEI-001 Step 6 scenario, SPF and DKIM passed but DMARC failed because neither authenticated domain aligned with the visible From domain. The key learning point was that authentication passing on its own does not guarantee DMARC alignment."},
      {heading:"Knowledge check",text:"The SPF/DKIM/DMARC quiz score was 1 out of 3. SPF was answered correctly; the DKIM and DMARC questions need revision. This is a learning checkpoint, not a certification result."},
      {heading:"Progress & next steps",text:"The practical exercise was estimated at about 50% complete at the end of this session. Remaining work includes completing the final PDF report and adding the supporting documentation to GitHub. No URLhaus verdict or additional scan result is claimed here."},
      {heading:"Skills practised",bullets:["Email authentication concepts and domain alignment.","Reading message headers and identifying useful fields.","Basic URL reputation research and threat-intelligence lookup.","Evidence-based reporting with appropriate limitations."]}
    ],
    evidence: [
      {title:"Practical notes",description:"Add the completed PEI-001 notes and final PDF when ready.",type:"placeholder"},
      {title:"Redacted header sample",description:"Add a sanitised training header showing From, Return-Path, and Received.",type:"placeholder"},
      {title:"URL analysis record",description:"Add the VirusTotal and URLhaus links or screenshots after reviewing for sensitive data.",type:"placeholder"},
      {title:"Final report",description:"Publish the completed exercise report after the remaining work is finished.",type:"placeholder"}
    ],
    note:"Training exercise only. Reputation scores, authentication results, and individual headers must be interpreted in context. Do not treat a clean scanner result as proof of safety or publish private message content, tokens, or personal data."
  },};

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
const projectModal = document.getElementById("projectModal");
const modalPanel = projectModal.querySelector(".modal-panel");
const modalContent = document.getElementById("modalContent");
let previouslyFocusedElement = null;

function closeMobileMenu() {
  mainNav.classList.remove("is-open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation");
}
menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("is-open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});
mainNav.querySelectorAll("a").forEach(link => link.addEventListener("click", closeMobileMenu));
document.getElementById("currentYear").textContent = String(new Date().getFullYear());

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"
  })[character]);
}
function renderDetail(detail) {
  const heading = `<h3>${escapeHTML(detail.heading)}</h3>`;
  if (detail.bullets) {
    return `<section class="detail-block">${heading}<ul>${detail.bullets.map(item => `<li>${escapeHTML(item)}</li>`).join("")}</ul></section>`;
  }
  return `<section class="detail-block">${heading}<p>${escapeHTML(detail.text)}</p></section>`;
}
function renderEvidence(item) {
  const title = escapeHTML(item.title);
  const description = escapeHTML(item.description);
  if (item.type === "link") {
    return `<div class="evidence-item"><strong>${title}</strong><small>${description}</small><a href="${escapeHTML(item.url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(item.label)}</a></div>`;
  }
  return `<div class="evidence-item is-placeholder"><strong>${title}</strong><small>${description}</small><small>STATUS: AWAITING ADDITION</small></div>`;
}
function openProject(projectKey, trigger) {
  const project = projects[projectKey];
  if (!project) return;
  previouslyFocusedElement = trigger || document.activeElement;
  const technologies = project.technologies.map(technology => `<span>${escapeHTML(technology)}</span>`).join("");
  modalContent.innerHTML = `
    <p class="modal-project-kicker">${escapeHTML(project.number)} / ${escapeHTML(project.category)}</p>
    <h2 id="modalTitle">${escapeHTML(project.title)}</h2>
    <p class="modal-lead">${escapeHTML(project.lead)}</p>
    <div class="modal-tech" aria-label="Technologies used">${technologies}</div>
    <div class="detail-grid">${project.details.map(renderDetail).join("")}</div>
    <section class="detail-evidence"><h3>Evidence &amp; project artefacts</h3><div class="evidence-grid">${project.evidence.map(renderEvidence).join("")}</div><p class="modal-footer-note">${escapeHTML(project.note)}</p></section>`;
  projectModal.classList.add("is-open");
  projectModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
  projectModal.querySelector(".modal-close").focus();
}
function closeProjectModal() {
  if (!projectModal.classList.contains("is-open")) return;
  projectModal.classList.remove("is-open");
  projectModal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
  if (previouslyFocusedElement && typeof previouslyFocusedElement.focus === "function") previouslyFocusedElement.focus();
}
document.querySelectorAll(".open-project").forEach(button => {
  button.addEventListener("click", () => openProject(button.dataset.project, button));
});
projectModal.querySelectorAll("[data-close-modal]").forEach(element => element.addEventListener("click", closeProjectModal));
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && projectModal.classList.contains("is-open")) closeProjectModal();
  if (event.key === "Tab" && projectModal.classList.contains("is-open")) {
    const focusable = Array.from(modalPanel.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'))
      .filter(element => element.getClientRects().length > 0);
    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }
});
