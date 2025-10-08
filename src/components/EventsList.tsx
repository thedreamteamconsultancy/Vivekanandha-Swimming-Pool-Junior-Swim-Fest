import { EVENTS, AGE_GROUPS } from '@/data/events';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Waves, Timer, Trophy, Users } from 'lucide-react';

const EventsList = () => {
  return (
    <section id="events" className="py-16 bg-gradient-to-b from-background via-muted/30 to-background relative overflow-hidden">
      {/* Decorative waves */}
      <div className="absolute top-0 left-0 right-0 h-32 opacity-5">
        <Waves className="w-full h-full text-primary" />
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-12 animate-splash">
          <div className="inline-flex items-center gap-3 mb-4">
            <Waves className="w-8 h-8 md:w-10 md:h-10 text-primary animate-wave" />
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-primary via-primary to-secondary bg-clip-text text-transparent">
              Event Categories
            </h2>
            <Trophy className="w-8 h-8 md:w-10 md:h-10 text-secondary animate-float" />
          </div>
          <p className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto">
            Choose from a variety of swimming events across different age groups
          </p>
        </div>

        <Tabs defaultValue="U-6" className="w-full">
          <div className="overflow-x-auto mb-8 scrollbar-thin scrollbar-thumb-primary/20 scrollbar-track-transparent">
            <TabsList className="inline-flex w-auto min-w-full lg:grid lg:w-full lg:grid-cols-5 gap-2 bg-gradient-to-br from-card via-card to-primary/5 p-3 rounded-xl shadow-custom-lg border-2 border-primary/10">
              {AGE_GROUPS.map((ageGroup, index) => (
                <TabsTrigger 
                  key={ageGroup} 
                  value={ageGroup}
                  className="data-[state=active]:gradient-aqua data-[state=active]:text-white data-[state=active]:shadow-lg transition-all duration-300 text-sm sm:text-base font-bold hover:scale-105 ripple-effect rounded-lg whitespace-nowrap flex-shrink-0"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <span className="flex items-center gap-2">
                    <Users className="w-4 h-4" />
                    {ageGroup}
                  </span>
                </TabsTrigger>
              ))}
            </TabsList>
          </div>

          {AGE_GROUPS.map((ageGroup) => (
            <TabsContent key={ageGroup} value={ageGroup} className="space-y-4 animate-splash">
              <div className="grid sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-4">
                {EVENTS.filter(event => event.ageGroup === ageGroup).map((event, index) => (
                  <Card 
                    key={event.id} 
                    className="group hover:shadow-2xl hover:scale-105 transition-all duration-300 border-2 hover:border-primary hover:bg-primary/5 ripple-effect wave-border relative overflow-hidden"
                    style={{ animationDelay: `${index * 0.05}s` }}
                  >
                    {/* Swimming icon decoration */}
                    <div className="absolute top-2 right-2 opacity-10 group-hover:opacity-20 transition-opacity">
                      <Waves className="w-16 h-16 text-primary animate-wave" />
                    </div>
                    
                    <CardHeader className="pb-3 relative z-10">
                      <div className="flex justify-between items-start gap-2">
                        <div className="flex items-start gap-2">
                          <Timer className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                          <CardTitle className="text-lg md:text-xl group-hover:text-primary transition-colors">
                            {event.event}
                          </CardTitle>
                        </div>
                        <Badge className="bg-gradient-to-r from-secondary to-yellow-400 text-secondary-foreground font-bold shadow-md flex-shrink-0">
                          ₹{event.fee}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="relative z-10">
                      <div className="space-y-2">
                        <div className="flex justify-between items-center text-sm bg-muted/50 rounded-lg px-3 py-2">
                          <span className="text-muted-foreground flex items-center gap-2">
                            <Waves className="w-4 h-4" />
                            Distance:
                          </span>
                          <span className="font-bold text-primary">{event.distance}</span>
                        </div>
                        <div className="flex justify-between items-center text-sm bg-muted/50 rounded-lg px-3 py-2">
                          <span className="text-muted-foreground flex items-center gap-2">
                            <Users className="w-4 h-4" />
                            Category:
                          </span>
                          <span className="font-bold">{event.gender}</span>
                        </div>
                        <div className="flex justify-between items-center text-sm bg-primary/10 rounded-lg px-3 py-2">
                          <span className="text-muted-foreground flex items-center gap-2">
                            <Trophy className="w-4 h-4" />
                            Age Group:
                          </span>
                          <span className="font-bold text-primary">{event.ageGroup}</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>

        <Card className="mt-12 gradient-ocean text-primary-foreground shadow-2xl border-2 border-primary/30 relative overflow-hidden">
          {/* Decorative waves */}
          <div className="absolute top-0 right-0 opacity-10 animate-wave">
            <Waves className="w-32 h-32" />
          </div>
          <div className="absolute bottom-0 left-0 opacity-10 animate-float">
            <Trophy className="w-24 h-24" />
          </div>
          
          <CardContent className="p-6 md:p-8 relative z-10">
            <div className="text-center space-y-4">
              <div className="flex items-center justify-center gap-3 mb-4">
                <Waves className="w-6 h-6 animate-wave" />
                <h3 className="text-2xl md:text-3xl font-bold">Contact Information</h3>
                <Trophy className="w-6 h-6 animate-float" />
              </div>
              <div className="space-y-2">
                <p className="text-lg md:text-xl font-semibold">Vivekananda Swimming Pool Management</p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center text-base md:text-lg">
                  <a 
                    href="tel:9133555771" 
                    className="hover:text-secondary hover:scale-110 transition-all duration-300 font-bold ripple-effect px-4 py-2 rounded-lg bg-primary-foreground/10 backdrop-blur-sm"
                  >
                    📞 Vasu – 91335 55771
                  </a>
                  <span className="hidden sm:inline text-secondary">●</span>
                  <a 
                    href="tel:6303075443" 
                    className="hover:text-secondary hover:scale-110 transition-all duration-300 font-bold ripple-effect px-4 py-2 rounded-lg bg-primary-foreground/10 backdrop-blur-sm"
                  >
                    📞 63030 75443
                  </a>
                </div>
                <div className="bg-primary-foreground/10 backdrop-blur-sm rounded-lg p-4 mt-6 inline-block">
                  <p className="text-sm md:text-base opacity-90 font-medium">
                    🏊 Swami Vivekananda Swimming Pool<br />
                    📍 Inside Kulai Cheruvu Park, Kakinada
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default EventsList;
