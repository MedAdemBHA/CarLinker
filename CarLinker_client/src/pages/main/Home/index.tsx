import { useState } from 'react';
import Footer from '@/components/ui/footer/footer';
import Hero from '@/components/ui/hero/hero';
import PremiumBrands from '@/components/ui/hero/PremiumBrands';
import FeaturedCars from '@/components/ui/hero/FeaturedCars';

function Home() {
    const [searchFilters, setSearchFilters] = useState<{
        model?: string;
        fuelType?: string;
        maxPrice?: string;
    }>({});

    const handleSearch = (filters: { model?: string; fuelType?: string; maxPrice?: string }) => {
        setSearchFilters(filters);
    };

    return (
        <div className="bg-gray-50">
            <Hero onSearch={handleSearch} />
            <PremiumBrands />
            <FeaturedCars filters={searchFilters} />
            <Footer />
        </div>
    );
}

export default Home;
