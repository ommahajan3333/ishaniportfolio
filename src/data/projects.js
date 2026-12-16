// =====================================================================
//  PROJECTS DATA  -  the single source of truth for the Projects section
//  and every project detail page.
//
//  HOW TO ADD A PROJECT: copy one object below, change `slug` (must be
//  unique, lowercase, no spaces) and fill in the fields. The card, the
//  detail page, the workflow diagram and the Previous/Next buttons all
//  update automatically. To remove a project, delete its object.
//
//  RULES I FOLLOWED:
//   * Text written as [ADD: ...] is a placeholder for information only you
//     can provide. Nothing here is a measured result.
//   * `impact.metrics` is empty on purpose. Add { label, value, note } only
//     for numbers you have actually measured.
//   * Please review company-internal details (system names, vendors,
//     process rules) with your employer before publishing this site.
//
//  `visual` picks the generated thumbnail: 'files' | 'model' | 'dashboard' | 'shield' | 'compress'
//  `image` (optional) overrides it with your own thumbnail (import it at the top).
//  Workflow `stage` must be one of: input, processing, logic, implementation, output
// =====================================================================

import ewsFlowchart from '../assets/projects/ews-flowchart.png'
import atsMockup from '../assets/projects/ats-dashboard-mockup.png'

export const projects = [
  {
    slug: 'attrition-early-warning',
    title: 'Early Warning System (EWS)',
    tagline: 'Predictive machine learning for proactive workforce retention.',
    summary:
      'An end-to-end predictive analytics solution that identifies employees with potential resignation risk, segments workforce patterns, and helps HR teams prioritise timely retention interventions.',
    tags: ['Machine learning', 'Random Forest', 'K-Means', 'Python', 'Power BI', 'People analytics'],
    visual: 'model',
    image: '',
    highlights: [
      'Random Forest model predicts resignation risk before an employee resigns',
      'Four risk categories plus K-Means employee segments',
      'Quarterly predictions delivered to HR Business Partners through Power BI',
    ],
    overview: {
      purpose:
        'Help the organisation identify potential resignations before an employee formally resigns. The system analyses historical employee information and behavioural indicators, predicts resignation risk and turns the results into actionable insights for HR Business Partners (HRPs), giving HR a forward-looking view instead of relying only on historical resignation reports.',
      problem:
        'Resignations cost experienced people, organisational knowledge, recruitment and replacement spend, and team productivity, and HR had limited opportunity to intervene before an employee resigned.',
      objectives: [
        'Develop a machine learning model to predict employee resignation risk',
        'Identify the employee indicators most associated with attrition and resignation',
        'Categorise employees into High, Medium, Low and No Risk',
        'Apply K-Means clustering to segment employees based on selected attributes',
        'Deliver prediction outputs through Power BI reporting',
        'Enable HRPs to monitor employee risk and track engagement activities',
        'Shift from reactive exit management to proactive workforce retention',
      ],
      audience: 'HR Business Partners, HR leadership, business leaders and the People Analytics team.',
    },
    problemIdentification: [
      'Employee resignations create real challenges: experienced people leave with organisational knowledge, recruitment and replacement costs rise, operations and team productivity are disrupted, and it is hard to see which departments or employee groups need retention attention.',
      'Conventional reporting can show how many employees resigned in a month or quarter. It cannot predict which active employees are more likely to resign, and HR had no view of why someone might resign. The EWS adds a predictive layer to existing workforce analytics and gives HRPs the key points to discuss with each employee.',
      'The central technical challenge: transform employee-level historical data into reliable predictive signals that can be applied to the latest active workforce.',
    ],
    architecture: {
      summary:
        'Historical employee data is consolidated, cleaned and engineered into features. A Random Forest classifier trained on past resignations scores the latest active workforce each quarter, the results are grouped into four risk categories, K-Means adds employee segments, and everything reaches HR through Power BI.',
      components: [
        {
          name: 'Data preparation',
          detail:
            'Identified relevant employee attributes, consolidated them from the source data, cleaned and preprocessed the records, examined missing values and inconsistencies, explored relationships through EDA, and engineered features into a historical dataset for training and validation.',
        },
        {
          name: 'Random Forest model',
          detail:
            'A supervised classifier that learns from historical records where the resignation outcome is known, then applies those patterns to active employees. Input: prepared employee-level features. Target: historical resignation status. Output: predicted resignation class and risk score. Evaluated with precision, recall, F1-score, a confusion matrix and ROC-AUC.',
        },
        {
          name: 'Risk categorisation',
          detail: 'Translates model outputs into High, Medium, Low and No Risk so HR stakeholders can prioritise follow-ups.',
        },
        {
          name: 'K-Means segmentation',
          detail:
            'An unsupervised algorithm that groups employees with similar attributes, using the input features but not the predicted risk status. It adds a segment view alongside individual risk.',
        },
        {
          name: 'Power BI delivery',
          detail:
            'Each quarter, updated active employee data runs through the validated model. Outputs are published to a Power BI dashboard and an employee-level sheet where HRPs review risk and record their connects.',
        },
      ],
      stack: [
        { group: 'Programming language', items: ['Python (data processing and ML workflow)'] },
        { group: 'Data manipulation', items: ['Pandas', 'NumPy'] },
        { group: 'Modelling', items: ['scikit-learn'] },
        { group: 'Classification', items: ['Random Forest (resignation prediction)'] },
        { group: 'Clustering', items: ['K-Means (employee segmentation)'] },
        { group: 'Reporting and delivery', items: ['Power BI (workforce risk dashboard)'] },
      ],
      decisions: [
        { title: 'Employee-level analysis', detail: 'Resignation risk needs to be assessed for each employee, not only through aggregate reports.' },
        { title: 'Selection of employee features', detail: 'Employment, incentive, leave and career-related information capture several dimensions of workforce behaviour.' },
        { title: 'Supervised classification', detail: 'Historical resignation outcomes provided labelled data for predicting future outcomes.' },
        { title: 'Random Forest modelling', detail: 'Combines many decision trees, so it can model non-linear relationships and interactions between employee attributes.' },
        { title: 'Four risk categories', detail: 'Converted model outputs into categories HR stakeholders understand and can act on.' },
        { title: 'K-Means segmentation', detail: 'Added a similarity-based grouping layer to workforce analysis.' },
        { title: 'Quarterly prediction cycle', detail: 'Updated active employee data is assessed periodically.' },
        { title: 'Power BI delivery', detail: 'Made predictive outputs accessible to business users and supported follow-up monitoring.' },
      ],
    },
    workflow: [
      { stage: 'input', title: 'Collect employee data', detail: 'Employee master data, incentive history, leave and LWP records and promotion eligibility are extracted and consolidated.' },
      { stage: 'processing', title: 'Prepare and explore', detail: 'The data is cleaned and validated, explored through EDA and engineered into a historical training dataset.' },
      { stage: 'logic', title: 'Train and validate', detail: 'A Random Forest classifier is trained and tested on past resignations and evaluated before it is used for prediction.' },
      { stage: 'implementation', title: 'Quarterly prediction', detail: 'The latest active employee data is scored, employees are placed in four risk categories and K-Means assigns segments.' },
      { stage: 'output', title: 'HR review and follow-up', detail: 'Results reach Power BI. HRPs review risk, connect with employees and record follow-ups, which are tracked over time.' },
    ],
    impact: {
      solved: 'Attrition reporting was mainly reactive: it analysed exits after they happened and gave little employee-level risk visibility.',
      operational: 'Predictive, employee-level risk categories connected to Power BI, so HR can prioritise follow-ups and monitor HRP connects and interventions.',
      efficiency: 'Prediction and business reporting run as one quarterly workflow with a single, centralised reporting interface.',
      productivity: 'HRPs can see which employees need attention and why, with risk already sorted into categories they can act on.',
      decisions: 'A more structured, data-driven approach to identifying potential attrition risks and supporting proactive HR engagement.',
      scalability: 'The validated model is re-applied to the active workforce every quarter, so the view stays current without rebuilding the solution.',
      metrics: [], // [ADD: model performance figures, e.g. recall or ROC-AUC - only real figures]
    },
    extra: {
      overview: [
        {
          title: 'How each stakeholder uses it',
          rows: [
            ['HR Business Partners', 'Identify employees who need timely follow-up and the key factors to discuss with them.'],
            ['HR Leadership', 'Understand workforce attrition patterns and risk distribution.'],
            ['Business Leaders', 'Gain visibility into workforce risks across business areas.'],
            ['People Analytics Team', 'Use predictive insights to support workforce decisions.'],
          ],
        },
      ],
      problem: [
        {
          title: 'Why machine learning was needed',
          head: ['Traditional approach', 'EWS approach'],
          rows: [
            ['Primarily analyses historical exits.', 'Uses historical employee patterns to predict potential attrition.'],
            ['HR may identify risk only after warning signs emerge.', 'Provides employee-level risk visibility for earlier review.'],
            ['Reporting focuses on descriptive statistics.', 'Combines predictive modelling and workforce segmentation.'],
            ['Follow-ups are difficult to prioritise systematically.', 'Risk categories help HRPs prioritise attention.'],
            ['Limited connection between prediction and follow-up.', 'Risk outputs feed Power BI-based intervention tracking.'],
          ],
        },
      ],
      architecture: [
        {
          title: 'Data parameters considered',
          head: ['Feature group', 'Example parameters', 'Why it matters'],
          rows: [
            ['Employee demographics', 'Age, marital status, qualification', 'Explore employee-level patterns.'],
            ['Employment information', 'Tenure, distance', 'Understand employment duration and context.'],
            ['Incentive history', 'Monthly incentive values', 'Capture historical incentive patterns.'],
            ['Reward and recognition', 'R&R received', 'Include recognition history.'],
            ['Leave behaviour', 'Leaves taken', 'Understand leave-related patterns.'],
            ['Leave without pay', 'LWP', 'Include additional absence-related information.'],
            ['Career progression', 'Promotion eligibility / promotion due', 'Consider career progression indicators.'],
            ['Employee status', 'Resignation status', 'Defines the historical prediction target.'],
          ],
        },
        {
          title: 'Risk categories',
          head: ['Risk category', 'Interpretation', 'HR use'],
          rows: [
            ['High Risk', 'Highest priority for review.', 'Prioritise timely HR follow-up.'],
            ['Medium Risk', 'Requires attention and monitoring.', 'Plan appropriate engagement.'],
            ['Low Risk', 'Comparatively lower predicted risk.', 'Continue regular monitoring.'],
            ['No Risk', 'Not flagged by the defined prediction rules.', 'Maintain routine workforce monitoring.'],
          ],
        },
        {
          title: 'Random Forest and K-Means',
          head: ['', 'Random Forest', 'K-Means'],
          rows: [
            ['Learning type', 'Supervised', 'Unsupervised'],
            ['Task', 'Classification', 'Clustering'],
            ['What it does', 'Predicts resignation outcomes', 'Identifies similar employee groups'],
            ['Labels', 'Uses historical resignation labels', 'Does not need resignation labels'],
          ],
        },
        {
          title: 'Employee-level risk assessment and HR intervention tracking',
          text: 'Alongside the consolidated Power BI dashboard, a separate employee-level view gives HR Business Partners the predictive outputs and segment for each employee, so they can take targeted action.',
          head: ['Field', 'Description', 'Business purpose'],
          rows: [
            ['Employee Code', 'Unique employee identifier', 'Identify the employee requiring review.'],
            ['Risk Score', 'Model-generated risk score', "Understand the employee's predicted risk level."],
            ['Risk Status', 'High, Medium, Low or No Risk', 'Prioritise employee follow-ups.'],
            ['Cluster', 'K-Means assigned cluster', 'Identify employees in similar data-driven segments.'],
            ['Cluster Significance', 'Business interpretation of the cluster', 'Understand the characteristics of the segment.'],
            ['HRP Connected', 'Whether the HRP has connected with the employee', 'Monitor follow-up and engagement progress.'],
          ],
        },
      ],
      workflow: [
        {
          title: 'Full system flowchart',
          text: 'The complete solution, from raw employee data to HR intervention. Select the image to open it full size.',
          image: { src: ewsFlowchart, alt: 'Flowchart of the Early Warning System from employee data sources through model training, quarterly prediction, risk categories, K-Means segmentation and Power BI to HR intervention tracking.', narrow: true },
        },
        {
          title: 'Project lifecycle',
          rows: [
            ['1. Business understanding', 'Identified the need for an early warning mechanism to help HR recognise potential attrition risk and prioritise retention activities.'],
            ['2. Data exploration', 'Examined employee-level records and identified relevant workforce parameters for predictive analysis.'],
            ['3. Data preparation', 'Cleaned and transformed the data, handled data-quality issues and prepared model-ready features.'],
            ['4. Model development', 'Trained and evaluated classification models, using Random Forest as the predictive model.'],
            ['5. Risk prediction', 'Applied the validated model to updated active employee records and generated employee-level risk outputs.'],
            ['6. Employee segmentation', 'Used K-Means to identify groups of similar employees based on selected attributes.'],
            ['7. Business delivery', 'Integrated the prediction results into Power BI reporting for HR stakeholders.'],
            ['8. Monitoring and intervention', 'Enabled HRPs to review employee risk, track connects and monitor follow-up activities.'],
          ],
        },
      ],
      impact: [
        {
          title: 'Before and after',
          head: ['Before EWS', 'With EWS'],
          rows: [
            ['Primarily reactive attrition reporting.', 'Predictive visibility into potential resignations.'],
            ['Limited employee-level risk visibility.', 'Individual employee risk categorisation.'],
            ['HR follow-ups were difficult to prioritise.', 'Risk categories support structured prioritisation.'],
            ['Separate prediction and business reporting.', 'Prediction outputs connected to Power BI reporting.'],
            ['Little visibility into follow-up progress.', 'HRP connects and interventions can be monitored.'],
          ],
        },
        {
          title: 'My key contributions',
          list: [
            'Analysed employee-level workforce data to identify predictive parameters associated with resignation',
            'Performed data preprocessing, exploratory data analysis and feature engineering',
            'Contributed to the development and evaluation of machine learning classification models',
            'Implemented Random Forest-based employee attrition prediction',
            'Applied K-Means clustering for employee segmentation',
            'Developed a risk categorisation approach that turns model outputs into actionable workforce insights',
            'Supported the quarterly prediction workflow using updated employee data',
            'Connected prediction outputs with Power BI reporting for HR stakeholder visibility',
            'Supported HR intervention monitoring through employee-level risk reporting and follow-up tracking',
          ],
        },
      ],
    },
    links: {
      github: 'https://github.com/your-github-username/attrition-early-warning',
      demo: '',
      docs: '',
    },
  },

  {
    slug: 'pdf-compression-tool',
    title: 'PDF Compression Automation Tool',
    tagline: 'Agreement PDFs bulk-compressed under 9.5 MB without visible quality loss.',
    summary:
      'A desktop tool that bulk-compresses agreement PDFs to under 9.5 MB without visibly reducing quality. It never stops on a bad file and logs the reason for every failure.',
    tags: ['Python', 'Tkinter', 'PyMuPDF', 'pikepdf', 'pypdf', 'Pillow', 'Ghostscript', 'Multithreading', 'Automation'],
    visual: 'compress',
    image: '',
    highlights: [
      'Lossless first; images reduced only as far as needed',
      'One bad file never stops the batch, and every failure has a reason',
      'Runs on restricted corporate machines',
    ],
    overview: {
      purpose: 'Make agreement PDFs small enough for a 9.5 MB upload limit, in bulk, while keeping them readable.',
      problem: 'Agreement PDFs were above the 9.5 MB upload limit, so they had to be compressed one by one.',
      objectives: [
        'Compress each PDF to 9.5 MB or less',
        'Keep quality visually unchanged',
        'Never stop the batch because of one file; move on to the next',
        'Put files that cannot be compressed in a separate folder with the reason',
        'Show progress live: which file is being compressed and which could not be',
      ],
      audience: 'Teams that prepare and upload signed agreements.',
    },
    problemIdentification: [
      'Agreement PDFs were above the 9.5 MB upload limit, so they had to be compressed one by one.',
      'Compressing by hand, or with generic online tools, risked blurry documents.',
      'One corrupt or locked file should not block the whole batch, and people need to know exactly which files need attention.',
    ],
    architecture: {
      summary:
        'A Tkinter dashboard collects the settings and shows progress, a background worker runs the batch, and a compression engine tries the gentlest method first and stops as soon as the file fits. Failures are copied aside with a written reason, and every run leaves CSV reports and a rotating log.',
      components: [
        { name: 'ui.py', detail: 'Tkinter dashboard to pick the input folder, output location, output and failed folder names, filename prefix and suffix, target size and quality floor.' },
        { name: 'compressor.py', detail: 'Lossless optimisation first, then step-by-step image reduction down to the quality floor. Text and vector content are never touched, and every result is verified.' },
        { name: 'worker.py', detail: 'Background worker so the window never freezes. Pause and stop are checked between files and between compression steps.' },
        { name: 'main.py / utils.py', detail: 'Entry point and shared helpers, each with one job.' },
        { name: 'Failure handling', detail: 'Copies uncompressible files to a separate folder with a _REASON.txt file, and writes compression_report.csv, failed_report.csv and logs/compression.log.' },
      ],
      stack: [
        { group: 'Language', items: ['Python'] },
        { group: 'PDF engines', items: ['Ghostscript', 'PyMuPDF', 'pikepdf', 'pypdf'] },
        { group: 'Images', items: ['Pillow'] },
        { group: 'Interface', items: ['Tkinter'] },
        { group: 'Concurrency', items: ['Worker thread with an event queue'] },
      ],
      decisions: [
        { title: 'Multi-engine fallback', detail: 'The tool uses whichever of Ghostscript, PyMuPDF, pikepdf or pypdf is available.' },
        { title: 'Thread-safe UI', detail: 'A worker thread sends events through a queue and only the main thread updates the window, which avoids freezing and cross-thread Tkinter bugs.' },
        { title: 'Modular design', detail: 'main.py, ui.py, compressor.py, worker.py and utils.py each have one job.' },
        { title: 'Verification', detail: 'Every output is reopened and its page count compared before it is accepted.' },
        { title: 'Pause and stop', detail: 'Checked between files and between compression steps.' },
      ],
    },
    workflow: [
      { stage: 'input', title: 'Scan and check', detail: 'Scans the input folder, including sub-folders, and flags password-protected, empty or corrupt PDFs. Files already at or under 9.5 MB are copied unchanged.' },
      { stage: 'processing', title: 'Lossless optimisation', detail: 'Removes unused data and changes nothing visible.' },
      { stage: 'logic', title: 'Shrink images step by step', detail: 'If the file is still too big, embedded images are reduced from 300 dpi down to the quality floor, stopping at the first level that fits. Text and vector content are never touched.' },
      { stage: 'implementation', title: 'Verify and save', detail: 'The result must open and keep the same page count. It is saved to the output folder; on failure the original is copied to the failed folder with a _REASON.txt file.' },
      { stage: 'output', title: 'Report', detail: 'Moves to the next file, then writes the summary CSV and log.' },
    ],
    impact: {
      solved: 'Oversized agreement PDFs compressed one by one, by hand or with generic online tools that risked blurry documents.',
      operational: 'Whole folders are compressed in one run. Failures are set aside with a reason instead of blocking the batch, and originals are never modified.',
      efficiency: '[ADD: time saved per batch, if measured]',
      productivity: 'Staff do not have to experiment with compression settings or hunt for the one file that broke a batch.',
      decisions: 'The failed-files list shows exactly which documents need human attention.',
      scalability: 'The same folder-in, folder-out design works for batches of any size.',
      metrics: [{ label: 'Output size in testing', value: '7–9 MB', note: 'From generated test PDFs of 23 MB and 39 MB.' }],
    },
    extra: {
      architecture: [
        {
          title: 'Features',
          rows: [
            ['Quality-first compression', 'Lossless first; image reduction stops at the first level that reaches the target.'],
            ['Quality floor control', 'Four settings (High 200 dpi, Balanced 150, Maximum 100, Extreme 72). It refuses to go below the floor.'],
            ['Batch resilience', 'Each file has its own error handling, so one failure never stops the run.'],
            ['Failure reporting', 'Failed files go to their own folder, each with a reason file and a failed_report.csv.'],
            ['Live dashboard', 'Current file and step, progress bar, counts, space saved, elapsed time and ETA.'],
            ['Interactive file table', 'Colour-coded rows, filter by status, search, click-to-sort, double-click for details, right-click to open the file or copy the reason.'],
            ['Run controls', 'Pause, Resume, Stop, and Retry failed files at maximum compression.'],
            ['Saved settings', 'The window remembers your last choices.'],
            ['Safety', 'Original files are never modified, and filename collisions never overwrite anything.'],
            ['Audit trail', 'compression_report.csv, failed_report.csv and logs/compression.log.'],
          ],
        },
        {
          title: 'A real challenge I solved',
          rows: [
            ['Situation', 'On the work machine, PyMuPDF failed with "DLL load failed … Access is denied". Security software was blocking its compiled file.'],
            ['Action', 'Tried a virtual environment inside the project folder, and redesigned the tool so each PDF library is optional. A pure-Python engine (pypdf) works even when compiled libraries are blocked.'],
            ['Result', 'The tool runs on restricted corporate machines.'],
          ],
        },
      ],
      impact: [
        {
          title: 'Testing',
          text: 'I tested the compression logic on generated PDFs: files of 23 MB and 39 MB came down to roughly 7–9 MB. I also covered an already-small file, a corrupt file, a password-protected file and an impossible target, with PyMuPDF alone and with pypdf alone.',
        },
      ],
    },
    links: {
      github: 'https://github.com/your-github-username/pdf-compression-tool',
      demo: '',
      docs: '',
    },
  },

  {
    slug: 'ats-automation',
    title: 'ATS Automation',
    tagline: 'Raw candidate documents, turned into labelled PDFs and uploaded to the ATS.',
    summary:
      'A Python desktop tool that turns a folder of raw candidate documents into correctly labelled, size-compliant PDFs and uploads them into the recruitment ATS, with a live dashboard for the operator.',
    tags: ['Python', 'Playwright', 'Tkinter', 'PyPDF2', 'Flask', 'Automation'],
    visual: 'files',
    image: '',
    highlights: [
      'Converts, merges and compresses documents to stay under 7 MB',
      'One ATS login per batch, with replace-if-exists uploads',
      'About 1 minute per candidate instead of 15',
    ],
    overview: {
      purpose: 'Remove manual, off-role document handling from hiring: converting, merging, compressing and uploading candidate documents to the applicant tracking system (ATS).',
      problem:
        'Each candidate folder had to be opened by hand, formats converted, payslips and Aadhaar sides merged, files shrunk under the ATS limit and uploaded to the right row, one candidate at a time.',
      objectives: [
        'Convert Word, image, HTML/XML and email files to PDF in parallel',
        'Merge payslips and both sides of Aadhaar into single documents',
        'Compress files to stay under the 7 MB ATS limit',
        'Check the BAF ID so documents never reach the wrong candidate',
        'Upload each document to the correct ATS row, falling back to "Other" for unmatched files',
        'Show the operator live progress and a failure log',
      ],
      audience: 'HR and hiring operations teams who prepare candidate documents for the ATS.',
    },
    problemIdentification: [
      'Document handling for hiring was manual and done by off-role staff: open each candidate folder, convert formats, merge payslips and Aadhaar sides, shrink files under the ATS limit, then upload to the right row, one candidate at a time. Afterwards, someone had to check a report to see how many files had actually been uploaded.',
      'The ATS expects each document type in a specific row. Choosing the right row for each file, many times a day, is exactly the kind of rule-based work that people do inconsistently and software does consistently.',
      'The cost of a mistake is real: a document in the wrong row or on the wrong candidate has to be found and fixed later.',
    ],
    architecture: {
      summary:
        'A processing engine prepares the documents, a validation layer guards against mistakes, a Playwright uploader drives the ATS, and a Tkinter dashboard, launched with one click, shows the operator what is happening.',
      components: [
        { name: 'processor.py', detail: 'Parallel conversion (Word, images, HTML/XML, email to PDF), merging, and tiered compression to stay under 7 MB.' },
        { name: 'ats_validation.py, document_validation_engine.py', detail: 'BAF ID check prevents cross-candidate uploads; document type detection decides the ATS row.' },
        { name: 'ats_uploader.py', detail: 'One login for the whole batch on a dedicated Playwright thread. Replaces a document if it already exists; unmatched files go to the "Other" row as a zip.' },
        { name: 'UI.py', detail: 'Dark-theme Tkinter dashboard driven by structured log markers.' },
        { name: 'launcher_server.py, run.bat', detail: 'One-click launch through a local Flask page.' },
      ],
      stack: [
        { group: 'Language', items: ['Python'] },
        { group: 'Browser automation', items: ['Playwright'] },
        { group: 'Documents', items: ['PyPDF2', 'PDF conversion, merging and compression'] },
        { group: 'Interface', items: ['Tkinter dashboard'] },
        { group: 'Launcher', items: ['Flask (local page)', 'run.bat'] },
      ],
      decisions: [
        { title: 'Validate before upload', detail: 'The BAF ID check stops a document from ever being uploaded to the wrong candidate.' },
        { title: 'One login per batch', detail: 'A dedicated Playwright thread keeps a single ATS session for the whole batch.' },
        { title: 'Replace if exists', detail: 'Re-running a candidate replaces the existing document instead of creating duplicates.' },
        { title: 'Nothing is dropped', detail: 'A file with no matching row is uploaded to the "Other" row as a zip.' },
        {
          title: 'AI-assisted development',
          detail: 'I defined the business requirements and acceptance criteria, directed the build, tested it against real candidate data, and iterated on failures until it met them.',
        },
      ],
    },
    workflow: [
      { stage: 'input', title: 'Launch and start', detail: 'The operator opens the dashboard with one click (run.bat and a local Flask page) and starts the run.' },
      { stage: 'processing', title: 'Convert and compress', detail: 'Word, image, HTML/XML and email files become PDFs in parallel; payslips and Aadhaar sides are merged; files are compressed under 7 MB.' },
      { stage: 'logic', title: 'Validate', detail: 'The BAF ID is checked to prevent cross-candidate uploads, and document type detection decides the ATS row.' },
      { stage: 'implementation', title: 'Upload to the ATS', detail: 'One login covers the batch. Each file goes to its row, replacing any existing document; unmatched files go to "Other" as a zip.' },
      { stage: 'output', title: 'Review', detail: 'The operator checks the live tracker and the failure log, which gives a clear reason for anything that did not upload.' },
    ],
    impact: {
      solved: 'Off-role staff converted, merged, compressed and uploaded documents by hand, one candidate at a time, then checked a report to count the uploads.',
      operational:
        'Conversion, merging, compression and upload run automatically. The human role is two supervised steps: launch the dashboard and start the run, then review the live tracker and failure log.',
      efficiency: 'About 1 minute per candidate upload, down from about 15 minutes.',
      productivity: 'Staff no longer spend their day on file handling or on checking how many files were uploaded.',
      decisions: 'Consistent row mapping and clear failure reasons improve auditability.',
      scalability: 'A new document type means a new mapping rule, and the same flow handles each new batch of candidates.',
      metrics: [
        { label: 'Time per candidate upload', value: '15 → 1 min', note: 'Before and after automation.' },
        { label: 'Candidates processed per day', value: '50–70' },
        { label: 'Upload success rate', value: '80%' },
      ],
    },
    extra: {
      workflow: [
        {
          title: 'Operator dashboard',
          image: {
            src: atsMockup,
            alt: 'ATS Automation dashboard mock-up showing the six run steps, summary counts, candidate status, file upload tracker, document conversion tracker and ATS logs.',
          },
          text: 'Illustrative mock-up with dummy data. No real candidate information.',
        },
      ],
    },
    links: {
      github: 'https://github.com/your-github-username/ats-automation',
      demo: '',
      docs: '',
    },
  },

  {
    slug: 'leadership-dashboard',
    title: 'Leadership Dashboard',
    tagline: 'Executive people analytics and strategic decision intelligence.',
    summary:
      'A Power BI dashboard that turns complex workforce data into actionable business intelligence, so senior leadership can monitor organisational health, identify workforce risks and make informed strategic decisions.',
    tags: ['Power BI', 'DAX', 'Power Query', 'Data modelling', 'People analytics'],
    visual: 'dashboard',
    image: '',
    highlights: [
      'Headcount, attrition, turnover, retention, resignations, hiring and span of control in one view',
      'Drill down from enterprise level to Head Office, Branch, senior management and HR',
      'Employee-level resignation detail behind the headline numbers',
    ],
    overview: {
      purpose: 'Give senior leadership a centralised decision-support platform for organisational health, workforce risk and critical people metrics.',
      problem: 'Leaders had to analyse several reports independently, and traditional HR reporting did not connect workforce trends with business priorities.',
      objectives: [
        'Consolidate the critical workforce KPIs needed for executive decisions',
        'Connect workforce trends with business priorities, operational efficiency and organisational planning',
        'Provide consistent visibility across organisational segments, with drill-down into detail',
        'Clearly distinguish workforce exits, turnover and resignations',
        'Support discussions on workforce planning, retention strategy and resource allocation',
      ],
      audience: 'Senior leadership, with segment views for Head Office, Branch operations, senior management and HR.',
    },
    problemIdentification: [
      'Workforce strength, attrition, turnover, retention, resignations, talent acquisition and managerial span of control were spread across separate reports, so leaders had to analyse each one independently.',
      'The goal was to move beyond traditional HR reporting to a data-driven leadership intelligence solution that connects workforce trends with business priorities, operational efficiency and organisational planning.',
    ],
    architecture: {
      summary:
        'Workforce data is prepared in Power Query and structured into a model that supports both consolidated and segment-level analysis. KPI logic is written in DAX, and the report groups metrics into clear categories with drill-through to employee-level detail.',
      components: [
        { name: 'Data preparation', detail: 'Power Query transformation, cleaning and preparation of workforce data.' },
        { name: 'Data model', detail: 'Relationships and filter context that support consolidated and segment-level analysis, plus detailed employee-level investigation.' },
        { name: 'KPI logic', detail: 'DAX measures for headcount, attrition, turnover, retention, resignations, recruitment requirements and managerial span.' },
        { name: 'Report design', detail: 'Clear visual hierarchy, logically grouped indicators, segment comparisons, drill-through navigation and data refresh information.' },
      ],
      stack: [
        { group: 'Reporting', items: ['Microsoft Power BI'] },
        { group: 'Calculations', items: ['DAX'] },
        { group: 'Data preparation', items: ['Power Query'] },
        { group: 'Techniques', items: ['Data modelling', 'Drill-through and navigation', 'Data validation'] },
      ],
      decisions: [
        { title: 'Hierarchical structure', detail: 'Covers enterprise-wide operations, Head Office, Branch operations, senior management and HR.' },
        { title: 'Separate exit metrics', detail: 'Distinguishes workforce exits, employee turnover and resignation-related indicators.' },
        { title: 'Summary and detail together', detail: 'Leadership insights at the top, with employee-level resignation details connecting them to operational follow-up.' },
        { title: 'Visible refresh date', detail: 'Data refresh information gives transparency about how current the reporting is.' },
        { title: 'Data validation', detail: 'Checks for metric consistency, reporting accuracy and data quality.' },
      ],
    },
    workflow: [
      { stage: 'input', title: 'Gather requirements', detail: 'Translated business and leadership reporting needs into a set of critical workforce KPIs.' },
      { stage: 'processing', title: 'Prepare and model data', detail: 'Cleaned and transformed workforce data in Power Query and structured it for consolidated and segment-level analysis.' },
      { stage: 'logic', title: 'Build KPI logic', detail: 'Wrote DAX measures for headcount, attrition, turnover, retention, resignations, recruitment requirements and managerial span.' },
      { stage: 'implementation', title: 'Design the dashboard', detail: 'Grouped metrics into clear categories and added segment comparisons, drill-through and a data refresh indicator.' },
      { stage: 'output', title: 'Leadership review', detail: 'Leaders monitor organisational health and drill into segments or employee-level resignation details to follow up.' },
    ],
    impact: {
      solved: 'Leaders analysed multiple reports independently, and HR reporting described the workforce without linking it to business priorities.',
      operational: 'One consolidated view of organisational performance, with drill-down into specific workforce segments and employee-level resignation details.',
      efficiency: '[ADD: reporting time saved, if known]',
      productivity: '[ADD: effect on the reporting team, if known]',
      decisions:
        'Leadership can spot workforce imbalances, capacity concerns and span-of-control issues, and base workforce planning, retention and resource allocation discussions on the same data.',
      scalability: 'The hierarchical structure means new segments and metrics fit into the same framework.',
      metrics: [],
    },
    extra: {
      architecture: [
        {
          title: 'Tools and skills demonstrated',
          head: ['Tool or area', 'Skills demonstrated'],
          rows: [
            ['Microsoft Power BI', 'Executive dashboard development, interactive reporting, KPI visualisation'],
            ['DAX', 'Business calculations, dynamic measures, workforce performance metrics'],
            ['Power Query', 'Data transformation, cleaning and preparation'],
            ['Data modelling', 'Relationships, structured analytical models, filter context'],
            ['Drill-through and navigation', 'Detailed analysis, interactive navigation, business exploration'],
            ['Data visualisation', 'Executive reporting, information hierarchy, KPI presentation'],
            ['Business intelligence', 'KPI framework development, analytical reporting, decision support'],
            ['People analytics', 'Workforce planning, retention analysis, attrition monitoring'],
            ['Data validation', 'Metric consistency, reporting accuracy, data quality checks'],
          ],
        },
      ],
      impact: [
        {
          title: 'My role',
          list: [
            'Translated complex business and leadership reporting requirements into a structured, interactive dashboard',
            'Identified and consolidated the critical workforce KPIs for executive decision-making',
            'Developed a hierarchical reporting structure across enterprise, Head Office, Branch, senior management and HR',
            'Built the KPI calculation logic and the analytical framework for summary and employee-level analysis',
            'Designed an executive-friendly report with clear visual hierarchy, segment comparisons and drill-through',
            'Established a foundation for data-driven discussions on workforce planning, retention and resource allocation',
          ],
        },
      ],
    },
    links: {
      github: 'https://github.com/your-github-username/leadership-dashboard',
      demo: '',
      docs: '',
    },
  },

  {
    slug: 'payout-sanity-check-dashboard',
    title: 'Payout and Movement Eligibility Sanity Check',
    tagline: 'A dashboard that checks payouts and movement eligibility before they go out.',
    summary: 'A dashboard for sanity checks on payouts and employee movement eligibility. [ADD: one or two sentences on what it checks and who uses it]',
    tags: ['Power BI', 'Data validation', 'Reporting'],
    visual: 'dashboard',
    image: '',
    highlights: ['Sanity checks on payouts', 'Movement eligibility checks', '[ADD: one more highlight]'],
    overview: {
      purpose: '[ADD: why this dashboard was needed]',
      problem: '[ADD: what went wrong or took time before]',
      objectives: ['[ADD: objective]', '[ADD: objective]'],
      audience: '[ADD: who uses it]',
    },
    problemIdentification: ['[ADD: describe the situation that led to this dashboard]'],
    architecture: {
      summary: '[ADD: how data flows into the dashboard and what checks are applied]',
      components: [{ name: 'Data sources', detail: '[ADD]' }, { name: 'Checks', detail: '[ADD: which payout and eligibility rules are checked]' }, { name: 'Report', detail: '[ADD]' }],
      stack: [{ group: 'Reporting', items: ['[ADD: tool, e.g. Power BI]'] }],
      decisions: [{ title: '[ADD: a key decision]', detail: '[ADD: why]' }],
    },
    workflow: [
      { stage: 'input', title: 'Gather payout data', detail: '[ADD]' },
      { stage: 'processing', title: 'Prepare data', detail: '[ADD]' },
      { stage: 'logic', title: 'Apply checks', detail: '[ADD]' },
      { stage: 'implementation', title: 'Build dashboard', detail: '[ADD]' },
      { stage: 'output', title: 'Review and correct', detail: '[ADD]' },
    ],
    impact: {
      solved: '[ADD]',
      operational: '[ADD]',
      efficiency: '[ADD]',
      productivity: '[ADD]',
      decisions: '[ADD]',
      scalability: '[ADD]',
      metrics: [],
    },
    links: {
      github: 'https://github.com/your-github-username/payout-sanity-check-dashboard',
      demo: '',
      docs: '',
    },
  },

  {
    slug: 'criminal-record-automation',
    title: 'Criminal Record Automation',
    tagline: 'Candidate background checks submitted and filed with far less manual effort.',
    summary:
      'A Python tool that takes candidate IDs from a tracker spreadsheet, submits them to the chosen verification vendor, collects the reports and files each one in the HR document system.',
    tags: ['Python', 'Excel', 'Browser automation', 'Desktop dashboard'],
    visual: 'shield',
    image: '',
    highlights: [
      'Reads candidate IDs straight from the tracker',
      'One dashboard for every vendor, with a live log',
      'Produces an Excel check of what was uploaded',
    ],
    overview: {
      purpose: 'Automate the end-to-end handling of criminal record verification reports for candidates.',
      problem:
        'Verification involves several vendors, each with its own site and login, and every resulting report must be downloaded, named correctly and uploaded to the right employee record.',
      objectives: [
        'Select candidates from the tracker and extract their IDs automatically',
        'Submit the IDs to the chosen vendor',
        'Download the vendor reports once ready',
        'Upload each report to the correct employee record using the required file naming',
        'Produce an Excel check showing which files were uploaded',
      ],
      audience: 'HR operations teams managing candidate verification.',
    },
    problemIdentification: [
      'Candidates are tracked in a spreadsheet, vendors work on their own portals, and reports return as zipped batches with one PDF per candidate.',
      'Moving IDs into a vendor site, waiting for the reports, then renaming and uploading each PDF to the right employee record is a long chain of small manual steps where one slip puts a report on the wrong record.',
    ],
    architecture: {
      summary:
        'A desktop dashboard collects the vendor, the input and the credentials, then runs a vendor-specific automation script that hands reports to a common upload step.',
      components: [
        { name: 'Dashboard', detail: 'Select vendor, browse the tracker, see the ID count, enter credentials at start and follow a step-by-step log.' },
        { name: 'Excel reader', detail: 'Reads the tracker and extracts the candidate IDs by the chosen ID type.' },
        { name: 'Vendor scripts', detail: 'One automation script per vendor, because each site has a different flow.' },
        { name: 'Upload step', detail: 'Names and uploads each report to the right employee record, then writes the check file.' },
      ],
      stack: [
        { group: 'Language', items: ['Python'] },
        { group: 'Data', items: ['Excel tracker input', 'Excel check output'] },
        { group: 'Automation', items: ['Browser automation per vendor'] },
        { group: 'Interface', items: ['Desktop dashboard'] },
      ],
      decisions: [
        { title: 'Vendor chosen first', detail: 'The inputs the dashboard asks for depend on the vendor, which keeps each flow simple.' },
        { title: 'One script per vendor', detail: 'Vendor sites differ, so isolating each flow means one change cannot break the others.' },
        { title: 'Credentials at run time', detail: 'Logins are requested when a run starts instead of being stored in the code.' },
      ],
    },
    workflow: [
      { stage: 'input', title: 'Select candidates', detail: 'Pick the vendor and the tracker file. The tool extracts the candidate IDs and shows the count.' },
      { stage: 'processing', title: 'Prepare the submission', detail: 'IDs are joined into the format the vendor site accepts and credentials are collected.' },
      { stage: 'logic', title: 'Run the vendor flow', detail: 'The vendor-specific script submits the lot, waits for the reports and downloads the batch.' },
      { stage: 'implementation', title: 'File each report', detail: 'Each candidate PDF is renamed to the required convention and uploaded to the matching employee record.' },
      { stage: 'output', title: 'Verification check', detail: 'An Excel file lists which candidate files were uploaded, and the log records every step.' },
    ],
    impact: {
      solved: 'A long chain of manual submit, download, rename and upload steps across several vendor sites.',
      operational: 'One dashboard and one consistent filing process for every vendor.',
      efficiency: '[ADD: time per batch before and after, once measured]',
      productivity: 'Reports are filed to the right records without hand-copying, which reduces avoidable rework.',
      decisions: 'The Excel check shows at a glance which candidates have reports on file.',
      scalability: 'There is no limit on IDs per submission, and a new vendor is added as a new script.',
      metrics: [],
    },
    links: {
      github: 'https://github.com/your-github-username/criminal-record-automation',
      demo: '',
      docs: '',
    },
  },
]

export const getProject = (slug) => projects.find((p) => p.slug === slug)

export const getNeighbours = (slug) => {
  const i = projects.findIndex((p) => p.slug === slug)
  if (i === -1) return { prev: null, next: null }
  return {
    prev: projects[(i - 1 + projects.length) % projects.length],
    next: projects[(i + 1) % projects.length],
  }
}
