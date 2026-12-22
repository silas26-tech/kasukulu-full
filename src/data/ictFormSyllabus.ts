import type { SyllabusTopic } from './curriculum.ts';

export type IctOLevelForm = 'Form 1' | 'Form 2' | 'Form 3' | 'Form 4';

export interface IctFormTopic extends Partial<SyllabusTopic> {
  id: string;
  form: IctOLevelForm;
  unit: string;
  title: string;
  summary: string;
  keyPoints?: string[];
}

export const ICT_FORM_1_TO_4_TOPICS: IctFormTopic[] = [
  // Form 1 — headings follow the Ministry's 2024 syllabus.
  { id: 'ict-f1-01', form: 'Form 1', unit: '1.1 Introduction to ICT', title: '1.1 Introduction to ICT', summary: 'Explore the role of information and communication technology in everyday life and identify common ICT tools and their uses.', keyPoints: ['Explain how ICT supports communication, education and business', 'Identify common ICT tools and describe their purposes'] },
  { id: 'ict-f1-02', form: 'Form 1', unit: '1.2 Basic Computer Skills', title: '1.2 Basic Computer Skills', summary: 'Develop foundational skills for using computer software applications, including word processing and spreadsheets.', keyPoints: ['Create and format a simple document', 'Enter and format data in a basic spreadsheet'] },
  { id: 'ict-f1-03', form: 'Form 1', unit: '1.3 Types and Components of Computer Systems', title: '1.3 Types and Components of Computer Systems', summary: 'Identify computer hardware and explain the roles of key components, including the CPU, memory and peripheral devices.', keyPoints: ['Distinguish internal and external hardware', 'Explain the functions of CPU, RAM, ROM and peripheral devices'] },
  { id: 'ict-f1-04', form: 'Form 1', unit: '1.4 Input and Output Devices', title: '1.4 Input and Output Devices', summary: 'Recognise input and output devices and demonstrate how they are used to communicate with a computer system.', keyPoints: ['Classify devices as input or output', 'Explain and demonstrate the use of common devices'] },
  { id: 'ict-f1-05', form: 'Form 1', unit: '1.5 Utility Tools', title: '1.5 Utility Tools', summary: 'Use basic utility tools and software applications to perform common computer tasks and maintain files and systems.', keyPoints: ['Identify common utility tools and their purposes', 'Choose suitable software tools for routine tasks'] },
  { id: 'ict-f1-06', form: 'Form 1', unit: '1.6 File Management', title: '1.6 File Management', summary: 'Organise files and folders, use appropriate file names, and practise safe file handling and backup.', keyPoints: ['Create folders and manage files safely', 'Rename, copy, move, delete and back up files'] },
  { id: 'ict-f1-07', form: 'Form 1', unit: '1.7 Basic Internet and Online Tools', title: '1.7 Basic Internet and Online Tools', summary: 'Understand the internet, use browsers and online tools, and apply safe practices when searching and communicating online.', keyPoints: ['Navigate websites and use search tools', 'Apply basic online safety practices'] },
  { id: 'ict-f1-08', form: 'Form 1', unit: '1.8 Digital Literacy', title: '1.8 Digital Literacy', summary: 'Use digital devices and services responsibly, securely and ethically for learning and everyday activities.', keyPoints: ['Demonstrate responsible use of digital tools', 'Recognise privacy, safety and ethical responsibilities online'] },
  { id: 'ict-f1-09', form: 'Form 1', unit: '1.9 Introduction to ICT in Business', title: '1.9 Introduction to ICT in Business', summary: 'Examine how businesses use ICT for communication, financial management, e-commerce and record keeping.', keyPoints: ['Give examples of ICT use in business operations', 'Explain how digital tools support financial records and entrepreneurship'] },

  // Form 2
  { id: 'ict-f2-01', form: 'Form 2', unit: '2.1 File Management', title: '2.1 File Management', summary: 'Manage files more effectively through compression, encryption, backup and restoration.', keyPoints: ['Compress and extract files and folders', 'Encrypt files and create reliable backups'] },
  { id: 'ict-f2-02', form: 'Form 2', unit: '2.2 Layout', title: '2.2 Layout', summary: 'Create professional documents using page layout features such as margins, orientation, columns, images and headers.', keyPoints: ['Customise document page layouts', 'Design clear reports, flyers and other publications'] },
  { id: 'ict-f2-03', form: 'Form 2', unit: '2.3 Spreadsheets', title: '2.3 Spreadsheets', summary: 'Create spreadsheets, enter and organise data, apply basic functions and format information for analysis.', keyPoints: ['Use functions such as SUM, AVERAGE and COUNT', 'Sort, format and present spreadsheet data'] },
  { id: 'ict-f2-04', form: 'Form 2', unit: '2.4 Digital Communication Tools', title: '2.4 Digital Communication Tools', summary: 'Use email and instant messaging for effective communication, including attachments, organisation and appropriate etiquette.', keyPoints: ['Send, receive and organise email messages', 'Communicate responsibly using email and messaging tools'] },
  { id: 'ict-f2-05', form: 'Form 2', unit: '2.5 Database Basics', title: '2.5 Database Basics', summary: 'Understand database structures and retrieve information using basic database queries.', keyPoints: ['Distinguish tables, fields and records', 'Create simple queries to retrieve and organise data'] },
  { id: 'ict-f2-06', form: 'Form 2', unit: '2.6 Digital Financial Tools', title: '2.6 Digital Financial Tools', summary: 'Use digital tools such as online banking, mobile money and financial applications to manage transactions and budgets.', keyPoints: ['Identify common digital financial tools', 'Apply safe practices when managing digital transactions and budgets'] },

  // Form 3
  { id: 'ict-f3-01', form: 'Form 3', unit: '3.1 Website Authoring', title: '3.1 Website Authoring', summary: 'Create and style basic web pages using HTML and CSS, including navigation and multimedia elements.', keyPoints: ['Structure web pages with HTML', 'Apply CSS and embed appropriate media'] },
  { id: 'ict-f3-02', form: 'Form 3', unit: '3.2 Cloud Computing', title: '3.2 Cloud Computing', summary: 'Use cloud platforms to store, share and collaborate on digital files, while evaluating benefits and limitations.', keyPoints: ['Upload, organise and share files in cloud services', 'Explain advantages and challenges of cloud storage'] },
  { id: 'ict-f3-03', form: 'Form 3', unit: '3.3 Spreadsheets', title: '3.3 Spreadsheets', summary: 'Use intermediate spreadsheet functions, charts and conditional formatting to analyse and present data.', keyPoints: ['Apply functions such as COUNT, MIN and MAX', 'Create charts and use conditional formatting'] },
  { id: 'ict-f3-04', form: 'Form 3', unit: '3.4 Introduction to Programming', title: '3.4 Introduction to Programming', summary: 'Develop basic programming logic using variables, loops and functions in a beginner-friendly language.', keyPoints: ['Explain basic programming concepts', 'Write and test simple programs using Scratch or Python'] },
  { id: 'ict-f3-05', form: 'Form 3', unit: '3.5 Digital Security', title: '3.5 Digital Security', summary: 'Recognise common cyber threats and apply basic security measures to protect devices, accounts and information.', keyPoints: ['Identify threats such as viruses and phishing', 'Use strong passwords, antivirus tools and safe browsing practices'] },
  { id: 'ict-f3-06', form: 'Form 3', unit: '3.6 E-commerce and Online Business', title: '3.6 E-commerce and Online Business', summary: 'Explore online business models and digital marketing, and plan a simple online business platform.', keyPoints: ['Describe how e-commerce platforms support buying and selling', 'Develop a simple online business idea and promotion plan'] },

  // Form 4
  { id: 'ict-f4-01', form: 'Form 4', unit: '4.1 Website Authoring', title: '4.1 Website Authoring', summary: 'Develop responsive multipage websites using advanced HTML and CSS, navigation and interactive elements.', keyPoints: ['Create multipage websites with navigation and forms', 'Apply responsive layouts, animations and transitions'] },
  { id: 'ict-f4-02', form: 'Form 4', unit: '4.2 File Management', title: '4.2 File Management', summary: 'Secure files through encryption and password protection, and restore information from backups.', keyPoints: ['Apply file security and encryption methods', 'Restore files from a backup'] },
  { id: 'ict-f4-03', form: 'Form 4', unit: '4.3 Spreadsheets', title: '4.3 Spreadsheets', summary: 'Use advanced spreadsheet functions and tools to analyse, summarise and visualise large datasets.', keyPoints: ['Use VLOOKUP, INDEX and MATCH', 'Create pivot tables, charts and data visualisations'] },
  { id: 'ict-f4-04', form: 'Form 4', unit: '4.4 Advanced Programming Concepts', title: '4.4 Advanced Programming Concepts', summary: 'Apply object-oriented programming principles to design and implement software solutions.', keyPoints: ['Explain classes, objects, inheritance and polymorphism', 'Write programs using object-oriented principles'] },
  { id: 'ict-f4-05', form: 'Form 4', unit: '4.5 Data Analysis and Visualization', title: '4.5 Data Analysis and Visualization', summary: 'Use Python data tools to clean, analyse and visualise datasets and communicate findings.', keyPoints: ['Prepare and analyse data using Python libraries', 'Create graphs and reports to present findings'] },
  { id: 'ict-f4-06', form: 'Form 4', unit: '4.6 Advanced Networking', title: '4.6 Advanced Networking', summary: 'Examine network protocols and cloud systems and understand how they support secure data communication.', keyPoints: ['Explain the purpose of protocols such as TCP/IP and HTTP', 'Evaluate cloud-based systems and their challenges'] },
  { id: 'ict-f4-07', form: 'Form 4', unit: '4.7 Cybersecurity', title: '4.7 Cybersecurity', summary: 'Understand ethical hacking principles and distinguish authorised security testing from malicious activity.', keyPoints: ['Explain ethical responsibilities in cybersecurity', 'Identify safe, legal approaches to security testing'] },
  { id: 'ict-f4-08', form: 'Form 4', unit: '4.8 Cybersecurity in Finance', title: '4.8 Cybersecurity in Finance', summary: 'Identify risks in digital finance, including online fraud, and apply measures that protect financial transactions.', keyPoints: ['Recognise common digital financial fraud risks', 'Apply secure transaction and account-protection practices'] },
  { id: 'ict-f4-09', form: 'Form 4', unit: '4.9 Financial Data Management', title: '4.9 Financial Data Management', summary: 'Use spreadsheets and databases to record, organise and analyse financial information.', keyPoints: ['Maintain income, expense and budget records using ICT', 'Analyse financial data using tables, graphs and charts'] },
];

export function normalizeIctForm(gradeOrForm?: string): IctOLevelForm {
  const value = (gradeOrForm || '').trim().toLowerCase();
  if (value.includes('1') || value.includes('grade 8')) return 'Form 1';
  if (value.includes('2') || value.includes('grade 9')) return 'Form 2';
  if (value.includes('4') || value.includes('grade 11')) return 'Form 4';
  if (value.includes('3') || value.includes('grade 10')) return 'Form 3';
  return 'Form 4';
}

export function getIctTopicsForLearner(gradeOrForm?: string): IctFormTopic[] {
  const targetForm = normalizeIctForm(gradeOrForm);
  return ICT_FORM_1_TO_4_TOPICS.filter((topic) => topic.form === targetForm);
}
