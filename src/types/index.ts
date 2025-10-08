export interface Event {
  id: string;
  ageGroup: string;
  event: string;
  distance: string;
  gender: string;
  fee: number;
}

export interface RegistrationData {
  studentName: string;
  fatherName: string;
  occupation: string;
  address: string;
  phone: string;
  email: string;
  gender: string;
  ageGroup: string;
  selectedEvents: string[];
  aadhaarFile?: File;
  dobFile?: File;
  aadhaarUrl?: string;
  dobUrl?: string;
  regID?: string;
  registrationFee?: number;
  eventsFee?: number;
  paymentRef?: {
    txnToken: string;
    upiLink: string;
    qrUrl: string;
    utr?: string;
    paymentScreenshotUrl?: string;
  };
}

export interface Registration {
  regID: string;
  studentName: string;
  fatherName: string;
  occupation?: string;
  address: string;
  phone: string;
  email?: string;
  gender: string;
  ageGroup: string;
  selectedEvents: string[];
  attachments: {
    aadhaarUrl: string;
    dobUrl: string;
  };
  registrationFee: number;
  eventsFee: number;
  totalAmount: number;
  status: 'pending' | 'approved' | 'attended' | 'rejected';
  paymentStatus: 'pending' | 'paid' | 'awaiting_verification' | 'failed';
  paymentRef: {
    txnToken: string;
    upiLink: string;
    qrUrl: string;
    utr?: string;
    paymentScreenshotUrl?: string;
  };
  invitationId?: string;
  approvedAt?: string;
  approvedBy?: string;
  attendedAt?: string;
  attendedBy?: string;
  rejectedAt?: string;
  rejectedBy?: string;
  rejectionReason?: string;
  whatsappMessageStatus?: 'sent' | 'failed' | 'pending';
  whatsappMessageSentAt?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Admin {
  id: string;
  email: string;
  role: 'admin' | 'super_admin';
  createdAt: string;
}

export interface AuditLog {
  id: string;
  adminId: string;
  action: string;
  targetId: string;
  targetType: 'registration' | 'payment' | 'attendance';
  before?: any;
  after?: any;
  timestamp: string;
}
