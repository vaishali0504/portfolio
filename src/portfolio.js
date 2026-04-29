/* Change this file to get your personal Portfolio */

// To change portfolio colors globally go to the  _globalColor.scss file

import emoji from "react-easy-emoji";
import splashAnimation from "./assets/lottie/splashAnimation"; // Rename to your file name for custom animation

// Splash Screen

const splashScreen = {
  enabled: true, // set false to disable splash screen
  animation: splashAnimation,
  duration: 2000 // Set animation duration as per your animation
};

// Summary And Greeting Section

const illustration = {
  animated: true // Set to false to use static SVG
};

const greeting = {
  username: "Vaishali Chauhan",
  title: "Hi all, I'm Vaishali Chauhan",
  subTitle: emoji(
    "I am a Software Engineering student, Data Analyst, and full-stack developer with a strong foundation in building innovative solutions. Experienced in Python (Django), MERN stack development, and data visualization tools like Power BI and Tableau."
  ),
  resumeLink: "",
  displayGreeting: true
};

// Social Media Links

const socialMediaLinks = {
  github: "https://github.com/vaishali0504",
  linkedin: "https://www.linkedin.com/in/vaishali-chauhan/",
  gmail: "rajputvaishali176@gmail.com",
  display: true
};

// Skills Section

const skillsSection = {
  title: "What I do",
  subTitle: "Full-stack software development, data analytics, and intelligent systems.",
  skills: [
    emoji(
      "⚡ Build full-stack applications with Python/Django and the MERN stack."
    ),
    emoji(
      "⚡ Create data visualizations and dashboards using Power BI, Tableau, and SQL."
    ),
    emoji(
      "⚡ Develop reliable REST APIs, database-driven systems, and sensor-integrated robotics."
    )
  ],
  softwareSkills: [
    {
      skillName: "Python",
      fontAwesomeClassname: "fab fa-python"
    },
    {
      skillName: "JavaScript",
      fontAwesomeClassname: "fab fa-js"
    },
    {
      skillName: "React",
      fontAwesomeClassname: "fab fa-react"
    },
    {
      skillName: "Node.js",
      fontAwesomeClassname: "fab fa-node-js"
    },
    {
      skillName: "MongoDB",
      fontAwesomeClassname: "fas fa-database"
    },
    {
      skillName: "Django",
      fontAwesomeClassname: "fas fa-leaf"
    },
    {
      skillName: "Git",
      fontAwesomeClassname: "fab fa-git-alt"
    },
    {
      skillName: "Java",
      fontAwesomeClassname: "fab fa-java"
    },
    {
      skillName: "SQLite",
      fontAwesomeClassname: "fas fa-database"
    },
    {
      skillName: "Power BI",
      fontAwesomeClassname: "fas fa-chart-line"
    },
    {
      skillName: "Tableau",
      fontAwesomeClassname: "fas fa-chart-pie"
    }
  ],
  display: true
};

// Education Section

const educationInfo = {
  display: true,
  schools: [
    {
      schoolName: "Chandigarh Engineering College (CGC Jhanjeri)",
      subHeader: "B.Tech in Computer Science & Engineering",
      duration: "July 2025 – May 2028",
      desc: "Focused on Advanced Full Stack Development, AI integration, and Innovative Problem Solving."
    },
    {
      schoolName: "Chandigarh",
      subHeader: "Diploma in Computer Engineering",
      duration: "July 2022 – June 2025",
      desc: "Three-year professional diploma program with an aggregate of 86%."
    },
    {
      schoolName: "Himachal Pradesh",
      subHeader: "High School Certificate (10th Grade)",
      duration: "Completed March 2021",
      desc: "Achieved 90% in the High School Certificate examinations."
    }
  ]
};

// Your top 3 proficient stacks/tech experience

const techStack = {
  viewSkillBars: true,
  experience: [
    {
      Stack: "Frontend Development",
      progressPercentage: "80%"
    },
    {
      Stack: "Backend & Databases",
      progressPercentage: "80%"
    },
    {
      Stack: "Data Analysis & Visualization",
      progressPercentage: "75%"
    }
  ],
  displayCodersrank: false
};

// Work experience section

const workExperiences = {
  display: true,
  experience: [
    {
      role: "Full Stack Developer Intern",
      company: "CS Infotech Soft Solutions",
      companylogo: "",
      date: "2024",
      desc: "Developed full-stack projects using MERN technology with seamless MongoDB database connectivity. Engineered e-learning and movie streaming platforms utilizing RESTful APIs for real-time data handling. Received an 'EXCELLENT' performance rating."
    },
    {
      role: "Software Engineer Intern",
      company: "Pi Soft Informatics Pvt. Ltd.",
      companylogo: "",
      date: "2024",
      desc: "Gained hands-on experience in Python libraries and backend database logic using SQLite. Developed web applications using Django, including a Student Management System and a Blood Bank platform. Built desktop GUI applications like Tic Tac Toe using Python's Tkinter library."
    }
  ]
};

/* Your Open Source Section to View Your Github Pinned Projects
To know how to get github key look at readme.md */

const openSource = {
  showGithubProfile: "false",
  display: false
};

// Some big projects you have worked on

const bigProjects = {
  title: "Projects",
  subtitle: "A selection of engineering and data-driven solutions.",
  projects: [
    {
      projectName: "Blood Bank Management System",
      projectDesc: "Built a problem-solving platform for users to find urgent blood donors, streamlining the search process with a secure Django backend.",
      footerLink: [
        {
          name: "View Project",
          url: ""
        }
      ]
    },
    {
      projectName: "Autonomous Fire-Fighting Robot",
      projectDesc: "Designed a robot for early fire detection with sensor integration and navigation logic to support automated response behavior.",
      footerLink: [
        {
          name: "View Project",
          url: ""
        }
      ]
    },
    {
      projectName: "iMovie Platform",
      projectDesc: "Developed a movie platform using the MERN stack that integrates APIs for global trailers and series categories.",
      footerLink: [
        {
          name: "View Project",
          url: ""
        }
      ]
    }
  ],
  display: true
};

// Achievement Section
// Include certificates, talks etc

const achievementSection = {
  title: emoji("Achievements And Certifications 🏆"),
  subtitle:
    "Certifications and achievements from my academic and internship journey.",

  achievementsCards: [
    {
      title: "Smart India Hackathon 2025",
      subtitle:
        "Certificate of Participation at Chandigarh Engineering College.",
      image: "",
      imageAlt: "Smart India Hackathon",
      footerLink: []
    },
    {
      title: "Python for Data Science",
      subtitle:
        "Infosys Springboard certification in Python programming fundamentals, Oct 2025.",
      image: "",
      imageAlt: "Python for Data Science",
      footerLink: []
    },
    {
      title: "Full Stack Development Certification",
      subtitle:
        "Rated 'Excellent' for project delivery at CS Infotech Soft Solutions.",
      image: "",
      imageAlt: "Full Stack Development Certification",
      footerLink: []
    }
  ],
  display: true
};

// Blogs Section

const blogSection = {
  title: "Blogs",
  subtitle: "No blog content is included in this portfolio.",
  displayMediumBlogs: "false",
  blogs: [],
  display: false
};

// Talks Sections

const talkSection = {
  title: "Talks",
  subtitle: "No speaking engagements are listed for this portfolio.",
  talks: [],
  display: false
};

// Podcast Section

const podcastSection = {
  title: emoji("Podcast 🎙️"),
  subtitle: "No podcast content is included in this portfolio.",
  podcast: [],
  display: false
};

// Resume Section
const resumeSection = {
  title: "Resume",
  subtitle: "Feel free to download my resume",

  // Please Provide with Your Podcast embeded Link
  display: true // Set false to hide this section, defaults to true
};

const contactInfo = {
  title: emoji("Contact Me ☎️"),
  subtitle:
    "Discuss a project or just want to say hi? My inbox is open for all.",
  number: "+91 9805530242",
  email_address: "rajputvaishali176@gmail.com"
};

// Twitter Section

const twitterDetails = {
  userName: "",
  display: false
};

const isHireable = false; // Set false if you are not looking for a job. Also isHireable will be display as Open for opportunities: Yes/No in the GitHub footer

export {
  illustration,
  greeting,
  socialMediaLinks,
  splashScreen,
  skillsSection,
  educationInfo,
  techStack,
  workExperiences,
  openSource,
  bigProjects,
  achievementSection,
  blogSection,
  talkSection,
  podcastSection,
  contactInfo,
  twitterDetails,
  isHireable,
  resumeSection
};
