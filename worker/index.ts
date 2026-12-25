/*
 * The only server code of the site. It runs on Cloudflare, takes POST /api/form from every form
 * and emails the answers to the team. All other addresses are the plain files in out/.
 */

type Attachment = { filename: string; type: string; disposition: "attachment"; content: ArrayBuffer };
type Email = {
  from: { email: string; name: string };
  to: string;
  replyTo?: string;
  subject: string;
  text: string;
  attachments?: Attachment[];
};
type Env = {
  ASSETS: { fetch(request: Request): Promise<Response> };
  EMAIL?: { send(email: Email): Promise<unknown> };
  FORM_LIMIT?: { limit(options: { key: string }): Promise<{ success: boolean }> };
  /** Where the answers go. A secret in Cloudflare, so the address is not in the code. */
  FORM_TO?: string;
};

const FROM = { email: "website@micorganize.com", name: "เว็บไซต์ MIC Organize" };
const MAX_FILE = 5 * 1024 * 1024;
const MAX_TEXT = 3000;

/* File types a résumé may have, and the bytes each one starts with. */
const FILES: Record<string, { type: string; starts: number[] }> = {
  pdf: { type: "application/pdf", starts: [0x25, 0x50, 0x44, 0x46] },
  doc: { type: "application/msword", starts: [0xd0, 0xcf, 0x11, 0xe0] },
  docx: {
    type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    starts: [0x50, 0x4b, 0x03, 0x04],
  },
  jpg: { type: "image/jpeg", starts: [0xff, 0xd8, 0xff] },
  png: { type: "image/png", starts: [0x89, 0x50, 0x4e, 0x47] },
};

/* The fields of each form, in the order they appear in the email. Anything else that is sent is ignored. */
const FORMS: Record<string, { title: string; fields: Record<string, string> }> = {
  contact: {
    title: "ติดต่อจากเว็บไซต์",
    fields: {
      name: "ชื่อ",
      phone: "เบอร์โทร",
      email: "อีเมล",
      company: "บริษัท",
      service: "บริการที่สนใจ",
      topic: "เรื่องที่ต้องการ",
      detail: "รายละเอียด",
    },
  },
  job: {
    title: "ใบสมัครงาน",
    fields: { name: "ชื่อ", phone: "เบอร์โทร", line: "LINE ID", job: "ตำแหน่ง", area: "พื้นที่ที่สะดวก", start: "เริ่มงานได้" },
  },
  crew: {
    title: "ลงทะเบียนทีมงานอีเวนต์",
    fields: {
      name: "ชื่อ",
      phone: "เบอร์โทร",
      line: "LINE ID",
      area: "พื้นที่",
      role: "งานที่ทำได้",
      day: "วันที่ว่าง",
    },
  },
};

const reply = (status: number, error?: string) =>
  Response.json(error ? { error } : { ok: true }, { status, headers: { "Cache-Control": "no-store" } });

/** The entry with this name, and nothing for names every object has, such as "constructor". */
const pick = <T>(list: Record<string, T>, name: string) => (Object.hasOwn(list, name) ? list[name] : undefined);

const oneLine = (text: string) => text.replace(/\s+/g, " ").trim();

async function readFile(file: File): Promise<Attachment | "file-size" | "file-type"> {
  if (file.size > MAX_FILE) return "file-size";
  const ending = file.name.split(".").pop()?.toLowerCase() ?? "";
  const kind = pick(FILES, ending);
  const content = await file.arrayBuffer();
  const first = new Uint8Array(content.slice(0, 4));
  if (!kind || !kind.starts.every((byte, i) => first[i] === byte)) return "file-type";
  return { filename: `resume.${ending}`, type: kind.type, disposition: "attachment", content };
}

async function takeForm(request: Request, env: Env): Promise<Response> {
  if (request.method !== "POST") return reply(405, "method");
  if (request.headers.get("Origin") !== new URL(request.url).origin) return reply(403, "origin");
  if (Number(request.headers.get("Content-Length")) > MAX_FILE + 100_000) return reply(413, "file-size");

  const visitor = request.headers.get("CF-Connecting-IP") ?? "unknown";
  if (env.FORM_LIMIT && !(await env.FORM_LIMIT.limit({ key: visitor })).success) return reply(429, "busy");

  const data = await request.formData().catch(() => null);
  const form = pick(FORMS, String(data?.get("form")));
  // People never see "mic_check". Only programs that fill in every field do.
  if (!data || !form || data.get("mic_check")) return reply(400, "form");

  const answer = (name: string) =>
    data
      .getAll(name)
      .filter((value) => typeof value === "string" && value.trim())
      .join(", ")
      .trim()
      .slice(0, MAX_TEXT);
  if (!answer("name") || !answer("phone") || !data.get("consent")) return reply(400, "missing");

  const attachments: Attachment[] = [];
  const file = data.get("file");
  if (form === FORMS.job && file instanceof File && file.size) {
    const result = await readFile(file);
    if (typeof result === "string") return reply(result === "file-size" ? 413 : 415, result);
    attachments.push(result);
  }

  if (!env.EMAIL || !env.FORM_TO) {
    console.error("The form is not connected: the EMAIL binding or the FORM_TO secret is missing.");
    return reply(503, "send");
  }

  const time = new Date().toLocaleString("th-TH", { timeZone: "Asia/Bangkok", dateStyle: "long", timeStyle: "short" });
  const lines = Object.entries(form.fields).map(
    ([name, label]) => `${label}: ${(name === "detail" ? answer(name) : oneLine(answer(name))) || "-"}`,
  );
  const email = answer("email");
  try {
    await env.EMAIL.send({
      from: FROM,
      to: env.FORM_TO,
      ...(/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(email) && { replyTo: email }),
      subject: oneLine(`${form.title}: ${answer("name")}`).slice(0, 150),
      text: [
        ...lines,
        ...(attachments.length ? ["เรซูเม่: แนบมากับอีเมลนี้"] : []),
        "",
        `ส่งเมื่อ ${time} จากเว็บไซต์ภาษา${data.get("lang") === "en" ? "อังกฤษ" : "ไทย"}`,
        "ผู้ส่งยินยอมให้เก็บและใช้ข้อมูลนี้ตามข้อความในฟอร์มแล้ว",
      ].join("\n"),
      ...(attachments.length && { attachments }),
    });
  } catch (error) {
    // The code only. The answers are personal, so they never go to the log.
    console.error("The form email was not sent:", (error as { code?: string }).code ?? "unknown");
    return reply(502, "send");
  }
  return reply(200);
}

const worker = {
  fetch(request: Request, env: Env) {
    return new URL(request.url).pathname === "/api/form" ? takeForm(request, env) : env.ASSETS.fetch(request);
  },
};

export default worker;
