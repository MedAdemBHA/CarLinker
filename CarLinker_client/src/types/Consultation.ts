interface Consultation {
    id: number;
    userId: number;
    userName: string;
    userEmail: string;
    userPhone: string;
    expertId: number;
    expertName: string;
    expertEmail: string;
    expertPhone: string;
    expertSpecialty: string;
    expertPhotoUrl?: string;
    status: 'PENDING' | 'CONFIRMED' | 'COMPLETED' | 'CANCELLED';
    consultationDate: string;
    consultationTime: string;
    message: string;
    expertResponse?: string;
}
