export const profile = {
  name: 'Robert Emanuel',
  handle: 'officialpog',
  email: 'robertemmny@gmail.com',
  bio: 'Cybersecurity and Digital Forensics Engineering student at the University of Dodoma, working across digital forensics, offensive security labs and full-stack development.',
  focus: ['Digital Forensics', 'AppSec', 'Network Security', 'Full-Stack'],
  platforms: ['TryHackMe', 'Hack The Box', 'PicoCTF', 'GitHub'],
};

export const socials = [
  { label: 'GitHub', url: 'https://github.com/officialpog' },
  { label: 'WhatsApp', url: 'https://api.whatsapp.com/send/?phone=255695493851' },
  { label: 'Instagram', url: 'https://www.instagram.com/robert_bobby006' },
];

export type Category = 'Forensics' | 'Offensive / CTF' | 'Full-Stack Tools';

export interface Project {
  title: string;
  category: Category;
  status: 'LIVE' | 'LAB' | 'COURSEWORK' | 'PROJECT';
  summary: string;
  notes: string[];
  stack: string[];
  demo?: string;
  source?: string;
}

export const projects: Project[] = [
  { title: 'MR. ROBOT Scanner', category: 'Full-Stack Tools', status: 'LIVE', summary: 'Web security scanner that turns scan results into PDF reports.', notes: ['FastAPI back end with sign-in and rate limiting.', 'Port scanning, CVE checks and SSL analysis.', 'Scan only systems you are authorised to test.'], stack: ['FastAPI', 'Nmap', 'Nuclei', 'PostgreSQL'], demo: 'https://mr-robot-scanner.vercel.app/' },
  { title: 'SQLite Mobile Forensics', category: 'Forensics', status: 'LAB', summary: 'Examining browser and chat databases, including deletion behaviour.', notes: ['Analysed a Chrome database and a contacts and messages database.', 'Inspected deletion behaviour and PRAGMA settings.', 'Documented the work in a lab report.'], stack: ['SQLite', 'Chrome artifacts'] },
  { title: 'DNS / DHCP Penetration Test', category: 'Offensive / CTF', status: 'LAB', summary: 'Assessment of an intentionally vulnerable machine in a lab.', notes: ['Kali Linux attacker against Metasploitable 2.', 'Written up as a formal report.'], stack: ['Kali Linux', 'Metasploitable 2'] },
  { title: 'CTF: ret2win and SAR Grid', category: 'Offensive / CTF', status: 'LAB', summary: 'Binary exploitation and a matrix decryption puzzle.', notes: ['Worked a 32-bit ret2win challenge with pwntools.', 'Built a browser tool to automate the matrix decryption.'], stack: ['pwntools', 'JavaScript'] },
  { title: 'Security Incident Reporting', category: 'Full-Stack Tools', status: 'COURSEWORK', summary: 'A system for reporting security incidents.', notes: ['CP 221/222 project running on Apache.'], stack: ['PHP', 'MySQL', 'XAMPP'] },
  { title: 'Biashara Manage', category: 'Full-Stack Tools', status: 'PROJECT', summary: 'A bilingual business management app.', notes: ['An app for running a business, usable in two languages.'], stack: ['PostgreSQL'] },
];

export const arsenal = [
  { title: 'Offensive & Network', items: ['Nmap', 'Burp Suite', 'Metasploit', 'Wireshark', 'pwntools', 'SQLmap'] },
  { title: 'Forensics & AppSec', items: ['Volatility', 'Autopsy', 'SQLite', 'binwalk', 'Nuclei'] },
  { title: 'Dev & Linux', items: ['React', 'TypeScript', 'PHP', 'FastAPI', 'C++', 'Bash', 'Kali Linux'] },
];
