import { baseUrl } from '@/apiConfig';
import { ExpertDto } from './expertServices';

export const getMyExpertProfile = async (token: string): Promise<ExpertDto> => {
    try {
        const response = await fetch(`${baseUrl}/api/expert/profile`, {
            method: 'GET',
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.message || 'Failed to fetch expert profile');
        }

        return response.json();
    } catch (error) {
        throw new Error('An error occurred during fetching expert profile');
    }
};

export const updateMyExpertProfile = async (
    token: string,
    expertData: ExpertDto,
): Promise<ExpertDto> => {
    try {
        const response = await fetch(`${baseUrl}/api/expert/profile`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify(expertData),
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.message || 'Failed to update expert profile');
        }

        return response.json();
    } catch (error) {
        throw new Error('An error occurred during updating expert profile');
    }
};
