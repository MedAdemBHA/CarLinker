package com.carlinker.config;

import com.carlinker.entities.*;
import com.carlinker.enums.*;
import com.carlinker.repositories.*;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;

@Component
@RequiredArgsConstructor
public class DataSeeder implements CommandLineRunner {

    private final UserRepo userRepo;
    private final CarRepository carRepository;
    private final ExpertRepository expertRepository;
    private final AppointmentRepository appointmentRepository;
    private final ConsultationRepository consultationRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) throws Exception {
        // Check if data already exists
        if (userRepo.count() > 0) {
            System.out.println("Database already seeded. Skipping...");
            return;
        }

        System.out.println("Starting database seeding...");

        // Seed Users
        List<User> users = seedUsers();
        System.out.println("✅ Seeded " + users.size() + " users");

        // Seed Experts
        List<Expert> experts = seedExperts();
        System.out.println("✅ Seeded " + experts.size() + " experts");

        // Seed Cars
        List<Car> cars = seedCars(users);
        System.out.println("✅ Seeded " + cars.size() + " cars");

        // Seed Appointments
        List<Appointment> appointments = seedAppointments(users, cars);
        System.out.println("✅ Seeded " + appointments.size() + " appointments");

        // Seed Consultations
        List<Consultation> consultations = seedConsultations(users, experts);
        System.out.println("✅ Seeded " + consultations.size() + " consultations");

        System.out.println("🎉 Database seeding completed successfully!");
    }

    private List<User> seedUsers() {
        List<User> users = new ArrayList<>();

        // Admin User
        User admin = new User();
        admin.setName("Admin User");
        admin.setEmail("admin@carlinker.com");
        admin.setPassword(passwordEncoder.encode("admin123"));
        admin.setUserRole(UserRole.ADMIN);
        admin.setPhone("+1-555-0001");
        admin.setCity("New York");
        admin.setActive(true);
        admin.setLastLoginDate(LocalDateTime.now());
        users.add(userRepo.save(admin));

        // Seller Users
        String[] sellerNames = {
            "John Smith", "Sarah Johnson", "Michael Brown", "Emily Davis",
            "David Wilson", "Jessica Martinez", "Robert Taylor", "Jennifer Anderson"
        };
        String[] cities = {
            "New York", "Los Angeles", "Chicago", "Houston",
            "Phoenix", "Philadelphia", "San Antonio", "San Diego"
        };

        for (int i = 0; i < sellerNames.length; i++) {
            User seller = new User();
            seller.setName(sellerNames[i]);
            seller.setEmail(sellerNames[i].toLowerCase().replace(" ", ".") + "@example.com");
            seller.setPassword(passwordEncoder.encode("password123"));
            seller.setUserRole(UserRole.USER);
            seller.setPhone("+1-555-" + String.format("%04d", 100 + i));
            seller.setCity(cities[i]);
            seller.setActive(true);
            seller.setLastLoginDate(LocalDateTime.now().minusDays(i));
            users.add(userRepo.save(seller));
        }

        // Buyer Users
        String[] buyerNames = {
            "Alex Thompson", "Maria Garcia", "James Lee", "Linda White",
            "Christopher Harris", "Patricia Clark", "Daniel Lewis", "Barbara Walker"
        };

        for (int i = 0; i < buyerNames.length; i++) {
            User buyer = new User();
            buyer.setName(buyerNames[i]);
            buyer.setEmail(buyerNames[i].toLowerCase().replace(" ", ".") + "@example.com");
            buyer.setPassword(passwordEncoder.encode("password123"));
            buyer.setUserRole(UserRole.USER);
            buyer.setPhone("+1-555-" + String.format("%04d", 200 + i));
            buyer.setCity(cities[i % cities.length]);
            buyer.setActive(true);
            buyer.setLastLoginDate(LocalDateTime.now().minusDays(i + 5));
            users.add(userRepo.save(buyer));
        }

        // Inactive Users
        User inactiveUser = new User();
        inactiveUser.setName("Inactive User");
        inactiveUser.setEmail("inactive@example.com");
        inactiveUser.setPassword(passwordEncoder.encode("password123"));
        inactiveUser.setUserRole(UserRole.USER);
        inactiveUser.setPhone("+1-555-9999");
        inactiveUser.setCity("Boston");
        inactiveUser.setActive(false);
        inactiveUser.setLastLoginDate(LocalDateTime.now().minusMonths(3));
        users.add(userRepo.save(inactiveUser));

        return users;
    }

    private List<Expert> seedExperts() {
        List<Expert> experts = new ArrayList<>();

        String[][] expertData = {
            {"Dr. Michael Roberts", "michael.roberts@carexperts.com", "+1-555-1001", "Engine Diagnostics", 
             "ASE Certified Master Technician, PhD in Automotive Engineering", 
             "Specializing in engine performance and diagnostics with 25 years of experience.", "25"},
            {"Sarah Chen", "sarah.chen@carexperts.com", "+1-555-1002", "Pre-Purchase Inspections",
             "Certified Automotive Inspector, ASE Master Technician",
             "Expert in comprehensive vehicle inspections to help buyers make informed decisions.", "15"},
            {"James Anderson", "james.anderson@carexperts.com", "+1-555-1003", "Electric Vehicles",
             "Tesla Certified Technician, EV Specialist",
             "Specialized in electric and hybrid vehicle technology and maintenance.", "10"},
            {"Dr. Lisa Martinez", "lisa.martinez@carexperts.com", "+1-555-1004", "Transmission Systems",
             "Certified Transmission Specialist, 20+ years experience",
             "Expert in automatic and manual transmission diagnostics and repair.", "22"},
            {"Robert Kim", "robert.kim@carexperts.com", "+1-555-1005", "Luxury Car Specialist",
             "BMW, Mercedes-Benz, Audi Certified Technician",
             "Specialized in European luxury vehicles with extensive training.", "18"},
            {"Amanda Foster", "amanda.foster@carexperts.com", "+1-555-1006", "Classic Cars",
             "Classic Car Restoration Expert, Vintage Auto Appraiser",
             "Passionate about classic and vintage automobiles with restoration expertise.", "30"},
            {"David Park", "david.park@carexperts.com", "+1-555-1007", "Performance Tuning",
             "Performance Specialist, Racing Team Experience",
             "Expert in performance modifications and racing vehicle preparation.", "12"},
            {"Jennifer Lopez", "jennifer.lopez@carexperts.com", "+1-555-1008", "Safety Systems",
             "Advanced Safety Systems Certified, ADAS Specialist",
             "Specialized in modern vehicle safety systems and driver assistance technology.", "8"}
        };

        for (String[] data : expertData) {
            Expert expert = new Expert();
            expert.setName(data[0]);
            expert.setEmail(data[1]);
            expert.setPhone(data[2]);
            expert.setSpecialty(data[3]);
            expert.setQualifications(data[4]);
            expert.setBio(data[5]);
            expert.setYearsOfExperience(Integer.parseInt(data[6]));
            expert.setIsActive(true);
            expert.setPhotoUrl("/images/experts/" + data[0].toLowerCase().replace(" ", "_") + ".jpg");
            experts.add(expertRepository.save(expert));
        }

        // Add one inactive expert
        Expert inactiveExpert = new Expert();
        inactiveExpert.setName("Retired Expert");
        inactiveExpert.setEmail("retired@carexperts.com");
        inactiveExpert.setPhone("+1-555-1099");
        inactiveExpert.setSpecialty("General Automotive");
        inactiveExpert.setQualifications("Retired Master Technician");
        inactiveExpert.setBio("Retired expert, no longer taking consultations.");
        inactiveExpert.setYearsOfExperience(40);
        inactiveExpert.setIsActive(false);
        experts.add(expertRepository.save(inactiveExpert));

        return experts;
    }

    private List<Car> seedCars(List<User> users) {
        List<Car> cars = new ArrayList<>();

        // Get sellers (skip admin and buyers)
        List<User> sellers = users.subList(1, 9);

        Object[][] carData = {
            // {manufacturer, model, year, mileage, color, fuelType, price, transmission, location, description, status}
            {"Toyota", "Camry", "2020", "35000", "Silver", "Petrol", 22000L, TransmissionType.AUTOMATIC, "New York", "Well-maintained family sedan with excellent fuel economy", true},
            {"Honda", "Civic", "2019", "42000", "Blue", "Petrol", 18500L, TransmissionType.MANUAL, "Los Angeles", "Sporty and reliable compact car, single owner", true},
            {"Tesla", "Model 3", "2021", "15000", "White", "Electric", 38000L, TransmissionType.AUTOMATIC, "Chicago", "Long range battery, autopilot enabled, like new condition", true},
            {"BMW", "X5", "2018", "55000", "Black", "Diesel", 35000L, TransmissionType.AUTOMATIC, "Houston", "Luxury SUV with premium features and leather interior", true},
            {"Ford", "F-150", "2020", "28000", "Red", "Petrol", 32000L, TransmissionType.AUTOMATIC, "Phoenix", "Powerful pickup truck, perfect for work and adventure", true},
            {"Mercedes-Benz", "C-Class", "2019", "38000", "Gray", "Petrol", 31000L, TransmissionType.AUTOMATIC, "Philadelphia", "Elegant sedan with advanced safety features", true},
            {"Volkswagen", "Golf", "2018", "48000", "Green", "Diesel", 16000L, TransmissionType.MANUAL, "San Antonio", "Compact hatchback, great for city driving", true},
            {"Audi", "A4", "2020", "25000", "Blue", "Petrol", 33000L, TransmissionType.AUTOMATIC, "San Diego", "Premium sedan with quattro all-wheel drive", true},
            {"Nissan", "Altima", "2019", "40000", "White", "Petrol", 19000L, TransmissionType.AUTOMATIC, "New York", "Comfortable midsize sedan with modern tech", true},
            {"Hyundai", "Tucson", "2021", "18000", "Silver", "Petrol", 24000L, TransmissionType.AUTOMATIC, "Los Angeles", "Compact SUV with warranty remaining", true},
            {"Mazda", "CX-5", "2020", "30000", "Red", "Petrol", 26000L, TransmissionType.AUTOMATIC, "Chicago", "Stylish SUV with excellent handling", true},
            {"Chevrolet", "Malibu", "2018", "52000", "Black", "Petrol", 15000L, TransmissionType.AUTOMATIC, "Houston", "Spacious sedan, well-maintained", true},
            {"Subaru", "Outback", "2019", "45000", "Green", "Petrol", 27000L, TransmissionType.AUTOMATIC, "Phoenix", "Adventure-ready wagon with AWD", true},
            {"Jeep", "Wrangler", "2020", "32000", "Orange", "Petrol", 34000L, TransmissionType.MANUAL, "Philadelphia", "Off-road capable, removable top", true},
            {"Lexus", "ES", "2019", "35000", "White", "Hybrid", 32000L, TransmissionType.AUTOMATIC, "San Antonio", "Luxury hybrid sedan, ultra-quiet ride", true},
            {"Kia", "Sorento", "2021", "20000", "Blue", "Diesel", 28000L, TransmissionType.AUTOMATIC, "San Diego", "Family SUV with 3rd row seating", true},
            // Pending approval cars (status = false)
            {"Porsche", "911", "2017", "28000", "Yellow", "Petrol", 75000L, TransmissionType.MANUAL, "New York", "Iconic sports car, excellent condition", false},
            {"Range Rover", "Sport", "2018", "42000", "Black", "Diesel", 55000L, TransmissionType.AUTOMATIC, "Los Angeles", "Luxury SUV with off-road capability", false},
            {"Acura", "MDX", "2020", "25000", "Silver", "Petrol", 38000L, TransmissionType.AUTOMATIC, "Chicago", "Premium 7-seater SUV", false},
            {"Volvo", "XC90", "2019", "35000", "Blue", "Hybrid", 42000L, TransmissionType.AUTOMATIC, "Houston", "Safe and luxurious family SUV", false}
        };

        for (int i = 0; i < carData.length; i++) {
            Object[] data = carData[i];
            Car car = new Car();
            car.setManufacturer((String) data[0]);
            car.setModel((String) data[1]);
            car.setYear((String) data[2]);
            car.setMileage((String) data[3]);
            car.setColor((String) data[4]);
            car.setFuelType((String) data[5]);
            car.setPrice((Long) data[6]);
            car.setTransmission((TransmissionType) data[7]);
            car.setLocation((String) data[8]);
            car.setDescription((String) data[9]);
            car.setStatus((Boolean) data[10]);
            
            // Assign to seller (cycle through sellers)
            car.setUser(sellers.get(i % sellers.size()));
            
            // Add random options
            List<OptionType> options = new ArrayList<>();
            if (i % 2 == 0) options.add(OptionType.GPS);
            if (i % 3 == 0) options.add(OptionType.BLUETOOTH);
            if (i % 4 == 0) options.add(OptionType.AIRBAG);
            if (i % 5 == 0) options.add(OptionType.ALARM);
            if (i % 6 == 0) options.add(OptionType.SUNROOF);
            car.setOption(options);
            
            // Add sample images
            List<String> images = Arrays.asList(
                "car_" + (i + 1) + "_1.jpg",
                "car_" + (i + 1) + "_2.jpg",
                "car_" + (i + 1) + "_3.jpg"
            );
            car.setImageFiles(images);
            
            cars.add(carRepository.save(car));
        }

        return cars;
    }

    private List<Appointment> seedAppointments(List<User> users, List<Car> cars) {
        List<Appointment> appointments = new ArrayList<>();

        // Get buyers (last 8 users before inactive)
        List<User> buyers = users.subList(9, 17);
        
        // Create appointments with different statuses
        AppointmentStatus[] statuses = {
            AppointmentStatus.PENDING, AppointmentStatus.CONFIRMED, 
            AppointmentStatus.COMPLETED, AppointmentStatus.CANCELLED
        };
        
        AppointmentType[] types = {AppointmentType.TEST_DRIVE, AppointmentType.INSPECTION};

        for (int i = 0; i < 12; i++) {
            Appointment appointment = new Appointment();
            Car car = cars.get(i % Math.min(16, cars.size())); // Only use active cars
            
            appointment.setBuyer(buyers.get(i % buyers.size()));
            appointment.setCar(car);
            appointment.setSeller(car.getUser());
            appointment.setType(types[i % 2]);
            appointment.setStatus(statuses[i % 4]);
            appointment.setAppointmentDate(LocalDate.now().plusDays(i + 1));
            appointment.setAppointmentTime(LocalTime.of(10 + (i % 8), 0));
            appointment.setLocation(car.getLocation());
            appointment.setNotes("Looking forward to " + (types[i % 2] == AppointmentType.TEST_DRIVE ? "test driving" : "inspecting") + " this vehicle.");
            
            appointments.add(appointmentRepository.save(appointment));
        }

        return appointments;
    }

    private List<Consultation> seedConsultations(List<User> users, List<Expert> experts) {
        List<Consultation> consultations = new ArrayList<>();

        // Get active users (skip admin and inactive)
        List<User> activeUsers = users.subList(1, users.size() - 1);
        List<Expert> activeExperts = experts.subList(0, experts.size() - 1);

        ConsultationStatus[] statuses = {
            ConsultationStatus.PENDING, ConsultationStatus.CONFIRMED,
            ConsultationStatus.COMPLETED, ConsultationStatus.CANCELLED
        };

        String[] messages = {
            "I'm looking to buy a used car and need expert advice on what to look for.",
            "Can you help me understand if this car's price is fair for its condition?",
            "I need a pre-purchase inspection for a vehicle I'm interested in.",
            "What should I know about maintaining an electric vehicle?",
            "I'm concerned about the transmission in a car I'm considering. Can you help?",
            "Looking for advice on classic car restoration and value assessment.",
            "Need consultation on performance upgrades for my vehicle.",
            "Want to understand the safety features of modern vehicles better.",
            "Seeking advice on luxury car maintenance costs and reliability.",
            "Need help evaluating engine condition before purchase."
        };

        for (int i = 0; i < 10; i++) {
            Consultation consultation = new Consultation();
            consultation.setUser(activeUsers.get(i % activeUsers.size()));
            consultation.setExpert(activeExperts.get(i % activeExperts.size()));
            consultation.setStatus(statuses[i % 4]);
            consultation.setConsultationDate(LocalDate.now().plusDays(i + 2));
            consultation.setConsultationTime(LocalTime.of(14 + (i % 4), 0));
            consultation.setMessage(messages[i]);
            
            if (statuses[i % 4] == ConsultationStatus.COMPLETED) {
                consultation.setExpertResponse("Thank you for your inquiry. Based on my assessment, I recommend...");
            }
            
            consultations.add(consultationRepository.save(consultation));
        }

        return consultations;
    }
}
