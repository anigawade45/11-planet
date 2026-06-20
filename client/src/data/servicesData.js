export const servicesData = [
  // =========================================================================
  // SOFTWARE SERVICES
  // =========================================================================
  {
    id: "web-development",
    title: "Web Development",
    category: "software",
    path: "/services/software/web-development",
    tagline: "Build High-Performance, Interactive, and Scalable Web Applications",
    overview: "We design and develop custom web applications optimized for speed, scalability, and security. Utilizing modern frontend and backend architectures, we build responsive, engaging digital products that drive engagement and business growth.",
    features: [
      { title: "Custom Single Page Apps (SPAs)", description: "Highly responsive user interfaces using React, Vue, or Next.js." },
      { title: "Server-Side Rendering (SSR)", description: "Enhanced SEO, faster initial page loads, and optimized performance." },
      { title: "Robust REST & GraphQL APIs", description: "Secure, reliable, and well-documented API architectures." },
      { title: "E-Commerce Solutions", description: "Seamless shopping carts, secure checkout gateways, and inventory management." },
      { title: "Responsive Layouts", description: "Fluid designs tailored to desktops, tablets, and smartphones." },
      { title: "Content Management Systems (CMS)", description: "Easy-to-use admin portals built on headless architectures." }
    ],
    technologies: ["React", "Next.js", "Node.js", "Express", "MongoDB", "PostgreSQL", "TailwindCSS", "TypeScript"],
    benefits: [
      { title: "Unmatched Loading Speeds", description: "Optimized bundle sizes, lazy loading, and asset minification." },
      { title: "Search Engine Optimization", description: "Structured metadata, schema markups, and clean HTML5 elements." },
      { title: "High Security", description: "Implements JWT, CSRF protection, and secure SSL/HTTPS configurations." },
      { title: "Scalable Infrastructure", description: "Prepared for horizontal scaling and cloud deployment." }
    ],
    process: [
      { step: "01", title: "Discovery & Requirements", description: "Understanding business goals, target audience, and feature maps." },
      { step: "02", title: "Architecture & Design", description: "Drafting wireframes, UI design mockups, and database schemas." },
      { step: "03", title: "Agile Development", description: "Writing clean, unit-tested code in iterative sprints." },
      { step: "04", title: "Deployment & Support", description: "Launching to hosting provider with continuous CI/CD monitoring." }
    ],
    faq: [
      { question: "How long does a typical web project take?", answer: "Usually between 4 to 12 weeks, depending on complexity, features, and integrations." },
      { question: "Do you offer post-launch maintenance?", answer: "Yes, we provide standard support packages covering performance monitoring, security updates, and feature additions." },
      { question: "Will the website be mobile-friendly?", answer: "Absolutely. Every web application we build is designed mobile-first and works flawlessly on all modern screen sizes." }
    ],
    pricing: "Custom quote based on scope. Standard packages start from ₹1,500."
  },
  {
    id: "app-development",
    title: "App Development",
    category: "software",
    path: "/services/software/app-development",
    tagline: "Native and Cross-Platform Mobile Applications Designed for Impact",
    overview: "Transform your ideas into high-performance mobile apps. We deliver beautiful iOS and Android apps using React Native and Flutter, ensuring native-like experiences with a single, highly-optimized codebase.",
    features: [
      { title: "Cross-Platform Development", description: "Deploy to both iOS and Android simultaneously using React Native or Flutter." },
      { title: "Native Feature Integrations", description: "Access camera, GPS, Bluetooth, notifications, and local storage." },
      { title: "Offline-First Support", description: "Sync data locally and push updates to the cloud once connected." },
      { title: "Push Notifications", description: "Maximize engagement with automated, targeted Firebase alerts." },
      { title: "Secure Authentication", description: "Biometric login (FaceID/TouchID), OAuth, and secure social sign-ins." },
      { title: "In-App Purchases", description: "Monetize your app with Apple Pay, Google Pay, and Stripe integrations." }
    ],
    technologies: ["React Native", "Flutter", "Swift", "Kotlin", "Firebase", "Redux", "Node.js", "SQLite"],
    benefits: [
      { title: "Cost-Effective Development", description: "Write once, run on both major mobile platforms to cut dev time in half." },
      { title: "Fluid User Experience", description: "Smooth 60fps animations and highly responsive gesture controls." },
      { title: "App Store Compliance", description: "We handle the entire submission process for Apple App Store and Google Play." },
      { title: "Continuous Integration", description: "Automated test suites and beta distribution via TestFlight and App Center." }
    ],
    process: [
      { step: "01", title: "Concept Refinement", description: "Creating interactive wireframes and outlining platform-specific features." },
      { step: "02", title: "UI/UX Prototyping", description: "Designing beautiful, platform-native look and feel in Figma." },
      { step: "03", title: "Core App Coding", description: "Integrating backend APIs, caching, and background services." },
      { step: "04", title: "App Store Publishing", description: "Compiling production builds, signing certificates, and launching." }
    ],
    faq: [
      { question: "Should I build in React Native or Native iOS/Android?", answer: "For 95% of businesses, React Native or Flutter is the best choice as it saves time and money while performing optimally. Native development is recommended for low-level system integrations." },
      { question: "How do updates work after publishing?", answer: "For minor updates, we use OTA (Over-The-Air) deployment to update users instantly. Major updates require a new App Store build submission." }
    ],
    pricing: "Cross-platform MVPs start at ₹3,500. Detailed custom pricing provided after scoping."
  },
  {
    id: "ui-ux-design",
    title: "UI/UX Design",
    category: "software",
    path: "/services/software/ui-ux-design",
    tagline: "User-Centered Digital Experiences That Drive Engagement",
    overview: "We align user expectations with business objectives to create highly intuitive, visually stunning interfaces. Through rigorous user research, wireframing, and interactive prototyping, we shape memorable digital journeys.",
    features: [
      { title: "User Research & Personas", description: "In-depth research to identify customer struggles, needs, and behaviors." },
      { title: "Wireframing & Flowcharts", description: "Low-fidelity blueprints detailing structural page hierarchy and user journeys." },
      { title: "High-Fidelity UI Design", description: "Polished visual assets, customized grids, and unique micro-interactions." },
      { title: "Interactive Mockups", description: "Clickable prototypes simulating final product experiences for feedback." },
      { title: "Design Systems", description: "Scalable component libraries, styles, and typography tokens." },
      { title: "Usability Testing", description: "Observing real users interacting with designs to iterate and improve." }
    ],
    technologies: ["Figma", "Adobe XD", "Sketch", "Illustrator", "After Effects", "Miro"],
    benefits: [
      { title: "Higher Conversion Rates", description: "Incorporate intuitive checkout funnels and clear call-to-actions." },
      { title: "Reduced Development Cost", description: "Catch design flaws early in high-fidelity mockups before coding begins." },
      { title: "User Satisfaction", description: "Delightful animations and accessible layouts for high retention." },
      { title: "Consistent Branding", description: "A unified system of colors, patterns, and icons across all touchpoints." }
    ],
    process: [
      { step: "01", title: "Research & Empathy", description: "Competitive analysis, interviews, and listing persona pain points." },
      { step: "02", title: "Information Architecture", description: "Mapping application structures and site navigation plans." },
      { step: "03", title: "Visual Design & Systems", description: "Styling layout elements, components, and responsive viewport states." },
      { step: "04", title: "Testing & Hand-off", description: "Exporting inspectable assets, redlines, and layout variables for developers." }
    ],
    faq: [
      { question: "What deliverables will I receive?", answer: "You will receive full access to Figma files, interactive prototypes, customized assets (SVGs/PNGs), and a comprehensive design system guidelines document." },
      { question: "Do you write HTML/CSS code as well?", answer: "This service focuses purely on design, layout, and UX strategy. However, we work closely with developers to ensure seamless execution." }
    ],
    pricing: "Figma design packages range from ₹800 to ₹4,000 depending on screen counts and interactions."
  },
  {
    id: "deep-learning",
    title: "Deep Learning",
    category: "software",
    path: "/services/software/deep-learning",
    tagline: "Neural Networks, Computer Vision, and Complex Pattern Recognition",
    overview: "Deploy deep neural network architectures to process high-dimensional datasets. We build custom convolutional networks (CNNs), recurrent models (RNNs), and transformers to handle image recognition, language processing, and sequence forecasting.",
    features: [
      { title: "Custom Neural Architectures", description: "Designing multi-layered DNNs, CNNs, and Transformers tailored to specific data inputs." },
      { title: "Image & Object Recognition", description: "Detecting visual elements, segmentation overlays, and structural facial features in real time." },
      { title: "Transfer Learning", description: "Adapting pre-trained models (like ResNet, BERT) to save compute costs and training hours." },
      { title: "Hyperparameter Optimization", description: "Automated sweeps tuning learning rates, weight decays, and batch sizes." },
      { title: "Model Compression", description: "Quantization and pruning techniques allowing weights to run quickly on edge devices." },
      { title: "Generative Networks (GANs)", description: "Generating synthetic image data, textures, and style translations." }
    ],
    technologies: ["Python", "PyTorch", "TensorFlow", "CUDA", "OpenCV", "Keras", "NumPy", "TensorRT"],
    benefits: [
      { title: "Unlock Unstructured Data", description: "Turn raw videos, audio, and documents into clean actionable metrics." },
      { title: "Autonomous Decision Loops", description: "Systems that classify assets and trigger actions without human intervention." },
      { title: "High Placement Accuracy", description: "Exceeds standard statistical models in complex speech and visual tasks." },
      { title: "Edge Compatibility", description: "Quantized weights run smoothly on Raspberry Pi and mobile chips." }
    ],
    process: [
      { step: "01", title: "Dataset Structuring", description: "Gathering, labeling, and normalizing high-dimensional training directories." },
      { step: "02", title: "Architecture Design", description: "Selecting hidden layer sizes, activation functions, and layer nodes." },
      { step: "03", title: "Model Training", description: "Running epochs, evaluating loss curves, and optimizing hyper-parameters." },
      { step: "04", title: "API Compilation", description: "Packaging models into micro-services ready for live prediction pipelines." }
    ],
    faq: [
      { question: "What is the difference between Deep Learning and standard ML?", answer: "Deep learning uses multi-layered neural networks to automatically learn features from raw inputs (like images or audio) without manual feature engineering." },
      { question: "What hardware is required for training?", answer: "Training deep models requires high-end CUDA-enabled GPUs. However, once trained, the model can often run on standard servers or edge devices." }
    ],
    pricing: "Custom model designs start from ₹3,500. Dataset prep is quoted separately."
  },
  {
    id: "ai-application",
    title: "AI Application",
    category: "software",
    path: "/services/software/ai-application",
    tagline: "Integrate Generative AI, Chatbots, and Custom Agentic Workflows",
    overview: "Embed intelligence into your software. We build production-ready AI applications, integrating large language models (LLMs), retrieval-augmented generation (RAG) filesystems, and autonomous agents that automate complex customer support, document analysis, and content generation workflows.",
    features: [
      { title: "LLM Orchestration", description: "Chaining prompts, memory states, and API tools using frameworks like LangChain." },
      { title: "Retrieval-Augmented Generation (RAG)", description: "Connecting LLMs to private corporate document stores for hallucination-free answers." },
      { title: "AI Agent Workflows", description: "Autonomous agents capable of calling external APIs, drafting emails, and updating databases." },
      { title: "Semantic Search & Vector DBs", description: "Storing and searching multi-dimensional vectors using Pinecone, Milvus, or pgvector." },
      { title: "Multimodal Processing", description: "Interpreting combination inputs (text + images) to extract structured values." },
      { title: "Guardrails & Safety Filters", description: "Blocking toxic outputs, prompt injections, and preserving user PII privacy." }
    ],
    technologies: ["Python", "LangChain", "OpenAI API", "LlamaIndex", "Pinecone", "FastAPI", "React", "Node.js"],
    benefits: [
      { title: "Drastic Efficiency Gain", description: "Automate customer support queries and content draft generation instantly." },
      { title: "Private Knowledge Bases", description: "Query internal enterprise documents securely without public data leaks." },
      { title: "Autonomous Action Steps", description: "Agents draft replies, format tickets, and fetch details without manual supervision." },
      { title: "Scalable API Pipelines", description: "Fast asynchronous endpoints handling thousands of prompts smoothly." }
    ],
    process: [
      { step: "01", title: "API & Store Setup", description: "Registering keys, configuring vector database indexes, and parsing documents." },
      { step: "02", title: "Prompt Engineering", description: "Drafting system prompts, tuning temperature variables, and setting memory rules." },
      { step: "03", title: "Integration & Testing", description: "Connecting agent nodes to existing chat interfaces or ticket databases." },
      { step: "04", title: "Guardrails Configuration", description: "Filtering prompt injections, censoring outputs, and going live." }
    ],
    faq: [
      { question: "Is our business data sent to public AI servers?", answer: "No. We utilize secure private APIs or host local open-source models (like Llama 3) inside your private cloud network." },
      { question: "What is RAG?", answer: "Retrieval-Augmented Generation. It checks your private database first to fetch relevant snippets, then sends only those snippets to the LLM to get a precise, fact-checked answer." }
    ],
    pricing: "AI agent integrations start from ₹2,500 depending on APIs and databases."
  },
  {
    id: "ar-vr",
    title: "AR/VR",
    category: "software",
    path: "/services/software/ar-vr",
    tagline: "Immersive Augmented and Virtual Reality Environments",
    overview: "Create highly immersive training simulations, interactive product showcases, and interactive environments. We develop bespoke AR/VR projects for mobile devices, web browsers, and specialized headsets like Quest and Apple Vision Pro.",
    features: [
      { title: "Virtual Reality Training", description: "Safe, immersive simulation chambers for medical, military, or heavy machinery." },
      { title: "Augmented Reality Mobile Apps", description: "Project 3D models into living rooms or workspaces (similar to IKEA Place)." },
      { title: "WebXR/WebAR Solutions", description: "Immersive experiences accessible instantly from normal web browsers." },
      { title: "3D Asset Modeling & Texturing", description: "Optimized, realistic objects built from scratch or reference images." },
      { title: "Interactive Spatial UI", description: "Intuitive menus, hand tracking gestures, and responsive gaze selection." },
      { title: "Multiplayer Spatial Spaces", description: "Co-operative virtual environments for remote meetings and presentations." }
    ],
    technologies: ["Unity 3D", "Unreal Engine", "WebXR", "Three.js", "C#", "Blender", "ARKit", "ARCore"],
    benefits: [
      { title: "Interactive User Engagement", description: "Higher attention rates and emotional connection compared to standard video." },
      { title: "Safe Training Solutions", description: "Simulate dangerous industrial operations without physical safety hazards." },
      { title: "Product Virtualization", description: "Allow clients to inspect and customize heavy equipment before placing an order." },
      { title: "Cutting-Edge Brand Appeal", description: "Position your company as an innovative technology leader." }
    ],
    process: [
      { step: "01", title: "Immersive Storyboarding", description: "Creating the concept map, user interactions, and visual requirements." },
      { step: "02", title: "3D Modeling", description: "Sculpting, rigging, and optimizing 3D assets for high-framerate rendering." },
      { step: "03", title: "Interactive Development", description: "Programming mechanics, physics, shaders, and headset tracking controls." },
      { step: "04", title: "Optimization & Release", description: "Rigorous testing to prevent motion sickness and building packages for target hardware." }
    ],
    faq: [
      { question: "What platforms do you develop for?", answer: "We support Meta Quest 2/3/Pro, Apple Vision Pro, mobile AR (iOS ARKit, Android ARCore), and WebXR for zero-install browser-based experiences." },
      { question: "How do you prevent motion sickness in VR?", answer: "By optimizing assets to lock in steady frame rates (90fps+), implementing teleportation locomotion, and aligning spatial audio carefully." }
    ],
    pricing: "Immersive project development starts at ₹4,000, depending on assets and target devices."
  },
  {
    id: "ml-models",
    title: "ML Models",
    category: "software",
    path: "/services/software/ml-models",
    tagline: "Intelligent Artificial Intelligence and Data Prediction Models",
    overview: "Harness the power of AI. We build custom machine learning pipelines, deep learning models, and LLM integrations to automate operations, detect anomalies, predict sales patterns, and create generative assistants.",
    features: [
      { title: "Predictive Analytics", description: "Forecast future trends, inventory demands, and customer churn metrics." },
      { title: "Natural Language Processing (NLP)", description: "Analyze text sentiment, summarize large reports, and classify emails." },
      { title: "Computer Vision Systems", description: "Identify objects, recognize text (OCR), and flag defects in video streams." },
      { title: "Generative AI & LLM Fine-tuning", description: "Customize GPT models with internal databases using RAG (Retrieval-Augmented Generation)." },
      { title: "Anomaly Detection", description: "Automated systems monitoring database logs or transactions to flag fraudulent events." },
      { title: "Recommendation Engines", description: "Build personalized product suggestions matching custom buyer habits." }
    ],
    technologies: ["Python", "TensorFlow", "PyTorch", "Scikit-Learn", "OpenAI API", "Hugging Face", "Pandas", "FastAPI"],
    benefits: [
      { title: "Data-Driven Decisions", description: "Ditch guesswork for statistical predictions derived from historic metrics." },
      { title: "Operations Automation", description: "Automate repetitive data classification, translation, and validation tasks." },
      { title: "Scalable Inference APIs", description: "Host ML models in lightweight container containers behind quick endpoints." },
      { title: "Personalized Experiences", description: "Increase average order value by showing matching relevant products." }
    ],
    process: [
      { step: "01", title: "Data Preparation", description: "Collecting, cleaning, labeling, and dividing client source datasets." },
      { step: "02", title: "Model Architecture Selection", description: "Selecting algorithms (Transformers, Random Forests, CNNs) and setting parameters." },
      { step: "03", title: "Training & Evaluation", description: "Running training scripts, plotting accuracy curves, and tuning weights." },
      { step: "04", title: "Deployment to Production", description: "Wrapping models in APIs and deploying to serverless inference instances." }
    ],
    faq: [
      { question: "How much data is required to train a custom model?", answer: "This depends on the model. For deep learning, thousands of structured records are best. However, we can also use pre-trained systems and RAG with small documents." },
      { question: "How do you protect data privacy?", answer: "We implement local open-source models (like Llama 3) inside private VPC clouds so training logs never leave your network." }
    ],
    pricing: "Consulting, dataset validation, and model deployments start from ₹3,000."
  },

  // =========================================================================
  // HARDWARE SERVICES
  // =========================================================================
  {
    id: "arduino-projects",
    title: "Arduino Projects",
    category: "hardware",
    path: "/services/hardware/arduino-projects",
    tagline: "Custom Microcontroller Integration & Embedded Systems Programming",
    overview: "We design and build custom electronic prototypes using Arduino. From smart sensors and custom controllers to interactive exhibition installations, we turn concepts into functional hardware prototypes.",
    features: [
      { title: "Sensor Interfacing", description: "Connect temperature, humidity, ultrasonic, RFID, and biometric sensors." },
      { title: "Motor & Actuator Control", description: "Configure precise steps, servos, relays, and linear actuator motion curves." },
      { title: "Custom Firmware Writing", description: "Optimized, non-blocking C++ code utilizing hardware interrupts." },
      { title: "Serial Protocol Wiring", description: "Configuring robust communications via I2C, SPI, UART, and Modbus." },
      { title: "LCD & OLED Displays", description: "Design menu structures, graphical readouts, and status screen overlays." },
      { title: "Power Management", description: "Implement low-power sleep modes to extend standalone battery life." }
    ],
    technologies: ["Arduino IDE", "C/C++", "ESP8266/ESP32", "Proteus", "SolidWorks", "Fritzing"],
    benefits: [
      { title: "Rapid Prototyping", description: "Quickly validate hardware concepts before expensive factory tooling." },
      { title: "Cost-Effective Circuits", description: "Low unit costs for testing basic mechanical interactions." },
      { title: "Broad Sensor Ecosystem", description: "Compatible with thousands of off-the-shelf module accessories." },
      { title: "Flexible Interoperability", description: "Connects with desktop applications, web APIs, and databases." }
    ],
    process: [
      { step: "01", title: "Circuit Architecture", description: "Creating schematic diagrams and choosing pin assignments." },
      { step: "02", title: "Breadboard Mockup", description: "Wiring physical components to validate base firmware code." },
      { step: "03", title: "Chassis Design", description: "Modeling 3D printed enclosures to protect the electronics." },
      { step: "04", title: "Testing & Hand-off", description: "Stressing components and delivering final source code and parts list." }
    ],
    faq: [
      { question: "Is Arduino suitable for mass production?", answer: "Arduino is perfect for prototypes. For mass production, we migrate the validated circuit to custom PCB layouts using standard microchips." },
      { question: "Can the device connect to the internet?", answer: "Yes, we use Wi-Fi and Bluetooth enabled microcontrollers (like the ESP32) to stream data directly to cloud systems." }
    ],
    pricing: "Basic prototypes start at ₹600 (components included)."
  },
  {
    id: "robotics-projects",
    title: "Robotics Projects",
    category: "hardware",
    path: "/services/hardware/robotics-projects",
    tagline: "Autonomous Mobile Robots, Robotic Arms, and Navigation Systems",
    overview: "Deploy intelligent automation. We develop custom robotics systems, ranging from industrial robotic arm manipulators and automated guided vehicles (AGVs) to computer-vision guided picking systems.",
    features: [
      { title: "Kinematics & Motion Control", description: "Coordinate systems, forward/inverse kinematics, and path tracking." },
      { title: "Autonomous Navigation (SLAM)", description: "Mapping environments and routing around hurdles using LiDAR." },
      { title: "Computer Vision Guidance", description: "Recognize objects, sort by color, and track coordinate positions dynamically." },
      { title: "ROS (Robot Operating System)", description: "Creating modular nodes, topic structures, and simulations." },
      { title: "Custom End Effectors", description: "Designing custom 3D printed grippers, suction arrays, or tools." },
      { title: "Remote Control Dashboards", description: "Wireless command nodes using web browser dashboards or controllers." }
    ],
    technologies: ["ROS / ROS2", "Python", "C++", "LiDAR", "OpenCV", "Gazebo simulating", "SolidWorks"],
    benefits: [
      { title: "Increased Safety", description: "Remove humans from hot, toxic, or physically demanding sorting conditions." },
      { title: "24/7 Operations", description: "Continuous sorting, picking, and transporting with minimal down-time." },
      { title: "High Repetitive Accuracy", description: "Millimeter-level placement precision across thousands of cycles." },
      { title: "Modular Architecture", description: "Easily modify end effectors or firmware behavior for new tasks." }
    ],
    process: [
      { step: "01", title: "Kinematic Analysis", description: "Calculating torque requirements, arm lengths, and payload limits." },
      { step: "02", title: "Simulation Testing", description: "Testing navigation algorithms inside Gazebo before physical assembly." },
      { step: "03", title: "Mechanical Integration", description: "Machining parts, mounting motors, and wiring power boards." },
      { step: "04", title: "Calibrations & Tuning", description: "Tuning PID parameters, calibrating sensors, and establishing limits." }
    ],
    faq: [
      { question: "Do you build custom chassis frames?", answer: "Yes, we construct aluminum frames, 3D printed housings, and custom brackets tailored to your payload specifications." },
      { question: "Can the robots integrate with factory software?", answer: "Yes. Our systems use MQTT or HTTP APIs to log cycles and statuses directly to your management database." }
    ],
    pricing: "Robotics projects depend on hardware selections. Standard builds start at ₹2,500."
  },
  {
    id: "iot-projects",
    title: "IoT Projects",
    category: "hardware",
    path: "/services/hardware/iot-projects",
    tagline: "Connected Smart Devices, Sensor Networks, and Cloud Integrations",
    overview: "Bridge the gap between physical hardware and cloud databases. We develop custom IoT solutions, connecting remote sensor nodes, tracking assets, and presenting real-time hardware data on custom web dashboards.",
    features: [
      { title: "Smart Sensor Nodes", description: "Low-power remote telemetry stations collecting environment metrics." },
      { title: "MQTT & CoAP Protocols", description: "Lightweight, reliable messaging protocols optimized for cellular/Wi-Fi." },
      { title: "Real-Time Web Dashboards", description: "Live charts, maps, and command portals built with React and Socket.io." },
      { title: "OTA Firmware Updates", description: "Deliver bugs fixes and new features wirelessly to deployed devices." },
      { title: "Geofencing & Asset Tracking", description: "GPS and cellular towers mapping shipment coordinates in real-time." },
      { title: "Automated Alert Systems", description: "Trigger SMS, email, or WhatsApp alerts based on sensor limits." }
    ],
    technologies: ["ESP32", "Raspberry Pi", "MQTT", "Node-RED", "AWS IoT Core", "InfluxDB", "React", "LoRaWAN"],
    benefits: [
      { title: "Predictive Telemetry", description: "Monitor machinery temperatures and vibrations to schedule repairs early." },
      { title: "Global Device Visibility", description: "Check status, locate items, and send overrides from any computer." },
      { title: "Low-Power Protocols", description: "Run sensors on batteries for months using deep sleep and LoRaWAN." },
      { title: "Secure Endpoints", description: "TLS encryption, secure keys, and AWS IAM integrations." }
    ],
    process: [
      { step: "01", title: "Communication Mapping", description: "Selecting wireless methods (Wi-Fi, Bluetooth, LoRa, Cellular) based on range." },
      { step: "02", title: "Endpoint Setup", description: "Configuring cloud brokers (MQTT) and structuring database tables." },
      { step: "03", title: "Device Assembly & Code", description: "Wiring sensor modules, loading SSL keys, and flashing firmware." },
      { step: "04", title: "Dashboard Launch", description: "Configuring charts, map pins, alerts, and remote command keys." }
    ],
    faq: [
      { question: "What is the typical battery life of your remote nodes?", answer: "Depending on payload size and frequency of transmissions, low-power nodes can run up to 1-2 years on standard batteries." },
      { question: "How secure is the data transmission?", answer: "We use MQTTS (MQTT over SSL/TLS) and secure token keys, matching bank-grade internet security." }
    ],
    pricing: "Full-stack IoT integrations starting from ₹1,800."
  },
  {
    id: "raspberry-pi-projects",
    title: "Raspberry Pi Projects",
    category: "hardware",
    path: "/services/hardware/raspberry-pi-projects",
    tagline: "Single-Board Computer Deployments & Smart Gateways",
    overview: "Leverage Raspberry Pi for edge processing, local servers, smart video systems, and custom database gateways. We build complex systems utilizing the desktop power of Linux on compact hardware setups.",
    features: [
      { title: "Edge Processing", description: "Analyzing data locally (e.g. video frames) before sending metrics to the cloud." },
      { title: "Local Database Servers", description: "Storing transactions on-site using SQLite or PostgreSQL in remote zones." },
      { title: "Smart Media Kiosks", description: "Displaying interactive menus, schedules, or dynamic videos on external monitors." },
      { title: "Custom Network Gateways", description: "Bridges translating raw serial signals (Modbus) into cloud HTTP formats." },
      { title: "Computer Vision Edge", description: "Detect faces, read license plates, or count items locally using OpenCV." },
      { title: "Docker Container Deployments", description: "Running scalable web APIs and scripts directly on Raspberry Pi boards." }
    ],
    technologies: ["Raspberry Pi 4/5", "Raspberry Pi OS (Linux)", "Python", "Docker", "Node.js", "OpenCV", "Bash Scripting"],
    benefits: [
      { title: "High Computing Power", description: "Handles multi-threaded scripts, web servers, and raw database tasks." },
      { title: "Full OS Environment", description: "Runs standard Linux, making software dependencies easy to install." },
      { title: "Rich GPIO Interfacing", description: "Connects with industrial boards, sensor shields, and actuators." },
      { title: "Offline Resilience", description: "Continues operations and caches files local even when Wi-Fi drops." }
    ],
    process: [
      { step: "01", title: "System Specifications", description: "Defining peripheral interfaces, database requirements, and CPU loads." },
      { step: "02", title: "OS Customization", description: "Setting up headless scripts, firewall tables, and autoboot configurations." },
      { step: "03", title: "Software Development", description: "Writing Python pipelines, local web panels, and serial listeners." },
      { step: "04", title: "Case Design & Launch", description: "Installing heat-sinks, cooling fans, and custom cases for continuous use." }
    ],
    faq: [
      { question: "Can Raspberry Pi run standard web servers?", answer: "Yes, it runs Linux and can host Node.js, Python, or PHP apps, making it an excellent local server platform." },
      { question: "How do you protect SD cards from corrupting?", answer: "By disabling unnecessary write logs, using high-quality cards, and mounting directories to read-only configurations." }
    ],
    pricing: "Custom setups start at ₹900, including boards, storage, and software configuration."
  },
  {
    id: "pcb-design",
    title: "PCB Design",
    category: "hardware",
    path: "/services/hardware/pcb-design",
    tagline: "Professional Schematic Design, Routing, and Manufacturing Files",
    overview: "Transition your messy prototypes onto professional PCBs. We design custom printed circuit boards (up to 4 layers) optimized for manufacturability, size, and electrical performance, delivering full manufacturing templates.",
    features: [
      { title: "Schematic Creation", description: "Drawing logical component connections, symbols, and values." },
      { title: "PCB Layout Routing", description: "Placing components and routing trace lines with matching spacing rules." },
      { title: "Multi-Layer Structures", description: "Routing on 2 to 4 layers, separating ground and power planes." },
      { title: "High-Speed Optimizations", description: "Differential trace matching, shielding, and keeping impedance uniform." },
      { title: "3D CAD Modeling", description: "Generating exact 3D models of boards to check casing clearances." },
      { title: "Manufacturing Package (Gerber)", description: "Creating Gerber files, pick-and-place files, and BOM templates." }
    ],
    technologies: ["Altium Designer", "KiCad", "EasyEDA", "Eagle", "Gerber Viewers"],
    benefits: [
      { title: "High Circuit Stability", description: "Reduces electromagnetic noise and prevents loose cable defects." },
      { title: "Compact Form Factors", description: "Fit components into tiny custom enclosures tailored to your needs." },
      { title: "Ready for Mass Assembly", description: "Gerber packages are fully compatible with standard assembly factories." },
      { title: "Improved Thermal Flow", description: "Wide copper pours and vias spread heat safely away from chips." }
    ],
    process: [
      { step: "01", title: "Component Sourcing", description: "Selecting available parts and adding footprint models to library." },
      { step: "02", title: "Schematic Validation", description: "Connecting pins, calculating resistor values, and checking nets." },
      { step: "03", title: "Trace Routing", description: "Placing connectors, routing paths, and matching ground paths." },
      { step: "04", title: "Export & Review", description: "Exporting Gerber directories, testing with simulation, and validation." }
    ],
    faq: [
      { question: "What software do you use for routing?", answer: "We primarily use KiCad for open-source flexibility or Altium Designer for advanced enterprise projects." },
      { question: "Do you print and assemble the physical boards?", answer: "We provide all manufacturing files (Gerbers, BOM). We can also coordinate with fabrication services to deliver completed boards." }
    ],
    pricing: "PCB designs start from ₹500 depending on complexity and layer count."
  },
  {
    id: "automation-projects",
    title: "Automation Projects",
    category: "hardware",
    path: "/services/hardware/automation-projects",
    tagline: "Industrial Sensors, Relay Controllers, and Automated Machinery",
    overview: "Optimize manual procedures. We design automated physical stations using relays, PLC components, and heavy solenoid controls to handle sorting, fluid pumping, and quality checks.",
    features: [
      { title: "Relay Power Control", description: "Safe switches for high voltage AC motors and heaters." },
      { title: "Pneumatic Integration", description: "Configuring air solenoids, pistons, and suction arrays." },
      { title: "Sensor-Driven Actions", description: "Auto-trigger actions using laser break-beams and load cells." },
      { title: "HMI Touchscreen Panels", description: "Designing on-site operator consoles for easy manual controls." },
      { title: "Industrial Safety Circuits", description: "Wiring emergency stop keys, limit switches, and fuses." },
      { title: "Modbus/RS485 Telemetry", description: "Reliable wired data lines for noisy factory floors." }
    ],
    technologies: ["PLCs (Siemens/Delta)", "C/C++", "Modbus", "SolidWorks", "Relay Arrays", "Limit Switches"],
    benefits: [
      { title: "High Production Speed", description: "Replaces slow manual assembly with fast automated machines." },
      { title: "Consistent Quality", description: "Machines execute identical operations without fatigue." },
      { title: "Reduced Waste", description: "Accurate sensors cut raw material scrap and chemical waste." },
      { title: "Simple Operations", description: "Clear on-screen buttons make manual configurations easy." }
    ],
    process: [
      { step: "01", title: "Mechanical Flowchart", description: "Mapping out sequential states, delays, and physical limits." },
      { step: "02", title: "Enclosure Wiring", description: "Mounting rails, relays, power supplies, and safety fuses." },
      { step: "03", title: "Logic Programming", description: "Writing firmware routines and fail-safe interrupt checks." },
      { step: "04", title: "On-site Calibration", description: "Testing hardware speeds and calibrating physical limiters." }
    ],
    faq: [
      { question: "Do you support PLC systems?", answer: "Yes, we support both custom microcontroller boards and industrial PLCs like Siemens or Delta depending on the environment." },
      { question: "What safety features are included?", answer: "All designs feature isolated relays, high-amp fuses, emergency stop buttons, and auto-shutoff software limits." }
    ],
    pricing: "Custom builds start at ₹1,200. Pricing varies with solenoid and mechanical sizes."
  },
  {
    id: "3d-printing",
    title: "3D Printing",
    category: "hardware",
    path: "/services/hardware/3d-printing",
    tagline: "Rapid Prototyping, FDM/SLA High-Precision Printing, and 3D Modeling",
    overview: "Bring your digital models to life. We offer custom 3D printing services using FDM and SLA technologies, optimized for durability, high detail, and fit-testing, producing mechanical prototypes and customized components.",
    features: [
      { title: "FDM Printing", description: "Durable mechanical parts using PLA, ABS, PETG, and TPU materials." },
      { title: "SLA Resin Printing", description: "Ultra high-precision models with smooth surface finishes and complex details." },
      { title: "CAD Modeling Support", description: "Transforming 2D sketches and ideas into print-ready 3D mesh files." },
      { title: "Post-Processing & Finishing", description: "Sanding, supports removal, UV curing, and visual color coatings." },
      { title: "Functional Fit Testing", description: "Validating clearances, snap fits, and threads for multi-part mechanical sets." },
      { title: "Batch Manufacturing", description: "Low-volume production runs for custom bracket enclosures and hardware mounts." }
    ],
    technologies: ["Cura", "PrusaSlicer", "SolidWorks", "FDM Printers", "SLA Resin Printers", "Fusion 360"],
    benefits: [
      { title: "Rapid Development Cycle", description: "Iterate physical shapes and clearances in hours instead of weeks." },
      { title: "Material Versatility", description: "Select stiff, flexible, heat-resistant, or transparent components." },
      { title: "No Minimum Orders", description: "Print single items or batch series without expensive mold tooling setup costs." },
      { title: "Accurate Dimensions", description: "Tolerance checks ensuring printed parts align perfectly with electronic casings." }
    ],
    process: [
      { step: "01", title: "Mesh Optimization", description: "Checking STL files for manifold errors, adjusting wall thicknesses, and selecting print orientations." },
      { step: "02", title: "Slicing & Setting", description: "Choosing infill percentages, layer heights, support structures, and temperature curves." },
      { step: "03", title: "Physical Print Run", description: "Calibrating the print bed and executing layer-by-layer material deposition." },
      { step: "04", title: "Post-Processing", description: "Curing, washing, removing support artifacts, and sanding for smooth fits." }
    ],
    faq: [
      { question: "What file formats do you accept for 3D printing?", answer: "We accept STL, OBJ, STEP, and solidworks file configurations. If you only have sketches, we can build the 3D model for you." },
      { question: "How large can you print?", answer: "Our standard FDM build volume is 300x300x350mm. Larger designs are split into multiple interlocking components." }
    ],
    pricing: "Prints start at ₹20. Custom design work is quoted at ₹50/hour."
  },

  // =========================================================================
  // BUSINESS SERVICES
  // =========================================================================
  {
    id: "digital-marketing",
    title: "Digital Marketing",
    category: "software", // Wait, category in request is "business", path is "/services/business/..."
    category_group: "business", // Let's use category: "business" to match folder structure services/business/
    category: "business",
    path: "/services/business/digital-marketing",
    tagline: "Data-Driven Marketing Campaigns That Generate Leads and Sales",
    overview: "Increase your sales. We deploy and optimize pay-per-click (PPC) ads, social media strategies, and email funnels, tracking conversions carefully to maximize your return on ad spend (ROAS).",
    features: [
      { title: "PPC Ad Campaigns", description: "Targeted advertisements across Google Search, YouTube, and Meta networks." },
      { title: "Social Media Strategy", description: "Curated content calendars and campaigns on Instagram and LinkedIn." },
      { title: "Retargeting Pipelines", description: "Bring back previous page viewers using pixel trackers and dynamic tags." },
      { title: "Email Automation", description: "Build newsletters, welcome flows, and cart recovery emails." },
      { title: "A/B Testing", description: "Testing multiple headings and visuals to find the highest converter." },
      { title: "Analytics & ROI Reporting", description: "Detailed dashboard reports displaying costs, click rates, and acquisitions." }
    ],
    technologies: ["Google Ads", "Meta Business Manager", "Mailchimp", "Klaviyo", "Google Analytics 4", "Semrush"],
    benefits: [
      { title: "Higher Sales Volumes", description: "Bring relevant searchers directly to your landing pages." },
      { title: "Clear Return on Investment", description: "Track exactly how much income every ad spend dollar generates." },
      { title: "Valuable Buyer Insights", description: "Learn which headings and layouts resonate with your customers." },
      { title: "Brand Recognition", description: "Stay visible across search results and social media feeds." }
    ],
    process: [
      { step: "01", title: "Target Identification", description: "Auditing user searches and mapping target customer buyer personas." },
      { step: "02", title: "Creative Setup", description: "Writing copywriting headlines and designing banner assets." },
      { step: "03", title: "Campaign Launch", description: "Setting bid rules, establishing budgets, and targeting audiences." },
      { step: "04", title: "Weekly Adjustments", description: "Removing underperforming words and testing new creatives." }
    ],
    faq: [
      { question: "What budget do I need for Google Ads?", answer: "We recommend starting with at least ₹800-₹1,600/day to collect actionable data. You can scale the budget as conversions increase." },
      { question: "How long until I see results?", answer: "Paid ads bring traffic instantly. However, optimization stages usually take 2 to 4 weeks to stabilize conversion costs." }
    ],
    pricing: "Campaign management starts from ₹500/month (ad budget managed separately)."
  },
  {
    id: "seo-optimization",
    title: "SEO Optimization",
    category: "business",
    path: "/services/business/seo-optimization",
    tagline: "Rank Higher on Google and Grow Your Organic Traffic",
    overview: "Position your brand at the top of Google. We execute deep keyword research, optimize on-page content, build healthy backlinks, and fix speed scores to drive free, recurring search traffic to your site.",
    features: [
      { title: "Keyword Research", description: "Identifying high-volume, low-competition phrases buyer use." },
      { title: "On-Page Optimization", description: "Updating headings, meta text, alt tags, and internal link trees." },
      { title: "Technical SEO Audits", description: "Fixing crawl bugs, redirect loops, and optimizing sitemaps." },
      { title: "High-Authority Link Building", description: "Earning secure editorial links from reputable websites." },
      { title: "Local SEO Setup", description: "Optimizing Google Business Profile pins to dominate local map packs." },
      { title: "Speed & Core Web Vitals", description: "Optimizing code and images to meet Google speed requirements." }
    ],
    technologies: ["Semrush", "Ahrefs", "Google Search Console", "Screaming Frog", "Google Lighthouse", "WordPress SEO"],
    benefits: [
      { title: "Free Organic Traffic", description: "Receive ongoing visitors month-over-month without paid ad clicks." },
      { title: "High Buyer Trust", description: "Users trust organic ranking positions more than sponsored ads." },
      { title: "Permanent Search Assets", description: "Optimized articles continue bringing readers long after writing." },
      { title: "Ahead of Competitors", description: "Outrank industry alternatives on high-value buyer search words." }
    ],
    process: [
      { step: "01", title: "SEO Website Audit", description: "Scanning for crawl errors, bad links, and identifying page speed issues." },
      { step: "02", title: "Keyword Strategy", description: "Mapping out high-potential search terms to primary and blog pages." },
      { step: "03", title: "On-Page Execution", description: "Rewriting title tags, adjusting headings, and adding schema markups." },
      { step: "04", title: "Link Outreach", description: "Pitching articles to industry journals to earn authoritative link mentions." }
    ],
    faq: [
      { question: "How long does SEO take to show rankings?", answer: "SEO is a medium-term strategy. Significant shifts in search traffic typically appear after 3 to 6 months of active execution." },
      { question: "Do you guarantee #1 rankings?", answer: "Google algorithms change constantly. No agency can guarantee #1 positions honestly, but our methods strictly follow search safety guidelines." }
    ],
    pricing: "Monthly retainer services start from ₹600/month. Standard audits from ₹400."
  },
  {
    id: "content-writing",
    title: "Content Writing",
    category: "business",
    path: "/services/business/content-writing",
    tagline: "High-Converting Copywriting and Industry-Specific Blog Articles",
    overview: "Tell your brand story and educate your audience. We write clear, engaging blog posts, landing page descriptions, and email campaigns tailored to your brand voice and optimized for SEO.",
    features: [
      { title: "SEO Blog Articles", description: "Educational posts written to rank on Google and answer user questions." },
      { title: "Landing Page Copy", description: "Persuasive product details designed to convert casual visitors into buyers." },
      { title: "Technical Content", description: "Accurate, well-researched guides explaining complex APIs or hardware." },
      { title: "Email Newsletters", description: "Catchy subject lines and short paragraphs that boost link click rates." },
      { title: "Whitepapers & E-Books", description: "In-depth download guides to build credibility and collect email leads." },
      { title: "Brand Style Guides", description: "Defining word rules and voice guidelines to keep messaging consistent." }
    ],
    technologies: ["Copyscape", "Grammarly", "Google Docs", "WordPress", "Jasper", "Frase"],
    benefits: [
      { title: "Establish Authority", description: "Demonstrate deep expertise to convert readers into brand advocates." },
      { title: "Boost Search Presence", description: "Broaden your keyword reach with fresh, informative blog topics." },
      { title: "Save Operational Time", description: "Let our writers handle regular article schedules while you run your company." },
      { title: "Nurture Client Lead Lists", description: "Provide actionable tips to your email lists to keep engagement high." }
    ],
    process: [
      { step: "01", title: "Style & Goal Alignment", description: "Determining word tones (formal/casual), structures, and goals." },
      { step: "02", title: "Research & Outline", description: "Collecting accurate facts, analyzing competitor posts, and drafting headings." },
      { step: "03", title: "Draft Creation", description: "Writing structured copy with clear paragraphs and relevant keywords." },
      { step: "04", title: "Editing & Delivery", description: "Double-checking formatting, scanning for plagiarism, and delivering final copy." }
    ],
    faq: [
      { question: "Who owns the copyright of the articles?", answer: "You do. All content we deliver is fully owned by you upon final invoice clearance." },
      { question: "Can you upload posts directly to our CMS?", answer: "Yes, we can format and publish drafts directly to WordPress, Shopify, or other headless CMS dashboards." }
    ],
    pricing: "Blog articles starting from ₹0.10/word. Content strategy packages start at ₹800/month."
  },
  {
    id: "branding",
    title: "Branding",
    category: "business",
    path: "/services/business/branding",
    tagline: "Corporate Identity Design, Logos, and Visual Style Guides",
    overview: "Establish a memorable, professional identity. We create unique logos, select custom color palettes, and write visual style guides that represent your values and build trust across all channels.",
    features: [
      { title: "Logo Design Suites", description: "Primary, secondary, and submark designs exported in all vector formats." },
      { title: "Palette Selection", description: "Choosing brand colors that align with target consumer emotions." },
      { title: "Corporate Typography", description: "Selecting harmonious font combinations for headings and paragraphs." },
      { title: "Stationery Assets", description: "Designing business cards, letterheads, invoice templates, and folders." },
      { title: "Social Media Kits", description: "Branded post templates, cover designs, and profile graphics." },
      { title: "Brand Book Guidelines", description: "Documentation showing logo safe zones, spacing, and styling rules." }
    ],
    technologies: ["Adobe Illustrator", "Photoshop", "InDesign", "Figma", "FontSpace"],
    benefits: [
      { title: "Instant Visual Trust", description: "A polished brand look makes your company look established and credible." },
      { title: "Unified Brand Styling", description: "Maintain visual harmony across websites, prints, and packaging." },
      { title: "Differentiate from Peers", description: "Stand out from competitor with a unique visual presence." },
      { title: "Ready for Team Scale", description: "Brand books make onboarding external designers quick and easy." }
    ],
    process: [
      { step: "01", title: "Brand Discovery", description: "Exploring core company values, industry adjectives, and design tastes." },
      { step: "02", title: "Concept Brainstorming", description: "Sketching multiple unique logo symbols and visual styles." },
      { step: "03", title: "High-Fidelity Vectors", description: "Digitizing concepts, refining grids, and matching custom typography." },
      { step: "04", title: "Asset Bundling", description: "Compiling final vector file packages and writing guidelines." }
    ],
    faq: [
      { question: "What logo file formats will I receive?", answer: "We deliver full source files in AI/EPS formats, transparent SVGs for websites, and high-res PNG/JPG files for office documents." },
      { question: "Can you help update an existing logo?", answer: "Yes. We offer brand redesigns that modernize your existing brand elements while retaining visual heritage." }
    ],
    pricing: "Brand identity design projects start from ₹1,200."
  },
  {
    id: "business-analysis",
    title: "Business Analysis",
    category: "business",
    path: "/services/business/business-analysis",
    tagline: "Improve Processes, Identify Growth Opportunities, and Optimize Workflows",
    overview: "Optimize your business systems. We analyze workflows, map current data flows, detect operational bottlenecks, and specify technical requirements to help you cut costs and increase throughput.",
    features: [
      { title: "Operational Audits", description: "Mapping out current employee procedures and identifying bottlenecks." },
      { title: "Technical Requirements", description: "Writing detailed specifications for new custom software tools." },
      { title: "Data Flow Visuals", description: "Diagramming current database exchanges and data inputs." },
      { title: "Cost-Benefit Calculations", description: "Projecting expenses and savings when upgrading systems." },
      { title: "Software Selection Advice", description: "Evaluating third-party tools to find the best fit." },
      { title: "User Acceptance Testing", description: "Validating that newly installed software meets business requirements." }
    ],
    technologies: ["Miro", "Draw.io", "Microsoft Visio", "Jira", "Excel (Advanced)", "Confluence"],
    benefits: [
      { title: "Lower Operational Costs", description: "Remove redundant steps and automate slow manual reporting paths." },
      { title: "Accurate Software Budgets", description: "Clear specs prevent developers from wasting time on wrong features." },
      { title: "Informed Decision Data", description: "Compare software purchase costs with custom build options." },
      { title: "Standardized Team Tasks", description: "Establish clear workflows that make training new staff simple." }
    ],
    process: [
      { step: "01", title: "Stakeholder Meetings", description: "Interviewing managers and team members to gather operational hurdles." },
      { step: "02", title: "Workflow Mapping", description: "Documenting step-by-step paths of daily procedures in charts." },
      { step: "03", title: "Gap Analysis", description: "Identifying delays, double entries, and listing tech solutions." },
      { step: "04", title: "Requirements Delivery", description: "Delivering requirement documentation ready for executive reviews." }
    ],
    faq: [
      { question: "What is a Requirements Document?", answer: "A detailed blueprint explaining what features a software tool must have, how users will log in, and how data will process." },
      { question: "Can you help evaluate third-party CRM tools?", answer: "Yes, we compare Salesforce, HubSpot, and niche tools against your requirements to find the best fit." }
    ],
    pricing: "Analysis projects start from ₹1,500, tailored to department sizes."
  },
  {
    id: "consulting",
    title: "Consulting",
    category: "business",
    path: "/services/business/consulting",
    tagline: "Technology Advisory Services and Digital Strategy Consultations",
    overview: "Get expert advice on complex tech decisions. We advise executives on system architectures, security standards, cloud migration plans, and help align technical choices with business goals.",
    features: [
      { title: "Architecture Reviews", description: "Auditing database setups and server speeds to ensure stability." },
      { title: "Tech Stack Consultations", description: "Recommending the best frameworks for your next custom platform." },
      { title: "Security & Compliance Advice", description: "Assisting teams to meet GDPR, HIPAA, or ISO security rules." },
      { title: "Agile Advisory", description: "Improving sprint velocity and team delivery rates." },
      { title: "Disaster Recovery Plans", description: "Writing backup rules to restore systems quickly after crashes." },
      { title: "Vendor Assessment", description: "Reviewing external agency estimates to ensure fair rates." }
    ],
    technologies: ["Enterprise Architecture", "Risk Frameworks", "Agile / Scrum", "GDPR Standards", "Cloud Cost Optimizers"],
    benefits: [
      { title: "Avoid Costly Tech Debt", description: "Avoid building platforms on dead or unscalable frameworks." },
      { title: "Safe Digital Assets", description: "Protect databases with secure, standardized server structures." },
      { title: "Unbiased Technical Advice", description: "Get objective recommendations focused purely on your success." },
      { title: "Efficient Staff Speeds", description: "Optimize release processes so developers ship features faster." }
    ],
    process: [
      { step: "01", title: "Initial Consultation", description: "Discussing technical challenges, system constraints, and objectives." },
      { step: "02", title: "Architecture Auditing", description: "Reviewing backend repositories, database configurations, and server loads." },
      { step: "03", title: "Advisory Workshop", description: "Presenting solutions, trade-offs, and comparing cost projections." },
      { step: "04", title: "Strategic Roadmap", description: "Delivering step-by-step plans for migrations or security additions." }
    ],
    faq: [
      { question: "Do you write code during consultations?", answer: "This service focuses on architecture reviews, roadmaps, and security standards. Implementation is handled by our dev services." },
      { question: "Can we hire you for a monthly advisory role?", answer: "Yes, we offer retainer packages for monthly advisory meetings with leadership teams." }
    ],
    pricing: "Hourly rate is ₹150. Retainer packages starting from ₹1,000/month."
  },
  {
    id: "reelographic",
    title: "Reelographic",
    category: "business",
    path: "/services/business/reelographic",
    tagline: "Short-Form Video Production, Reels, TikToks, and Viral Storytelling",
    overview: "Maximize your brand views on social networks. We script, edit, and optimize engaging short-form video content (Reels, TikToks, and YouTube Shorts) designed to capture attention in the first 3 seconds and drive organic reach.",
    features: [
      { title: "Hook-Driven Scripting", description: "Writing attention-grabbing scripts optimized for user retention curves." },
      { title: "Professional Video Editing", description: "Adding dynamic zoom transitions, kinetic typography subtitles, and sound effects." },
      { title: "Trend Alignment", description: "Leveraging viral audio tracks and editing patterns matching current algorithms." },
      { title: "Content Batching", description: "Producing a month's worth of short videos in a single planning session." },
      { title: "Thumbnails & Titles", description: "Designing visually clickable cover graphics and SEO optimized captions." },
      { title: "Engagement Optimization", description: "Analyzing average view times, loops, and shares to improve future drafts." }
    ],
    technologies: ["Premiere Pro", "CapCut Pro", "After Effects", "DaVinci Resolve", "Audition", "Figma"],
    benefits: [
      { title: "High Retention Rates", description: "Dynamic edit styles keep viewers watching to improve algorithm ranking." },
      { title: "Turnkey Video Pipeline", description: "Send raw clips or ideas, and receive fully-edited, upload-ready reels." },
      { title: "Cohesive Visual Tone", description: "Matching brand color grades, layouts, and typography across all clips." },
      { title: "Data-Driven Iterations", description: "Regular performance reports showing click-throughs and retention spikes." }
    ],
    process: [
      { step: "01", title: "Concept Scripting", description: "Drafting structural Hooks, voiceover paragraphs, and visual B-roll descriptions." },
      { step: "02", title: "Footage Assembly", description: "Reviewing raw video takes, trimming speech gaps, and layering voice audios." },
      { step: "03", title: "Visual Processing", description: "Adding keyframes, animations, stickers, and styled auto-captions." },
      { step: "04", title: "Sound Mastering", description: "Aligning trending audios and mixing clean sound effects for high impacts." }
    ],
    faq: [
      { question: "What do I need to provide for a video project?", answer: "Just raw smartphone recordings or basic ideas. We handle the scripting, editing, captioning, and sound design." },
      { question: "How fast do you deliver finished clips?", answer: "Batch deliveries (10 videos) are typically completed within 5-7 business days." }
    ],
    pricing: "Monthly video batches start at ₹400 for 10 edited videos."
  }
];

export const getServiceById = (id) => {
  return servicesData.find(service => service.id === id);
};

export const getServicesByCategory = (category) => {
  return servicesData.filter(service => service.category === category);
};
