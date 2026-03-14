import headshot01 from "../../assets/coaches/Headshot01-02.jpg";
import headshot03 from "../../assets/coaches/Headshot03-02.jpg";
import headshot04 from "../../assets/coaches/Headshot04-02.jpg";
import headshot05 from "../../assets/coaches/Headshot05-02.jpg";
import headshot06 from "../../assets/coaches/Headshot06-02.jpg";
import headshot07 from "../../assets/coaches/Headshot07-02.jpg";
import headshot08 from "../../assets/coaches/Headshot08-03.jpg";
import headshot09 from "../../assets/coaches/Headshot09-02.jpg";
import headshot10 from "../../assets/coaches/Headshot10-02.jpg";
import headshot11 from "../../assets/coaches/Headshot11-02.jpg";
import headshot14 from "../../assets/coaches/Headshot14-03.jpg";

const filippBio = [
  "Filipp Pogostkin is the Co-Founder and Executive Director of Tier 1 Performance Tennis Academy at Woodinville Sports Club, one of the premier high-performance training programs in the Pacific Northwest. With over 15 years of coaching experience, Filipp has not only developed elite junior athletes but has also built a reputation as a leader in designing, building, and scaling high-performance tennis academies. His player-first approach, rooted in hard work, culture, and long-term growth, shaped his early success as a Senior Coach at a USTA Regional Training Center in Seattle, where he helped lead the program to USTA National Program of the Year in 2020 while producing Gold Ball winners, college scholarship athletes, and top ITP-ranked juniors.",
  "After years of success in the PNW, Filipp moved to Irvine, California, where he launched Tier 1 Performance, an elite training program built from the ground up. Within two years, Tier 1 became one of Southern California’s most respected player development environments, known for its structure, intensity, and results. Filipp expanded operations, created scalable systems for athlete development, and secured a partnership with First Break Academy in Carson, CA, bringing high-level coaching to underprivileged youth and further proving his ability to grow and manage multi-site training ecosystems. Filipp’s coaching achievements include developing three Top 20 juniors in the world, two current #1 players in the United States, multiple Easter Bowl champions, and more than 15 nationally ranked athletes. His players have earned scholarships to top NCAA programs including USC, UCLA, Florida, Georgia, Princeton, Harvard, and the University of Washington. He is USTA High Performance, GPTCA, Net Generation, and Kovacs Institute Certified, combining world-class methodology with mentorship, leadership, and program-building expertise.",
  "Today, Filipp has grown Tier 1 PNW into one of the largest and most comprehensive player development brands in the region, serving over 500 unique juniors with a 15-coach staff, integrated strength and conditioning programs, and a full-time academy producing champions at every level. Returning to his roots in the Pacific Northwest, Filipp’s focus is clear — to continue building and scaling a world-class, boutique training environment where athletes learn to compete, grow, and succeed, and to elevate tennis in the region through a modern, athlete-first performance model that sets a new standard for the Emerald City.",
];

export const coachImages = {
  jamesOkafor: headshot01,
  marcusChen: headshot03,
  elenaVasquez: headshot04,
  ryanMatsuda: headshot07,
  sarahVolkov: headshot09,
} as const;

export const tennisCoachHeadshots = [
  {
    id: "coach-07",
    name: "Filipp Pogostkin",
    role: "Director/Founder of Tier 1 Performance PNW",
    image: headshot08,
    bio: filippBio,
  },
  { id: "coach-05", name: "Jon Bair", role: "Director of Player Development", image: headshot06 },
  { id: "coach-01", name: "Vivek Ramesh", role: "Tennis Coach", image: headshot01 },
  { id: "coach-02", name: "Max Kan", role: "Tennis Coach", image: headshot03 },
  { id: "coach-03", name: "Rebeka Stolmar", role: "Tennis Coach", image: headshot04 },
  { id: "coach-04", name: "Gabriel Decamps", role: "Tennis Coach", image: headshot05 },
  { id: "coach-06", name: "Kevin Hsieh", role: "Tennis Coach", image: headshot07 },
  { id: "coach-08", name: "Maddy Bourguignon", role: "Tennis Coach", image: headshot09 },
  { id: "coach-09", name: "German Sanchez", role: "Business Management", image: headshot10 },
  { id: "coach-10", name: "Bond Minard", role: "Tennis Coach", image: headshot11 },
  { id: "coach-11", name: "Connor Vordale", role: "Director of Adults", image: headshot14 },
] as const;
