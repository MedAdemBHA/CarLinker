import { baseUrl } from '@/apiConfig';

export enum ConsultationStatus {
    PENDING = 'PENDING',
    CONFIRMED = 'CONFIRMED',
    COMPLETED = 'COMPLETED',
    CANCELLED = 'CANCELLED',
}

export interface ConsultationDto {
    id?: number;
    userId?: number;
    userName?: string;
    userEmail?: string;
    userPhone?: string;
    expertId: number;
    expertName?: string;
    expertEmail?: string;
    expertPhone?: string;
    expertSpecialty?: string;
    expertPhotoUrl?: string;
    status?: ConsultationStatus;
    consultationDate: string;
    consultationTime: string;
    message: string;
    expertResponse?: string;
}

export const createConsultation = async (
    token: string,
    consultationData: ConsultationDto,
): Promise<ConsultationDto> => {
    try {
        const response = await fetch(`${baseUrl}/api/user/consultations`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify(consultationData),
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.message || 'Failed to create consultation');
        }

        return response.json();
    } catch (error) {
        throw new Error('An error occurred during creating consultation');
    }
};

export const getMyConsultations = async (
    token: string,
): Promise<ConsultationDto[]> => {
    try {
        const response = await fetch(`${baseUrl}/api/user/consultations`, {
            method: 'GET',
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.message || 'Failed to fetch consultations');
        }

        return response.json();
    } catch (error) {
        throw new Error('An error occurred during fetching consultations');
    }
};

export const getConsultationById = async (
    token: string,
    id: number,
): Promise<ConsultationDto> => {
    try {
        const response = await fetch(`${baseUrl}/api/user/consultations/${id}`, {
            method: 'GET',
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(
                errorData.message || 'Failed to fetch consultation details',
            );
        }

        return response.json();
    } catch (error) {
        throw new Error('An error occurred during fetching consultation details');
    }
};

export const updateConsultation = async (
    token: string,
    id: number,
    consultationData: ConsultationDto,
): Promise<ConsultationDto> => {
    try {
        const response = await fetch(`${baseUrl}/api/user/consultations/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify(consultationData),
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.message || 'Failed to update consultation');
        }

        return response.json();
    } catch (error) {
        throw new Error('An error occurred during updating consultation');
    }
};

export const deleteConsultation = async (
    token: string,
    id: number,
): Promise<{ message: string }> => {
    try {
        const response = await fetch(`${baseUrl}/api/user/consultations/${id}`, {
            method: 'DELETE',
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.message || 'Failed to cancel consultation');
        }

        return { message: 'Consultation cancelled successfully' };
    } catch (error) {
        throw new Error('An error occurred during cancelling consultation');
    }
};

export const updateConsultationStatus = async (
    token: string,
    id: number,
    status: ConsultationStatus,
): Promise<ConsultationDto> => {
    try {
        const response = await fetch(
            `${baseUrl}/api/user/consultations/${id}/status?status=${status}`,
            {
                method: 'PUT',
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            },
        );

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(
                errorData.message || 'Failed to update consultation status',
            );
        }

        return response.json();
    } catch (error) {
        throw new Error('An error occurred during updating consultation status');
    }
};
