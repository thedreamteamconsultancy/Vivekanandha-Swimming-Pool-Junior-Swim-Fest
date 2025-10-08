import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { generateUPILink, generateQRCode, getUPIDetails } from '@/lib/upi';
import { uploadToCloudinary, validateFile } from '@/lib/cloudinary';
import { REGISTRATION_FEE, PER_EVENT_FEE, EVENTS } from '@/data/events';
import { ArrowLeft, Loader2, QrCode, Smartphone, Copy, Check, AlertCircle, Info, CreditCard, ShieldCheck, Upload, CheckCircle, Image } from 'lucide-react';
import { RegistrationData } from '@/types';
import { toast } from 'sonner';

interface Props {
  data: RegistrationData;
  onUpdate: (data: Partial<RegistrationData>) => void;
  onNext: () => void;
  onBack: () => void;
}

const PaymentStep = ({ data, onUpdate, onNext, onBack }: Props) => {
  const [loading, setLoading] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [showUtrModal, setShowUtrModal] = useState(false);
  const [qrCode, setQrCode] = useState('');
  const [upiLink, setUpiLink] = useState('');
  const [utrNumber, setUtrNumber] = useState('');
  const [registrationId, setRegistrationId] = useState('');
  const [copied, setCopied] = useState(false);
  const [qrError, setQrError] = useState(false);
  const [paymentScreenshot, setPaymentScreenshot] = useState<string>('');
  const [uploadingScreenshot, setUploadingScreenshot] = useState(false);

  // Calculate fees dynamically based on selected events
  const eventsFee = data.selectedEvents.length * PER_EVENT_FEE;
  const totalAmount = REGISTRATION_FEE + eventsFee;

  const selectedEventDetails = EVENTS.filter(e => 
    data.selectedEvents.includes(e.id)
  );

  const upiDetails = getUPIDetails();

  // Copy to clipboard function
  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      toast.success('Copied to clipboard!');
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      toast.error('Failed to copy. Please copy manually.');
    }
  };

  const handlePayment = async () => {
    setLoading(true);
    try {
      // Generate registration ID
      const regID = `SWIM${Date.now().toString().slice(-8)}`;
      setRegistrationId(regID);
      
      // Generate UPI payment link and QR with participant name
      const upiLinkGenerated = generateUPILink(totalAmount, regID, data.studentName);
      const qrCodeGenerated = await generateQRCode(upiLinkGenerated);

      // Update payment reference in state
      setUpiLink(upiLinkGenerated);
      setQrCode(qrCodeGenerated);

      onUpdate({
        regID,
        paymentRef: {
          txnToken: regID,
          upiLink: upiLinkGenerated,
          qrUrl: qrCodeGenerated,
        },
      });

      setShowPaymentModal(true);
      toast.success('Please complete payment using UPI.');
    } catch (error) {
      console.error('Payment initiation error:', error);
      toast.error('Failed to initiate payment. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleScreenshotUpload = async (file: File) => {
    const validation = validateFile(file);
    if (!validation.valid) {
      toast.error(validation.error);
      return;
    }

    setUploadingScreenshot(true);
    try {
      const url = await uploadToCloudinary(file);
      setPaymentScreenshot(url);
      toast.success('Payment screenshot uploaded successfully');
    } catch (error) {
      console.error('Screenshot upload error:', error);
      toast.error('Failed to upload screenshot. Please try again.');
    } finally {
      setUploadingScreenshot(false);
    }
  };

  const handlePaymentComplete = () => {
    setShowPaymentModal(false);
    setShowUtrModal(true);
  };

  const handleSubmitUtr = async () => {
    if (!utrNumber.trim()) {
      toast.error('Please enter UTR/Transaction ID');
      return;
    }

    if (!paymentScreenshot) {
      toast.error('Please upload payment screenshot');
      return;
    }

    setLoading(true);
    try {
      // Create registration document with UTR and payment screenshot
      await addDoc(collection(db, 'registrations'), {
        regID: registrationId,
        studentName: data.studentName,
        fatherName: data.fatherName,
        occupation: data.occupation || '',
        address: data.address,
        phone: data.phone,
        email: data.email || '',
        gender: data.gender || '',
        ageGroup: data.ageGroup,
        selectedEvents: data.selectedEvents,
        attachments: {
          aadhaarUrl: data.aadhaarUrl,
          dobUrl: data.dobUrl,
        },
        registrationFee: REGISTRATION_FEE,
        eventsFee,
        totalAmount,
        status: 'pending',
        paymentStatus: 'awaiting_verification',
        paymentRef: {
          txnToken: registrationId,
          upiLink,
          qrUrl: qrCode,
          utr: utrNumber.trim(),
          paymentScreenshotUrl: paymentScreenshot,
        },
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });

      // Update local state with UTR and payment screenshot
      onUpdate({
        paymentRef: {
          txnToken: registrationId,
          upiLink,
          qrUrl: qrCode,
          utr: utrNumber.trim(),
          paymentScreenshotUrl: paymentScreenshot,
        },
      });

      setShowUtrModal(false);
      toast.success('Registration submitted successfully!');
      onNext();
    } catch (error) {
      console.error('Registration submission error:', error);
      toast.error('Failed to submit registration. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Enhanced Payment Summary */}
      <Card className="border-2">
        <CardHeader className="bg-gradient-to-r from-primary/5 to-primary/10">
          <CardTitle className="flex items-center gap-2">
            <CreditCard className="h-5 w-5" />
            Payment Summary
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 pt-6">
          {/* Registration Fee */}
          <div className="flex justify-between items-center p-3 bg-muted/50 rounded-lg">
            <div>
              <p className="text-sm font-medium">Registration Fee</p>
              <p className="text-xs text-muted-foreground">Base registration charge</p>
            </div>
            <p className="text-lg font-bold">₹{REGISTRATION_FEE}</p>
          </div>
          
          {/* Events Fee */}
          <div className="space-y-2">
            <div className="flex justify-between items-center p-3 bg-muted/50 rounded-lg">
              <div>
                <p className="text-sm font-medium">Event Fees</p>
                <p className="text-xs text-muted-foreground">
                  {data.selectedEvents.length} event{data.selectedEvents.length !== 1 ? 's' : ''} × ₹{PER_EVENT_FEE}
                </p>
              </div>
              <p className="text-lg font-bold">₹{eventsFee}</p>
            </div>
            
            {/* Selected Events List */}
            <div className="pl-4 space-y-1.5 py-2">
              {selectedEventDetails.map((event, index) => (
                <div key={event.id} className="flex items-start gap-2 text-sm">
                  <Badge variant="outline" className="text-xs px-1.5 py-0.5 min-w-[20px] justify-center">
                    {index + 1}
                  </Badge>
                  <div className="flex-1">
                    <p className="font-medium text-sm">{event.event}</p>
                    <p className="text-xs text-muted-foreground">
                      {event.distance} • {event.ageGroup} • {event.gender}
                    </p>
                  </div>
                  <p className="text-xs font-semibold text-muted-foreground">₹{event.fee}</p>
                </div>
              ))}
            </div>
          </div>

          <Separator />

          {/* Total Amount - Highlighted */}
          <div className="flex justify-between items-center p-4 bg-primary/10 rounded-lg border-2 border-primary/20">
            <div>
              <p className="text-base font-bold">Total Amount to Pay</p>
              <div className="flex items-center gap-2 mt-1">
                <ShieldCheck className="h-4 w-4 text-success" />
                <p className="text-xs text-muted-foreground">Secure payment amount</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-2xl sm:text-3xl font-bold text-primary">₹{totalAmount}</p>
            </div>
          </div>

          {/* Payment Breakdown Info */}
          <Alert className="bg-blue-50 border-blue-200">
            <Info className="h-4 w-4 text-blue-600" />
            <AlertDescription className="text-xs text-blue-900">
              <strong>How is this calculated?</strong><br />
              Registration Fee (₹{REGISTRATION_FEE}) + Events Fee (₹{PER_EVENT_FEE} × {data.selectedEvents.length}) = ₹{totalAmount}
            </AlertDescription>
          </Alert>
        </CardContent>
      </Card>

      {/* Payment Instructions */}
      <Alert>
        <QrCode className="h-4 w-4" />
        <AlertDescription>
          <strong>Next Step:</strong> Click "Proceed to Payment" to receive your secure UPI payment QR code.
          You can pay using any UPI app like Google Pay, PhonePe, Paytm, or BHIM.
        </AlertDescription>
      </Alert>

      {/* Security Notice */}
      <Alert className="bg-green-50 border-green-200">
        <ShieldCheck className="h-4 w-4 text-green-600" />
        <AlertDescription className="text-xs text-green-900">
          <strong>Secure Payment:</strong> The payment amount is automatically calculated and cannot be 
          modified. You'll pay exactly ₹{totalAmount} to <strong>Killy Uma Maheswari</strong> (UPI: 6303075443@upi).
        </AlertDescription>
      </Alert>

      <div className="flex flex-col sm:flex-row gap-3">
        <Button
          type="button"
          variant="outline"
          onClick={onBack}
          className="w-full sm:flex-1"
          size="lg"
          disabled={loading}
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back
        </Button>
        <Button
          type="button"
          onClick={handlePayment}
          className="w-full sm:flex-1"
          size="lg"
          disabled={loading}
        >
          {loading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Processing...
            </>
          ) : (
            <>
              Proceed to Payment
              <QrCode className="ml-2 h-4 w-4" />
            </>
          )}
        </Button>
      </div>

      {/* Enhanced Payment Modal */}
      <Dialog open={showPaymentModal} onOpenChange={setShowPaymentModal}>
        <DialogContent className="sm:max-w-lg max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-center text-lg sm:text-xl flex items-center justify-center gap-2">
              <CreditCard className="h-5 w-5" />
              Complete Your Payment
            </DialogTitle>
            <DialogDescription className="text-center text-sm">
              Registration ID: <strong>{registrationId}</strong>
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4 sm:space-y-6">
            {/* Amount Display - Locked */}
            <Card className="bg-gradient-to-br from-primary/10 to-primary/5 border-2 border-primary/20">
              <CardContent className="pt-4 sm:pt-6">
                <div className="text-center space-y-2">
                  <div className="flex items-center justify-center gap-2">
                    <ShieldCheck className="h-4 sm:h-5 w-4 sm:w-5 text-success" />
                    <p className="text-xs sm:text-sm font-medium text-muted-foreground">
                      Secure Payment Amount
                    </p>
                  </div>
                  <p className="text-3xl sm:text-4xl font-bold text-primary">₹{totalAmount}</p>
                </div>
              </CardContent>
            </Card>

            {/* QR Code Section */}
            <div className="space-y-3">
              <div className="bg-white p-3 sm:p-4 rounded-lg border-2 border-dashed border-primary/30 flex flex-col items-center justify-center">
                {qrCode && !qrError ? (
                  <>
                    <img 
                      src={qrCode} 
                      alt="UPI Payment QR Code" 
                      className="w-48 h-48 sm:w-64 sm:h-64 object-contain"
                      onError={() => setQrError(true)}
                    />
                    <p className="text-xs text-muted-foreground mt-2">
                      Scan with any UPI app
                    </p>
                  </>
                ) : (
                  <div className="w-48 h-48 sm:w-64 sm:h-64 flex items-center justify-center">
                    <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                  </div>
                )}
              </div>
              
              <Alert>
                <Info className="h-4 w-4" />
                <AlertDescription className="text-xs">
                  <strong>UPI Apps:</strong> Google Pay, PhonePe, Paytm, BHIM, Amazon Pay
                </AlertDescription>
              </Alert>
            </div>

            <Separator />

            {/* Payment Details */}
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Pay To:</span>
                <span className="font-semibold">{upiDetails.payeeName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">UPI ID:</span>
                <span className="font-mono text-xs">{upiDetails.upiId}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Phone:</span>
                <span className="font-mono">{upiDetails.phone}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Purpose:</span>
                <span className="text-xs">Swim Fest Registration</span>
              </div>
            </div>

            <Separator />

            {/* Action Buttons */}
            <div className="flex flex-col gap-2 sm:gap-3">
              {/* Mobile Pay Button */}
              <a
                href={upiLink}
                className="w-full"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button className="w-full text-sm sm:text-base" size="lg" variant="default">
                  <Smartphone className="mr-2 h-4 w-4 sm:h-5 sm:w-5" />
                  Open UPI App & Pay ₹{totalAmount}
                </Button>
              </a>

              {/* Copy UPI Link */}
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => copyToClipboard(upiLink)}
                className="w-full text-sm"
              >
                {copied ? (
                  <>
                    <Check className="mr-2 h-4 w-4 text-success" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy className="mr-2 h-4 w-4" />
                    Copy UPI Link
                  </>
                )}
              </Button>

              {/* Payment Complete Button */}
              <Button 
                onClick={handlePaymentComplete} 
                className="w-full bg-success hover:bg-success/90 text-sm sm:text-base"
                size="lg"
              >
                <Check className="mr-2 h-4 w-4 sm:h-5 sm:w-5" />
                I've Completed Payment
              </Button>
            </div>

            {/* Footer Note */}
            <Alert className="bg-yellow-50 border-yellow-200">
              <AlertCircle className="h-4 w-4 text-yellow-600" />
              <AlertDescription className="text-xs text-yellow-900">
                <strong>Important:</strong> After payment, you'll need to enter your UTR/Transaction ID 
                for verification. You can find this in your UPI app's transaction history.
              </AlertDescription>
            </Alert>
          </div>
        </DialogContent>
      </Dialog>

      {/* Enhanced UTR Input Modal */}
      <Dialog open={showUtrModal} onOpenChange={setShowUtrModal}>
        <DialogContent className="sm:max-w-md max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-center text-base sm:text-lg flex items-center justify-center gap-2">
              <Check className="h-4 sm:h-5 w-4 sm:w-5 text-success" />
              Payment Verification
            </DialogTitle>
            <DialogDescription className="text-center text-sm">
              Enter your transaction details to complete registration
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4 sm:space-y-5">
            {/* Success Alert */}
            <Alert className="bg-green-50 border-green-200">
              <Check className="h-4 w-4 text-green-600" />
              <AlertDescription className="text-sm text-green-900">
                <strong>Payment Initiated!</strong> Please enter your UTR/Transaction ID below to complete your registration.
              </AlertDescription>
            </Alert>

            {/* Payment Summary */}
            <Card className="bg-muted/50">
              <CardContent className="pt-4 space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Registration ID:</span>
                  <span className="font-mono font-semibold">{registrationId}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Amount Paid:</span>
                  <span className="font-bold text-primary">₹{totalAmount}</span>
                </div>
              </CardContent>
            </Card>

            {/* UTR Input */}
            <div className="space-y-3">
              <label className="text-sm font-semibold flex items-center gap-2">
                UTR / Transaction ID 
                <span className="text-destructive">*</span>
                <Badge variant="secondary" className="text-xs">Required</Badge>
              </label>
              
              <Input
                placeholder="e.g., 402418265394"
                value={utrNumber}
                onChange={(e) => setUtrNumber(e.target.value.replace(/\s/g, ''))}
                maxLength={30}
                className="text-center font-mono text-lg h-12"
                autoFocus
              />
              
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 space-y-2">
                <p className="text-xs font-semibold text-blue-900 flex items-center gap-1">
                  <Info className="h-3 w-3" />
                  Where to find UTR/Transaction ID:
                </p>
                <ul className="text-xs text-blue-800 space-y-1 pl-4">
                  <li>• Open your UPI app (GPay, PhonePe, Paytm, etc.)</li>
                  <li>• Go to Transaction History</li>
                  <li>• Find this payment (₹{totalAmount})</li>
                  <li>• Copy the UTR/Transaction ID (usually 12 digits)</li>
                </ul>
              </div>
            </div>

            {/* Payment Screenshot Upload */}
            <div className="space-y-3">
              <Label className="text-sm font-semibold flex items-center gap-2">
                <Image className="h-4 w-4" />
                Payment Screenshot
                <span className="text-destructive">*</span>
                <Badge variant="secondary" className="text-xs">Required</Badge>
              </Label>
              
              <div className="border-2 border-dashed rounded-lg p-4 text-center hover:border-primary transition-smooth">
                {paymentScreenshot ? (
                  <div className="space-y-3">
                    <CheckCircle className="h-10 w-10 text-success mx-auto" />
                    <p className="text-sm font-medium text-success">Screenshot uploaded successfully</p>
                    <div className="relative border rounded-lg overflow-hidden max-w-[200px] mx-auto">
                      <img 
                        src={paymentScreenshot} 
                        alt="Payment Screenshot" 
                        className="w-full h-auto"
                      />
                    </div>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        const input = document.getElementById('payment-screenshot-upload') as HTMLInputElement;
                        input?.click();
                      }}
                    >
                      Replace Screenshot
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <Upload className="h-10 w-10 text-muted-foreground mx-auto" />
                    <div>
                      <Button
                        type="button"
                        variant="outline"
                        disabled={uploadingScreenshot}
                        onClick={() => {
                          const input = document.getElementById('payment-screenshot-upload') as HTMLInputElement;
                          input?.click();
                        }}
                      >
                        {uploadingScreenshot ? (
                          <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            Uploading...
                          </>
                        ) : (
                          <>
                            <Upload className="mr-2 h-4 w-4" />
                            Upload Screenshot
                          </>
                        )}
                      </Button>
                      <p className="text-xs text-muted-foreground mt-2">
                        JPG, PNG (max 5MB)
                      </p>
                    </div>
                  </div>
                )}
                <input
                  id="payment-screenshot-upload"
                  type="file"
                  accept="image/jpeg,image/jpg,image/png"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) handleScreenshotUpload(file);
                  }}
                />
              </div>
              
              <Alert className="bg-amber-50 border-amber-200">
                <Info className="h-4 w-4 text-amber-600" />
                <AlertDescription className="text-xs text-amber-900">
                  Please upload a screenshot showing the successful payment transaction from your UPI app.
                </AlertDescription>
              </Alert>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3 pt-2">
              <Button 
                variant="outline" 
                onClick={() => {
                  setShowUtrModal(false);
                  setUtrNumber('');
                  setPaymentScreenshot('');
                }}
                className="flex-1"
                disabled={loading}
              >
                Cancel
              </Button>
              <Button 
                onClick={handleSubmitUtr}
                className="flex-1 bg-success hover:bg-success/90"
                disabled={loading || !utrNumber.trim() || !paymentScreenshot}
                size="lg"
              >
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Submitting...
                  </>
                ) : (
                  <>
                    <Check className="mr-2 h-4 w-4" />
                    Submit Registration
                  </>
                )}
              </Button>
            </div>

            {/* Footer Note */}
            <p className="text-xs text-center text-muted-foreground">
              Your registration will be verified by our admin team within 24 hours.
            </p>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default PaymentStep;
