import { useQuery } from '@tanstack/react-query';
import { getActiveExperts, ExpertDto } from '@/api/services/expertServices';
import ExpertCard from '@/components/ui/cards/expertCard';
import toast from 'react-hot-toast';

const heroImage =
    'https://images.pexels.com/photos/210019/pexels-photo-210019.jpeg?auto=compress&cs=tinysrgb&w=1600&h=900&dpr=1';

const ExpertsList = () => {
    const {
        data: experts = [],
        isLoading,
        isError,
    } = useQuery(['activeExperts'], getActiveExperts, {
        onError: (error: any) => {
            toast.error(error.message || 'Failed to load experts', {
                style: {
                    border: '1px solid #3B82F6',
                    padding: '16px',
                    color: '#3B82F6',
                },
                iconTheme: {
                    primary: '#3B82F6',
                    secondary: '#FFFFFF',
                },
            });
        },
    });

    if (isLoading) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="text-center">
                    <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
                    <p className="mt-4 text-gray-600">Loading experts...</p>
                </div>
            </div>
        );
    }

    if (isError) {
        return (
            <div className="min-h-screen bg-gray-50 py-12">
                <div className="container mx-auto px-4">
                    <div className="text-center">
                        <p className="text-blue-600">
                            Error loading experts. Please try again later.
                        </p>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-white">
            {/* Hero Section */}
            <section className="relative h-[320px] md:h-[420px] overflow-hidden">
                <img
                    src={heroImage}
                    alt="Expert consultation"
                    className="absolute inset-0 h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-blue-950/80 via-blue-900/70 to-blue-700/60"></div>
                <div className="relative z-10 flex h-full items-center justify-center">
                    <div className="text-center text-white px-6">
                        <p className="uppercase tracking-[0.3em] text-sm md:text-base mb-3">
                            Expert services
                        </p>
                        <h1 className="text-4xl md:text-5xl font-bold mb-4">
                            Meet Our Certified Specialists
                        </h1>
                        <p className="text-blue-100 max-w-2xl mx-auto">
                            Connect with trusted advisors for inspections, consultations, and the support you need to secure the perfect vehicle.
                        </p>
                    </div>
                </div>
            </section>

            <section className="bg-gray-50 py-16 md:py-20">
                <div className="max-w-6xl mx-auto px-4 space-y-12">
                    <div className="text-center space-y-4">
                        <p className="uppercase text-sm tracking-[0.35em] text-blue-500 font-semibold">
                            Our experts
                        </p>
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                            Trusted professionals ready to assist you
                        </h2>
                        <p className="text-gray-600 max-w-2xl mx-auto">
                            Browse our network and choose the specialist that matches your project.
                        </p>
                    </div>

                    {experts.length === 0 ? (
                        <div className="text-center py-12">
                            <div className="inline-block p-8 bg-white rounded-3xl shadow-lg">
                                <p className="text-lg font-semibold text-gray-900 mb-2">
                                    No experts available right now
                                </p>
                                <p className="text-gray-600">
                                    New specialists are added regularly. Check back soon or contact support for assistance.
                                </p>
                            </div>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                            {(experts as ExpertDto[]).map((expert: ExpertDto) => (
                                <ExpertCard key={expert.id} expert={expert as any} />
                            ))}
                        </div>
                    )}
                </div>
            </section>
        </div>
    );
};

export default ExpertsList;
