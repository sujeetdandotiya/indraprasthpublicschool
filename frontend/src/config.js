const isLocalhost =
  typeof window !== "undefined" &&
  (window.location.hostname === "localhost" ||
    window.location.hostname === "127.0.0.1");

export const SCHOOL_CONFIG = {
  NAME: "Indraprasth Public School",
  TAGLINE:
    "Empowering Young Minds with Excellence, Discipline & Modern Learning",
  AFFILIATION: "Affiliated to MP BOARD , Madhya Pradesh  | Nursery to Class 8TH",
  DISE_CODE: "23030722013",
  ADDRESS: "Gohad Chauraha, Bhind, Madhya Pradesh - 477116",
  PHONE: "+91 9926754849",
  EMAIL: "info@indraprasthpublicschool.in",
  PRINCIPAL_NAME: "Bhagwant Singh Tomar",
  API_BASE_URL:
    import.meta.env.VITE_API_BASE_URL ||
    (isLocalhost
      ? "http://localhost:5000"
      : "https://indraprasthpublicschool.onrender.com"),
};
