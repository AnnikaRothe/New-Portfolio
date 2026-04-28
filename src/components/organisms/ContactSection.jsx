import Heading from '../atoms/Heading';
import Text from '../atoms/Text';
import Button from '../atoms/Button';

export default function ContactSection() {
  return (
    <section
      id="contact"
      className="min-h-screen ml-64 px-8 py-20 bg-gradient-to-b from-black via-pink-950/20 to-black flex items-center"
    >
      <div className="max-w-2xl mx-auto w-full text-center">
        <Heading level={2} color="pink" className="mb-12">
          Let's Connect
        </Heading>

        <Text size="xl" color="gray" className="mb-12 leading-relaxed">
          I'm always interested in hearing about new projects and opportunities.
          Whether you have a question or just want to say hi, feel free to get in touch!
        </Text>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <div className="border-2 border-neon-pink rounded-lg p-6 bg-black/50">
            <div className="text-3xl mb-3">📧</div>
            <h4 className="text-lg font-bold text-neon-pink mb-2">Email</h4>
            <Text color="gray" size="sm">
              hello@annika.dev
            </Text>
          </div>

          <div className="border-2 border-neon-green rounded-lg p-6 bg-black/50">
            <div className="text-3xl mb-3">💼</div>
            <h4 className="text-lg font-bold text-neon-green mb-2">LinkedIn</h4>
            <Text color="gray" size="sm">
              /in/annika-rothe
            </Text>
          </div>

          <div className="border-2 border-neon-violet rounded-lg p-6 bg-black/50">
            <div className="text-3xl mb-3">🐙</div>
            <h4 className="text-lg font-bold text-neon-violet mb-2">GitHub</h4>
            <Text color="gray" size="sm">
              @annikarothe
            </Text>
          </div>
        </div>

        <div className="flex gap-6 justify-center mb-8">
          <Button variant="pink">Send Email</Button>
          <Button variant="green">View GitHub</Button>
        </div>

        <div className="pt-8 border-t border-neon-violet/30">
          <Text color="gray" size="sm" className="mt-8">
            © 2024 Annika Rothe. Designed & Built with React & Neon Aesthetics ✨
          </Text>
        </div>
      </div>
    </section>
  );
}
