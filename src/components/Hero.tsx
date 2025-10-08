import { Button } from '@/components/ui/button';
import { Waves, Trophy, Calendar, Droplets, Award, Timer, Users } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Hero = () => {
  const navigate = useNavigate();

  return (
    <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden">
      {/* Animated ocean gradient background */}
      <div className="absolute inset-0 gradient-ocean">
        <div className="absolute inset-0 shimmer" />
      </div>
      
      {/* Floating water droplets */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 opacity-20 animate-float">
          <Droplets className="w-8 h-8 text-primary-foreground" style={{ animationDelay: '0s' }} />
        </div>
        <div className="absolute top-40 right-20 opacity-20 animate-float">
          <Droplets className="w-6 h-6 text-primary-foreground" style={{ animationDelay: '1s' }} />
        </div>
        <div className="absolute bottom-32 left-1/4 opacity-20 animate-float">
          <Droplets className="w-10 h-10 text-primary-foreground" style={{ animationDelay: '2s' }} />
        </div>
        <div className="absolute top-60 right-1/3 opacity-20 animate-float">
          <Droplets className="w-7 h-7 text-primary-foreground" style={{ animationDelay: '1.5s' }} />
        </div>
      </div>
      
      {/* Decorative swimming elements */}
      <div className="absolute inset-0 opacity-15">
        <div className="absolute top-10 sm:top-20 left-5 sm:left-10 text-primary-foreground animate-wave">
          <Waves className="w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20" />
        </div>
        <div className="absolute bottom-10 sm:bottom-20 right-5 sm:right-10 text-secondary animate-float">
          <Trophy className="w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20" />
        </div>
        <div className="absolute top-1/3 right-10 text-primary-foreground animate-swim">
          <Award className="w-10 h-10 sm:w-14 sm:h-14" />
        </div>
        <div className="absolute bottom-1/3 left-10 text-secondary animate-swim" style={{ animationDelay: '2s' }}>
          <Timer className="w-10 h-10 sm:w-14 sm:h-14" />
        </div>
      </div>

      {/* Content */}
      <div className="container relative z-10 px-4 sm:px-6 py-12 sm:py-16 mx-auto text-center animate-splash">
        {/* Sponsor Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 mb-6 rounded-full bg-primary-foreground/10 backdrop-blur-sm border border-primary-foreground/20">
          <span className="text-sm font-medium text-primary-foreground">Powered by</span>
          <span className="text-lg font-bold text-secondary">SBI LIFE</span>
        </div>

        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-primary-foreground mb-4 sm:mb-6 leading-tight px-2">
          Vivekanandha Swimming Pool<br />
          <span className="text-secondary">Junior Swim Fest</span>
        </h1>

        <p className="text-base sm:text-lg md:text-xl text-primary-foreground/90 mb-3 sm:mb-4 max-w-2xl mx-auto px-4">
          Join us for an exciting swimming competition for young talents
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 text-primary-foreground/80 mb-6 sm:mb-8 px-4">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 sm:w-5 sm:h-5" />
            <span className="text-xs sm:text-sm md:text-base font-semibold">12th October 2025</span>
          </div>
          <span className="hidden sm:inline">|</span>
          <span className="text-xs sm:text-sm md:text-base">Swami Vivekananda Swimming Pool, Kulai Cheruvu Park, Kakinada</span>
        </div>

        <div className="bg-primary-foreground/10 backdrop-blur-sm border border-primary-foreground/20 rounded-lg p-3 sm:p-4 mb-6 sm:mb-8 max-w-2xl mx-auto">
          <p className="text-xs sm:text-sm md:text-base text-primary-foreground">
            <strong>Important:</strong> Registration Fee ₹100 | Per Event Fee ₹100 | Maximum 2 events per participant
          </p>
          <p className="text-xs sm:text-sm text-primary-foreground/80 mt-2">
            No spot registrations will be accepted
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button 
            size="lg"
            onClick={() => navigate('/register')}
            className="text-lg px-8 py-6 gradient-accent hover:scale-105 hover:shadow-2xl transition-all duration-300 shadow-custom-lg ripple-effect font-bold group relative overflow-hidden"
          >
            <span className="relative z-10 flex items-center gap-2">
              <Waves className="w-5 h-5 animate-wave" />
              Register Now
              <Trophy className="w-5 h-5" />
            </span>
          </Button>
          <Button 
            size="lg"
            variant="outline"
            onClick={() => {
              document.getElementById('events')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="text-lg px-8 py-6 bg-primary-foreground/10 backdrop-blur-sm border-2 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/20 hover:border-secondary hover:scale-105 transition-all duration-300 ripple-effect font-bold"
          >
            <span className="flex items-center gap-2">
              <Droplets className="w-5 h-5" />
              View Events
            </span>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
