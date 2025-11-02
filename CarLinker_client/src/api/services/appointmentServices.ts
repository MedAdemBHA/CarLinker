import { baseUrl } from '@/apiConfig';

export interface AppointmentData {
    id?: number;
    carId: number;
    type: 'TEST_DRIVE' | 'INSPECTION';
    appointmentDate: string;
    appointmentTime: string;
    location: string;
    notes?: string;
    status?: 'PENDING' | 'CONFIRMED' | 'COMPLETED' | 'CANCELLED';
    buyerId?: number;
    buyerName?: string;
    buyerEmail?: string;
    buyerPhone?: string;
    carManufacturer?: string;
    carModel?: string;
    carYear?: string;
    carPrice?: number;
    carImageUrl?: string;
    sellerId?: number;
    sellerName?: string;
    sellerEmail?: string;
    sellerPhone?: string;
}

export const createAppointment = async (
    token: string,
    appointmentData: AppointmentData
): Promise<any> => {
    try {
        const response = await fetch(`${baseUrl}/api/user/appointments`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify(appointmentData),
        });

        if (!response.ok) {
            const errorData = await response.text();
            throw new Error(errorData || 'Failed to create appointment');
        }

        return response.json();
    } catch (error) {
        throw error;
    }
};

export const getMyAppointments = async (token: string): Promise<AppointmentData[]> => {
    try {
        const response = await fetch(`${baseUrl}/api/user/appointments`, {
            method: 'GET',
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });

        if (!response.ok) {
            const errorData = await response.text();
            throw new Error(errorData || 'Failed to fetch appointments');
        }

        return response.json();
    } catch (error) {
        throw error;
    }
};

export const updateAppointment = async (
    token: string,
    appointmentId: number,
    appointmentData: AppointmentData
): Promise<any> => {
    try {
        const response = await fetch(`${baseUrl}/api/user/appointments/${appointmentId}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify(appointmentData),
        });

        if (!response.ok) {
            const errorData = await response.text();
            throw new Error(errorData || 'Failed to update appointment');
        }

        return response.json();
    } catch (error) {
        throw error;
    }
};

export const deleteAppointment = async (
    token: string,
    appointmentId: number
): Promise<void> => {
    try {
        const response = await fetch(`${baseUrl}/api/user/appointments/${appointmentId}`, {
            method: 'DELETE',
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });

        if (!response.ok) {
            const errorData = await response.text();
            throw new Error(errorData || 'Failed to delete appointment');
        }
    } catch (error) {
        throw error;
    }
};

export const updateAppointmentStatus = async (
    token: string,
    appointmentId: number,
    status: 'PENDING' | 'CONFIRMED' | 'COMPLETED' | 'CANCELLED'
): Promise<any> => {
    try {
        const response = await fetch(
            `${baseUrl}/api/user/appointments/${appointmentId}/status?status=${status}`,
            {
                method: 'PUT',
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            }
        );

        if (!response.ok) {
            const errorData = await response.text();
            throw new Error(errorData || 'Failed to update appointment status');
        }

        return response.json();
    } catch (error) {
        throw error;
    }
};
