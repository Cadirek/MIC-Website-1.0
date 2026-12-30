import { say, type Lang, type Say } from "@/lib/lang";
import { Thai } from "@/lib/thai";
import { lines, plainLines, type Item } from "./labelled";

/* Section titles for the contents list. Heading number n has id="part-n". */
export const headings = (t: Say) => [
  t("บทนำ", "Introduction"),
  t("ความผิดพลาดมักเกิดขึ้นก่อนขั้นตอนการคำนวณ", "Most mistakes happen before the calculation"),
  t("เครื่องมือเทคโนโลยีแต่ละแบบแก้ปัญหาคนละจุด", "Each tool solves a different problem"),
  t("หลักการสำคัญ: ให้ AI ช่วยตรวจสอบ แต่ไม่ให้ AI อนุมัติ", "Key principle: AI checks, but does not approve"),
  t("มาตรการความปลอดภัย: ดูแลข้อมูลเงินเดือนให้เหมือนเงินสด", "Security: treat payroll data like cash"),
  t(
    "กลยุทธ์การเปลี่ยนระบบ: ทดลองคู่ขนาน (Parallel Run) ก่อนใช้งานจริง",
    "Changing systems: do a parallel run before you go live",
  ),
  t("คำถามสำคัญสำหรับคัดเลือกผู้ให้บริการ Payroll Outsourcing", "Questions to ask a payroll outsourcing provider"),
  t("บทสรุป", "Conclusion"),
];

const causes = (t: Say): Item[] => [
  [
    t("ข้อมูลเวลาทำงานล่าช้า:", "Late time records:"),
    t(
      "ข้อมูลการเข้า-ออกงานจากหน้างานถูกส่งมาไม่ครบถ้วนหรือส่งช้ากว่ากำหนด",
      "clock-in and clock-out data from the site is incomplete or arrives after the deadline",
    ),
  ],
  [
    t("การปรับเปลี่ยนขาดหลักฐาน:", "Changes without evidence:"),
    t(
      "มีการปรับขึ้นเงินเดือนหรือเปลี่ยนตำแหน่งงานโดยไม่มีเอกสารอนุมัติยืนยันอย่างเป็นทางการ",
      "a salary is raised or a position changed with no formal approval document",
    ),
  ],
  [
    t("การแจ้งเข้า-ออกไม่ทันรอบ:", "Joiners and leavers reported too late:"),
    t(
      "พนักงานเริ่มงานหรือลาออกกลางเดือน แต่ข้อมูลมาถึงฝ่ายบุคคลหลังจากปิดรอบการคำนวณไปแล้ว",
      "someone starts or leaves in the middle of the month, but HR finds out after the calculation has closed",
    ),
  ],
  [
    t("การตีความไม่ตรงกัน:", "Different interpretations:"),
    t(
      "แต่ละแผนกมีมาตรฐานในการตีความเงื่อนไขค่าล่วงเวลา (OT) และค่ากะที่ไม่เหมือนกัน",
      "each department reads the rules for overtime (OT) and shift pay in its own way",
    ),
  ],
];

const tools = (t: Say): Item[] => [
  [
    t("การเชื่อมต่อระบบ (API Integration):", "System integration (API):"),
    t(
      "ช่วยแก้ปัญหาการคีย์ข้อมูลซ้ำซ้อนหลายแห่ง โดยสามารถส่งข้อมูลเวลาทำงานจากระบบลงเวลาเข้าสู่ระบบเงินเดือนได้โดยอัตโนมัติ",
      "ends the need to key the same data in several places, by sending working hours from the time system to payroll automatically.",
    ),
  ],
  [
    t("ระบบอัตโนมัติสำหรับงานซ้ำ (RPA):", "Robotic process automation (RPA):"),
    t(
      "ช่วยจัดการงานที่ทำซ้ำๆ ในกรณีที่ระบบเดิมไม่สามารถเชื่อมต่อกันได้ เช่น การดาวน์โหลดรายงานและการทำรายการกระทบยอดธนาคาร (Bank Reconciliation)",
      "handles repetitive work when older systems cannot be connected, such as downloading reports and bank reconciliation.",
    ),
  ],
  [
    t("AI ตรวจจับความผิดปกติ (AI Anomaly Detection):", "AI anomaly detection:"),
    t(
      "ช่วยค้นหารายการที่อาจผิดพลาดซึ่งมนุษย์มักมองข้าม เช่น การแจ้งเตือนยอดเงินเดือนที่มีความแตกต่างจากเดือนก่อนหน้ามากเกินปกติ",
      "finds possible mistakes that people tend to miss, such as pay that differs unusually from the month before.",
    ),
  ],
  [
    t("แอปพลิเคชันสำหรับพนักงาน (Employee Self-Service App):", "An employee self-service app:"),
    t(
      "ช่วยลดภาระการตอบคำถามซ้ำซ้อนและลดการใช้เอกสารกระดาษ โดยพนักงานสามารถเปิดดูสลิปเงินเดือน ขอหนังสือรับรองการทำงาน และตรวจสอบวันลาได้ด้วยตนเอง",
      "cuts repeated questions and paper. Employees can view payslips, request employment certificates and check their leave themselves.",
    ),
  ],
  [
    t("แดชบอร์ดวิเคราะห์ข้อมูล (Payroll Dashboard):", "A payroll dashboard:"),
    t(
      "ช่วยแก้ปัญหาการมองไม่เห็นภาพรวมค่าใช้จ่ายขององค์กร โดยสามารถแสดงผลเปรียบเทียบต้นทุนค่าล่วงเวลาแยกตามแผนกและรายเดือนได้แบบเรียลไทม์",
      "shows the company’s overall spending, with overtime costs compared by department and by month in real time.",
    ),
  ],
];

const alerts = (t: Say) => [
  t(
    "ยอดเงินสุทธิของพนักงานเปลี่ยนแปลงไปจากเดือนก่อนเกินเกณฑ์ที่กำหนด (เช่น เปลี่ยนแปลงเกิน 20%)",
    "An employee’s net pay has changed from the month before by more than a set limit (for example, more than 20%)",
  ),
  t(
    "พบเลขที่บัญชีธนาคารเดียวกันปรากฏซ้ำในชื่อของพนักงานมากกว่า 1 คน",
    "The same bank account number appears for more than 1 employee",
  ),
  t(
    "มีการแจ้งเปลี่ยนเลขที่บัญชีธนาคารไม่กี่วันก่อนถึงวันจ่ายเงินเดือน ซึ่งอาจเป็นสัญญาณของการทุจริตหรือการหลอกลวง",
    "A bank account number is changed a few days before payday, which may be a sign of fraud or a scam",
  ),
  t(
    "จำนวนชั่วโมงทำงานล่วงเวลา (OT) และการทำงานในวันหยุดรวมกันเกิน 36 ชั่วโมงต่อสัปดาห์ ซึ่งเป็นเพดานสูงสุดตามที่กฎหมายแรงงานกำหนด",
    "Overtime (OT) and holiday work together exceed 36 hours a week, the maximum set by Thai labour law",
  ),
  t(
    "พบชื่อพนักงานที่พ้นสภาพการทำงานไปแล้วแต่ยังคงมีรายการยอดจ่ายปรากฏอยู่ในรอบเงินเดือน",
    "Someone who no longer works for the company still has a payment in the payroll run",
  ),
];

const security = (t: Say): Item[] => [
  [
    t("จำกัดสิทธิ์ตามหน้าที่:", "Limit access by role:"),
    t(
      "กำหนดสิทธิ์การเข้าถึงข้อมูลเท่าที่จำเป็น และต้องทบทวนสิทธิ์ทุกครั้งเมื่อมีพนักงานโยกย้ายตำแหน่งหรือลาออก",
      "give access only to the data each person needs, and review it every time someone changes position or leaves",
    ),
  ],
  [
    t("ยืนยันตัวตนสองขั้นตอน (2FA):", "Two-factor authentication (2FA):"),
    t(
      "บังคับใช้การยืนยันตัวตนแบบสองขั้นตอนกับทุกบัญชีผู้ใช้งานที่สามารถเข้าถึงข้อมูลเงินเดือนได้",
      "require it for every account that can reach payroll data",
    ),
  ],
  [
    t("เข้ารหัสการรับส่งข้อมูล:", "Encrypt transfers:"),
    t(
      "ส่งไฟล์ข้อมูลเงินเดือนผ่านช่องทางที่มีการเข้ารหัสความปลอดภัยเท่านั้น หลีกเลี่ยงการส่งผ่านแอปพลิเคชันแชตส่วนตัวโดยเด็ดขาด",
      "send payroll files only through encrypted channels, and never through personal chat apps",
    ),
  ],
  [
    t("ห้ามใช้ AI สาธารณะ:", "No public AI:"),
    t(
      "ไม่นำไฟล์ข้อมูลเงินเดือนของพนักงานไปอัปโหลดหรือวางในบริการ AI สาธารณะทั่วไป เพื่อป้องกันข้อมูลรั่วไหล",
      "do not upload or paste employees’ payroll files into public AI services, to prevent data leaks",
    ),
  ],
  [
    t("เก็บบันทึกประวัติ (Audit Log):", "Keep an audit log:"),
    t(
      "ระบบต้องสามารถบันทึกและตรวจสอบย้อนหลังได้ว่ามีใครเข้ามาเปิดดูหรือแก้ไขข้อมูลเมื่อใด",
      "the system must record who opened or changed data, and when, so it can be checked later",
    ),
  ],
];

const steps = (t: Say): Item[] => [
  [
    t("กำหนดงวดทดลอง:", "Set the trial period:"),
    t(
      "เลือกรอบการจ่ายเงินเดือน 1–2 งวด เพื่อทำการคำนวณควบคู่กันทั้งในระบบเดิมและระบบใหม่",
      "choose 1–2 pay periods and calculate them in both the old and the new system.",
    ),
  ],
  [
    t("เปรียบเทียบรายบุคคล:", "Compare person by person:"),
    t(
      "ตรวจสอบเปรียบเทียบตัวเลขแบบรายคน ไม่ใช่ดูเพียงแค่ยอดรวมทั้งหมดตรงกันเท่านั้น",
      "check the figures for each employee, not only that the totals match.",
    ),
  ],
  [
    t("สืบหาทุกส่วนต่าง:", "Trace every difference:"),
    t(
      "ค้นหาสาเหตุของความคลาดเคลื่อนทุกบาททุกสตางค์ แม้จะต่างกันเพียง 1 บาทก็ตาม เพราะส่วนต่างเล็กน้อยมักชี้ให้เห็นถึงการตั้งค่าเงื่อนไขหรือกติกาในระบบที่ผิดพลาด",
      "find the cause of every gap, even 1 baht, because a small difference often points to a condition or rule that is set up wrongly.",
    ),
  ],
  [
    t("ลงนามรับรองก่อนสลับระบบ:", "Sign off before you switch:"),
    t(
      "ทำการเปลี่ยนมาใช้ระบบใหม่อย่างเต็มรูปแบบเมื่อผลลัพธ์ตรงกันทั้งหมดและผู้เกี่ยวข้องทุกฝ่ายได้ลงนามรับรองเรียบร้อยแล้ว",
      "move fully to the new system only when all results match and everyone involved has signed.",
    ),
  ],
];

const questions = (t: Say) => [
  t(
    "เมื่ออัตราภาษีหรือเกณฑ์เงินสมทบประกันสังคมเปลี่ยนแปลง ใครเป็นผู้ปรับปรุงระบบ และจะแจ้งให้องค์กรทราบล่วงหน้าเมื่อใด",
    "When tax rates or social security rules change, who updates the system, and how far ahead will you be told?",
  ),
  t(
    "หากเกิดความผิดพลาดในการคำนวณ ผู้ให้บริการจะแก้ไขให้แล้วเสร็จภายในกี่วัน และฝ่ายใดเป็นผู้รับผิดชอบค่าปรับที่อาจเกิดขึ้น",
    "If a calculation is wrong, how many days will the provider take to correct it, and who pays any fine?",
  ),
  t(
    "มีพนักงานคนใดในทีมของผู้ให้บริการบ้างที่สามารถเข้าถึงข้อมูลเงินเดือนขององค์กรได้",
    "Who on the provider’s team can see your payroll data?",
  ),
  t(
    "เมื่อสิ้นสุดสัญญาจ้าง ผู้ให้บริการจะส่งคืนข้อมูลในรูปแบบไฟล์ใด และจะทำการลบสำเนาข้อมูลออกจากระบบเมื่อไร",
    "When the contract ends, in what file format will your data be returned, and when will copies be deleted from the system?",
  ),
];

export default function PayrollTechnology({ lang }: { lang: Lang }) {
  const t = say(lang);
  const titles = headings(t);
  return (
    <Thai>
      <div className="prose">
        <h2 id="part-1">{titles[0]}</h2>
        <p>
          {t(
            "ในระบบการทำงานของทุกองค์กร “งานเงินเดือน” (Payroll) มักเป็นงานที่ไม่มีใครเอ่ยชมเมื่อทำได้ถูกต้องตรงเวลา แต่ทุกคนจะจดจำได้ทันทีเมื่อเกิดความผิดพลาด เพียงแค่ความคลาดเคลื่อนครั้งเดียวก็อาจส่งผลกระทบเป็นวงกว้าง ทั้งต่อความเชื่อมั่นของพนักงาน เวลาที่ฝ่ายบุคคลต้องสูญเสียไปกับการแก้ไข และอาจนำไปสู่ค่าปรับทางกฎหมายที่ตามมา",
            "In every company, payroll is the job nobody praises when it is right and on time, but everyone remembers when it goes wrong. A single error can have wide effects: on employees’ confidence, on the time HR loses correcting it, and possibly in legal fines afterwards.",
          )}
        </p>
        <p>
          {t(
            "ในยุคดิจิทัล เทคโนโลยีสมัยใหม่สามารถเข้ามาช่วยเพิ่มความแม่นยำและความปลอดภัยได้อย่างมาก หากองค์กรเข้าใจอย่างถ่องแท้ว่าความผิดพลาดมักเกิดขึ้นในขั้นตอนใด ในบทความนี้ เราจะพาไปทำความเข้าใจว่าเครื่องมือเทคโนโลยีแต่ละรูปแบบเข้ามาช่วยแก้ปัญหาตรงจุดไหน บทบาทที่เหมาะสมของปัญญาประดิษฐ์ (AI) ควรอยู่ตรงไหน รวมถึงข้อควรตรวจสอบสำคัญก่อนตัดสินใจเปลี่ยนระบบหรือเลือกใช้บริการ Payroll Outsourcing",
            "Modern technology can greatly improve accuracy and security, as long as a company truly understands at which step mistakes tend to happen. This article explains which problem each kind of tool solves, where artificial intelligence (AI) fits best, and what to check before you change systems or choose a payroll outsourcing service.",
          )}
        </p>
        <h2 id="part-2">{titles[1]}</h2>
        <p>
          {t(
            "โปรแกรมคอมพิวเตอร์หรือซอฟต์แวร์คำนวณเงินเดือนมักไม่บวกลบตัวเลขผิดพลาด แต่สิ่งที่ทำให้ผลลัพธ์คลาดเคลื่อนคือข้อมูลที่ถูกป้อนเข้าสู่ระบบ โดยสาเหตุที่พบบ่อยมี 4 ประการ ได้แก่",
            "Payroll software rarely adds or subtracts wrongly. What makes the result wrong is the data that goes in. There are 4 common causes:",
          )}
        </p>
        <ul>{lines(causes(t))}</ul>
        <p>
          {t(
            "ดังนั้น ก่อนที่องค์กรจะตัดสินใจลงทุนซื้อระบบ Payroll ใหม่ สิ่งที่ควรทำเป็นอันดับแรกคือการกำหนด “วันตัดรอบข้อมูล” จัดทำ “แบบฟอร์มแจ้งการเปลี่ยนแปลง” และวาง “กติกาการคำนวณค่าล่วงเวลา” ให้ชัดเจนเป็นมาตรฐานเดียวกัน เพราะทั้งสามสิ่งนี้ไม่ต้องใช้เงินลงทุนเพิ่ม แต่สามารถช่วยลดข้อผิดพลาดลงได้ทันที",
            "So before you invest in a new payroll system, first set a data cut-off date, a change notice form, and overtime rules that are clear and the same for everyone. None of the three needs extra investment, yet they can reduce mistakes straight away.",
          )}
        </p>
        <h2 id="part-3">{titles[2]}</h2>
        <p>
          {t(
            "เพื่อให้การเลือกใช้เทคโนโลยีเกิดความคุ้มค่าสูงสุด องค์กรควรเข้าใจหน้าที่ของเครื่องมือแต่ละประเภท ดังนี้",
            "To get the best value from technology, understand what each type of tool does:",
          )}
        </p>
        <ol>{lines(tools(t))}</ol>
        <h2 id="part-4">{titles[3]}</h2>
        <p>
          {t(
            "บทบาทที่เหมาะสมที่สุดสำหรับเทคโนโลยี AI ในงานเงินเดือน คือการทำหน้าที่ “ชี้จุดที่ควรตรวจสอบซ้ำ” ก่อนทำการจ่ายเงินจริง โดยเงื่อนไขสำคัญที่องค์กรควรตั้งค่าไว้ในระบบ ได้แก่",
            "The best role for AI in payroll is to point out what should be checked again before money is paid. Set the system to give a warning when:",
          )}
        </p>
        <ul>{plainLines(alerts(t))}</ul>
        <p>
          {t(
            "ทั้งนี้ เพื่อความโปร่งใสและรัดกุม ผู้ที่ทำหน้าที่ตรวจสอบรายการแจ้งเตือนเหล่านี้ควรเป็นคนละคนกับผู้จัดทำเงินเดือน และผู้อนุมัติจ่ายจำเป็นต้องมองเห็นประวัติอย่างชัดเจนว่ารายการใดถูกระบบเตือน และได้รับการแก้ไขอย่างไร",
            "For openness and control, the person who checks these warnings should not be the person who prepares the payroll. Whoever approves the payment must be able to see clearly which items were flagged and how each one was corrected.",
          )}
        </p>
        <h2 id="part-5">{titles[4]}</h2>
        <p>
          {t(
            "ข้อมูลเงินเดือนถือเป็นข้อมูลที่มีความอ่อนไหวสูงและต้องได้รับการปกป้องอย่างเข้มงวดไม่แพ้ทรัพย์สินของบริษัท องค์กรควรปฏิบัติตามแนวทางต่อไปนี้",
            "Payroll data is highly sensitive and must be protected as strictly as any company asset. Follow these guidelines:",
          )}
        </p>
        <ul>{lines(security(t))}</ul>
        <h2 id="part-6">{titles[5]}</h2>
        <p>
          {t(
            "เพื่อป้องกันข้อผิดพลาดที่อาจส่งผลกระทบต่อพนักงานทั้งองค์กร การเปลี่ยนระบบ Payroll ควรดำเนินการตาม 4 ขั้นตอน ดังนี้",
            "To prevent mistakes that could affect everyone in the company, change payroll systems in these 4 steps:",
          )}
        </p>
        <ol>{lines(steps(t))}</ol>
        <h2 id="part-7">{titles[6]}</h2>
        <p>
          {t(
            "หากองค์กรเลือกใช้บริการจากผู้ให้บริการภายนอก ควรสอบถามประเด็นสำคัญ 4 ข้อต่อไปนี้ให้ชัดเจนก่อนลงนามในสัญญา",
            "If you choose an outside provider, get clear answers to these 4 questions before you sign:",
          )}
        </p>
        <ul>{plainLines(questions(t))}</ul>
        <h2 id="part-8">{titles[7]}</h2>
        <p>
          {t(
            "เทคโนโลยี Payroll ที่ดีและมีประสิทธิภาพ ไม่ได้เริ่มต้นจากการคำนวณตัวเลขที่รวดเร็วขึ้นเพียงอย่างเดียว แต่เริ่มต้นจากการมีข้อมูลต้นทางที่ถูกต้องแม่นยำ มีระบบอัตโนมัติช่วยตรวจสอบความผิดปกติ และมีมนุษย์ที่รับผิดชอบในขั้นตอนการอนุมัติขั้นสุดท้ายอย่างชัดเจน",
            "Good payroll technology does not begin with faster calculation alone. It begins with accurate source data, automation that checks for anything unusual, and a person who is clearly responsible for the final approval.",
          )}
        </p>
        <p>
          {t(
            "ไม่ว่าองค์กรจะเลือกลงทุนพัฒนาระบบขึ้นใช้เองหรือจ้างผู้ให้บริการภายนอก สิ่งสำคัญที่ขาดไม่ได้คือการทดลองคำนวณคู่ขนานจนผลลัพธ์ตรงกันก่อนใช้งานจริง รวมถึงการหมั่นตรวจสอบอัตราภาษีและเงินสมทบล่าสุดจากกรมสรรพากรและสำนักงานประกันสังคมทุกครั้งที่มีการประกาศเปลี่ยนแปลง เพื่อให้การบริหารเงินเดือนเป็นไปอย่างแม่นยำ ปลอดภัย และตรวจสอบได้ในระยะยาว",
            "Whether you build your own system or hire an outside provider, two things are essential: a parallel run until the results match before you go live, and checking the latest tax and contribution rates with the Revenue Department and the Social Security Office every time a change is announced. That keeps payroll accurate, secure and easy to check over the long term.",
          )}
        </p>
        <div className="src">
          {t("อ้างอิง", "References")}
          <ul>
            <li>
              {t(
                "พระราชบัญญัติคุ้มครองแรงงาน พ.ศ. 2541 และที่แก้ไขเพิ่มเติม",
                "Labour Protection Act B.E. 2541 (1998), Thailand, and its amendments",
              )}
            </li>
            <li>
              {t(
                "พระราชบัญญัติคุ้มครองข้อมูลส่วนบุคคล พ.ศ. 2562 (PDPA)",
                "Personal Data Protection Act B.E. 2562 (2019), Thailand (PDPA)",
              )}
            </li>
          </ul>
        </div>
      </div>
    </Thai>
  );
}
