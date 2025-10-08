import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { CheckCircle, Download, Home } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { RegistrationData } from '@/types';
import { toast } from 'sonner';

interface Props {
  data: RegistrationData;
}

const ConfirmationStep = ({ data }: Props) => {
  const navigate = useNavigate();

  const handleDownloadReceipt = () => {
    try {
      // Create a canvas element
      const canvas = document.createElement('canvas');
      canvas.width = 800;
      canvas.height = 1000;
      const ctx = canvas.getContext('2d');
      
      if (!ctx) {
        toast.error('Failed to generate receipt');
        return;
      }

      // Set background
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Add border
      ctx.strokeStyle = '#0066cc';
      ctx.lineWidth = 4;
      ctx.strokeRect(10, 10, canvas.width - 20, canvas.height - 20);

      // Header - Title
      ctx.fillStyle = '#0066cc';
      ctx.fillRect(20, 20, canvas.width - 40, 120);
      
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 24px Arial';
      ctx.textAlign = 'center';
      ctx.fillText('VIVEKANANDHA SWIMMING POOL', canvas.width / 2, 60);
      ctx.fillText('JUNIOR SWIM FEST', canvas.width / 2, 95);
      ctx.font = 'bold 18px Arial';
      ctx.fillText('Registration Receipt', canvas.width / 2, 125);

      // Reset text alignment
      ctx.textAlign = 'left';
      let yPos = 180;

      // Helper function to draw field
      const drawField = (label: string, value: string, y: number) => {
        ctx.fillStyle = '#666666';
        ctx.font = '16px Arial';
        ctx.fillText(label, 50, y);
        
        ctx.fillStyle = '#000000';
        ctx.font = 'bold 18px Arial';
        ctx.fillText(value, 50, y + 25);
        
        // Divider line
        ctx.strokeStyle = '#e0e0e0';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(40, y + 40);
        ctx.lineTo(canvas.width - 40, y + 40);
        ctx.stroke();
        
        return y + 65;
      };

      // Draw fields
      yPos = drawField('Registration ID', data.regID || 'N/A', yPos);
      yPos = drawField('Student Name', data.studentName, yPos);
      yPos = drawField('Father\'s Name', data.fatherName, yPos);
      yPos = drawField('Age Group', data.ageGroup, yPos);
      yPos = drawField('Contact Number', data.phone, yPos);
      yPos = drawField('Email', data.email || 'N/A', yPos);
      yPos = drawField('Events Selected', `${data.selectedEvents.length} event(s)`, yPos);
      
      // Amount section with highlight
      ctx.fillStyle = '#f0f9ff';
      ctx.fillRect(30, yPos, canvas.width - 60, 80);
      ctx.strokeStyle = '#0066cc';
      ctx.lineWidth = 2;
      ctx.strokeRect(30, yPos, canvas.width - 60, 80);
      
      ctx.fillStyle = '#0066cc';
      ctx.font = 'bold 20px Arial';
      ctx.fillText('Total Amount Paid', 50, yPos + 30);
      ctx.font = 'bold 32px Arial';
      ctx.fillText(`₹${(data.registrationFee || 0) + (data.eventsFee || 0)}`, 50, yPos + 65);
      
      yPos += 100;

      // Status section
      ctx.fillStyle = '#fffbeb';
      ctx.fillRect(30, yPos, canvas.width - 60, 60);
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 2;
      ctx.strokeRect(30, yPos, canvas.width - 60, 60);
      
      ctx.fillStyle = '#92400e';
      ctx.font = '16px Arial';
      ctx.fillText('Payment Status:', 50, yPos + 25);
      ctx.font = 'bold 18px Arial';
      ctx.fillText('Awaiting Verification', 50, yPos + 48);

      yPos += 80;

      // Footer section
      ctx.fillStyle = '#f8f9fa';
      ctx.fillRect(30, yPos, canvas.width - 60, 120);
      
      ctx.fillStyle = '#495057';
      ctx.font = 'bold 16px Arial';
      ctx.fillText('Important Information:', 50, yPos + 25);
      ctx.font = '14px Arial';
      ctx.fillText('• Keep this receipt for reference', 50, yPos + 50);
      ctx.fillText('• Admin will verify payment within 24 hours', 50, yPos + 72);
      ctx.fillText('• Show Registration ID at the event', 50, yPos + 94);

      // Date footer
      yPos += 140;
      ctx.fillStyle = '#999999';
      ctx.font = '12px Arial';
      ctx.textAlign = 'center';
      const date = new Date().toLocaleString('en-IN', {
        dateStyle: 'long',
        timeStyle: 'short'
      });
      ctx.fillText(`Generated on: ${date}`, canvas.width / 2, yPos);

      // Convert canvas to blob and download
      canvas.toBlob((blob) => {
        if (blob) {
          const url = window.URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = `receipt-${data.regID}.png`;
          a.click();
          window.URL.revokeObjectURL(url);
          toast.success('Receipt downloaded successfully!');
        } else {
          toast.error('Failed to generate receipt');
        }
      }, 'image/png');
      
    } catch (error) {
      console.error('Receipt generation error:', error);
      toast.error('Failed to download receipt');
    }
  };

  return (
    <div className="space-y-6 text-center">
      <div className="flex justify-center">
        <div className="w-20 h-20 bg-success/10 rounded-full flex items-center justify-center">
          <CheckCircle className="h-12 w-12 text-success" />
        </div>
      </div>

      <div className="space-y-2">
        <h3 className="text-2xl font-bold">Registration Submitted!</h3>
        <p className="text-muted-foreground">
          Your registration has been successfully submitted and is pending admin approval. 
          Payment verification will be done within 24 hours.
        </p>
      </div>

      <Card className="bg-primary text-primary-foreground">
        <CardContent className="pt-6">
          <div className="space-y-4">
            <div>
              <p className="text-sm opacity-90">Your Registration ID</p>
              <p className="text-3xl font-bold mt-1">{data.regID}</p>
            </div>

            {data.paymentRef?.qrUrl && (
              <div className="bg-white p-4 rounded-lg">
                <img
                  src={data.paymentRef.qrUrl}
                  alt="Registration QR Code"
                  className="w-48 h-48 mx-auto"
                />
                <p className="text-xs text-foreground mt-2">
                  Show this QR code at the event for check-in
                </p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="pt-6">
          <div className="space-y-3 text-left">
            <div>
              <p className="text-sm text-muted-foreground">Student Name</p>
              <p className="font-semibold">{data.studentName}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Age Group</p>
              <p className="font-semibold">{data.ageGroup}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Events Selected</p>
              <p className="font-semibold">{data.selectedEvents.length} events</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Registration Status</p>
              <p className="font-semibold text-yellow-600">Pending Approval</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Payment Status</p>
              <p className="font-semibold text-blue-600">Awaiting Verification</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="bg-muted/50 p-4 rounded-lg text-sm text-left">
        <h4 className="font-semibold mb-2">Next Steps:</h4>
        <ul className="space-y-1 text-muted-foreground">
          <li>• Admin will verify your payment within 24 hours</li>
          <li>• Once approved, you'll receive a unique Invitation ID</li>
          <li>• You'll receive confirmation via SMS/Email (if provided)</li>
          <li>• Show your Registration ID at the event for check-in</li>
          <li>• Arrive 30 minutes before your event time</li>
        </ul>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <Button
          variant="outline"
          onClick={handleDownloadReceipt}
          className="flex-1 w-full sm:w-auto min-h-[48px] sm:min-h-[44px]"
          size="lg"
        >
          <Download className="mr-2 h-4 w-4 flex-shrink-0" />
          <span className="hidden sm:inline">Download Receipt</span>
          <span className="sm:hidden">Download</span>
        </Button>
        <Button
          onClick={() => navigate('/')}
          className="flex-1 w-full sm:w-auto min-h-[48px] sm:min-h-[44px]"
          size="lg"
        >
          <Home className="mr-2 h-4 w-4 flex-shrink-0" />
          <span className="hidden sm:inline">Back to Home</span>
          <span className="sm:hidden">Home</span>
        </Button>
      </div>
    </div>
  );
};

export default ConfirmationStep;
