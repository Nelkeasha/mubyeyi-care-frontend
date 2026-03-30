
  # MubyeyiCare

  Smart Maternal and Child Health Assistant (Pregnancy to 5 Years Care System)

  MubyeyiCare is a multilingual digital health assistant designed to support mothers from pregnancy through early childhood (0-5 years). It combines preventive health guidance, nutrition coaching, and emotional support in a simple mobile-first experience that works on standard smartphones.

  ## Why MubyeyiCare

  Maternal and child health outcomes still face major barriers:

  - Over 80% of maternal deaths are linked to quality of care.
  - Fewer than 50% of women complete 4 ANC visits.
  - 33% of children under 5 are stunted.
  - 28% of children lack proper stimulation.
  - 10% of adolescents face mental health challenges.
  - Children of teen mothers are 53% more likely to die before age 5.

  MubyeyiCare addresses these gaps with early awareness, continuous guidance, and low-friction access.

  ## Project Objective

  Build a simple, intelligent, and multilingual assistant that:

  - Provides step-by-step guidance from pregnancy to age 5.
  - Supports mental and emotional well-being, especially for adolescent mothers.
  - Delivers practical stage-based nutrition guidance for mother and child.
  - Tracks child growth and nutrition via manual and sensor-assisted inputs.
  - Offers early health awareness alerts (not medical diagnosis).

  ## Core Capabilities

  - Pregnancy and child-care journey guidance.
  - Mood check-ins (happy, sad, stressed) and supportive interventions.
  - Nutrition advice by child development stage.
  - Rule-based risk alerts for urgent follow-up awareness.
  - Multilingual delivery through i18n:
    - Kinyarwanda
    - English
    - French

  ## Technology Stack

  Current frontend in this repository:

  - React + Vite
  - Tailwind CSS + component UI primitives

  Overall system architecture (target):

  - Frontend: React
  - Backend: Node.js
  - Database: PostgreSQL
  - Localization: i18n (Kinyarwanda, English, French)

  ## Input Design (No External Medical Device Required)

  MubyeyiCare is designed for realistic adoption on common smartphones:

  - Sensor-assisted inputs:
    - Camera/Flash for heart-rate and blood-flow estimation
    - Microphone for infant cry-pattern detection
  - Manual inputs:
    - Symptoms
    - Mood status
    - Baby activity
    - Diet records

  ## Sustainable Revenue Model

  To keep core services accessible for low-income mothers, MubyeyiCare follows a tri-tier social enterprise model.

  ### 1) Freemium Carrier Billing (B2C)

  - Free core access: weekly tips, emergency alerts, basic growth tracking.
  - Premium micro-payments (50-100 RWF via airtime):
    - Specialist nurse SMS/chat access
    - In-depth breastfeeding and nutrition tutorials
  - Payment mechanism: Direct Carrier Billing (MTN/Airtel), optimized for low-friction local usage.

  ### 2) Public Health Data Insights (B2G/B2B)

  - Aggregated and anonymized trend reporting for MoH, UNICEF, and NGOs.
  - District-level red-flag signals (for example, nausea spikes or poor-feeding patterns).
  - Revenue source: annual dashboard/data licensing.

  ### 3) Performance Partnerships (B2B)

  - Prevention-fee partnerships with insurance actors (for example, RSSB).
  - Incentive model tied to outcomes such as completed ANC milestones.

  ## Revenue Layer Architecture

  Suggested data entities:

  - `SubscriptionRecord`: id, mother_id, plan_type, expiry_date
  - `Transaction`: id, mother_id, amount, payment_gateway, status
  - `InsightReport`: region_id, trend_type, alert_level, timestamp

  Revenue flow example:

  1. User taps specialist feature.
  2. System checks subscription state.
  3. If free-tier, prompt micro-payment via airtime.
  4. Backend triggers MNO billing API.
  5. On success, subscription/entitlement is updated and access is granted.

  ## Health Modules

  ### Mental Health

  - Triggered by stress-related signals (for example, high stress or unplanned pregnancy context).
  - Responds with breathing guidance and encouragement in local language.

  ### Nutrition

  - Stage-based guidance:
    - 0-6 months: exclusive breastfeeding
    - 6-12 months: soft porridge and mashed fruits

  ## MVP Scope (2-Day Plan)

  ### Day 1: Core Experience

  - Core UI screens
  - Multilingual foundation (i18n)
  - Pregnancy and child input forms
  - Premium toggle in the UI

  ### Day 2: Intelligence and Monetization Proof

  - Rule engine alerts (example: bleeding + pain = urgent alert)
  - Mental health event triggers
  - Mock carrier billing API (airtime deduction simulation)
  - Admin trends dashboard for aggregated insights

  ## Expected Impact

  - Improve maternal awareness and healthy behaviors
  - Reduce delays in care seeking
  - Strengthen emotional support for adolescent mothers
  - Detect early nutrition and growth risks
  - Improve child development outcomes without adding financial burden

  ## Limitations

  - Not a diagnostic medical tool
  - Requires accurate user-entered data
  - Carrier billing reliability depends on mobile network stability

  ## References

  - WHO Digital Health Guidelines (2025)
  - GSMA: The State of Mobile Internet Connectivity in Sub-Saharan Africa
  - UNICEF Rwanda Nutrition and Stunting Reports (2024)

  ## Local Development

  ### Prerequisites

  - Node.js 18+
  - npm

  ### Install

  ```bash
  npm install
  ```

  If you encounter missing peer dependency errors for React:

  ```bash
  npm install react react-dom
  ```

  ### Run Development Server

  ```bash
  npm run dev
  ```

  ### Build for Production

  ```bash
  npm run build
  ```

  ## Note on Repository Scope

  This repository currently contains the frontend UI application. Backend services, billing integrations, and analytics pipelines described above represent the broader MubyeyiCare system design and roadmap.
  