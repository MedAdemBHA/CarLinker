import { baseUrl } from '@/apiConfig';

export interface ExpertDto {
    id?: number;
    name: string;
    email: string;
    phone: string;
    specialty: string;
    qualifications: string;
    bio: string;
    photoUrl?: string;
    isActive?: boolean;
    yearsOfExperience: number;
}

// Admin Expert Services
export const getAllExperts = async (token: string): Promise<ExpertDto[]> => {
    try {
        const response = await fetch(`${baseUrl}/api/admin/experts`, {
            method: 'GET',
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.message || 'Failed to fetch experts');
        }

        return response.json();
    } catch (error) {
        throw new Error('An error occurred during fetching experts');
    }
};

export const getExpertById = async (
    token: string,
    id: number,
): Promise<ExpertDto> => {
    try {
        const response = await fetch(`${baseUrl}/api/admin/experts/${id}`, {
            method: 'GET',
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.message || 'Failed to fetch expert details');
        }

        return response.json();
    } catch (error) {
        throw new Error('An error occurred during fetching expert details');
    }
};

export const createExpert = async (
    token: string,
    expertData: ExpertDto,
): Promise<ExpertDto> => {
    try {
        const response = await fetch(`${baseUrl}/api/admin/experts`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify(expertData),
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.message || 'Failed to create expert');
        }

        return response.json();
    } catch (error) {
        throw new Error('An error occurred during creating expert');
    }
};

export const updateExpert = async (
    token: string,
    id: number,
    expertData: ExpertDto,
): Promise<ExpertDto> => {
    try {
        const response = await fetch(`${baseUrl}/api/admin/experts/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify(expertData),
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.message || 'Failed to update expert');
        }

        return response.json();
    } catch (error) {
        throw new Error('An error occurred during updating expert');
    }
};

export const deleteExpert = async (
    token: string,
    id: number,
): Promise<{ message: string }> => {
    try {
        const response = await fetch(`${baseUrl}/api/admin/experts/${id}`, {
            method: 'DELETE',
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.message || 'Failed to delete expert');
        }

        return { message: 'Expert deleted successfully' };
    } catch (error) {
        throw new Error('An error occurred during deleting expert');
    }
};

export const toggleExpertStatus = async (
    token: string,
    id: number,
): Promise<ExpertDto> => {
    try {
        const response = await fetch(
            `${baseUrl}/api/admin/experts/${id}/toggle-status`,
            {
                method: 'PUT',
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            },
        );

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.message || 'Failed to toggle expert status');
        }

        return response.json();
    } catch (error) {
        throw new Error('An error occurred during toggling expert status');
    }
};

// Public Expert Services
export const getActiveExperts = async (): Promise<ExpertDto[]> => {
    try {
        const response = await fetch(`${baseUrl}/api/experts`, {
            method: 'GET',
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.message || 'Failed to fetch active experts');
        }

        return response.json();
    } catch (error) {
        throw new Error('An error occurred during fetching active experts');
    }
};

export const getPublicExpertById = async (id: number): Promise<ExpertDto> => {
    try {
        const response = await fetch(`${baseUrl}/api/experts/${id}`, {
            method: 'GET',
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.message || 'Failed to fetch expert details');
        }

        return response.json();
    } catch (error) {
        throw new Error('An error occurred during fetching expert details');
    }
};
