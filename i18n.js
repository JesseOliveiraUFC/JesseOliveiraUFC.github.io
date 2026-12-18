// Language switch (PT ↔ EN)
// Portuguese lives in index.html as the source text. This file holds the English
// strings, keyed by the data-i18n / data-i18n-attr attributes in the markup.
// Default: ?lang= in the URL > saved choice > browser language > Portuguese.
(function () {
    'use strict';

    var STORAGE_KEY = 'lang';
    var HTML_LANG = { pt: 'pt-BR', en: 'en' };

    var EN = {
        // <head>
        'meta.title': 'Jessé Oliveira — Data & AI Engineer',
        'meta.description': 'Jessé Oliveira — Data & AI Engineer with 5+ years of experience in GCP, AWS, Snowflake, PySpark, LLMs and RAG. Google Cloud Professional Data Engineer.',

        // Navigation
        'nav.openMenu': 'Open menu',
        'nav.about': 'About',
        'nav.experience': 'Experience',
        'nav.skills': 'Skills',
        'nav.education': 'Education',
        'nav.contact': 'Contact',

        // Shared
        'common.location': 'Fortaleza, CE, Brazil',
        'common.locationLabel': 'Location',
        'common.ufc': 'Federal University of Ceará',

        // Hero
        'hero.badge': '&#x2022; Open to opportunities',
        'hero.certsLabel': 'Certifications',
        'hero.certGcp': 'Google Cloud Certification',
        'hero.certAnthropic': 'Anthropic Certification',
        'hero.subtitle': 'Data &amp; AI Engineer',
        'hero.stack': 'GCP &middot; AWS &middot; Snowflake &middot; PySpark &middot; LLMs &middot; RAG &middot; AI Agents',
        'hero.ctaContact': 'Get in touch',
        'hero.ctaExperience': 'View experience',

        // About
        'about.title': 'About <span class="text-accent">me</span>',
        'about.p1': 'Data professional with <strong>5+ years of experience</strong>, including 3 years as a Data Scientist. Proven track record designing and maintaining scalable data pipelines (<strong>PySpark, Airflow/Cloud Composer, DBT, Dataform</strong>), including end-to-end ingestion into BigQuery; modeling data warehouses and data marts in <strong>Snowflake and BigQuery</strong>; applying machine learning models to real-world problems; and delivering high-quality analytics solutions.',
        'about.p2': 'Strong logical and analytical reasoning, with hands-on experience in cloud environments (<strong>GCP, AWS, Azure</strong>), infrastructure as code with <strong>Terraform</strong>, and Artificial Intelligence projects, including AI agents, MCP (Model Context Protocol), RAG, embeddings and Large Language Models.',
        'about.statYears': 'Years of experience',
        'about.statClouds': 'Cloud platforms',
        'about.languages': 'Languages',
        'about.langPt': 'Portuguese',
        'about.native': 'Native',
        'about.langEn': 'English',
        'about.advanced': 'Advanced (C1)',
        'about.langEs': 'Spanish',
        'about.intermediate': 'Intermediate',
        'about.remote': 'Available for remote work',
        'about.clients': 'Key Clients',
        'about.clientTj': 'TJ Recife',

        // Experience
        'exp.title': 'Professional <span class="text-accent">Experience</span>',
        'exp.cityItau': '— São Paulo <em>(Client: Itaú)</em>',
        'exp.cityCogna': '— São Paulo <em>(Client: Cogna)</em>',
        'exp.cityGlobo': '— Rio de Janeiro <em>(Client: Rede Globo)</em>',
        'exp.companyTj': 'Recife Court of Justice (TJ)',
        'exp.companyEsp': 'Ceará School of Public Health',

        'job.dataEngineer': 'Data Engineer',
        'job.dataAiEngineer': 'Data &amp; AI Engineer',
        'job.dataAiScientist': 'Data &amp; AI Scientist',
        'job.analyticsConsultant': 'Analytics Engineering Consultant',
        'job.researchScientist': 'Research Data Scientist',

        'period.sauter': 'Feb 2025 – Present',
        'period.nov25apr26': 'Nov 2025 – Apr 2026',
        'period.prezensa': 'May 2025 – Jul 2025',
        'period.tj': 'Nov 2024 – May 2025',
        'period.pagbank': 'Sep 2024 – Feb 2025',
        'period.kis': 'Mar 2023 – Sep 2024',
        'period.esp': 'Mar 2022 – Dec 2022',
        'period.ufc': 'Apr 2019 – Dec 2021',

        'desc.sauter1': 'Deliver data engineering solutions for multiple clients, including CIMED, Piracanjuba, Léo Madeiras, Motiva, Malwee, Prati-Donaduzzi and SEJU-PR, among others. Build and maintain pipelines in PySpark and DBT, model data and design data marts and data warehouses in Snowflake, manage infrastructure as code with Terraform, and build AI agents with N8N and Claude Code integrated with tools via MCP (Model Context Protocol).',
        'desc.sauter2': 'End-to-end ingestion into BigQuery: extraction from source systems (Snowflake and Brazilian public datasets from IBGE and DATASUS), bronze and silver layers in Parquet on Cloud Storage, loading into partitioned tables with reconciliation checks, and automation with Cloud Run Jobs, Cloud Scheduler, Secret Manager and Cloud Monitoring alerts, with promotion across DEV, QAS and PRD. Orchestration with Cloud Composer, message-driven ingestion with Pub/Sub, SQL transformations with Dataform, version control on GitHub and CI/CD with GitHub Actions.',
        'desc.accenture': 'Data and AI engineering solutions for Itaú: customer propensity analytical models and PySpark data processing with AWS Glue and EMR on S3. Applied RAG, Embeddings, Hybrid Search and Dynamic Filtering strategies to an AI agent built in Copilot Studio, with tools integrated via MCP.',
        'desc.jump': 'Data engineering solutions for Cogna: built and maintained data pipelines and developed tables, queries and stored procedures.',
        'desc.prezensa': 'Worked with Rede Globo building and maintaining data pipelines on GCP with Vertex AI. Developed scripts integrated with LLMs (Gemini, ChatGPT) via REST APIs for transcription and speaker diarization (CHIRP 3) of Big Brother Brasil content.',
        'desc.tj': 'Built and maintained ETL processes for the Court’s internal workflows, ensuring reliable data flow across the institution’s operational systems.',
        'desc.pagbank': 'Supported and maintained database systems (Synapse and Snowflake), modeling tables, views and stored procedures. Migrated data across environments and implemented CI/CD processes for development and production.',
        'desc.kisAmway': 'Amway Global: data visualization consulting on GCP, including knowledge transfer to development teams, pipeline maintenance, fixing data inconsistencies and migrations across cloud environments (SQL Server, GCP, AWS S3).',
        'desc.kisEstee': 'Estée Lauder: data quality support, maintaining PySpark pipelines on Azure Databricks, building reporting views, investigating discrepancies and anonymizing data in compliance with LGPD/GDPR.',
        'desc.stefanini': 'Built PySpark ETLs with AWS Glue and EMR on S3 data to capture, process and load banking data for Banco do Brasil. Converted SAS programs to Python and deployed them to staging and production. Developed an NLP and Machine Learning model for message analysis at Itaú using AWS SageMaker. Applied DataOps practices.',
        'desc.esp': 'Data scraping, cleaning, normalization and loading with Python. Developed and maintained pipelines and managed a PostgreSQL database. Built metrics and KPI dashboards with Metabase.',
        'desc.ufc': 'Applied ML to the analysis of pre-salt rock tomography images. Computer Vision for 3D porous media reconstruction in Fluid Mechanics. Numerical simulations with Lattice-Boltzmann and text processing with NLP.',

        // Tags with Portuguese wording (technology names are left untouched)
        'tag.restApis': 'REST APIs',
        'tag.aiAgents': 'AI Agents',
        'tag.computerVision': 'Computer Vision',
        'tag.bqIngestion': 'BigQuery Ingestion',
        'tag.dataMigration': 'Data Migration',
        'tag.dimModeling': 'Dimensional Modeling',

        // Skills
        'skills.title': 'Technical <span class="text-accent">Skills</span>',
        'skills.cloud': 'Cloud &amp; Infrastructure',
        'skills.ai': 'AI &amp; Machine Learning',
        'skills.de': 'Data Engineering',
        'skills.prog': 'Programming',
        'skills.viz': 'Data Visualization',
        'skills.dw': 'Data Warehousing &amp; Databases',

        // Education
        'edu.title': 'Academic <span class="text-accent">Background</span>',
        'edu.ongoing': 'In progress',
        'edu.phd': 'PhD in Petroleum Physics',
        'edu.ufcInst': 'Federal University of Ceará — Fortaleza',
        'edu.phdPeriod': '2019 – Present',
        'edu.phdDesc': 'Neural Networks and Numerical Simulations in Fluid Mechanics.',
        'edu.swe': 'Software Engineering (Online)',
        'edu.msc': 'MSc in Physics — Condensed Matter',
        'edu.mscDesc': 'Focus on Active Matter physics simulations.',
        'edu.bsc': 'BSc in Computational Physics',
        'edu.certs': 'Certifications &amp; Courses',

        'course.aws': 'Data Engineering — Organizing Data on AWS',
        'course.alteryx': 'Alteryx — Building ETL Processes',
        'course.postgres': 'PostgreSQL: Views, Subqueries and Functions',
        'course.python2': 'Python — Going Deeper into the Language',
        'course.python1': 'Python — Getting Started with the Language',
        'course.aiml': 'Artificial Intelligence and Machine Learning',
        'course.dlib': 'Face and Object Recognition with Python and Dlib',
        'course.dsml': 'Data Science and Machine Learning with Statistics and Python',
        'course.dl': 'Deep Learning with Python from A to Z',

        // Contact & footer
        'contact.title': 'Let’s <span class="text-accent">talk</span>',
        'contact.intro': 'I’m open to opportunities in data engineering, AI and data science. Feel free to reach out!',
        'contact.phone': 'Phone / WhatsApp',
        'footer.copy': '&copy; 2026 Jessé Oliveira. All rights reserved.'
    };

    // Text of the switch button, per current language
    var SWITCH_LABEL = { pt: 'Switch to English', en: 'Mudar para português' };

    var htmlEl = document.documentElement;
    var metaDesc = document.querySelector('meta[name="description"]');
    var switchBtn = document.getElementById('langSwitch');

    // Capture the Portuguese originals once, straight from the markup.
    var textEls = Array.prototype.map.call(document.querySelectorAll('[data-i18n]'), function (el) {
        return { el: el, key: el.getAttribute('data-i18n'), pt: el.innerHTML };
    });

    var attrEls = [];
    Array.prototype.forEach.call(document.querySelectorAll('[data-i18n-attr]'), function (el) {
        el.getAttribute('data-i18n-attr').split(';').forEach(function (pair) {
            var parts = pair.split(':');
            if (parts.length !== 2) return;
            var attr = parts[0].trim();
            attrEls.push({ el: el, attr: attr, key: parts[1].trim(), pt: el.getAttribute(attr) });
        });
    });

    var ptMeta = {
        title: document.title,
        description: metaDesc ? metaDesc.getAttribute('content') : ''
    };

    function translate(key, fallback, lang) {
        if (lang !== 'en') return fallback;
        if (Object.prototype.hasOwnProperty.call(EN, key)) return EN[key];
        if (window.console) console.warn('[i18n] missing EN key:', key);
        return fallback;
    }

    function readSaved() {
        try { return localStorage.getItem(STORAGE_KEY); } catch (e) { return null; }
    }

    function save(lang) {
        try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) { /* private mode / blocked storage */ }
    }

    function isSupported(lang) { return lang === 'pt' || lang === 'en'; }

    function detectInitial() {
        var fromUrl = null;
        try { fromUrl = new URLSearchParams(window.location.search).get('lang'); } catch (e) { /* old browser */ }
        if (fromUrl && isSupported(fromUrl.toLowerCase())) return fromUrl.toLowerCase();

        var saved = readSaved();
        if (isSupported(saved)) return saved;

        // First browser language that is PT or EN wins; anything else falls back to PT.
        var prefs = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || ''];
        for (var i = 0; i < prefs.length; i++) {
            var code = String(prefs[i]).toLowerCase();
            if (code.indexOf('pt') === 0) return 'pt';
            if (code.indexOf('en') === 0) return 'en';
        }
        return 'pt';
    }

    var current = 'pt';

    function apply(lang) {
        current = lang;

        textEls.forEach(function (item) {
            item.el.innerHTML = translate(item.key, item.pt, lang);
        });
        attrEls.forEach(function (item) {
            item.el.setAttribute(item.attr, translate(item.key, item.pt, lang));
        });

        document.title = lang === 'en' ? EN['meta.title'] : ptMeta.title;
        if (metaDesc) metaDesc.setAttribute('content', lang === 'en' ? EN['meta.description'] : ptMeta.description);
        htmlEl.setAttribute('lang', HTML_LANG[lang]);

        if (switchBtn) {
            switchBtn.setAttribute('aria-label', SWITCH_LABEL[lang]);
            switchBtn.setAttribute('title', SWITCH_LABEL[lang]);
            Array.prototype.forEach.call(switchBtn.querySelectorAll('[data-lang-opt]'), function (opt) {
                opt.classList.toggle('active', opt.getAttribute('data-lang-opt') === lang);
            });
        }
    }

    if (switchBtn) {
        switchBtn.addEventListener('click', function () {
            var next = current === 'pt' ? 'en' : 'pt';
            apply(next);
            save(next);
        });
    }

    apply(detectInitial());
})();
