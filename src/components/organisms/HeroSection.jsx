import Heading from '../atoms/Heading';
import Text from '../atoms/Text';
import Button from '../atoms/Button';

export default function HeroSection() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center ml-64 px-8 pt-20 bg-gradient-to-b from-black via-black to-purple-950/20"
    >
      <div className="max-w-2xl text-center">
        <Heading level={1} color="pink" className="mb-6 animate-pulse">
          Annika Rothe
        </Heading>

        <Text size="xl" color="gray" className="mb-8">
          Creative Developer & Designer
        </Text>

        <div className="inline-block mb-12 p-1 border-2 border-neon-violet rounded-lg">
          {/* Placeholder for image - replace with actual image */}
          <div className="w-40 h-40 bg-gradient-to-br from-neon-pink/30 to-neon-violet/30 rounded-lg flex items-center justify-center">
            <Text color="violet">Your Photo</Text>
          </div>
        </div>

        <Text size="lg" color="white" className="mb-12 leading-relaxed">
          Crafting beautiful, interactive experiences with React and modern web technologies.
          Passionate about clean code, stunning design, and neon aesthetics.
        </Text>

        <div className="flex gap-6 justify-center">
          <Button variant="pink">View My Work</Button>
          <Button variant="violet">Get in Touch</Button>
        </div>
      </div>
    </section>
  );
}
