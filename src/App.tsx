import React from 'react';

// You can change your team name here instantly! 
const YOUR_TEAM_NAME = "High 5"; 

interface TeamMember {
  id: number;
  name: string;
  role: string;
  focusArea: string;
  skills: string[];
  bio: string;
  image: string;
  linkedInLink: string; 
  imgPosition?: string; // New option: lets us customize the crop center point for each photo
}

const teamMembersData: TeamMember[] = [
  {
    id: 1,
    name: "V.Hari Sahasra",
    role: "Project Management Lead",
    focusArea: "Management",
    skills: ["Python", "c language", "MATLAB", "AutoCad"],
    bio: "Manages overall team timelines, presentation coordination, and keeps track of group goals..",
    image: "sahasra.jpeg",
    linkedInLink: "https://in.linkedin.com/in/hari-sahasra-a2960632a",
    imgPosition: "center 80%" // Shifts the view up slightly so the head isn't cropped out
  },
  {
    id: 2,
    name: "Ch Lahari Sree",
    role: "Creative UI Designer",
    focusArea: "Design & writing",
    skills: ["Graphic Design", "Content Writing", "Aesthetics", "Photo Editing"],
    bio: "In charge of how things look, visual layouts, poster design, and writing clear descriptions for our work.",
    image: "lahari.jpeg",
    linkedInLink: "https://in.linkedin.com/in/lahari-sree-ch-aaa31b334?utm_source=share&utm_medium=member_mweb&utm_campaign=share_via&utm_content=profile",
    imgPosition: "center 15%" // Kept standard centered balance
  },
  {
    id: 3,
    name: "G.Harshini",
    role: "Research Analyst",
    focusArea: "Research",
    skills: ["Data Gathering", "Documentation", "Problem Solving", "Analysis"],
    bio: "Focuses on finding information, collecting data, and writing down our project reports.",
    image: "harshini.jpeg",
    linkedInLink: "https://www.linkedin.com/in/harshini-gajula-14ab51375?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    imgPosition: "center" 
  },
  {
    id: 4,
    name: "A.Vennela",
    role: "Technical Coordinator",
    focusArea: "Management",
    skills: ["System Setup", "Task Management", "Coordination", "Microsoft Office"],
    bio: "Helps organize project tasks, coordinates communication between team members, and tracks requirements.",
    image: "vennela.jpg",
    linkedInLink: "https://www.linkedin.com/in/vennela-amgoth-0752733b0?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    imgPosition: "center"
  },
  {
    id: 5,
    name: "D.Akshitha",
    role: "Content & Media Planner",
    focusArea: "Design & Writing",
    skills: ["Social Media", "Creative Writing", "Presentation Design", "Research"],
    bio: "Prepares our public slides, writes speech talking points, and handles creative storytelling.",
    image: "akshitha.jpeg",
    linkedInLink: "https://www.linkedin.com/in/akshitha-daroju-805010398?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    imgPosition: "center"
  }
];

export default function App() {
  return (
    <div style={{ minHeight: '100vh', padding: '3rem 2rem 5rem 2rem', backgroundColor: '#0b0f19', color: '#f9fafb', fontFamily: 'system-ui, sans-serif' }}>
      
      {/* Header Banner */}
      <header style={{ maxWidth: '1200px', margin: '0 auto 4rem auto', textAlign: 'center' }}>
        
        {/* Team Name Display Badge */}
        <div style={{ 
          display: 'inline-flex', 
          alignItems: 'center',
          gap: '0.5rem',
          backgroundColor: '#1e1b4b', 
          color: '#e0e7ff', 
          fontSize: '1rem', 
          fontWeight: 700, 
          padding: '0.6rem 1.5rem', 
          borderRadius: '30px', 
          marginBottom: '1.5rem', 
          border: '2px solid #4338ca',
          boxShadow: '0 0 15px rgba(99, 102, 241, 0.3)'
        }}>
          🚀 Team: {YOUR_TEAM_NAME}
        </div>

        <h1 style={{ fontSize: '2.75rem', marginBottom: '0.75rem', fontWeight: '800', letterSpacing: '-0.025em' }}>
          Our Engineering Team
        </h1>
        <p style={{ color: '#9ca3af', fontSize: '1.15rem', maxWidth: '600px', margin: '0 auto', lineHeight: '1.6' }}>
          Meet our 5-member team dashboard. Highlighting our core project domains and group technical specialties.
        </p>
      </header>

      {/* Profile Roster Grid */}
      <main className="team-grid" style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {teamMembersData.map((member) => (
          <div key={member.id} className="member-card">
            <div>
              {/* Profile Image Frame */}
              <div style={{ width: '100%', height: '220px', borderRadius: '12px', overflow: 'hidden', marginBottom: '1.25rem', border: '1px solid #374151' }}>
                <img 
                  src={member.image} 
                  alt={member.name} 
                  style={{ 
                    width: '100%', 
                    height: '100%', 
                    objectFit: 'cover',
                    objectPosition: member.imgPosition || 'center' // Uses individual positioning or defaults to center
                  }} 
                />
              </div>

              {/* Tag Header */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <span style={{ fontSize: '0.75rem', color: '#6366f1', fontWeight: '600', letterSpacing: '0.05em', textTransform: 'uppercase' }}>
                  {member.focusArea}
                </span>
                <span style={{ fontSize: '0.7 irem', fontWeight: '500', padding: '0.2rem 0.5rem', borderRadius: '6px', backgroundColor: '#1f2937', color: '#9ca3af', border: '1px solid #374151' }}>
                  {member.role}
                </span>
              </div>

              {/* Identity Header */}
              <h3 style={{ fontSize: '1.4rem', margin: '0 0 0.75rem 0', fontWeight: '700' }}>
                {member.name}
              </h3>
              <p style={{ color: '#9ca3af', fontSize: '0.95rem', lineHeight: '1.6', margin: '0 0 1.5rem 0' }}>
                {member.bio}
              </p>
            </div>

            {/* Tech Skills List Badges */}
            <div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '1.25rem' }}>
                {member.skills.map(skill => (
                  <span key={skill} style={{ backgroundColor: '#1f2937', color: '#e5e7eb', fontSize: '0.7rem', padding: '0.25rem 0.5rem', borderRadius: '6px', border: '1px solid #374151' }}>
                    {skill}
                  </span>
                ))}
              </div>
              
              {/* Interactive Action Links Footer */}
              <div style={{ display: 'flex', gap: '1.5rem', paddingTop: '1rem', borderTop: '1px solid #1f2937', fontSize: '0.9rem' }}>
                <a 
                  href={member.linkedInLink} 
                  target="_blank" 
                  rel="noreferrer" 
                  style={{ color: '#60a5fa', textDecoration: 'none', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '0.25rem' }}
                >
                  LinkedIn Profile ↗
                </a>
              </div>
            </div>
          </div>
        ))}
      </main>

    </div>
  );
}