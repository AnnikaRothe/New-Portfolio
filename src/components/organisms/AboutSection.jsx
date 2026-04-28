import Heading from '../atoms/Heading';
import Text from '../atoms/Text';

export default function AboutSection() {
  return (
    <section
      id="about"
      className="min-h-screen ml-64 px-8 py-20 bg-gradient-to-b from-black via-purple-950/10 to-black flex items-center"
    >
      <div className="max-w-4xl mx-auto w-full">
        <Heading level={2} color="green" className="mb-12">
          About Me
        </Heading>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div>
            <Text size="lg" color="white" className="mb-6 leading-relaxed">
              I'm a passionate developer and designer with a love for creating stunning,
              user-friendly web experiences. With expertise in React, modern CSS, and UI/UX design,
              I bring creative ideas to life.
            </Text>

            <Text size="lg" color="white" className="mb-6 leading-relaxed">
              I believe in atomic design principles, clean code architecture, and the power of
              neon aesthetics to make applications stand out. Every project is an opportunity to
              push creative boundaries.
            </Text>
          </div>

          <div className="space-y-6">
            <div className="border-l-4 border-neon-green pl-6">
              <h4 className="text-xl font-bold text-neon-green mb-2">Creative Approach</h4>
              <Text color="gray">
                I combine design thinking with technical excellence to create unique experiences.
              </Text>
            </div>

            <div className="border-l-4 border-neon-pink pl-6">
              <h4 className="text-xl font-bold text-neon-pink mb-2">Modern Stack</h4>
              <Text color="gray">
                React, Tailwind CSS, Vite, and modern web APIs for fast, beautiful applications.
              </Text>
            </div>

            <div className="border-l-4 border-neon-violet pl-6">
              <h4 className="text-xl font-bold text-neon-violet mb-2">Atomic Design</h4>
              <Text color="gray">
                Scalable, maintainable component architecture for large-scale projects.
              </Text>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
