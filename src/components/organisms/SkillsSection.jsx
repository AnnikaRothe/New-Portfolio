import Heading from '../atoms/Heading';
import Card from '../molecules/Card';

export default function SkillsSection() {
  const skillCategories = [
    {
      title: 'Frontend',
      description: 'React, JavaScript, Tailwind CSS, HTML5, CSS3',
      icon: '⚛️',
      color: 'pink',
    },
    {
      title: 'Design',
      description: 'UI/UX Design, Figma, Atomic Design, Design Systems',
      icon: '🎨',
      color: 'green',
    },
    {
      title: 'Tools & Build',
      description: 'Vite, npm, Git, GitHub, VS Code, Web Dev Tools',
      icon: '🛠️',
      color: 'violet',
    },
    {
      title: 'Web Standards',
      description: 'Responsive Design, Accessibility, Performance Optimization',
      icon: '📱',
      color: 'pink',
    },
    {
      title: 'Problem Solving',
      description: 'Algorithm thinking, Debugging, Code Architecture',
      icon: '🧠',
      color: 'green',
    },
    {
      title: 'Collaboration',
      description: 'Communication, Teamwork, Mentoring, Documentation',
      icon: '👥',
      color: 'violet',
    },
  ];

  return (
    <section
      id="skills"
      className="min-h-screen ml-64 px-8 py-20 bg-gradient-to-b from-black via-black to-green-950/20 flex items-center"
    >
      <div className="max-w-5xl mx-auto w-full">
        <Heading level={2} color="violet" className="mb-12">
          Skills & Expertise
        </Heading>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((skill, index) => (
            <Card
              key={index}
              title={skill.title}
              description={skill.description}
              icon={skill.icon}
              color={skill.color}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
