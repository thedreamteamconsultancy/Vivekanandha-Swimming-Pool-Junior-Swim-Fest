import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { doc, getDoc, updateDoc, deleteDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db } from '@/lib/firebase';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Separator } from '@/components/ui/separator';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { Registration } from '@/types';
import { 
  ArrowLeft, 
  CheckCircle, 
  XCircle, 
  Clock,
  UserCheck,
  Download,
  ExternalLink,
  AlertCircle,
  QrCode,
  Trash2,
  Ban,
  MessageSquare,
  Eye,
  X
} from 'lucide-react';
import { toast } from 'sonner';

const RegistrationDetail = () => {
  const navigate = useNavigate();
  const { regID } = useParams<{ regID: string }>();
  const [registration, setRegistration] = useState<Registration | null>(null);
  const [loading, setLoading] = useState(true);
  const [docId, setDocId] = useState<string>('');
  const [showApproveDialog, setShowApproveDialog] = useState(false);
  const [showRejectDialog, setShowRejectDialog] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [showDocumentModal, setShowDocumentModal] = useState<{ type: string; url: string } | null>(null);
  const [rejectionReason, setRejectionReason] = useState('');
  const [processing, setProcessing] = useState(false);

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((user) => {
      if (!user) {
        navigate('/admin/login');
      } else {
        fetchRegistration();
      }
    });

    return () => unsubscribe();
  }, [navigate, regID]);

  const fetchRegistration = async () => {
    if (!regID) return;
    
    try {
      // Query to find document by regID field
      const { collection, query, where, getDocs } = await import('firebase/firestore');
      const q = query(collection(db, 'registrations'), where('regID', '==', regID));
      const snapshot = await getDocs(q);
      
      if (!snapshot.empty) {
        const doc = snapshot.docs[0];
        setDocId(doc.id);
        setRegistration(doc.data() as Registration);
      } else {
        toast.error('Registration not found');
        navigate('/admin/dashboard');
      }
    } catch (error) {
      console.error('Error fetching registration:', error);
      toast.error('Failed to load registration details');
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async () => {
    if (!docId || !registration) return;
    
    setProcessing(true);
    
    try {
      // Generate invitation ID (can be same as regID or a unique one)
      const invitationId = `INV${registration.regID.replace('SWIM', '')}`;
      
      // Update registration status in database
      const docRef = doc(db, 'registrations', docId);
      await updateDoc(docRef, {
        status: 'approved',
        paymentStatus: 'paid',
        invitationId,
        approvedAt: serverTimestamp(),
        approvedBy: auth.currentUser?.email || 'admin',
        updatedAt: serverTimestamp(),
      });

      toast.success('Registration approved successfully!');
      
      // Prepare WhatsApp message
      const whatsappMessage = `🏊‍♂️ *Vivekanandha Swimming Pool Junior Swim Fest*

✅ Registration Approved!

Hello *${registration.studentName}*,

Congratulations! Your registration has been approved.

📋 *Registration Details:*
• Registration ID: ${registration.regID}
• Invitation ID: ${invitationId}
• Student Name: ${registration.studentName}
• Age Group: ${registration.ageGroup}
• Total Amount Paid: ₹${registration.totalAmount}

📅 Please arrive 30 minutes before your event time.
🎫 Show this message at the venue for entry.

See you at the event! 🎉

For any queries, contact:
📞 Vasu – 91335 55771
📞 63030 75443

*Swami Vivekananda Swimming Pool*
Kulai Cheruvu Park, Kakinada`;

      // Open WhatsApp with pre-filled message
      const { openWhatsAppWithMessage } = await import('@/lib/whatsapp');
      setTimeout(() => {
        openWhatsAppWithMessage(registration.phone, whatsappMessage);
        toast.info('Opening WhatsApp to send approval message...');
      }, 500);
      
      setShowApproveDialog(false);
      fetchRegistration(); // Refresh data
    } catch (error) {
      console.error('Error approving registration:', error);
      toast.error('Failed to approve registration');
    } finally {
      setProcessing(false);
    }
  };

  const handleReject = async () => {
    if (!docId || !registration) return;
    
    // Validate rejection reason
    if (!rejectionReason.trim()) {
      toast.error('Please enter a rejection reason');
      return;
    }
    
    setProcessing(true);
    
    try {
      // Update registration status in database
      const docRef = doc(db, 'registrations', docId);
      await updateDoc(docRef, {
        status: 'rejected',
        rejectionReason: rejectionReason.trim(),
        rejectedAt: serverTimestamp(),
        rejectedBy: auth.currentUser?.email || 'admin',
        updatedAt: serverTimestamp(),
      });

      toast.success('Registration rejected successfully!');
      
      // Prepare WhatsApp message
      const whatsappMessage = `🏊‍♂️ *Vivekanandha Swimming Pool Junior Swim Fest*

❌ Registration Status Update

Hello *${registration.studentName}*,

We regret to inform you that your registration (ID: ${registration.regID}) has been rejected.

*Reason:* ${rejectionReason.trim()}

📋 *Registration Details:*
• Registration ID: ${registration.regID}
• Student Name: ${registration.studentName}
• Age Group: ${registration.ageGroup}

If you believe this is a mistake or need clarification, please contact us:

📞 Vasu – 91335 55771
📞 63030 75443

You may re-register after resolving the issue mentioned above.

Thank you for your understanding.

*Swami Vivekananda Swimming Pool*
Kulai Cheruvu Park, Kakinada`;

      // Open WhatsApp with pre-filled message
      const { openWhatsAppWithMessage } = await import('@/lib/whatsapp');
      setTimeout(() => {
        openWhatsAppWithMessage(registration.phone, whatsappMessage);
        toast.info('Opening WhatsApp to send rejection message...');
      }, 500);
      
      setShowRejectDialog(false);
      setRejectionReason('');
      fetchRegistration(); // Refresh data
    } catch (error) {
      console.error('Error rejecting registration:', error);
      toast.error('Failed to reject registration');
    } finally {
      setProcessing(false);
    }
  };

  const handleMarkAttended = async () => {
    if (!docId || !registration) return;
    
    if (registration.status !== 'approved') {
      toast.error('Registration must be approved first');
      return;
    }

    setProcessing(true);
    try {
      const docRef = doc(db, 'registrations', docId);
      await updateDoc(docRef, {
        status: 'attended',
        attendedAt: serverTimestamp(),
        attendedBy: auth.currentUser?.email || 'admin',
        updatedAt: serverTimestamp(),
      });

      toast.success('Marked as attended successfully!');
      fetchRegistration(); // Refresh data
    } catch (error) {
      console.error('Error marking attendance:', error);
      toast.error('Failed to mark attendance');
    } finally {
      setProcessing(false);
    }
  };

  const handleDelete = async () => {
    if (!docId || !registration) return;

    setProcessing(true);
    try {
      const docRef = doc(db, 'registrations', docId);
      await deleteDoc(docRef);

      toast.success('Registration deleted successfully!');
      setShowDeleteDialog(false);
      
      // Navigate back to dashboard after short delay
      setTimeout(() => {
        navigate('/admin/dashboard');
      }, 500);
    } catch (error) {
      console.error('Error deleting registration:', error);
      toast.error('Failed to delete registration');
    } finally {
      setProcessing(false);
    }
  };

  const getStatusColor = (status?: string) => {
    switch (status) {
      case 'approved': return 'bg-success text-success-foreground';
      case 'pending': return 'bg-yellow-500 text-white';
      case 'attended': return 'bg-primary text-primary-foreground';
      case 'rejected': return 'bg-destructive text-destructive-foreground';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  const getStatusIcon = (status?: string) => {
    switch (status) {
      case 'approved': return <CheckCircle className="h-5 w-5" />;
      case 'pending': return <Clock className="h-5 w-5" />;
      case 'attended': return <UserCheck className="h-5 w-5" />;
      case 'rejected': return <Ban className="h-5 w-5" />;
      default: return <AlertCircle className="h-5 w-5" />;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p>Loading registration details...</p>
        </div>
      </div>
    );
  }

  if (!registration) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <XCircle className="h-12 w-12 text-destructive mx-auto mb-4" />
          <p>Registration not found</p>
          <Button onClick={() => navigate('/admin/dashboard')} className="mt-4">
            Back to Dashboard
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-muted/30 to-background">
      <header className="bg-primary text-primary-foreground shadow-custom-lg">
        <div className="container mx-auto px-4 py-4">
          <Button
            variant="ghost"
            onClick={() => navigate('/admin/dashboard')}
            className="mb-2 text-primary-foreground hover:bg-primary-foreground/10"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Dashboard
          </Button>
          <h1 className="text-2xl font-bold">Registration Details</h1>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-5xl">
        {/* Status Card */}
        <Card className="mb-6">
          <CardContent className="pt-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center ${getStatusColor(registration.status)}`}>
                  {getStatusIcon(registration.status)}
                </div>
                <div>
                  <h2 className="text-2xl font-bold">{registration.studentName}</h2>
                  <p className="text-muted-foreground">Reg ID: {registration.regID}</p>
                  {registration.invitationId && (
                    <p className="text-sm font-semibold text-primary">
                      Invitation ID: {registration.invitationId}
                    </p>
                  )}
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <Badge className={getStatusColor(registration.status)} variant="outline">
                  Status: {registration.status?.toUpperCase()}
                </Badge>
                <Badge variant="outline">
                  Payment: {registration.paymentStatus}
                </Badge>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setShowDeleteDialog(true)}
                  className="text-destructive hover:text-destructive hover:bg-destructive/10"
                  title="Delete Registration"
                >
                  <Trash2 className="h-5 w-5" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        {registration.status === 'pending' && (
          <Alert className="mb-6 border-yellow-500 bg-yellow-50">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>
              <div className="mb-4">
                <span className="block">This registration is pending approval. Please verify the payment and take action.</span>
              </div>
              <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
                <Button 
                  onClick={() => setShowApproveDialog(true)}
                  size="sm"
                  disabled={processing}
                  className="bg-success hover:bg-success/90 w-full sm:w-auto min-h-[44px]"
                >
                  <CheckCircle className="mr-2 h-4 w-4 flex-shrink-0" />
                  <span className="hidden sm:inline">Approve Registration</span>
                  <span className="sm:hidden">Approve</span>
                </Button>
                <Button 
                  onClick={() => setShowRejectDialog(true)}
                  size="sm"
                  disabled={processing}
                  variant="destructive"
                  className="w-full sm:w-auto min-h-[44px]"
                >
                  <Ban className="mr-2 h-4 w-4 flex-shrink-0" />
                  <span className="hidden sm:inline">Reject Registration</span>
                  <span className="sm:hidden">Reject</span>
                </Button>
              </div>
            </AlertDescription>
          </Alert>
        )}

        {registration.status === 'approved' && (
          <Alert className="mb-6 border-success bg-success/10">
            <CheckCircle className="h-4 w-4 text-success" />
            <AlertDescription>
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <span className="block">Registration approved. Mark as attended when participant arrives.</span>
                <Button 
                  onClick={handleMarkAttended}
                  size="sm"
                  disabled={processing}
                  variant="default"
                  className="w-full sm:w-auto min-h-[44px] flex-shrink-0"
                >
                  <UserCheck className="mr-2 h-4 w-4" />
                  Mark as Attended
                </Button>
              </div>
            </AlertDescription>
          </Alert>
        )}

        {registration.status === 'attended' && (
          <Alert className="mb-6 border-primary bg-primary/10">
            <UserCheck className="h-4 w-4 text-primary" />
            <AlertDescription>
              Participant has attended the event.
              {registration.attendedAt && (
                <span className="ml-2 text-sm">
                  Marked on: {new Date(registration.attendedAt).toLocaleString()}
                </span>
              )}
            </AlertDescription>
          </Alert>
        )}

        {registration.status === 'rejected' && (
          <Alert className="mb-6 border-destructive bg-destructive/10">
            <Ban className="h-4 w-4 text-destructive" />
            <AlertDescription>
              <div className="flex flex-col gap-2">
                <p className="font-semibold">This registration has been rejected.</p>
                {registration.rejectionReason && (
                  <div className="bg-background/50 p-3 rounded-md border">
                    <Label className="text-xs text-muted-foreground">Rejection Reason:</Label>
                    <p className="text-sm mt-1">{registration.rejectionReason}</p>
                  </div>
                )}
                {registration.rejectedAt && (
                  <span className="text-sm text-muted-foreground">
                    Rejected on: {new Date(registration.rejectedAt).toLocaleString()}
                    {registration.rejectedBy && ` by ${registration.rejectedBy}`}
                  </span>
                )}
                {registration.whatsappMessageStatus && (
                  <span className="text-sm text-muted-foreground flex items-center gap-1">
                    <MessageSquare className="h-3 w-3" />
                    WhatsApp notification: {registration.whatsappMessageStatus}
                  </span>
                )}
              </div>
            </AlertDescription>
          </Alert>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Participant Information */}
          <Card>
            <CardHeader>
              <CardTitle>Participant Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <Label className="text-muted-foreground">Student Name</Label>
                <p className="font-semibold">{registration.studentName}</p>
              </div>
              <div>
                <Label className="text-muted-foreground">Father's Name</Label>
                <p className="font-semibold">{registration.fatherName}</p>
              </div>
              {registration.occupation && (
                <div>
                  <Label className="text-muted-foreground">Occupation</Label>
                  <p className="font-semibold">{registration.occupation}</p>
                </div>
              )}
              <div>
                <Label className="text-muted-foreground">Age Group</Label>
                <p className="font-semibold">{registration.ageGroup}</p>
              </div>
              <Separator />
              <div>
                <Label className="text-muted-foreground">Address</Label>
                <p className="font-semibold">{registration.address}</p>
              </div>
              <div>
                <Label className="text-muted-foreground">Phone</Label>
                <p className="font-semibold">{registration.phone}</p>
              </div>
              {registration.email && (
                <div>
                  <Label className="text-muted-foreground">Email</Label>
                  <p className="font-semibold">{registration.email}</p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Event Details */}
          <Card>
            <CardHeader>
              <CardTitle>Event Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <Label className="text-muted-foreground">Selected Events</Label>
                <div className="mt-2 space-y-1">
                  {registration.selectedEvents.map((eventId, index) => (
                    <Badge key={index} variant="secondary" className="mr-2">
                      {eventId}
                    </Badge>
                  ))}
                </div>
              </div>
              <Separator />
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Registration Fee:</span>
                  <span className="font-semibold">₹{registration.registrationFee}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Events Fee:</span>
                  <span className="font-semibold">₹{registration.eventsFee}</span>
                </div>
                <Separator />
                <div className="flex justify-between text-lg">
                  <span className="font-semibold">Total Amount:</span>
                  <span className="font-bold text-primary">₹{registration.totalAmount}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Payment Information */}
          <Card>
            <CardHeader>
              <CardTitle>Payment Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label className="text-muted-foreground">Payment Status</Label>
                <Badge className="mt-1">{registration.paymentStatus}</Badge>
              </div>
              {registration.paymentRef?.utr && (
                <div>
                  <Label className="text-muted-foreground">UTR / Transaction ID</Label>
                  <p className="font-mono font-semibold">{registration.paymentRef.utr}</p>
                </div>
              )}
              {registration.paymentRef?.paymentScreenshotUrl && (
                <div className="space-y-2">
                  <Label className="text-muted-foreground">Payment Screenshot</Label>
                  <div 
                    className="relative border-2 rounded-lg overflow-hidden cursor-pointer hover:border-primary transition-colors group"
                    onClick={() => setShowDocumentModal({ type: 'payment', url: registration.paymentRef?.paymentScreenshotUrl || '' })}
                  >
                    <img 
                      src={registration.paymentRef.paymentScreenshotUrl} 
                      alt="Payment Screenshot" 
                      className="w-full h-32 object-cover"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                      <Eye className="h-6 w-6 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground">Click to view full size</p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Documents */}
          <Card>
            <CardHeader>
              <CardTitle>Uploaded Documents</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label className="text-muted-foreground">Aadhaar Card</Label>
                <div 
                  className="relative border-2 rounded-lg overflow-hidden cursor-pointer hover:border-primary transition-colors group"
                  onClick={() => setShowDocumentModal({ type: 'aadhaar', url: registration.attachments?.aadhaarUrl || '' })}
                >
                  <img 
                    src={registration.attachments?.aadhaarUrl} 
                    alt="Aadhaar Card" 
                    className="w-full h-32 object-cover"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                    <Eye className="h-6 w-6 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </div>
                <p className="text-xs text-muted-foreground">Click to view full size</p>
              </div>
              <div className="space-y-2">
                <Label className="text-muted-foreground">Date of Birth Proof</Label>
                <div 
                  className="relative border-2 rounded-lg overflow-hidden cursor-pointer hover:border-primary transition-colors group"
                  onClick={() => setShowDocumentModal({ type: 'dob', url: registration.attachments?.dobUrl || '' })}
                >
                  <img 
                    src={registration.attachments?.dobUrl} 
                    alt="DOB Proof" 
                    className="w-full h-32 object-cover"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                    <Eye className="h-6 w-6 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </div>
                <p className="text-xs text-muted-foreground">Click to view full size</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Timeline */}
        <Card className="mt-6">
          <CardHeader>
            <CardTitle>Timeline</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {registration.createdAt && (
                <div className="flex gap-3">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2" />
                  <div>
                    <p className="font-semibold">Registration Created</p>
                    <p className="text-sm text-muted-foreground">
                      {typeof registration.createdAt === 'string' 
                        ? new Date(registration.createdAt).toLocaleString('en-IN', {
                            dateStyle: 'medium',
                            timeStyle: 'short'
                          })
                        : (registration.createdAt as any)?.toDate?.()?.toLocaleString('en-IN', {
                            dateStyle: 'medium',
                            timeStyle: 'short'
                          }) || new Date(registration.createdAt).toLocaleString('en-IN', {
                            dateStyle: 'medium',
                            timeStyle: 'short'
                          })}
                    </p>
                  </div>
                </div>
              )}
              
              {registration.approvedAt && (
                <div className="flex gap-3">
                  <div className="w-2 h-2 bg-success rounded-full mt-2" />
                  <div>
                    <p className="font-semibold">Approved</p>
                    <p className="text-sm text-muted-foreground">
                      {typeof registration.approvedAt === 'string' 
                        ? new Date(registration.approvedAt).toLocaleString('en-IN', {
                            dateStyle: 'medium',
                            timeStyle: 'short'
                          })
                        : (registration.approvedAt as any)?.toDate?.()?.toLocaleString('en-IN', {
                            dateStyle: 'medium',
                            timeStyle: 'short'
                          }) || new Date(registration.approvedAt).toLocaleString('en-IN', {
                            dateStyle: 'medium',
                            timeStyle: 'short'
                          })}
                      {registration.approvedBy && ` by ${registration.approvedBy}`}
                    </p>
                  </div>
                </div>
              )}

              {registration.rejectedAt && (
                <div className="flex gap-3">
                  <div className="w-2 h-2 bg-destructive rounded-full mt-2" />
                  <div>
                    <p className="font-semibold">Rejected</p>
                    <p className="text-sm text-muted-foreground">
                      {typeof registration.rejectedAt === 'string' 
                        ? new Date(registration.rejectedAt).toLocaleString('en-IN', {
                            dateStyle: 'medium',
                            timeStyle: 'short'
                          })
                        : (registration.rejectedAt as any)?.toDate?.()?.toLocaleString('en-IN', {
                            dateStyle: 'medium',
                            timeStyle: 'short'
                          }) || new Date(registration.rejectedAt).toLocaleString('en-IN', {
                            dateStyle: 'medium',
                            timeStyle: 'short'
                          })}
                      {registration.rejectedBy && ` by ${registration.rejectedBy}`}
                    </p>
                    {registration.rejectionReason && (
                      <p className="text-sm mt-1 italic">Reason: {registration.rejectionReason}</p>
                    )}
                  </div>
                </div>
              )}

              {registration.attendedAt && (
                <div className="flex gap-3">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2" />
                  <div>
                    <p className="font-semibold">Attended Event</p>
                    <p className="text-sm text-muted-foreground">
                      {typeof registration.attendedAt === 'string' 
                        ? new Date(registration.attendedAt).toLocaleString('en-IN', {
                            dateStyle: 'medium',
                            timeStyle: 'short'
                          })
                        : (registration.attendedAt as any)?.toDate?.()?.toLocaleString('en-IN', {
                            dateStyle: 'medium',
                            timeStyle: 'short'
                          }) || new Date(registration.attendedAt).toLocaleString('en-IN', {
                            dateStyle: 'medium',
                            timeStyle: 'short'
                          })}
                      {registration.attendedBy && ` by ${registration.attendedBy}`}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </main>

      {/* Approve Dialog */}
      <Dialog open={showApproveDialog} onOpenChange={setShowApproveDialog}>
        <DialogContent className="max-w-[95vw] sm:max-w-[500px] max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-base sm:text-lg">
              <CheckCircle className="h-5 w-5 text-success flex-shrink-0" />
              <span>Approve Registration</span>
            </DialogTitle>
            <DialogDescription className="text-sm">
              Verify payment details and approve this registration
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <Alert>
              <AlertCircle className="h-4 w-4 flex-shrink-0" />
              <AlertDescription className="text-sm">
                Please verify the payment details before approving. Once approved, 
                an invitation ID will be generated and a WhatsApp confirmation message 
                will be sent to the participant.
              </AlertDescription>
            </Alert>

            <div className="space-y-3">
              <div>
                <Label className="text-sm">Registration ID</Label>
                <Input value={registration.regID} disabled className="mt-1" />
              </div>
              <div>
                <Label className="text-sm">Student Name</Label>
                <Input value={registration.studentName} disabled className="mt-1" />
              </div>
              <div>
                <Label className="text-sm">Phone Number</Label>
                <Input value={registration.phone} disabled className="mt-1" />
              </div>
              <div>
                <Label className="text-sm">Amount Paid</Label>
                <Input value={`₹${registration.totalAmount}`} disabled className="mt-1" />
              </div>
              {registration.paymentRef?.utr && (
                <div>
                  <Label className="text-sm">UTR Number</Label>
                  <Input value={registration.paymentRef.utr} disabled className="mt-1" />
                </div>
              )}
            </div>

            <Alert className="bg-blue-50 border-blue-200">
              <MessageSquare className="h-4 w-4 text-blue-600 flex-shrink-0" />
              <AlertDescription className="text-blue-900 text-sm">
                After approval, WhatsApp will open with a pre-filled approval message for{' '}
                <strong>{registration.phone}</strong>. You can review and send it manually.
              </AlertDescription>
            </Alert>

            <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 pt-4">
              <Button
                variant="outline"
                onClick={() => setShowApproveDialog(false)}
                className="w-full sm:flex-1 min-h-[44px]"
                disabled={processing}
              >
                Cancel
              </Button>
              <Button
                onClick={handleApprove}
                className="w-full sm:flex-1 bg-success hover:bg-success/90 min-h-[44px]"
                disabled={processing}
              >
                {processing ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                    <span className="hidden sm:inline">Processing...</span>
                    <span className="sm:hidden">Processing...</span>
                  </>
                ) : (
                  <>
                    <CheckCircle className="mr-2 h-4 w-4 flex-shrink-0" />
                    <span className="hidden sm:inline">Approve & Open WhatsApp</span>
                    <span className="sm:hidden">Approve</span>
                  </>
                )}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Reject Dialog */}
      <Dialog open={showRejectDialog} onOpenChange={setShowRejectDialog}>
        <DialogContent className="max-w-[95vw] sm:max-w-[500px] max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-destructive text-base sm:text-lg">
              <Ban className="h-5 w-5 flex-shrink-0" />
              <span>Reject Registration</span>
            </DialogTitle>
            <DialogDescription className="text-sm">
              Provide a reason for rejecting this registration
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4 flex-shrink-0" />
              <AlertDescription className="text-sm">
                Once rejected, a WhatsApp message with the rejection reason 
                will be sent to the participant. This action can be reversed later if needed.
              </AlertDescription>
            </Alert>

            <div className="space-y-3">
              <div>
                <Label className="text-sm">Registration ID</Label>
                <Input value={registration.regID} disabled className="mt-1" />
              </div>
              <div>
                <Label className="text-sm">Student Name</Label>
                <Input value={registration.studentName} disabled className="mt-1" />
              </div>
              <div>
                <Label className="text-sm">Phone Number</Label>
                <Input value={registration.phone} disabled className="mt-1" />
              </div>
              <div>
                <Label className="text-destructive text-sm">
                  Rejection Reason <span className="text-destructive">*</span>
                </Label>
                <Textarea
                  placeholder="Enter the reason for rejection (e.g., Invalid payment details, Incorrect age group, etc.)"
                  value={rejectionReason}
                  onChange={(e) => setRejectionReason(e.target.value)}
                  className="min-h-[100px] mt-2"
                  disabled={processing}
                />
                <p className="text-xs text-muted-foreground mt-1">
                  This reason will be sent to the participant via WhatsApp
                </p>
              </div>
            </div>

            <Alert className="bg-yellow-50 border-yellow-200">
              <MessageSquare className="h-4 w-4 text-yellow-600 flex-shrink-0" />
              <AlertDescription className="text-yellow-900 text-sm">
                After rejection, WhatsApp will open with a pre-filled rejection message for{' '}
                <strong>{registration.phone}</strong>. You can review and send it manually.
              </AlertDescription>
            </Alert>

            <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 pt-4">
              <Button
                variant="outline"
                onClick={() => {
                  setShowRejectDialog(false);
                  setRejectionReason('');
                }}
                className="w-full sm:flex-1 min-h-[44px]"
                disabled={processing}
              >
                Cancel
              </Button>
              <Button
                onClick={handleReject}
                variant="destructive"
                className="w-full sm:flex-1 min-h-[44px]"
                disabled={processing || !rejectionReason.trim()}
              >
                {processing ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                    <span className="hidden sm:inline">Processing...</span>
                    <span className="sm:hidden">Processing...</span>
                  </>
                ) : (
                  <>
                    <Ban className="mr-2 h-4 w-4 flex-shrink-0" />
                    <span className="hidden sm:inline">Reject & Open WhatsApp</span>
                    <span className="sm:hidden">Reject</span>
                  </>
                )}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className="flex items-center gap-2 text-destructive">
              <Trash2 className="h-5 w-5" />
              Delete Registration
            </AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete this registration? This action cannot be undone.
              All data including participant information, documents, and payment details will be permanently removed.
            </AlertDialogDescription>
          </AlertDialogHeader>
          
          <div className="bg-muted p-4 rounded-lg space-y-2">
            <p className="text-sm"><strong>Registration ID:</strong> {registration.regID}</p>
            <p className="text-sm"><strong>Student Name:</strong> {registration.studentName}</p>
            <p className="text-sm"><strong>Status:</strong> {registration.status?.toUpperCase()}</p>
          </div>

          <AlertDialogFooter>
            <AlertDialogCancel disabled={processing}>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              disabled={processing}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              {processing ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                  Deleting...
                </>
              ) : (
                <>
                  <Trash2 className="mr-2 h-4 w-4" />
                  Delete Registration
                </>
              )}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Document Full Screen Modal */}
      <Dialog open={!!showDocumentModal} onOpenChange={() => setShowDocumentModal(null)}>
        <DialogContent className="max-w-4xl h-[90vh] p-0 overflow-hidden">
          <DialogHeader className="p-6 pb-4">
            <div className="flex items-center justify-between">
              <DialogTitle className="text-lg">
                {showDocumentModal?.type === 'aadhaar' 
                  ? 'Aadhaar Card' 
                  : showDocumentModal?.type === 'payment'
                  ? 'Payment Screenshot'
                  : 'Date of Birth Proof'}
              </DialogTitle>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setShowDocumentModal(null)}
                className="h-8 w-8"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          </DialogHeader>
          <div className="flex-1 overflow-auto p-6 pt-0">
            {showDocumentModal?.url && (
              <img 
                src={showDocumentModal.url} 
                alt={showDocumentModal.type === 'aadhaar' 
                  ? 'Aadhaar Card' 
                  : showDocumentModal.type === 'payment'
                  ? 'Payment Screenshot'
                  : 'DOB Proof'} 
                className="w-full h-auto object-contain rounded-lg"
              />
            )}
          </div>
          <div className="p-4 border-t flex justify-between items-center">
            <Button
              variant="outline"
              size="sm"
              onClick={() => window.open(showDocumentModal?.url, '_blank')}
            >
              <ExternalLink className="mr-2 h-4 w-4" />
              Open in New Tab
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowDocumentModal(null)}
            >
              Close
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default RegistrationDetail;
