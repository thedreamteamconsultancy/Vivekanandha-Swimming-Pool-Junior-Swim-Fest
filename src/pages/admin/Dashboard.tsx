import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { signOut } from 'firebase/auth';
import { collection, query, getDocs, orderBy, deleteDoc, doc } from 'firebase/firestore';
import { auth, db } from '@/lib/firebase';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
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
  Users, 
  CheckCircle, 
  Clock, 
  DollarSign, 
  LogOut, 
  Search,
  Download,
  Eye,
  Trash2,
  Ban,
  XCircle
} from 'lucide-react';
import { toast } from 'sonner';

type AdminRegistration = Partial<Registration> & { id: string };

const Dashboard = () => {
  const navigate = useNavigate();
  const [registrations, setRegistrations] = useState<AdminRegistration[]>([]);
  const [filteredRegistrations, setFilteredRegistrations] = useState<AdminRegistration[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [filter, setFilter] = useState<'all' | 'pending' | 'approved' | 'attended' | 'rejected'>('all');
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [registrationToDelete, setRegistrationToDelete] = useState<AdminRegistration | null>(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((user) => {
      if (!user) {
        navigate('/admin/login');
      } else {
        fetchRegistrations();
      }
    });

    return () => unsubscribe();
  }, [navigate]);

  const fetchRegistrations = async () => {
    try {
      const q = query(
        collection(db, 'registrations'),
        orderBy('createdAt', 'desc')
      );
      const snapshot = await getDocs(q);
      const data = snapshot.docs.map(doc => ({
        ...(doc.data() as any),
        id: doc.id,
      })) as AdminRegistration[];
      
      setRegistrations(data);
      setFilteredRegistrations(data);
    } catch (error) {
      console.error('Error fetching registrations:', error);
      toast.error('Failed to load registrations');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let filtered = registrations;

    // Apply filter
    if (filter === 'pending') {
      filtered = filtered.filter(r => r.status === 'pending');
    } else if (filter === 'approved') {
      filtered = filtered.filter(r => r.status === 'approved');
    } else if (filter === 'attended') {
      filtered = filtered.filter(r => r.status === 'attended');
    } else if (filter === 'rejected') {
      filtered = filtered.filter(r => r.status === 'rejected');
    }

    // Apply search
    if (searchQuery) {
      filtered = filtered.filter(r => 
        (r.studentName ?? '').toLowerCase().includes(searchQuery.toLowerCase()) ||
        (r.regID ?? '').toLowerCase().includes(searchQuery.toLowerCase()) ||
        (r.phone ?? '').includes(searchQuery) ||
        (r.invitationId ?? '').toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    setFilteredRegistrations(filtered);
  }, [filter, searchQuery, registrations]);

  const handleSignOut = async () => {
    try {
      await signOut(auth);
      navigate('/admin/login');
    } catch (error) {
      console.error('Sign out error:', error);
      toast.error('Failed to sign out');
    }
  };

  const handleDeleteClick = (registration: AdminRegistration) => {
    setRegistrationToDelete(registration);
    setDeleteDialogOpen(true);
  };

  const handleDeleteConfirm = async () => {
    if (!registrationToDelete?.id) return;

    setDeleting(true);
    try {
      const docRef = doc(db, 'registrations', registrationToDelete.id);
      await deleteDoc(docRef);

      toast.success('Registration deleted successfully!');
      setDeleteDialogOpen(false);
      setRegistrationToDelete(null);
      
      // Refresh the list
      fetchRegistrations();
    } catch (error) {
      console.error('Error deleting registration:', error);
      toast.error('Failed to delete registration');
    } finally {
      setDeleting(false);
    }
  };

  const exportToCSV = () => {
    const headers = [
      'Registration ID',
      'Student Name',
      'Father Name',
      'Phone',
      'Email',
      'Age Group',
      'Events',
      'Total Amount',
      'Payment Status',
      'Attended',
      'Created At'
    ];

    const rows = filteredRegistrations.map(r => [
      r.regID ?? r.id,
      r.studentName ?? '',
      r.fatherName ?? '',
      r.phone ?? '',
      r.email ?? '',
      r.ageGroup ?? '',
      (r.selectedEvents ?? []).join('; '),
      r.totalAmount ?? '',
      r.paymentStatus ?? '',
      r.status === 'attended' ? 'Yes' : 'No',
      String(r.createdAt ?? '')
    ]);

    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.map(cell => `"${cell}"`).join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `registrations-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
    toast.success('CSV exported successfully');
  };

  const stats = {
    total: registrations.length,
    pending: registrations.filter(r => r.status === 'pending').length,
    approved: registrations.filter(r => r.status === 'approved').length,
    attended: registrations.filter(r => r.status === 'attended').length,
    rejected: registrations.filter(r => r.status === 'rejected').length,
    totalRevenue: registrations
      .filter(r => r.status === 'approved' || r.status === 'attended')
      .reduce((sum, r) => sum + (r.totalAmount || 0), 0),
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

  const getStatusLabel = (status?: string) => {
    switch (status) {
      case 'pending': return 'Pending';
      case 'approved': return 'Approved';
      case 'attended': return 'Attended';
      case 'rejected': return 'Rejected';
      default: return 'Unknown';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p>Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-muted/30 to-background">
      <header className="bg-primary text-primary-foreground shadow-custom-lg">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold">Admin Dashboard</h1>
            <p className="text-sm opacity-90">Swim Fest Registration Management</p>
          </div>
          <Button variant="outline" onClick={handleSignOut} className="bg-primary-foreground/10 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/20">
            <LogOut className="mr-2 h-4 w-4" />
            Sign Out
          </Button>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {/* Stats - Compact Grid Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-8">
          <Card className="hover:shadow-md transition-shadow">
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-2">
                <Users className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                <p className="text-xs font-medium text-muted-foreground line-clamp-2">Total Registrations</p>
              </div>
              <p className="text-2xl font-bold">{stats.total}</p>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow">
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-2">
                <Clock className="h-4 w-4 text-yellow-500 flex-shrink-0" />
                <p className="text-xs font-medium text-muted-foreground">Pending</p>
              </div>
              <p className="text-2xl font-bold text-yellow-600">{stats.pending}</p>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow">
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-2">
                <CheckCircle className="h-4 w-4 text-success flex-shrink-0" />
                <p className="text-xs font-medium text-muted-foreground">Approved</p>
              </div>
              <p className="text-2xl font-bold text-success">{stats.approved}</p>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow">
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-2">
                <Ban className="h-4 w-4 text-destructive flex-shrink-0" />
                <p className="text-xs font-medium text-muted-foreground">Rejected</p>
              </div>
              <p className="text-2xl font-bold text-destructive">{stats.rejected}</p>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow">
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-2">
                <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                <p className="text-xs font-medium text-muted-foreground">Attended</p>
              </div>
              <p className="text-2xl font-bold text-primary">{stats.attended}</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20 hover:shadow-md transition-shadow">
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-2">
                <DollarSign className="h-4 w-4 text-primary flex-shrink-0" />
                <p className="text-xs font-medium text-muted-foreground">Total Revenue</p>
              </div>
              <p className="text-xl font-bold text-primary">₹{stats.totalRevenue.toLocaleString()}</p>
              <p className="text-[10px] text-muted-foreground mt-1">Approved + Attended</p>
            </CardContent>
          </Card>
        </div>

        {/* Filters and Search */}
        <Card className="mb-6">
          <CardContent className="pt-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search by name, phone, or registration ID..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Button onClick={exportToCSV} variant="outline">
                <Download className="mr-2 h-4 w-4" />
                Export CSV
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Registrations List */}
        <Card>
          <CardHeader>
            <CardTitle>Registrations</CardTitle>
          </CardHeader>
          <CardContent>
            <Tabs value={filter} onValueChange={(v) => setFilter(v as any)}>
              <div className="mb-4 overflow-x-auto scrollbar-thin scrollbar-thumb-primary/20 scrollbar-track-transparent">
                <TabsList className="inline-flex w-auto min-w-full lg:grid lg:w-full lg:grid-cols-5 gap-2">
                  <TabsTrigger value="all" className="text-xs sm:text-sm whitespace-nowrap flex-shrink-0">All ({registrations.length})</TabsTrigger>
                  <TabsTrigger value="pending" className="text-xs sm:text-sm whitespace-nowrap flex-shrink-0">Pending ({stats.pending})</TabsTrigger>
                  <TabsTrigger value="approved" className="text-xs sm:text-sm whitespace-nowrap flex-shrink-0">Approved ({stats.approved})</TabsTrigger>
                  <TabsTrigger value="rejected" className="text-xs sm:text-sm whitespace-nowrap flex-shrink-0">Rejected ({stats.rejected})</TabsTrigger>
                  <TabsTrigger value="attended" className="text-xs sm:text-sm whitespace-nowrap flex-shrink-0">Attended ({stats.attended})</TabsTrigger>
                </TabsList>
              </div>

              <div className="space-y-3">
                {filteredRegistrations.length === 0 ? (
                  <div className="text-center py-12 text-muted-foreground">
                    No registrations found
                  </div>
                ) : (
                  filteredRegistrations.map((reg) => (
                    <Card key={reg.regID} className="hover:shadow-custom-md transition-smooth">
                      <CardContent className="pt-6">
                        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                          <div className="space-y-2 flex-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <h3 className="font-semibold text-lg">{reg.studentName}</h3>
                              <Badge className={getStatusColor(reg.status)}>
                                {getStatusLabel(reg.status)}
                              </Badge>
                              {reg.invitationId && (
                                <Badge variant="outline" className="text-xs">
                                  ID: {reg.invitationId}
                                </Badge>
                              )}
                            </div>
                            <div className="text-sm text-muted-foreground space-y-1">
                              <p>Reg ID: {reg.regID}</p>
                              <p>Phone: {reg.phone}</p>
                              <p>Age Group: {reg.ageGroup} | Events: {reg.selectedEvents?.length || 0}</p>
                              {reg.createdAt && (
                                <p className="text-xs">
                                  Submitted: {new Date(
                                    typeof reg.createdAt === 'string' 
                                      ? reg.createdAt 
                                      : (reg.createdAt as any).seconds * 1000
                                  ).toLocaleString('en-IN', {
                                    dateStyle: 'short',
                                    timeStyle: 'short'
                                  })}
                                </p>
                              )}
                            </div>
                          </div>
                          
                          {/* Amount Card - More Prominent */}
                          <div className="bg-primary/5 border border-primary/20 rounded-lg p-3 lg:min-w-[140px]">
                            <div className="text-xs text-muted-foreground mb-1">Total Amount</div>
                            <div className="flex items-center gap-2">
                              <DollarSign className="h-5 w-5 text-primary" />
                              <span className="text-2xl font-bold text-primary">₹{reg.totalAmount}</span>
                            </div>
                            {reg.registrationFee && reg.eventsFee && (
                              <div className="text-xs text-muted-foreground mt-1">
                                ₹{reg.registrationFee} + ₹{reg.eventsFee}
                              </div>
                            )}
                          </div>

                          <div className="flex gap-2">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => navigate(`/admin/registration/${reg.regID}`)}
                            >
                              <Eye className="mr-2 h-4 w-4" />
                              View Details
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleDeleteClick(reg);
                              }}
                              className="text-destructive hover:text-destructive hover:bg-destructive/10"
                              title="Delete Registration"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))
                )}
              </div>
            </Tabs>
          </CardContent>
        </Card>
      </main>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className="flex items-center gap-2 text-destructive">
              <Trash2 className="h-5 w-5" />
              Delete Registration
            </AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete this registration? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          
          {registrationToDelete && (
            <div className="bg-muted p-4 rounded-lg space-y-2">
              <p className="text-sm"><strong>Registration ID:</strong> {registrationToDelete.regID}</p>
              <p className="text-sm"><strong>Student Name:</strong> {registrationToDelete.studentName}</p>
              <p className="text-sm"><strong>Status:</strong> {registrationToDelete.status?.toUpperCase()}</p>
            </div>
          )}

          <AlertDialogFooter>
            <AlertDialogCancel disabled={deleting}>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDeleteConfirm}
              disabled={deleting}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              {deleting ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                  Deleting...
                </>
              ) : (
                <>
                  <Trash2 className="mr-2 h-4 w-4" />
                  Delete
                </>
              )}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default Dashboard;
