// One list, in the order shown on the page.
// logo: file name in public/logos (without the ending). If the file is missing, the initials are shown.
// view: the link behind the certificate icon. With '' the icon is grey until a link is added.
// courses: the row opens and shows them. A course can be a name, or [name, link to its proof].
const coursera = (id) => `https://coursera.org/verify/${id}`
const sap = (id) => `https://badger.learning.sap.com/verify/${id}`

export const certificates = [
  {
    title: 'Financial Planning and Analysis with AI Skills', by: 'IBM', type: 'Professional Certificate', when: 'Dec 2026', logo: 'ibm', initials: 'IBM', view: coursera('professional-cert/7GUY62T0RLNE'),
    courses: ['Financial Planning & Analysis (FP&A): Foundations', 'Budgeting & Driver-Based Planning', 'FP&A Modeling: Variance Analysis & Forecasting', 'AI for FP&A Automation & Modeling', 'Forecasting & Scenario Development with AI', 'Executive Storytelling & Governance', 'FP&A with AI: Capstone Project'],
  },
  {
    title: 'Google Advanced Data Analytics', by: 'Google', type: 'Professional Certificate', when: 'Dec 2026', logo: 'google', initials: 'G', view: coursera('professional-cert/8GXNEMLNEWW0'),
    courses: ['Foundations of Data Science', 'Go Beyond the Numbers: Translate Data into Insights', 'The Power of Statistics', 'Regression Analysis: Simplify Complex Data Relationships', 'The Nuts and Bolts of Machine Learning', 'Google Advanced Data Analytics Capstone', 'Accelerate Your Job Search with AI'],
  },
  {
    title: 'Business and Financial Modeling', by: 'Wharton Online', type: 'Specialization', when: 'Dec 2026', logo: 'wharton', initials: 'W', view: coursera('specialization/7U32DX5D7Z17'),
    courses: ['Fundamentals of Quantitative Modeling', 'Introduction to Spreadsheets and Models', 'Modeling Risk and Realities', 'Decision-Making and Scenarios', 'Wharton Business and Financial Modeling Capstone'],
  },
  {
    title: 'Power BI Data Analyst', by: 'Microsoft', type: 'Professional Certificate', when: '2026', logo: 'power-bi', initials: 'M', view: '',
    courses: ['Preparing Data for Analysis with Microsoft Excel', 'Harnessing the Power of Data with Power BI', 'Extract, Transform and Load Data in Power BI', 'Data Modeling in Power BI', 'Data Analysis and Visualization with Power BI', 'Creative Designing in Power BI', 'Deploy and Maintain Power BI Assets and Capstone project', 'Microsoft PL-300 Exam Preparation and Practice'],
  },
  {
    title: 'Discovering Finance', by: 'SAP', type: 'Learning path', when: 'Dec 2026', initials: 'SAP', logo: 'sap', view: '', note: 'Beginner course badges, not an SAP certification.',
    courses: [
      ['Record to Report', sap('xudin-nalok-gaser-vurim-dycyn')],
      ['Payables Management', sap('xipem-bupyb-bibif-funoh-ryvef')],
      ['Receivables Management', sap('xybov-vamin-lolov-nyvof-sivug')],
      ['Asset Accounting', sap('xidif-temic-lusog-rinol-hicik')],
      ['Cost Management and Profitability Analysis', sap('xibal-curum-myvus-botof-hevyk')],
      ['Consolidation with Group Reporting', sap('xukev-kycoh-dokic-guduc-gafic')],
      ['SAP Business AI in Finance Processes', sap('xapyk-nykec-vicuf-gideh-lidok')],
    ],
  },
  {
    title: 'Business Analytics', by: 'Wharton Online', type: 'Specialization', when: 'Dec 2026', logo: 'wharton', initials: 'W', view: coursera('specialization/OIZVOGX0ZSKG'),
    courses: ['Customer Analytics', 'Operations Analytics', 'People Analytics', 'Accounting Analytics', 'Business Analytics Capstone'],
  },
  {
    title: 'Microsoft Excel with Copilot', by: 'Microsoft', type: 'Professional Certificate', when: 'May 2026', logo: 'excel', initials: 'M', view: coursera('professional-cert/6JUFS98KGNMK'),
    courses: ['Excel and Copilot Fundamentals', 'Data Cleaning & Processing with Copilot in Excel', 'Advanced Data Analysis & Visualization with Copilot in Excel', 'Automation & Advanced Techniques with Copilot in Excel'],
  },
  {
    title: 'Google Data Analytics', by: 'Google', type: 'Professional Certificate', when: 'Apr 2026', logo: 'google', initials: 'G', view: coursera('professional-cert/USZ19BMEK9HF'),
    courses: ['Foundations: Data, Data, Everywhere', 'Ask Questions to Make Data-Driven Decisions', 'Prepare Data for Exploration', 'Process Data from Dirty to Clean', 'Analyze Data to Answer Questions', 'Share Data Through the Art of Visualization', 'Introduction to Data Analysis Using Python', 'Google Data Analytics Capstone: Complete a Case Study', 'Accelerate Your Job Search with AI'],
  },
  { title: 'Financial Analysis and Modeling', by: 'CFI', type: 'Professional Certificate', when: 'May 2026', logo: 'cfi', initials: 'CFI', view: '' },
  { title: 'Excel Time Series Models for Business Forecasting', by: 'Macquarie University', when: 'Dec 2026', logo: 'macquarie', initials: 'MQ', view: coursera('5Y4QSCJFSFZZ') },
  { title: 'Supply Chain Management and Analytics', by: 'Unilever', when: 'Dec 2026', logo: 'unilever', initials: 'U', view: coursera('5OWTNH57MONL') },
  { title: 'Private Equity and Venture Capital', by: 'Università Bocconi', when: 'Apr 2026', logo: 'bocconi', initials: 'UB', view: '' },
  { title: '8 Finance Essentials', by: 'LSEG', when: 'Apr 2026', logo: 'lseg', initials: 'LSEG', view: '' },
  { title: 'Building with the Claude API', by: 'Anthropic', when: 'Apr 2026', logo: 'anthropic', initials: 'A', view: '' },
  { title: 'Amazon QuickSight, parts 1 and 2', by: 'AWS', when: 'Apr 2026', logo: 'quicksight', initials: 'AWS', view: '' },
  { title: 'Cloud Practitioner Essentials', by: 'AWS', when: 'May 2026', logo: 'aws', initials: 'AWS', view: '' },
]
