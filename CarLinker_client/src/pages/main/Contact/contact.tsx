import {
    FiPhone,
    FiMail,
    FiMapPin,
    FiSend,
    FiCreditCard,
    FiShield,
    FiTag,
    FiTool,
    FiLock,
    FiTruck,
} from 'react-icons/fi';

const heroImage =
    'https://images.pexels.com/photos/210019/pexels-photo-210019.jpeg?auto=compress&cs=tinysrgb&w=1600&h=900&dpr=1';

const featureHighlights = [
    {
        title: 'Special Financing Offers',
        description:
            'Our finance specialists can tailor flexible solutions that keep your purchase effortless and transparent.',
        icon: FiCreditCard,
    },
    {
        title: 'Trusted Car Dealership',
        description:
            'Verified partners and curated inventory ensure every vehicle meets our quality and trust standards.',
        icon: FiShield,
    },
    {
        title: 'Transparent Pricing',
        description:
            'Clear quotes with no hidden fees—compare options easily and stay in control of your budget.',
        icon: FiTag,
    },
    {
        title: 'Expert Car Service',
        description:
            'Certified technicians and advisors support you before and after purchase for total peace of mind.',
        icon: FiTool,
    },
];

const excellenceStats = [
    { label: 'Professionals', value: '18+' },
    { label: 'Happy Customers', value: '96+' },
    { label: 'Projects', value: '136+' },
];

const serviceAssurances = [
    {
        title: 'Secure Transactions',
        description:
            'Every payment and document exchange is encrypted and handled through trusted partners.',
        icon: FiLock,
    },
    {
        title: 'Reliable Shipping',
        description:
            'We coordinate inspections and delivery logistics so your new car arrives safely and on time.',
        icon: FiTruck,
    },
];

function Contact(): JSX.Element {
    return (
        <div className="min-h-screen bg-white">
            {/* Hero Section */}
            <section className="relative h-[320px] md:h-[420px] overflow-hidden">
                <img
                    src={heroImage}
                    alt="Luxury car in showroom"
                    className="absolute inset-0 h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-blue-950/80 via-blue-900/70 to-blue-700/60"></div>
                <div className="relative z-10 flex h-full items-center justify-center">
                    <div className="text-center text-white px-6">
                        <p className="uppercase tracking-[0.3em] text-sm md:text-base mb-3">
                            Get in touch
                        </p>
                        <h1 className="text-4xl md:text-5xl font-bold mb-4">
                            Contact Our Team
                        </h1>
                        <p className="text-blue-100">
                            Home <span className="mx-2 text-blue-300">/</span>{' '}
                            Contact
                        </p>
                    </div>
                </div>
            </section>

            {/* Overview Section */}
            <section className="bg-gray-50 py-16 md:py-20">
                <div className="max-w-6xl mx-auto px-4 space-y-16">
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <div className="space-y-6">
                            <p className="uppercase text-sm tracking-[0.35em] text-blue-500 font-semibold">
                                About CarLinker
                            </p>
                            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight">
                                We value our clients and want them to have a
                                remarkable experience
                            </h2>
                        </div>
                        <div className="space-y-5 text-gray-600 leading-relaxed">
                            <p>
                                Our expert team accompanies you throughout your
                                automotive journey. From selecting the perfect
                                vehicle to coordinating inspections and
                                consultations, we ensure each touchpoint feels
                                effortless and transparent.
                            </p>
                            <p>
                                Every conversation is tailored to your needs.
                                We provide insights backed by experience, modern
                                digital tools, and a passion for premium
                                service. Tell us how we can help and we will
                                handle the rest.
                            </p>
                        </div>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8 items-stretch">
                        <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-3xl p-8 flex flex-col justify-between shadow-xl">
                            <div>
                                <p className="uppercase tracking-[0.3em] text-blue-100 text-xs mb-4">
                                    Experience
                                </p>
                                <h3 className="text-5xl font-bold mb-2">12+</h3>
                                <p className="text-lg font-medium">
                                    Years helping drivers find the right fit
                                </p>
                            </div>
                            <p className="text-sm text-blue-100 leading-relaxed mt-6">
                                We partner with trusted experts, dealers, and
                                consultants to keep every client confident and
                                informed.
                            </p>
                        </div>
                        <div className="rounded-3xl overflow-hidden shadow-lg">
                            <img
                                src="https://images.pexels.com/photos/17382268/pexels-photo-17382268.jpeg"
                                alt="Customer meeting"
                                className="h-full w-full object-cover"
                            />
                        </div>
                        <div className="grid gap-6">
                            <div className="rounded-3xl overflow-hidden shadow-lg">
                                <img
                                    src="https://images.pexels.com/photos/3812920/pexels-photo-3812920.jpeg?auto=compress&cs=tinysrgb&w=900&h=600&dpr=1"
                                    alt="Showroom"
                                    className="h-full w-full object-cover"
                                />
                            </div>
                            <div className="rounded-3xl overflow-hidden shadow-lg">
                                <img
                                    src="https://images.pexels.com/photos/164634/pexels-photo-164634.jpeg?auto=compress&cs=tinysrgb&w=900&h=600&dpr=1"
                                    alt="Car lineup"
                                    className="h-full w-full object-cover"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Feature Highlights */}
                    <div className="text-center space-y-10">
                        <div>
                            <p className="uppercase text-sm tracking-[0.35em] text-blue-500 font-semibold mb-3">
                                Why Choose Us
                            </p>
                            <h3 className="text-3xl md:text-4xl font-bold text-gray-900">
                                Premium services tailored for every driver
                            </h3>
                        </div>
                        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
                            {featureHighlights.map(({ title, description, icon: Icon }) => (
                                <div
                                    key={title}
                                    className="bg-white rounded-3xl shadow-lg p-6 md:p-7 flex flex-col items-center text-center transition-shadow duration-300 hover:shadow-xl"
                                >
                                    <div className="w-14 h-14 rounded-2xl bg-blue-100 text-blue-600 flex items-center justify-center text-2xl mb-5">
                                        <Icon />
                                    </div>
                                    <h4 className="text-lg font-semibold text-gray-900 mb-2">
                                        {title}
                                    </h4>
                                    <p className="text-sm text-gray-600 leading-relaxed">
                                        {description}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Excellence Section */}
                    <div className="grid xl:grid-cols-2 gap-12 items-center">
                        <div className="space-y-6">
                            <p className="uppercase text-sm tracking-[0.35em] text-blue-500 font-semibold">
                                Excellence guaranteed
                            </p>
                            <h3 className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight">
                                Restoring brilliance, inside and out
                            </h3>
                            <p className="text-gray-600 leading-relaxed">
                                Our detailing process covers every surface with meticulous care, bringing back the showroom shine while preserving long-term value. With skilled technicians and curated tools, expectations are not only met—they are exceeded.
                            </p>
                            <div className="grid sm:grid-cols-2 gap-6 pt-2">
                                {serviceAssurances.map(({ title, description, icon: Icon }) => (
                                    <div key={title} className="rounded-2xl border border-blue-100 bg-white/80 p-5 shadow-sm">
                                        <div className="flex items-start gap-4">
                                            <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-500 flex items-center justify-center text-xl">
                                                <Icon />
                                            </div>
                                            <div>
                                                <h4 className="text-base font-semibold text-gray-900">
                                                    {title}
                                                </h4>
                                                <p className="text-sm text-gray-600 leading-relaxed">
                                                    {description}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="relative">
                            <div className="rounded-3xl overflow-hidden shadow-2xl">
                                <img
                                    src="https://images.pexels.com/photos/4489732/pexels-photo-4489732.jpeg?auto=compress&cs=tinysrgb&w=1200&h=900&dpr=1"
                                    alt="Premium car interior"
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            <div className="absolute bottom-6 right-6 bg-gradient-to-br from-blue-900/90 to-blue-600/90 backdrop-blur rounded-2xl px-6 py-5 text-white shadow-xl">
                                <div className="grid gap-4">
                                    {excellenceStats.map(({ label, value }) => (
                                        <div key={label} className="flex items-center gap-4">
                                            <span className="text-3xl font-bold">{value}</span>
                                            <span className="text-sm uppercase tracking-wide text-blue-100">
                                                {label}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Contact Card */}
                    <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 grid lg:grid-cols-2 gap-12">
                        <div className="space-y-8">
                            <div>
                                <p className="uppercase text-sm tracking-[0.35em] text-blue-500 font-semibold mb-3">
                                    Get support
                                </p>
                                <h3 className="text-3xl font-bold text-gray-900 mb-4">
                                    Need additional information?
                                </h3>
                                <p className="text-gray-600 leading-relaxed">
                                    Share your request and our specialists will
                                    reach out within one business day. We are
                                    here to arrange viewings, schedule expert
                                    consultations, or answer any questions you
                                    may have.
                                </p>
                            </div>

                            <div className="space-y-5">
                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 rounded-2xl bg-blue-100 text-blue-600 flex items-center justify-center text-xl">
                                        <FiPhone />
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500 uppercase tracking-wide">
                                            Phone
                                        </p>
                                        <p className="text-lg font-semibold text-gray-900">
                                            +216 533 784 71
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 rounded-2xl bg-blue-100 text-blue-600 flex items-center justify-center text-xl">
                                        <FiMail />
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500 uppercase tracking-wide">
                                            Email
                                        </p>
                                        <p className="text-lg font-semibold text-gray-900">
                                            MohamedAdemBelHadjAmor@gmail.com
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 rounded-2xl bg-blue-100 text-blue-600 flex items-center justify-center text-xl">
                                        <FiMapPin />
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500 uppercase tracking-wide">
                                            Address
                                        </p>
                                        <p className="text-lg font-semibold text-gray-900">
                                            Tunis, Tunisia
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <form className="space-y-6">
                            <div className="grid md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                        Full Name
                                    </label>
                                    <input
                                        type="text"
                                        placeholder="John Doe"
                                        className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 focus:border-blue-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                        Email
                                    </label>
                                    <input
                                        type="email"
                                        placeholder="john.doe@example.com"
                                        className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 focus:border-blue-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                    Subject
                                </label>
                                <input
                                    type="text"
                                    placeholder="How can we help?"
                                    className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 focus:border-blue-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                    Message
                                </label>
                                <textarea
                                    rows={4}
                                    placeholder="Write here..."
                                    className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 focus:border-blue-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                                ></textarea>
                            </div>

                            <button
                                type="submit"
                                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-500 to-blue-600 px-6 py-3 font-semibold text-white shadow-lg transition-all duration-200 hover:shadow-xl hover:shadow-blue-500/40"
                            >
                                <FiSend className="text-lg" />
                                Send Message
                            </button>
                        </form>
                    </div>
                </div>
            </section>
        </div>
    );
}

export default Contact;
