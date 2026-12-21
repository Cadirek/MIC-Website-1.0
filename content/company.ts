import type { Say } from "@/lib/lang";

/* Company facts used across the site. An empty string shows as "รอใส่" on the page. */
export const COMPANY = {
  name: "MIC Organize",
  site: "https://micorganize.com",
  legalName: "",
  registrationNumber: "",
  recruitmentLicence: "",
  mapUrl:
    "https://www.google.com/maps/search/?api=1&query=235%2F15%20Preecha%20Ram%202%2C%20Rat%20Phatthana%2C%20Saphan%20Sung%2C%20Bangkok%2010240",
  phone: "+66 2 540 5158",
  phoneHref: "tel:+6625405158",
  fax: "+66 2 002 2013",
  email: "contact@micorganize.com",
  supportEmail: "support@micorganize.com",
};

/* true while the site still holds sample text: asks search engines not to list the site. */
export const DRAFT = true;

export const address = (t: Say) =>
  t(
    "235/15 หมู่บ้านปรีชา ราม2 ถนนราษฎร์พัฒนา แขวงราษฎร์พัฒนา เขตสะพานสูง กรุงเทพฯ 10240",
    "235/15 Preecha Ram 2, Rat Phatthana Rd, Rat Phatthana, Saphan Sung, Bangkok 10240",
  );

export const hours = (t: Say) => t("จันทร์–ศุกร์ 8:30–17:00 น.", "Monday–Friday, 8:30 am–5:00 pm");

export const stats = (t: Say) => [
  { value: "10+", label: t("ปีที่ให้บริการ", "years in service") },
  { value: "500+", label: t("พนักงานในความดูแล", "staff in our care") },
  { value: "500+", label: t("โครงการที่ทำสำเร็จ", "projects completed") },
  { value: "20+", label: t("ลูกค้าองค์กร", "corporate clients") },
];

export const TEAM = [
  { name: "Adirek Chumchuen", role: "CEO, Director", initials: "AC" },
  { name: "", role: "Marketing Director", initials: "" },
  { name: "", role: "Head Manager", initials: "" },
  { name: "", role: "Branch Manager", initials: "" },
];
