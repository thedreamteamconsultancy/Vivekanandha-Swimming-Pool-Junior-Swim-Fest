import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { EVENTS, MAX_EVENTS_PER_PERSON, PER_EVENT_FEE, getMaxEventsForAgeGroup } from '@/data/events';
import { ArrowLeft, ArrowRight, AlertCircle } from 'lucide-react';
import { RegistrationData } from '@/types';
import { toast } from 'sonner';

interface Props {
  data: RegistrationData;
  onUpdate: (data: Partial<RegistrationData>) => void;
  onNext: () => void;
  onBack: () => void;
}

const EventSelection = ({ data, onUpdate, onNext, onBack }: Props) => {
  const [error, setError] = useState('');
  
  // Get max events allowed for current age group
  const maxEventsAllowed = getMaxEventsForAgeGroup(data.ageGroup);
  
  // Filter events by age group and gender
  const availableEvents = EVENTS.filter((event) => {
    // First filter by age group
    if (event.ageGroup !== data.ageGroup) return false;
    
    // Then filter by gender
    // "Boys/Girls" events are available for everyone
    if (event.gender === "Boys/Girls") return true;
    
    // Show "Boys" events only for male participants
    if (data.gender === "male" && event.gender === "Boys") return true;
    
    // Show "Girls" events only for female participants
    if (data.gender === "female" && event.gender === "Girls") return true;
    
    // For "other" gender, show only "Boys/Girls" events
    if (data.gender === "other" && event.gender === "Boys/Girls") return true;
    
    return false;
  });

  const handleEventToggle = (eventId: string) => {
    const currentEvents = data.selectedEvents;
    const isSelected = currentEvents.includes(eventId);

    if (isSelected) {
      onUpdate({
        selectedEvents: currentEvents.filter((id) => id !== eventId),
      });
      setError('');
    } else {
      if (currentEvents.length >= maxEventsAllowed) {
        toast.error(`Maximum ${maxEventsAllowed} events allowed`, {
          description: `You can only select up to ${maxEventsAllowed} events per registration. Please deselect an event first.`,
          duration: 4000,
        });
        return;
      }
      onUpdate({
        selectedEvents: [...currentEvents, eventId],
      });
      setError('');
    }
  };

  const handleNext = () => {
    if (data.selectedEvents.length === 0) {
      setError('Please select at least one event');
      return;
    }
    onNext();
  };

  return (
    <div className="space-y-6">
      <div className="bg-primary/10 border border-primary/20 p-4 rounded-lg">
        <div className="flex items-start gap-3">
          <AlertCircle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
          <div className="space-y-1">
            <p className="text-sm font-medium">
              Selected: {data.selectedEvents.length} / {maxEventsAllowed} events
            </p>
            <p className="text-xs text-muted-foreground">
              Maximum {maxEventsAllowed} events per participant • Each event costs ₹{PER_EVENT_FEE}
            </p>
          </div>
        </div>
      </div>

      {error && (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      <div className="space-y-3">
        {availableEvents.map((event) => {
          const isSelected = data.selectedEvents.includes(event.id);
          
          return (
            <Card
              key={event.id}
              className={`cursor-pointer transition-smooth hover:shadow-custom-md ${
                isSelected ? 'ring-2 ring-primary bg-primary/5' : ''
              }`}
              onClick={() => handleEventToggle(event.id)}
            >
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <Checkbox
                    checked={isSelected}
                    onCheckedChange={() => handleEventToggle(event.id)}
                    onClick={(e) => e.stopPropagation()}
                    className="mt-1"
                  />
                  <div className="flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h4 className="font-semibold">{event.event}</h4>
                        <div className="flex flex-wrap gap-2 mt-2">
                          <Badge variant="outline" className="text-xs">
                            {event.distance}
                          </Badge>
                          <Badge variant="outline" className="text-xs">
                            {event.gender}
                          </Badge>
                        </div>
                      </div>
                      <Badge className="bg-secondary text-secondary-foreground">
                        ₹{event.fee}
                      </Badge>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <Button
          type="button"
          variant="outline"
          onClick={onBack}
          className="flex-1 w-full sm:w-auto min-h-[48px] sm:min-h-[44px]"
          size="lg"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          <span className="hidden sm:inline">Back</span>
          <span className="sm:hidden">Previous</span>
        </Button>
        <Button
          type="button"
          onClick={handleNext}
          className="flex-1 w-full sm:w-auto min-h-[48px] sm:min-h-[44px]"
          size="lg"
          disabled={data.selectedEvents.length === 0}
        >
          <span className="hidden sm:inline">Next: Upload Documents</span>
          <span className="sm:hidden">Next Step</span>
          <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </div>
    </div>
  );
};

export default EventSelection;
