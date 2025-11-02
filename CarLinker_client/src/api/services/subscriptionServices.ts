import { baseUrl } from '@/apiConfig';

export interface SubscriptionDto {
    id?: number;
    expertId: number;
    expertName?: string;
    expertEmail?: string;
    status: 'ACTIVE' | 'PENDING' | 'EXPIRED' | 'CANCELLED' | 'SUSPENDED';
    monthlyFee: number;
    startDate?: string;
    expiryDate?: string;
    lastPaymentDate?: string;
    nextPaymentDate?: string;
    totalPaid?: number;
    failedPaymentAttempts?: number;
}

export interface CreateSubscriptionRequest {
    expertId: number;
    monthlyFee?: number; // Default 30.0
    durationMonths?: number; // Default 1
}

export const createSubscription = async (
    token: string,
    request: CreateSubscriptionRequest,
): Promise<SubscriptionDto> => {
    const response = await fetch(`${baseUrl}/api/admin/subscriptions`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(request),
    });

    if (!response.ok) {
        const errorData = await response.text();
        throw new Error(errorData || 'Failed to create subscription');
    }

    return response.json();
};

export const getAllSubscriptions = async (token: string): Promise<SubscriptionDto[]> => {
    const response = await fetch(`${baseUrl}/api/admin/subscriptions`, {
        method: 'GET',
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });

    if (!response.ok) {
        throw new Error('Failed to fetch subscriptions');
    }

    return response.json();
};

export const getSubscriptionByExpertId = async (
    token: string,
    expertId: number,
): Promise<SubscriptionDto> => {
    const response = await fetch(`${baseUrl}/api/admin/subscriptions/expert/${expertId}`, {
        method: 'GET',
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });

    if (!response.ok) {
        throw new Error('Subscription not found');
    }

    return response.json();
};

export const updateSubscriptionStatus = async (
    token: string,
    subscriptionId: number,
    status: string,
): Promise<SubscriptionDto> => {
    const response = await fetch(
        `${baseUrl}/api/admin/subscriptions/${subscriptionId}/status?status=${status}`,
        {
            method: 'PUT',
            headers: {
                Authorization: `Bearer ${token}`,
            },
        },
    );

    if (!response.ok) {
        const errorData = await response.text();
        throw new Error(errorData || 'Failed to update subscription status');
    }

    return response.json();
};

export const renewSubscription = async (
    token: string,
    subscriptionId: number,
    months: number = 1,
): Promise<SubscriptionDto> => {
    const response = await fetch(
        `${baseUrl}/api/admin/subscriptions/${subscriptionId}/renew?months=${months}`,
        {
            method: 'POST',
            headers: {
                Authorization: `Bearer ${token}`,
            },
        },
    );

    if (!response.ok) {
        const errorData = await response.text();
        throw new Error(errorData || 'Failed to renew subscription');
    }

    return response.json();
};

export const extendSubscription = async (
    token: string,
    subscriptionId: number,
    months: number,
): Promise<SubscriptionDto> => {
    const response = await fetch(
        `${baseUrl}/api/admin/subscriptions/${subscriptionId}/extend?months=${months}`,
        {
            method: 'POST',
            headers: {
                Authorization: `Bearer ${token}`,
            },
        },
    );

    if (!response.ok) {
        const errorData = await response.text();
        throw new Error(errorData || 'Failed to extend subscription');
    }

    return response.json();
};

export const deleteSubscription = async (
    token: string,
    subscriptionId: number,
): Promise<void> => {
    const response = await fetch(`${baseUrl}/api/admin/subscriptions/${subscriptionId}`, {
        method: 'DELETE',
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });

    if (!response.ok) {
        const errorData = await response.text();
        throw new Error(errorData || 'Failed to delete subscription');
    }
};
