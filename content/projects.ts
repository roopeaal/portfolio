import type { Project } from "@/types/project";

export const projects: Project[] = [
  {
    slug: "keepitgreen",
    title: "KeepItGreen – Recycling Assistant for Finland",
    shortTitle: "KeepItGreen",
    category: "Mobile / Full-stack",
    summary:
      "Our team built a prototype for iOS, Android and the web that helps people sort packaging and find nearby collection points. I worked on image recognition, offline barcode lookup and the map.",
    overview: [
      "A 600 g tub of Valio Oivariini has one barcode but three parts to sort. The tub and lid go into plastic packaging collection, while the foil seal goes with metal. KeepItGreen shows each part separately and links to the source behind the advice.",
      "People can scan a barcode, search by name or take a photo. A photo can suggest that an object is a spoon without revealing what it is made of. The app asks the user to confirm the material before looking up sorting instructions in Finnish or English.",
    ],
    whatIDid: [
      "Integrated object suggestions into the iPhone camera view and built the Android recognition module in Kotlin.",
      "Changed the photo flow so users can confirm the first suggestion or choose an alternative before selecting the material.",
      "Checked 15 Finnish products against manufacturer sources. I added missing packaging parts for ten products and replaced overly broad descriptions for five.",
      "Wrote regression tests in both languages. One checks that the app tells people to leave an attached cap on a drink carton and gives separate instructions if the cap has come off.",
      "Added offline browsing to the waste guide and fixed a touch gesture so users could drag the map diagonally without scrolling the page.",
    ],
    technicalHighlights: [
      "The app checks bundled records and a local cache before requesting product data online. For an exact barcode match, verified manufacturer data takes priority over community entries from Open Food Facts.",
      "Android uses ML Kit to read text and barcodes and runs the SigLIP2 image model locally with ONNX Runtime. The iOS version uses Apple Vision and Core ML.",
      "On the web and in Expo Go, the app asks permission before sending a photo to a Python service. The app and the Fastify API share TypeScript rules that turn confirmed materials into sorting instructions.",
      "The map uses OpenStreetMap data to show nearby collection points and the materials listed for each one. The phone calculates distances locally.",
    ],
    objective:
      "Help people in Finland sort each part of a package and find a nearby collection point, even when product information is incomplete.",
    technicalScope:
      "Bilingual mobile and web interfaces, on-device image recognition, offline product lookup, shared sorting rules and location search.",
    environment:
      "React Native and Expo on iOS, Android and web, with native Swift and Kotlin modules, a Fastify REST API and a Python image service.",
    implementation:
      "I integrated native recognition, added source links to product records, tested packaging rules in both languages and improved the offline guide and map controls.",
    validation:
      "Repeated the same 52 barcode lookups in fresh Finnish and English Chrome sessions with external requests blocked. Checked each packaging part against its documented sorting instructions.",
    result:
      "I entered the same 52 barcodes in Chrome with external requests blocked. Before the fix, 37 products matched every expected sorting instruction. After the fix, all 52 matched in both Finnish and English. All 78 checks on individual packaging parts passed in each language, up from 55.",
    learned:
      "I learned to test each part of a package separately. A correct product name can hide missing or inaccurate guidance for a lid, seal or sleeve.",
    skillsDemonstrated: [
      "Cross-platform mobile development",
      "Native module integration",
      "On-device image recognition",
      "Offline data handling",
      "Source verification",
      "Bilingual regression testing",
      "Touch and map interaction",
    ],
    stack: [
      "React Native", "Expo", "TypeScript", "Swift", "Kotlin", "Node.js", "Fastify", "Python",
      "Apple Vision", "Core ML", "ML Kit", "SigLIP2", "ONNX Runtime", "OpenStreetMap", "Vitest",
    ],
    evidence: [
      "https://github.com/roopeaal/KierratysAppi",
      "Android code: https://github.com/roopeaal/KierratysAppi/blob/20605306f0b12bc4529d3426c830b8eb18643383/mobile/app/modules/local-vision/android/src/main/java/fi/roopeaaltonen/localvision/android-vision-engine.kt",
      "Barcode tests: https://github.com/roopeaal/KierratysAppi/blob/20605306f0b12bc4529d3426c830b8eb18643383/mobile/app/src/features/scan/__tests__/producer-packaging.test.ts",
      "Test results: https://github.com/roopeaal/KierratysAppi/blob/20605306f0b12bc4529d3426c830b8eb18643383/docs/project/CURRENT_STATE.md#L3-L9",
      "The team’s validation run passed 2,316 automated tests on 29 November 2026. The separate offline test on 2 December covered 52 selected products. Camera accuracy in everyday use remains unmeasured.",
    ],
    cardAccent: "phone",
  },
  {
    slug: "multi-platform-iot-security-lab",
    title: "Multi-Platform IoT Security Lab Comparison",
    shortTitle: "IoT Security Lab Comparison",
    category: "IoT / Network Security",
    summary:
      "Our team of three tested how well four virtual lab platforms could isolate an IoT device and record network traffic. In the Containerlab setup, we ran the network in Docker containers on Linux.",
    overview: [
      "We ran the same scenario in Cisco Modeling Labs Free, Containerlab, GNS3 and EVE-NG Community. Each lab started with connectivity checks and progressed to service access and intrusion detection where supported.",
    ],
    whatIDid: [
      "Configured IP addresses and used ping to troubleshoot connectivity between the test host and the IoT device.",
      "Checked HTTP access from the test host and tested firewall rules that allowed ICMP while blocking SSH.",
      "Compared packet captures with iptables logs and Suricata fast.log alerts where the platform supported them.",
      "Documented each topology and linked the findings to screenshots and console output.",
    ],
    technicalHighlights: [
      "We defined the Containerlab nodes and links in a YAML file so we could recreate the same Docker network for each test.",
      "CML Free and Containerlab supported the full sequence from HTTP access and segmentation tests to Suricata IDS alerts.",
      "EVE-NG provided the most realistic Linux hosts. I used tcpdump to inspect HTTP traffic and iptables to log SSH attempts.",
      "GNS3’s lightweight VPCS endpoints worked for device discovery, reachability and isolation tests but limited service and IDS testing.",
    ],
    objective:
      "Compare four virtual lab platforms through one repeatable IoT security workflow and identify where each platform is strongest in practical lab use.",
    technicalScope:
      "Network simulation, IoT security lab design, service exposure testing, firewall segmentation, IDS alert validation, traffic capture and platform comparison.",
    environment:
      "Cisco Modeling Labs Free, Containerlab, Docker, GNS3, EVE-NG Community, Linux nodes, VPCS endpoints, Suricata, iptables, tcpdump and HTTP service testing.",
    implementation:
      "The same test chain was built across the platforms: connectivity, HTTP exposure, segmentation, blocked SSH testing and logging or detection where supported.",
    validation:
      "Validated results with ping tests, HTTP access checks, blocked SSH attempts, Suricata alerts, iptables logs, tcpdump output, screenshots and final comparison notes.",
    result:
      "Containerlab made our tests easiest to repeat because we could rebuild the network from a YAML file. Our report paired the test evidence with a platform recommendation for each learning goal.",
    learned:
      "I learned to check firewall behaviour against packet captures and logs, and to separate platform limits from network faults.",
    skillsDemonstrated: [
      "Network simulation",
      "IoT security lab design",
      "Linux host testing",
      "Firewall segmentation",
      "IDS alert validation",
      "Traffic capture and logging",
      "Technical comparison",
      "Evidence-based documentation",
    ],
    stack: [
      "Cisco Modeling Labs Free",
      "Containerlab",
      "Docker",
      "GNS3",
      "EVE-NG Community",
      "Linux nodes",
      "VPCS endpoints",
      "Suricata",
      "iptables",
      "tcpdump",
      "HTTP service testing",
      "YAML topology definition",
    ],
    recruiterKeywords: ["Network simulation", "IoT security", "Linux", "Firewall segmentation", "Suricata", "Containerlab", "Docker", "EVE-NG", "GNS3"],
    evidence: [],
    cardAccent: "switch",
  },
  {
    slug: "azure-speech-evaluation",
    title: "Evaluating Azure Speech for Finnish narration",
    shortTitle: "Azure Speech evaluation",
    category: "Cloud services / Technical assessment",
    summary:
      "I evaluated Azure Speech for an audio project that needed two Finnish voices. I found three candidate voices and ruled out the free tier after checking the rights to publish the audio commercially.",
    overview: [
      "I compared cloud services and local speech engines for a Finnish audio project with no budget for voice generation. This review covers the Azure option. I worked from the documentation without deploying the service or uploading any scripts.",
    ],
    whatIDid: [
      "Checked whether the standard Finnish voices Harri, Selma and Noora could cover both speaking roles.",
      "Checked the REST API’s audio formats and traced where the script and the generated recording would be processed.",
      "Compared the free tier with the project’s requirement for commercial publication rights.",
    ],
    technicalHighlights: [
      "The fi-FI voice catalogue offered several candidates. The REST API supports 48 kHz audio, including mono PCM in a WAV container.",
      "Real-time synthesis would send the script to Azure. Microsoft documents that the service does not retain the input text or output audio for this mode.",
    ],
    objective: "Decide whether Azure Speech met the project’s technical and publishing requirements.",
    technicalScope: "Finnish voices, audio output, data handling and usage rights.",
    environment: "Azure Speech service documentation and Microsoft Product Terms.",
    implementation: "Compared the documented features of the F0 and paid tiers against the project criteria.",
    validation: "Checked the voice catalogue, REST API reference, data handling documentation and product terms.",
    result:
      "The voices and audio formats met the technical requirements on paper. The terms I reviewed granted commercial use of prebuilt voice output to paid-tier customers, so I excluded the free tier before any listening tests.",
    learned: "The review showed why output rights matter as early as the choice of voice and audio format.",
    skillsDemonstrated: ["Cloud service evaluation", "API documentation", "Data flow analysis", "Requirements analysis"],
    stack: ["Azure Speech", "Text to speech", "REST API", "Finnish (fi-FI)"],
    evidence: [
      "Finnish voices: https://learn.microsoft.com/en-us/azure/ai-services/speech-service/language-support",
      "REST API: https://learn.microsoft.com/en-us/azure/ai-services/speech-service/rest-text-to-speech",
      "Data handling: https://learn.microsoft.com/en-us/azure/foundry/responsible-ai/speech-service/text-to-speech/data-privacy-security",
      "Microsoft Product Terms: https://www.microsoft.com/licensing/terms/productoffering/MicrosoftAzureServices/OL",
    ],
    cardAccent: "pc",
  },
  {
    slug: "portfolio-site",
    title: "Interactive Network Topology Portfolio Website",
    shortTitle: "Network Topology Portfolio",
    category: "Frontend / Portfolio",
    summary:
      "I built this Next.js portfolio as a network diagram. Each device opens a window, and each project has a link you can share.",
    overview: [
      "I wanted my applications for trainee and junior ICT roles to reflect my interest in networking. I took inspiration from Cisco Packet Tracer and mapped About, Projects, LinkedIn and Contact to four devices.",
    ],
    whatIDid: [
      "Built reusable React windows with keyboard controls and focus management.",
      "Used Framer Motion to animate the devices and window transitions.",
      "Kept profile and project data in separate TypeScript files so I can update the content independently of the layout.",
      "Configured the base path and static export for GitHub Pages and automated deployment with GitHub Actions.",
    ],
    technicalHighlights: [
      "URL search parameters track the open window, profile section and selected project, so a direct link restores the same view.",
      "The tech stack uses a fixed time step for collisions and shared Three.js sphere geometry for lighting. Each skill also works as a keyboard button without WebGL.",
      "The /about, /projects and /contact routes open the matching windows on the homepage.",
      "I checked deep links and redirects in the static build and refined the layout on desktop and mobile.",
    ],
    objective:
      "Build a distinctive personal portfolio that works as both a visual frontend showcase and a maintainable technical website for job applications.",
    technicalScope:
      "Interactive topology UI, reusable popup windows, URL-synced state, static export, GitHub Pages deployment and structured TypeScript content data.",
    environment: "Next.js App Router, React, TypeScript, Tailwind CSS, Framer Motion, GitHub Pages and GitHub Actions.",
    implementation:
      "The homepage was implemented as a network topology where each device opens a focused content window. Project and profile data were separated from UI components to keep the site easier to maintain.",
    validation:
      "Validated through local builds, static export checks, URL deep-link tests, redirect route tests and repeated visual iteration across desktop and mobile layouts.",
    result:
      "The site runs at roopeaaltonen.fi as a static Next.js App Router export. On each push to main, GitHub Actions runs lint and type checks, builds the site and publishes it to GitHub Pages.",
    learned:
      "I learned how to keep browser navigation, keyboard focus and animated windows in sync on a static site.",
    skillsDemonstrated: [
      "Frontend development",
      "React component structure",
      "Next.js App Router",
      "TypeScript",
      "UI state management",
      "Static site deployment",
      "GitHub Actions workflow setup",
      "Technical design and visual iteration",
    ],
    stack: ["Next.js 16 App Router", "React 19", "TypeScript", "Tailwind CSS v4", "Framer Motion", "Three.js", "GitHub Pages", "GitHub Actions", "Node.js 20.9+", "ESLint"],
    recruiterKeywords: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion", "GitHub Pages", "UI state management", "GitHub Actions"],
    evidence: ["Source: https://github.com/roopeaal/portfolio"],
    cardAccent: "switch",
  },
  {
    slug: "aircraft-game-python-react",
    title: "Christopher Columbus Country Guessing Game",
    shortTitle: "Country Guessing Web Game",
    category: "Full-stack Web App / Game",
    summary:
      "I built a Flask game where players type a country name or pick one on a world map. Each wrong guess gives the distance and compass direction to the target.",
    overview: [
      "Kristoffer Kolumbuksen jäljillä started as a course project about guessing airports. I kept the airport data for an optional clue that reveals the target country’s largest airport.",
    ],
    whatIDid: [
      "Built Flask routes and Jinja2 templates for the start screen, game and leaderboard.",
      "Used country centre coordinates, geopy and Python’s math module to calculate hints.",
      "Built a themed Leaflet map with clickable GeoJSON countries, tracked previous guesses and cached the map state.",
      "Tested map clicks, hints and scoring by playing through rounds and checking the database.",
    ],
    technicalHighlights: [
      "MySQL tables store countries, airports and scores. SQL queries select countries with large airports and retrieve the largest one for the clue.",
      "Cookies track the current round, previous guesses and hints used.",
      "The Python 3.11 app runs on Render with Gunicorn and connects to Aiven MySQL over SSL using environment variables.",
    ],
    objective:
      "Turn a database-driven course idea into a playable browser game with scoring, hints, map interaction and deployment-ready backend structure.",
    technicalScope:
      "Flask routing, MySQL data handling, geospatial distance and direction calculations, Leaflet map interaction, cookies, scoring and leaderboard logic.",
    environment: "Python 3.11, Flask, MySQL, Aiven MySQL, Render, Gunicorn, Jinja2, JavaScript, Leaflet, GeoJSON, geopy, HTML and CSS.",
    implementation:
      "The application uses Flask routes, Jinja templates, SQL queries, cookie-based state and Leaflet map selection to combine backend game logic with an interactive browser UI.",
    validation:
      "Validated through manual playtesting, database checks, map-click tests, scoring checks, hint behavior tests and deployment configuration review.",
    result:
      "The deployed game tracks points and displays the top 10 scores. Project notes and database screenshots trace the changes from the first airport game to the interactive map.",
    learned:
      "I learned to connect SQL queries and geospatial calculations to a map while keeping each player’s round separate from the shared leaderboard.",
    skillsDemonstrated: [
      "Full-stack web development",
      "Flask backend development",
      "MySQL database design",
      "SQL queries and data handling",
      "Geospatial calculations",
      "JavaScript map interaction",
      "Deployment configuration",
      "UI iteration and documentation",
    ],
    stack: ["Python 3.11", "Flask", "Gunicorn", "MySQL", "Aiven MySQL", "Render", "Jinja2", "JavaScript", "Leaflet", "GeoJSON", "geopy", "HTML / CSS"],
    recruiterKeywords: ["Flask", "Python", "MySQL", "SQL", "Leaflet", "Geospatial logic", "Full-stack web app", "Render deployment"],
    evidence: [
      "https://github.com/roopeaal/Maanarvauspeli",
      "Live demo: https://maanarvauspeli-loader.onrender.com/",
      "Render free tier note: the first load may take around 30-90 seconds because of cold start.",
    ],
    cardAccent: "switch",
  },
  {
    slug: "heart-rate-monitor",
    title: "PulseMaster – Embedded Heart Rate and HRV Monitor",
    shortTitle: "Embedded HRV Monitor",
    category: "Embedded Systems / Health Data",
    summary:
      "I led the programming for PulseMaster, a team prototype that calculates heart rate and heart rate variability (HRV) on a Raspberry Pi Pico W.",
    overview: [
      "For our first-year hardware project, we paired a CrowTail Pulse Sensor v2.0 with a Pico W. Users turn a rotary encoder to select a measurement mode and read the results on an OLED screen.",
    ],
    whatIDid: [
      "Wrote 352 of the project’s 405 lines of MicroPython, including signal processing and menu controls.",
      "Sampled the optical pulse signal through the ADC and implemented both measurement modes.",
      "Compared the readings with reference measurements and averages to assess accuracy.",
      "Ran the final demonstration and helped document the implementation, functions and tests.",
    ],
    technicalHighlights: [
      "The sensor uses photoplethysmography (PPG). The display updates the heart rate every five seconds.",
      "A 30-second HRV mode calculates the mean pulse-to-pulse interval (PPI), mean heart rate, SDNN and RMSSD on the device.",
      "The firmware also includes basic WLAN and MQTT connection functions.",
    ],
    objective:
      "Build an embedded heart-rate monitoring prototype that reads real sensor data, calculates HRV metrics and presents results through a small device interface.",
    technicalScope:
      "MicroPython firmware, ADC signal sampling, PPG pulse sensing, HRV calculation, OLED output, rotary encoder interaction and basic WLAN/MQTT support.",
    environment: "Raspberry Pi Pico W, CrowTail Pulse Sensor v2.0, OLED display, rotary encoder, MicroPython and Thonny IDE.",
    implementation:
      "I implemented most of the device logic, including ADC reading, measurement modes, HR/HRV calculations, menu navigation and OLED result rendering.",
    validation:
      "Tested readings against more reliable reference values and documented measurement limitations related to signal quality and body location.",
    result:
      "Both modes worked, though the basic signal processing gave only moderate accuracy. Readings varied with sensor placement and became less reliable where the pulse signal was weak. Our report identified filtering and peak detection as priorities for improvement.",
    learned:
      "I learned how sensor placement affects signal quality and how to check the limits of an embedded measurement system against reference readings.",
    skillsDemonstrated: [
      "Embedded systems programming",
      "MicroPython development",
      "Sensor integration",
      "ADC signal sampling",
      "Basic signal processing",
      "Hardware user interface design",
      "Testing and verification",
      "Technical documentation",
    ],
    stack: ["Raspberry Pi Pico W", "CrowTail Pulse Sensor v2.0", "OLED display", "Rotary encoder", "MicroPython", "Thonny IDE", "ADC signal reading", "WLAN / MQTT functions"],
    recruiterKeywords: ["Embedded systems", "Raspberry Pi Pico W", "MicroPython", "Sensor integration", "IoT prototype", "Signal processing", "Hardware interface", "Technical documentation"],
    evidence: ["https://github.com/roopeaal/pulsemaster-hrv-monitor"],
    cardAccent: "switch",
  },
  {
    slug: "pill-dispenser-pico",
    title: "Raspberry Pi Pico Pill Dispenser Controller",
    shortTitle: "Pico Pill Dispenser",
    category: "Embedded Systems / IoT Device Control",
    summary:
      "I wrote C firmware for a Raspberry Pi Pico pill dispenser prototype and tested how the controller recovered after a reset mid-turn.",
    overview: [
      "For my second-year Embedded Systems Programming course, I built a controller for an eight-position wheel. It calibrates the wheel, waits for the start signal and advances one compartment every 30 seconds.",
    ],
    whatIDid: [
      "Used the Pico SDK to drive a four-wire stepper motor in half steps.",
      "Measured a full revolution and the width of the reference opening with an opto fork sensor to centre the wheel.",
      "Used a short GPIO interrupt handler to detect drops from a piezo sensor.",
      "Configured the LoRa-E5 module with UART AT commands to report startup, calibration, dispensing, missed drops and an empty wheel.",
    ],
    technicalHighlights: [
      "The controller writes the mode, pill count, steps per revolution and movement flag to AT24C256 EEPROM over I2C. A checksum validates the saved data.",
      "On restart, the controller can tell whether it was waiting for calibration, ready to start or running.",
      "The firmware sets turn_in_progress before the motor starts and clears it only when the turn ends.",
      "Motor control continues even if the device cannot join the LoRaWAN network.",
    ],
    objective:
      "Build a dependable embedded controller for an eight-position dispenser wheel that can calibrate itself, dispense on schedule and recover correctly after a reset during motor movement.",
    technicalScope:
      "C firmware, Raspberry Pi Pico SDK, stepper motor half-step control, opto fork reference detection, GPIO interrupt handling, piezo drop sensing, I2C EEPROM state persistence and LoRa-E5 UART communication.",
    environment:
      "Raspberry Pi Pico, second-year embedded systems board, Pico C/C++ SDK, CMake, CLion, OpenOCD debug probe, AT24C256 EEPROM, LoRa-E5 module, stepper motor, opto fork sensor and piezo sensor.",
    implementation:
      "The firmware uses a saved state machine and hardware-specific helper functions for EEPROM, GPIO, stepper movement, calibration and LoRa messaging. Before each dispense movement, the program saves that a motor turn is in progress so the next boot can recover safely if power is lost.",
    validation:
      "Validated through build and flash checks, serial monitor output, calibration tests, 30-second dispensing cadence checks, piezo detected and no-pill paths, EEPROM restore checks and reset-during-turn recovery testing.",
    result:
      "In reset tests, the controller returned to the optical reference before completing the interrupted turn. It also detected missing drops and sent status messages. I documented the design, tests and practical limits in a 13-page report.",
    learned:
      "I learned to account for mechanical tolerances during calibration and to test recovery at the point where a power loss could leave the wheel between positions.",
    skillsDemonstrated: [
      "Embedded C development",
      "Raspberry Pi Pico SDK",
      "Stepper motor control",
      "Sensor-based calibration",
      "GPIO interrupt handling",
      "I2C EEPROM persistence",
      "UART AT command communication",
      "Recovery-state design",
      "Technical documentation",
    ],
    stack: ["Raspberry Pi Pico", "C", "Pico SDK", "CMake", "CLion", "OpenOCD", "AT24C256 EEPROM", "LoRa-E5", "Stepper motor", "Opto fork sensor", "Piezo sensor"],
    recruiterKeywords: ["Embedded systems", "Raspberry Pi Pico", "C", "Pico SDK", "Stepper motor", "EEPROM", "LoRaWAN", "GPIO interrupts", "IoT device control"],
    evidence: [
      "https://github.com/roopeaal/pill-dispenser-project",
      "Project report completed: Pill Dispenser Project, Metropolia Embedded Systems Programming (May 2026).",
      "Recovery behavior tested by restarting during motor movement and restoring from EEPROM state.",
    ],
    cardAccent: "switch",
  },
  {
    slug: "metropolia-login-ui",
    title: "Safe Phishing Simulation for Metropolia CAS / OMA Login",
    shortTitle: "Safe CAS Login Phishing Simulation",
    category: "Security Testing / Awareness",
    summary:
      "I built and tested a controlled phishing simulation that demonstrated how users can trust a realistic login page based on appearance and a familiar chat context, while keeping the exercise safe by masking usernames and never storing passwords.",
    overview: [
      "This project was a practical social engineering and web security exercise focused on Metropolia’s CAS / OMA login flow. I created a realistic CAS-style login clone on an external Render domain to test how convincing a fake login page can be when shared through a normal student communication channel.",
      "The goal was not to steal credentials, but to demonstrate the real-world risk of phishing in a controlled and documented way. The page included safe demo logic: passwords were never read or stored, usernames were masked in the browser, and users were shown a clear warning overlay explaining that the page was a Practical Hacking course test page.",
      "For an employer, the project shows practical security thinking, careful risk control, web implementation skills, evidence-based testing and the ability to document findings in a structured security report.",
    ],
    whatIDid: [
      "Implemented a CAS-style login clone with Metropolia-style visual elements, username/password fields and a realistic login layout.",
      "Deployed the training page to Render over HTTPS.",
      "Added client-side JavaScript to mask usernames before display and count total login button clicks.",
      "Shared the link in a closed student WhatsApp group with a realistic context to test user interaction.",
      "Validated the results using screenshots of the fake login page, warning overlay, click counter and masked usernames.",
      "Documented the finding with impact analysis, exploitability, recommendations and retest criteria.",
    ],
    technicalHighlights: [
      "Web-based phishing simulation hosted on Render using HTTPS.",
      "Client-side safety controls: no password collection, username masking and warning overlay.",
      "Evidence collection through screenshots, click count and masked username output.",
      "Security reporting structure including CVSS v4.0 scoring, impact, exploitability and remediation.",
      "Practical focus on identity security, user behaviour, domain verification and phishing-resistant authentication.",
    ],
    objective:
      "Demonstrate realistic phishing risk in a controlled course setting while preventing credential exposure and documenting the security finding responsibly.",
    technicalScope:
      "CAS-style login simulation, Render deployment, HTTPS, client-side username masking, click counting, warning overlay, evidence collection and security reporting.",
    environment: "Render, HTTPS / TCP 443, Chrome, WhatsApp Web, client-side JavaScript, HTML login form and Metropolia CAS / OMA login flow as the target model.",
    implementation:
      "The page imitated the familiar login flow visually but used safe client-side logic: passwords were never read or stored, usernames were masked before display, and interaction led to a clear warning overlay.",
    validation:
      "Validated with screenshots of the fake login page, warning overlay, click counter and masked username output to prove user interaction without exposing real credentials.",
    result:
      "The simulation showed that several students clicked the shared link and interacted with the fake login form. The result overlay displayed the total number of login button clicks and masked usernames, proving interaction without exposing real credentials. The report also showed why the same technique would be high risk in a real attack: a malicious clone could capture CAS / OMA credentials and lead to account takeover across services such as email, Moodle, OMA and Pakki. The final documentation included concrete mitigation recommendations, including awareness training, password manager use, domain checking and longer-term phishing-resistant authentication such as FIDO2/WebAuthn.",
    learned:
      "Stronger practical understanding of social engineering risk, safe security testing boundaries, identity-security reporting and how familiar UI can affect user trust.",
    skillsDemonstrated: [
      "Practical web security testing",
      "Social engineering risk analysis",
      "Secure demo design",
      "JavaScript-based client-side logic",
      "Evidence-based documentation",
      "Security reporting",
      "User awareness testing",
      "Identity and authentication risk understanding",
    ],
    stack: ["Render", "HTTPS / TCP 443", "Chrome", "WhatsApp Web", "Client-side JavaScript", "HTML / web login form", "CVSS v4.0", "Metropolia CAS / OMA login flow as the phishing target model"],
    recruiterKeywords: ["Security testing", "Phishing simulation", "Web security", "JavaScript", "Identity security", "CAS login", "Documentation", "Risk analysis"],
    employerPoints: [
      "Built a realistic security test that demonstrated actual user behaviour without collecting or storing real credentials.",
      "Combined practical web implementation, security thinking and controlled evidence collection.",
      "Produced a structured finding report with impact, exploitability, mitigation recommendations and retest criteria.",
    ],
    evidence: [],
    cardAccent: "switch",
  },
];
