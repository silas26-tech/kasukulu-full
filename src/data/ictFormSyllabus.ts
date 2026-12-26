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

// Topic headings and Form placement transcribed from the Ministry of Education /
// Curriculum Development Centre 2024 ICT Form 1–4 syllabus contents.
export const ICT_FORM_1_TO_4_TOPICS: IctFormTopic[] = [
  // Form 1
  { id: 'ict-f1-01', form: 'Form 1', unit: '1.1 Introduction to ICT', title: '1.1 Introduction to ICT', summary: 'Explore the history of computers, basic ICT concepts, common ICT tools and how ICT is used in everyday life.', keyPoints: ['Describe the evolution of computers and the purpose of ICT tools', 'Explain how ICT is applied in education, communication and daily activities'] },
  { id: 'ict-f1-03', form: 'Form 1', unit: '1.2 Components of Computer Systems', title: '1.2 Components of Computer Systems', summary: 'Identify computer hardware and software, explain their functions and use common application software.', keyPoints: ['Identify hardware such as the CPU, memory, input and output devices', 'Distinguish system, application and utility software'] },
  { id: 'ict-f1-06', form: 'Form 1', unit: '1.3 File Management', title: '1.3 File Management', summary: 'Create, name, organise and manage files and folders safely.', keyPoints: ['Use suitable file and folder naming conventions', 'Copy, move, search, organise and back up files safely'] },
  { id: 'ict-f1-07', form: 'Form 1', unit: '1.4 Basics of Internet and Online Tools', title: '1.4 Basics of Internet and Online Tools', summary: 'Understand how the internet works and use browsers, search tools and online learning services safely.', keyPoints: ['Explain basic internet and networking concepts', 'Use online tools and apply basic online safety practices'] },
  { id: 'ict-f1-08', form: 'Form 1', unit: '1.5 Digital Literacy', title: '1.5 Digital Literacy', summary: 'Use digital devices and services appropriately, responsibly and safely for learning and everyday tasks.', keyPoints: ['Identify and use common digital devices', 'Practise responsible, safe and effective use of digital technology'] },
  { id: 'ict-f1-09', form: 'Form 1', unit: '1.6 ICT in Business', title: '1.6 ICT in Business', summary: 'Explore how businesses use ICT to communicate, keep records, manage information and support business activities.', keyPoints: ['Identify examples of ICT use in business', 'Explain how digital tools support business operations'] },

  // Form 2
  { id: 'ict-f2-01', form: 'Form 2', unit: '2.1 File Management', title: '2.1 File Management', summary: 'Extend file-management skills by compressing and encrypting files and folders.', keyPoints: ['Compress and extract files and folders', 'Encrypt files and folders to protect information'] },
  { id: 'ict-f2-02', form: 'Form 2', unit: '2.2 Productivity Tools', title: '2.2 Productivity Tools', summary: 'Use productivity software to create, format, organise and present information for school and everyday tasks.', keyPoints: ['Use word-processing, spreadsheet and presentation tools', 'Choose suitable productivity features for a given task'] },
  { id: 'ict-f2-07', form: 'Form 2', unit: '2.3 Digital Literacy', title: '2.3 Digital Literacy', summary: 'Develop effective and responsible digital practices when using devices, software and online services.', keyPoints: ['Apply digital skills to learning and communication tasks', 'Use digital tools safely and responsibly'] },
  { id: 'ict-f2-08', form: 'Form 2', unit: '2.4 ICT in Business', title: '2.4 ICT in Business', summary: 'Apply ICT knowledge to business activities, including digital communication, information handling and business services.', keyPoints: ['Describe how ICT supports business activities', 'Select suitable digital tools for business tasks'] },

  // Form 3
  { id: 'ict-f3-01', form: 'Form 3', unit: '3.1 Website Design', title: '3.1 Website Design', summary: 'Explore website design and create web pages that communicate information clearly.', keyPoints: ['Plan the structure and content of a website', 'Create and organise web pages using suitable design tools'] },
  { id: 'ict-f3-02', form: 'Form 3', unit: '3.2 Cloud Computing', title: '3.2 Cloud Computing', summary: 'Understand cloud computing and use cloud services to store, access and share information.', keyPoints: ['Explain cloud computing and common cloud services', 'Use cloud tools to store and share digital information'] },
  { id: 'ict-f3-07', form: 'Form 3', unit: '3.3 Productivity Tools', title: '3.3 Productivity Tools', summary: 'Apply productivity software to create and manage information for different purposes.', keyPoints: ['Use suitable productivity applications and features', 'Organise and present information clearly'] },
  { id: 'ict-f3-08', form: 'Form 3', unit: '3.4 Cybersecurity', title: '3.4 Cybersecurity', summary: 'Recognise cybersecurity risks and apply measures that protect devices, accounts, networks and information.', keyPoints: ['Identify common cyber threats and vulnerabilities', 'Apply safe practices to protect digital information'] },

  // Form 4
  { id: 'ict-f4-10', form: 'Form 4', unit: '4.1 Computer Networking', title: '4.1 Computer Networking', summary: 'Understand computer networks and how connected devices communicate and share resources.', keyPoints: ['Describe network types, components and purposes', 'Explain how devices and resources communicate over a network'] },
  { id: 'ict-f4-11', form: 'Form 4', unit: '4.2 Cloud Computing', title: '4.2 Cloud Computing', summary: 'Apply cloud-computing concepts and evaluate the use of cloud services for storing and accessing information.', keyPoints: ['Explain cloud services and their uses', 'Consider benefits, risks and responsible use of cloud systems'] },
  { id: 'ict-f4-12', form: 'Form 4', unit: '4.3 Cybersecurity', title: '4.3 Cybersecurity', summary: 'Apply cybersecurity principles to protect information systems and respond responsibly to digital risks.', keyPoints: ['Recognise security threats and protective measures', 'Apply responsible security practices'] },
  { id: 'ict-f4-13', form: 'Form 4', unit: '4.4 Digital Citizenship', title: '4.4 Digital Citizenship', summary: 'Demonstrate responsible, ethical and safe participation in digital communities.', keyPoints: ['Explain digital rights, responsibilities and online etiquette', 'Protect privacy and respect others when using digital platforms'] },
];

export function normalizeIctForm(gradeOrForm?: string): IctOLevelForm {
  const value = (gradeOrForm || '').trim().toLowerCase();
  const formMatch = /^form\\s*([1-4])$/.exec(value);
  if (formMatch) return `Form ${formMatch[1]}` as IctOLevelForm;

  const gradeMatch = /^(?:grade\\s*)?(8|9|10|11)$/.exec(value);
  if (gradeMatch) return `Form ${Number(gradeMatch[1]) - 7}` as IctOLevelForm;

  // Do not guess Form 4 for an unknown input.
  return 'Form 1';
}

export function getIctTopicsForLearner(gradeOrForm?: string): IctFormTopic[] {
  const targetForm = normalizeIctForm(gradeOrForm);
  return ICT_FORM_1_TO_4_TOPICS.filter((topic) => topic.form === targetForm);
}
