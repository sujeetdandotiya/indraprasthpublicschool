const dotenv = require("dotenv");
const connectDB = require("./config/db");
const User = require("./models/User");
const Fee = require("./models/Fee");
const Gallery = require("./models/Gallery");
const Homework = require("./models/Homework");
const Notification = require("./models/Notification");
const SiteSettings = require("./models/SiteSettings");

dotenv.config();

const seedData = async () => {
  try {
    await connectDB();

    const settingsCount = await SiteSettings.countDocuments();
    if (settingsCount === 0) {
      await SiteSettings.create({
        schoolName: "Indraprasth Public School",
        tagline: "Empowering Young Minds with Excellence, Discipline & Modern Learning",
        affiliation: "Affiliated to CBSE, New Delhi | Nursery to Class 12",
        address: "Gohad Chauraha, Bhind, Madhya Pradesh - 477116",
        phone: "+91 98260 45120",
        email: "info@indraprasthpublicschool.in",
        principalName: "Dr. Arvind Kumar Sharma",
      });
    }

    let admin = await User.findOne({ email: "admin@school.com" });
    if (!admin) {
      admin = await User.create({
        name: "Principal / Admin",
        email: "admin@school.com",
        password: "admin123",
        role: "admin",
        mobile: "9826045120",
      });
      console.log("Admin created: admin@school.com / admin123");
    }

    let teacher1 = await User.findOne({ email: "rahul@school.com" });
    if (!teacher1) {
      teacher1 = await User.create({
        name: "Rahul Sharma",
        email: "rahul@school.com",
        password: "teacher123",
        role: "teacher",
        mobile: "9826011122",
        subject: "Mathematics",
        qualification: "M.Sc. Mathematics, B.Ed",
        experience: "8 Years",
        photo: "https://images.unsplash.com/photo-1568602471122-7832951cc4c5?w=400&q=80",
      });
    }

    let teacher2 = await User.findOne({ email: "priya@school.com" });
    if (!teacher2) {
      teacher2 = await User.create({
        name: "Priya Verma",
        email: "priya@school.com",
        password: "teacher123",
        role: "teacher",
        mobile: "9826033344",
        subject: "Science",
        qualification: "M.Sc. Physics, B.Ed",
        experience: "6 Years",
        photo: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80",
      });
    }

    let teacher3 = await User.findOne({ email: "vivek@school.com" });
    if (!teacher3) {
      teacher3 = await User.create({
        name: "Vivek Singh",
        email: "vivek@school.com",
        password: "teacher123",
        role: "teacher",
        mobile: "9826055566",
        subject: "Computer & IT",
        qualification: "MCA, B.Ed",
        experience: "5 Years",
        photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
      });
    }

    let teacher4 = await User.findOne({ email: "jyoti@school.com" });
    if (!teacher4) {
      teacher4 = await User.create({
        name: "Jyoti Sharma",
        email: "jyoti@school.com",
        password: "teacher123",
        role: "teacher",
        mobile: "9826077788",
        subject: "English & Hindi",
        qualification: "M.A. English, B.Ed",
        experience: "7 Years",
        photo: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80",
      });
    }

    const feeCount = await Fee.countDocuments();
    if (feeCount === 0) {
      await Fee.insertMany([
        { className: "Nursery", feeTitle: "Pre-Primary Wing", admissionFee: 1500, monthlyFee: 1100, annualFee: 1200, transportFee: 600, description: "Activity kit, smart playroom & foundational learning" },
        { className: "LKG", feeTitle: "Pre-Primary Wing", admissionFee: 1500, monthlyFee: 1200, annualFee: 1200, transportFee: 600, description: "Phonics, numeracy & creative arts included" },
        { className: "UKG", feeTitle: "Pre-Primary Wing", admissionFee: 1500, monthlyFee: 1300, annualFee: 1400, transportFee: 600, description: "Primary readiness & interactive digital classes" },
        { className: "Class 1", feeTitle: "Primary Wing", admissionFee: 2000, monthlyFee: 1500, annualFee: 1800, transportFee: 700, description: "All core subjects + computer & sports" },
        { className: "Class 2", feeTitle: "Primary Wing", admissionFee: 2000, monthlyFee: 1550, annualFee: 1800, transportFee: 700, description: "All core subjects + smart classroom" },
        { className: "Class 3", feeTitle: "Primary Wing", admissionFee: 2000, monthlyFee: 1650, annualFee: 2000, transportFee: 700, description: "English, Hindi, Maths, EVS, Computer & GK" },
        { className: "Class 4", feeTitle: "Primary Wing", admissionFee: 2000, monthlyFee: 1750, annualFee: 2000, transportFee: 700, description: "Includes computer lab & library access" },
        { className: "Class 5", feeTitle: "Primary Wing", admissionFee: 2200, monthlyFee: 1850, annualFee: 2200, transportFee: 750, description: "Olympiad prep & smart lab sessions" },
        { className: "Class 6", feeTitle: "Middle Wing", admissionFee: 2500, monthlyFee: 2100, annualFee: 2500, transportFee: 800, description: "Science lab, coding & Sanskrit/English" },
        { className: "Class 7", feeTitle: "Middle Wing", admissionFee: 2500, monthlyFee: 2200, annualFee: 2500, transportFee: 800, description: "Practical science & computer programming" },
        { className: "Class 8", feeTitle: "Middle Wing", admissionFee: 2500, monthlyFee: 2350, annualFee: 2800, transportFee: 800, description: "Foundation batch + regular unit tests" },
       
      ]);
    }

    const galleryCount = await Gallery.countDocuments();
    if (galleryCount === 0) {
      await Gallery.insertMany([
        { title: "Indraprasth Main Campus", category: "Campus", imageUrl: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=800&q=80" },
        { title: "Interactive Smart Class", category: "Classroom", imageUrl: "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800&q=80" },
        { title: "Modern Science Lab", category: "Labs", imageUrl: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=800&q=80" },
        { title: "Annual Sports Meet", category: "Sports", imageUrl: "https://images.unsplash.com/photo-1526676037777-05a232554f77?w=800&q=80" },
      ]);
    }

    const hwCount = await Homework.countDocuments();
    if (hwCount === 0) {
      const today = new Date().toISOString().split("T")[0];
      await Homework.insertMany([
        {
          className: "Class 5",
          subject: "Mathematics",
          title: "Fractions & Decimals Practice",
          description: "Complete Exercise 5.1 (Questions 1 to 10) neatly in your fair notebook.",
          date: today,
          teacherId: teacher1._id,
          teacherName: teacher1.name,
        },
        {
          className: "Class 8",
          subject: "Science",
          title: "Chapter 3: Force and Pressure",
          description: "Learn all key definitions and draw labeled diagrams in science notebook.",
          date: today,
          teacherId: teacher2._id,
          teacherName: teacher2.name,
        },
      ]);
    }

    const noticeCount = await Notification.countDocuments();
    if (noticeCount === 0) {
      await Notification.create({
        title: "Admissions Open 2026–27 | Indraprasth Public School",
        message: "Nursery se Class 12 tak naye session ke liye admission forms khul chuke hain. Header se online Admission Form bharein ya campus visit karein.",
        isPopup: true,
        isActive: true,
      });
    }

    console.log("Indraprasth Public School seed data inserted successfully!");
    process.exit(0);
  } catch (err) {
    console.error("Seed Error:", err);
    process.exit(1);
  }
};

seedData();
