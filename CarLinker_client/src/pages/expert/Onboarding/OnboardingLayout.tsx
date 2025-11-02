import React, { useState, useEffect, Suspense, lazy } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/authContext/authContext';
import { useQuery } from '@tanstack/react-query';

// Lazy load step components
const Step1Personal = lazy(() => import('./Step1Personal'));
const Step2Experience = lazy(() => import('./Step2Experience'));
const Step3Location = lazy(() => import('./Step3Location'));
const Step4Certifications = lazy(() => import('./Step4Certifications'));
const Step5Services = lazy(() => import('./Step5Services'));
const Step6Review = lazy(() => import('./Step6Review'));

const OnboardingLayout = () => {
    const [currentStep, setCurrentStep] = useState(1);
    const [onboardingData, setOnboardingData] = useState<any>({});
    const navigate = useNavigate();
    const auth = useAuth();

    // Fetch onboarding status
    const { data: onboardingStatus, isLoading } = useQuery(['onboardingStatus'], async () => {
        const response = await fetch('http://localhost:8083/api/expert/onboarding/status', {
            headers: { Authorization: `Bearer ${auth.token}` },
        });
        if (response.ok) return response.json();
        return null;
    });

    useEffect(() => {
        // Check if user is expert
        if (auth.user?.userRole !== 'EXPERT') {
            navigate('/');
        }
        
        // Set current step based on onboarding status
        if (onboardingStatus) {
            setCurrentStep(onboardingStatus.currentStep || 1);
        }
    }, [auth.user, navigate, onboardingStatus]);

    const nextStep = () => {
        if (currentStep < 6) {
            setCurrentStep(currentStep + 1);
        }
    };

    const prevStep = () => {
        if (currentStep > 1) {
            setCurrentStep(currentStep - 1);
        }
    };

    const updateData = (stepData: any) => {
        setOnboardingData({ ...onboardingData, ...stepData });
    };

    const getStepComponent = () => {
        switch (currentStep) {
            case 1:
                return <Step1Personal onNext={nextStep} onUpdate={updateData} />;
            case 2:
                return <Step2Experience onNext={nextStep} onPrev={prevStep} onUpdate={updateData} />;
            case 3:
                return <Step3Location onNext={nextStep} onPrev={prevStep} onUpdate={updateData} />;
            case 4:
                return <Step4Certifications onNext={nextStep} onPrev={prevStep} onUpdate={updateData} />;
            case 5:
                return <Step5Services onNext={nextStep} onPrev={prevStep} onUpdate={updateData} />;
            case 6:
                return <Step6Review onPrev={prevStep} data={onboardingData} />;
            default:
                return null;
        }
    };

    if (isLoading) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="text-xl">Loading onboarding...</div>
            </div>
        );
    }

    // Show status message if already submitted
    if (onboardingStatus && onboardingStatus.status === 'AWAITING_APPROVAL') {
        return (
            <div className="min-h-screen bg-gray-50 py-12">
                <div className="container mx-auto px-4 max-w-4xl">
                    <div className="bg-white rounded-lg shadow-lg p-8 text-center">
                        <div className="mb-4">
                            <svg className="mx-auto h-16 w-16 text-yellow-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                        </div>
                        <h2 className="text-2xl font-bold mb-4">Application Submitted!</h2>
                        <p className="text-gray-600 mb-4">
                            Your onboarding application is awaiting admin approval.
                        </p>
                        <div className="bg-blue-50 p-4 rounded-md mb-6">
                            <p className="text-sm text-blue-800">
                                ✨ You'll receive a <strong>15-day FREE trial</strong> once approved!
                            </p>
                        </div>
                        <p className="text-sm text-gray-500">
                            Please check back later or wait for admin notification.
                        </p>
                    </div>
                </div>
            </div>
        );
    }

    // If approved, redirect to dashboard
    if (onboardingStatus && onboardingStatus.status === 'APPROVED') {
        useEffect(() => {
            navigate('/expert/dashboard');
        }, []);
        
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="text-xl">Redirecting to dashboard...</div>
            </div>
        );
    }

    if (onboardingStatus && onboardingStatus.status === 'REJECTED') {
        return (
            <div className="min-h-screen bg-gray-50 py-12">
                <div className="container mx-auto px-4 max-w-4xl">
                    <div className="bg-white rounded-lg shadow-lg p-8 text-center">
                        <div className="mb-4">
                            <svg className="mx-auto h-16 w-16 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                        </div>
                        <h2 className="text-2xl font-bold mb-4">Application Not Approved</h2>
                        <p className="text-gray-600 mb-6">
                            Unfortunately, your application was not approved at this time.
                            Please contact support for more information.
                        </p>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 py-12">
            <div className="container mx-auto px-4 max-w-4xl">
                {/* Progress Bar */}
                <div className="mb-8">
                    <div className="flex justify-between items-center mb-2">
                        {[1, 2, 3, 4, 5, 6].map((step) => (
                            <div key={step} className="flex flex-col items-center flex-1">
                                <div
                                    className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                                        step < currentStep
                                            ? 'bg-green-500 text-white'
                                            : step === currentStep
                                            ? 'bg-blue-600 text-white'
                                            : 'bg-gray-300 text-gray-600'
                                    }`}
                                >
                                    {step < currentStep ? '✓' : step}
                                </div>
                                <div className="text-xs mt-1 text-center">
                                    {step === 1 && 'Personal'}
                                    {step === 2 && 'Experience'}
                                    {step === 3 && 'Location'}
                                    {step === 4 && 'Certificates'}
                                    {step === 5 && 'Services'}
                                    {step === 6 && 'Review'}
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="relative">
                        <div className="h-2 bg-gray-300 rounded-full">
                            <div
                                className="h-2 bg-blue-600 rounded-full transition-all duration-300"
                                style={{ width: `${((currentStep - 1) / 5) * 100}%` }}
                            />
                        </div>
                    </div>
                </div>

                {/* Step Content */}
                <div className="bg-white rounded-lg shadow-lg p-8">
                    <h2 className="text-2xl font-bold mb-6 text-gray-900">
                        Step {currentStep} of 6
                    </h2>
                    <Suspense fallback={<div className="text-center py-8">Loading step...</div>}>
                        {getStepComponent()}
                    </Suspense>
                </div>
            </div>
        </div>
    );
};

export default OnboardingLayout;
