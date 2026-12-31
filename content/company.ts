import type { Say } from "@/lib/lang";

/* Company facts used across the site. An empty string shows as "รอใส่" on the page. */
export const COMPANY = {
  name: "MIC Organize",
  site: "https://micorganize.com",
  /* From the company certificate, given by MIC. The English registered name is not known yet, so both languages show this one. */
  legalName: "บริษัท เอ็มไอซี ออแกไนซ์ จำกัด",
  registrationNumber: "0105559127808",
  recruitmentLicence: "",
  mapUrl:
    "https://www.google.com/maps/search/?api=1&query=235%2F15%20Preecha%20Ram%202%2C%20Rat%20Phatthana%2C%20Saphan%20Sung%2C%20Bangkok%2010240",
  phone: "+66 2 540 5158",
  phoneHref: "tel:+6625405158",
  fax: "+66 2 002 2013",
  email: "contact@micorganize.com",
  supportEmail: "support@micorganize.com",
  /** LINE ID for buttons that are not about one position. */
  jobLine: "hellotaste",
};

/* Set to true to ask search engines not to list the site. */
export const DRAFT = false;

export const address = (t: Say) =>
  t(
    "235/15 หมู่บ้านปรีชา ราม2 ถนนราษฎร์พัฒนา แขวงราษฎร์พัฒนา เขตสะพานสูง กรุงเทพฯ 10240",
    "235/15 Preecha Ram 2, Rat Phatthana Rd, Rat Phatthana, Saphan Sung, Bangkok 10240",
  );

export const hours = (t: Say) => t("จันทร์–ศุกร์ 8:30–17:00 น.", "Monday–Friday, 8:30 am–5:00 pm");

export const stats = (t: Say) => [
  { value: "10+", label: t("ปีที่ให้บริการ", "years in service") },
  { value: "200+", label: t("พนักงานในความดูแล", "staff in our care") },
  { value: "500+", label: t("โครงการที่ทำสำเร็จ", "projects completed") },
  { value: "20+", label: t("ลูกค้าองค์กร", "corporate clients") },
];

/*
 * Not on the site for now: the About page can show the managers once all four names are known.
 * The duties are a draft from the job titles, for MIC to confirm.
 */
export const team = (t: Say) => [
  {
    name: "Adirek Chumchuen",
    role: "CEO, Director",
    initials: "AC",
    duty: t(
      "กำหนดทิศทางบริษัท และดูแลมาตรฐานงานของทั้งสองธุรกิจ",
      "Sets the company’s direction and the standard of work in both businesses",
    ),
  },
  {
    name: "",
    role: "Marketing Director",
    initials: "",
    duty: t("วางแนวคิดและแผนงานอีเวนต์ให้ตรงเป้าหมายของแบรนด์", "Shapes event concepts and plans around each brand’s goals"),
  },
  {
    name: "",
    role: "Head Manager",
    initials: "",
    duty: t("ดูแลการจัดหาพนักงานและคุณภาพของทีม", "Oversees staffing and the quality of the teams"),
  },
  {
    name: "",
    role: "Branch Manager",
    initials: "",
    duty: t("ดูแลทีมและงานในแต่ละพื้นที่", "Looks after the teams and work in each area"),
  },
];
