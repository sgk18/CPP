import { Faculty, Student } from "@/types";

export const faculties: Faculty[] = [
  {
    name: "Dr. Abilash K",
    role: "Assistant Professor",
    department: "School of Psychological Sciences",
    campus: "Bangalore Yeshwanthpur Campus",
    image: "/assets/dr_abilash_k.jpg",
    link: "https://christuniversity.in/psychology/faculty-details/NzAyNA==/ODAx"
  },
  {
    name: "Dr Priya Vinod",
    role: "Associate Professor & Program Coordinator (BBA Finance and Marketing Analytics)",
    department: "School of Business and Management",
    campus: "Christ University",
    image: "/assets/dr_priya_vinod.jpg",
    link: "https://christuniversity.in/dept/faculty-details/NzA2MQ==/ODA5"
  },
  {
    name: "Dr. Padmakumar MM",
    role: "Associate Professor",
    department: "Media Studies",
    campus: "Bangalore Campus",
    image: "/assets/dr_padmakumar_mm.jpg",
    link: "https://christuniversity.in/dept/faculty-details/MTcx/NTk="
  },
  {
    name: "Dr. Rohini V",
    role: "Professor",
    department: "Computer Science",
    campus: "Bangalore Campus",
    image: "https://ui-avatars.com/api/?name=Dr+Rohini+V&background=1a5f7a&color=fff&size=512",
    link: "https://christuniversity.in/dept/faculty-details/MTk2/NjI="
  }
];

export const students: Student[] = [
  // Coordinator
  {
    name: "Abishek Chetty",
    role: "Student Coordinator",
    class: "Centre for Peace Praxis",
    image: "/assets/abishek_chetty.jpg",
    isCoordinator: true
  },
  {
    name: "Elisa Chrisilda Joy",
    role: "Student Coordinator",
    class: "Centre for Peace Praxis",
    image: "",
    isCoordinator: true
  },
  // Core Team Heads
  {
    name: "Shivang Sharma",
    role: "Head of Logistics",
    class: "Centre for Peace Praxis",
    image: "/assets/shivang_sharma.jpg"
  },
  {
    name: "Souvik Roy",
    role: "Head of Documentation",
    class: "Centre for Peace Praxis",
    image: "/assets/souvik_roy.jpg"
  },
  {
    name: "Priyadarshini S",
    role: "Head of Events & Guest Relations",
    class: "Centre for Peace Praxis",
    image: "/assets/priyadarshini_s.jpg"
  },
  {
    name: "Naveen Kumar S",
    role: "Head of Media",
    class: "Centre for Peace Praxis",
    image: "/assets/naveen_kumar_s_v2.jpg"
  },
  // Web Developers
  {
    name: "SURYACHALAM V M",
    role: "Web Developer",
    class: "4BScCM",
    image: "/assets/suryachalam.jpg",
    linkedin: "https://www.linkedin.com/in/suryachalam/",
    github: "https://github.com/sgk18"
  },
  {
    name: "DHINESH KARTHIK R",
    role: "Web Developer",
    class: "4BScCM",
    image: "/assets/dhinesh_karthik_v3.png",
    linkedin: "https://www.linkedin.com/in/dhineshkarthik2007/",
    github: "https://github.com/DhineshkarthikR"
  },
  {
    name: "BHARGAV SHREE RAJ G",
    role: "Web Developer",
    class: "4BScCM",
    image: "/assets/bhargav_shree_raj.jpg",
    linkedin: "https://www.linkedin.com/in/bhargav-shree-raj-g-9223473a9/",
    github: "https://github.com/Bhargav120606"
  }
];

export const fellows: Student[] = [
  { name: "Ravi Ranjan Sharma", role: "Fellow", class: "", image: "/assets/ravi_ranjan_sharma_v2.jpg" },
  { name: "Shiv Shukla", role: "Fellow", class: "", image: "/assets/shiv_shukla.jpg" }
];

export const coreCommittee: Student[] = [
  { name: "Shaik Umme Kulsum", role: "Core Member", class: "", image: "" },
  { name: "Lavanya Sondhi", role: "Core Member", class: "", image: "" },
  { name: "Shivangi Bisht", role: "Core Member", class: "", image: "" },
  { name: "Ananya Ghosh", role: "Core Member", class: "", image: "" },
  { name: "Vardaan Sharma", role: "Core Member", class: "", image: "" },
  { name: "Mehta Prasoon", role: "Core Member", class: "", image: "" },
  { name: "Mahek Prajapat K.", role: "Core Member", class: "", image: "" },
  { name: "Aarav Kansara", role: "Core Member", class: "", image: "" },
  { name: "Varnika Bali", role: "Core Member", class: "", image: "" },
  { name: "Vidhi Agarwal", role: "Core Member", class: "", image: "" },
  { name: "Shreya Bose", role: "Core Member", class: "", image: "" },
  { name: "Venu Madhav Mannem", role: "Core Member", class: "", image: "" },
  { name: "Madhumitha Ramachandran", role: "Core Member", class: "", image: "" },
  { name: "Jisha Rani A S", role: "Core Member", class: "", image: "" },
  { name: "Elisha Pamel King", role: "Core Member", class: "", image: "" },
  { name: "Swathi Sumod", role: "Core Member", class: "", image: "" },
  { name: "Khushi Gupta", role: "Core Member", class: "", image: "" },
  { name: "A. Sathwik Raja Bose", role: "Core Member", class: "", image: "" },
  { name: "Upamanyu Lahiri", role: "Core Member", class: "", image: "" },
  { name: "Apoorv Shrivastava", role: "Core Member", class: "", image: "" },
  { name: "Lerissa Thomas", role: "Core Member", class: "", image: "" }
];
