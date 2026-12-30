import { say, type Lang, type Say } from "@/lib/lang";
import { Thai } from "@/lib/thai";
import { lines, plainLines, type Item } from "./labelled";

/* Section titles for the contents list. Heading number n has id="part-n". */
export const headings = (t: Say) => [
  t("บทนำ", "Introduction"),
  t("5 ช่วงของการนำ AI มาใช้ในงานสรรหาบุคลากรอย่างมีประสิทธิภาพ", "Using AI well in the 5 stages of recruitment"),
  t(
    "การดูแลข้อมูลผู้สมัครตั้งแต่วันแรก (PDPA & Global Standards)",
    "Looking after applicants’ data from day one (PDPA and global standards)",
  ),
  t("บทสรุป", "Conclusion"),
];

const requirements = (t: Say): Item[] => [
  [
    t("ต้องมี (Must-Have):", "Must have:"),
    t(
      "คุณสมบัติที่ขาดไปแล้วจะไม่สามารถปฏิบัติงานได้ เช่น ใบขับขี่สำหรับพนักงานส่งของ",
      "without it the person cannot do the job, such as a driving licence for delivery staff",
    ),
  ],
  [
    t("ควรมี (Nice-to-Have):", "Nice to have:"),
    t(
      "คุณสมบัติที่ช่วยให้เริ่มต้นงานได้เร็วขึ้น แต่เป็นทักษะที่สามารถฝึกฝนและสอนกันได้ในภายหลัง",
      "it helps someone get started faster, but the skill can be practised and taught later",
    ),
  ],
  [
    t("ไม่เกี่ยวกับงาน (Irrelevant):", "Not related to the job:"),
    t(
      "ปัจจัยที่ไม่ควรนำมาใช้ในการตัดสินใจคัดเลือก เช่น รูปถ่าย ศาสนา หรือสถานภาพสมรส",
      "things that should not affect the decision, such as a photo, religion or marital status",
    ),
  ],
];

const examples = (t: Say) => [
  {
    rule: t("ประสบการณ์ขายหน้าร้าน 1 ปี", "1 year of in-store sales experience"),
    result: t("ผ่าน", "Met"),
    proof: t("ระบุว่าเป็นพนักงานขายเครื่องใช้ไฟฟ้า 18 เดือน", "Says they sold electrical appliances for 18 months"),
  },
  {
    rule: t("ทำงานเสาร์–อาทิตย์ได้", "Can work Saturdays and Sundays"),
    result: t("ไม่ระบุ", "Not stated"),
    proof: t("ไม่มีข้อมูล ต้องโทรสอบถามเพิ่มเติม", "No information, so call to ask"),
  },
  {
    rule: t("ใช้ Excel เบื้องต้นได้", "Basic Excel"),
    result: t("ผ่าน", "Met"),
    proof: t("ระบุว่าทำรายงานยอดขายรายสัปดาห์", "Says they prepared weekly sales reports"),
  },
];

const interviews = (t: Say) => [
  t(
    "ให้ระบบอัตโนมัติช่วยเสนอช่วงเวลาว่างและส่งข้อความแจ้งเตือนการนัดหมาย เพื่อลดปัญหาผู้สมัครไม่มาตามนัด (No-show)",
    "Let an automated system offer free times and send reminders, so fewer applicants miss their appointment",
  ),
  t(
    "ให้ AI ช่วยเสนอแนวทางคำถามสัมภาษณ์ที่สอดคล้องกับเกณฑ์ที่ตั้งไว้ แล้วนำคำถามหลักชุดเดียวกันไปใช้กับผู้สมัครทุกคนเพื่อความเป็นธรรม",
    "Let AI suggest interview questions that match your criteria, then use the same main questions with every applicant to be fair",
  ),
  t(
    "หากมีการนำ AI มาช่วยถอดเสียงหรือสรุปผลการสัมภาษณ์ องค์กรต้องแจ้งให้ผู้สมัครรับทราบและยินยอมก่อนเริ่มทำการบันทึกเสมอ",
    "If AI will transcribe or summarise the interview, always tell the applicant and get their consent before you start recording",
  ),
  t(
    "ผู้สัมภาษณ์ควรลงคะแนนประเมินผลด้วยตนเองให้เสร็จสิ้นก่อนเปิดอ่านบทสรุปจาก AI เพื่อป้องกันไม่ให้ความคิดเห็นถูกชี้นำ",
    "Interviewers should finish their own scores before they read the AI summary, so that it does not influence their opinion",
  ),
];

const privacy = (t: Say): Item[] => [
  [
    t("แจ้งรายละเอียดให้ครบถ้วน:", "Tell applicants everything they need to know:"),
    t(
      "ระบุวัตถุประสงค์ ระยะเวลาในการจัดเก็บข้อมูล และแจ้งว่ามีการใช้ AI เข้ามาช่วยคัดกรองไว้ในหน้าสมัครงานอย่างชัดเจน",
      "state clearly on the application page why you collect the data, how long you keep it, and that AI helps with screening",
    ),
  ],
  [
    t("เก็บข้อมูลเท่าที่จำเป็น:", "Collect only what you need:"),
    t(
      "ขอเฉพาะข้อมูลที่ใช้พิจารณาในรอบคัดเลือกเท่านั้น สำหรับเอกสารสำคัญอย่างสำเนาบัตรประชาชนสามารถขอได้ในภายหลังเมื่อตกลงรับเข้าทำงานแล้ว",
      "ask only for the data you use in the selection round. Important documents, such as a copy of the ID card, can wait until you have agreed to hire the person.",
    ),
  ],
  [
    t("ระวังข้อมูลอ่อนไหว (Sensitive Data):", "Take care with sensitive data:"),
    t(
      "ข้อมูลสุขภาพ ศาสนา และประวัติอาชญากรรม จัดเป็นข้อมูลอ่อนไหวตามมาตรา 26 ของพระราชบัญญัติคุ้มครองข้อมูลส่วนบุคคล พ.ศ. 2562 (PDPA) ซึ่งต้องใช้ความระมัดระวังเป็นพิเศษ",
      "health, religion and criminal records are sensitive data under Section 26 of Thailand’s Personal Data Protection Act B.E. 2562 (PDPA) and need special care",
    ),
  ],
  [
    t("ทำลายข้อมูลเมื่อครบกำหนด:", "Destroy data on time:"),
    t(
      "ดำเนินการลบข้อมูลหรือทำให้ไม่สามารถระบุตัวตนได้เมื่อพ้นระยะเวลาการจัดเก็บที่ได้แจ้งไว้",
      "delete the data, or make it impossible to identify the person, once the period you stated is over",
    ),
  ],
];

export default function AiRecruitment({ lang }: { lang: Lang }) {
  const t = say(lang);
  const titles = headings(t);
  const rule = t("เกณฑ์", "Criterion");
  const result = t("ผล", "Result");
  const proof = t("หลักฐานในใบสมัคร", "Evidence in the application");
  return (
    <Thai>
      <div className="prose">
        <h2 id="part-1">{titles[0]}</h2>
        <p>
          {t(
            "ในยุคดิจิทัลที่การแข่งขันด้านบุคลากรทวีความรุนแรงขึ้น ฝ่ายทรัพยากรบุคคล (HR) จำนวนมากยังคงต้องใช้เวลาส่วนใหญ่ไปกับการอ่านใบสมัคร โทรนัดหมาย และตอบคำถามเดิมๆ ซ้ำไปซ้ำมา จนเหลือเวลาในการพูดคุยและประเมินศักยภาพของผู้สมัครจริงๆ น้อยลง เทคโนโลยีปัญญาประดิษฐ์ (AI) สามารถเข้ามาช่วยคืนเวลาส่วนนี้และเพิ่มความรวดเร็วในกระบวนการสรรหาได้ แต่หากนำมาวางไว้ผิดจุด ก็อาจเสี่ยงต่อการคัดคนดีมีความสามารถออกไปโดยที่ไม่มีใครรู้ตัว",
            "Competition for people is getting stronger. Many HR teams still spend most of their time reading applications, calling to arrange interviews and answering the same questions again and again, which leaves less time to talk to applicants and judge their potential. Artificial intelligence (AI) can give that time back and speed up recruitment. Used in the wrong place, though, it may remove good, capable people without anyone noticing.",
          )}
        </p>
        <p>
          {t(
            "ในบทความนี้ เราจะพาไปสำรวจเส้นทางการสรรหาบุคลากรทีละช่วง เพื่อแยกให้เห็นอย่างชัดเจนว่าในแต่ละขั้นตอนควรให้ AI เข้ามาช่วยในส่วนใด มนุษย์ต้องเป็นผู้รับผิดชอบในส่วนใด และองค์กรควรแจ้งข้อมูลใดให้ผู้สมัครทราบล่วงหน้าเพื่อรักษาความโปร่งใสและเป็นมืออาชีพ",
            "This article goes through recruitment one stage at a time. It shows where AI should help, where people must be responsible, and what to tell applicants in advance to stay open and professional.",
          )}
        </p>
        <h2 id="part-2">{titles[1]}</h2>
        <h3>
          {t(
            "ช่วงที่ 1: การกำหนดคุณสมบัติก่อนเปิดเครื่องมือ (Requirement Setting)",
            "Stage 1: Set the requirements before you open the tool",
          )}
        </h3>
        <p>
          {t(
            "AI จะทำการคัดเลือกผู้สมัครตามเกณฑ์ที่ได้รับมอบหมายเท่านั้น หากเกณฑ์ที่ตั้งไว้กว้างเกินไปหรือมีความขัดแย้งกันเอง ผลลัพธ์ที่ได้ก็จะขาดความแม่นยำ ดังนั้น หัวหน้างานและฝ่ายบุคคลควรร่วมกันแยกคุณสมบัติออกเป็น 3 กลุ่มชัดเจนก่อนเริ่มใช้งาน",
            "AI selects applicants only by the criteria it is given. If they are too broad or contradict each other, the results will not be accurate. Before you start, the supervisor and HR should sort the requirements together into 3 clear groups:",
          )}
        </p>
        <ul>{lines(requirements(t))}</ul>
        <p>
          {t(
            "ทั้งนี้ รายการคุณสมบัติในกลุ่ม “ต้องมี” ไม่ควรมีเกิน 5 ข้อ เพราะยิ่งกำหนดเงื่อนไขตายตัวมากเท่าไร ก็ยิ่งเพิ่มโอกาสในการตัดผู้สมัครที่สามารถทำงานได้จริงออกไปมากขึ้นเท่านั้น",
            "Keep the “must have” list to 5 items at most. The more fixed conditions you set, the more likely you are to remove people who could really do the job.",
          )}
        </p>
        <h3>
          {t(
            "ช่วงที่ 2: การเขียนประกาศและค้นหาผู้สมัคร (Job Posting & Sourcing)",
            "Stage 2: Write the job ad and find applicants",
          )}
        </h3>
        <p>
          {t(
            "ในขั้นตอนนี้ AI สามารถช่วยร่างประกาศรับสมัครงานได้หลากหลายรูปแบบให้เหมาะสมกับแต่ละช่องทาง รวมถึงช่วยตรวจสอบหาคำที่อาจฟังดูเป็นการกีดกันโดยไม่ตั้งใจ อย่างไรก็ตาม บทบาทของคนยังคงจำเป็นในการตรวจสอบข้อเท็จจริง โดยเฉพาะรายละเอียดเรื่องรายได้ สถานที่ปฏิบัติงาน และเวลาทำงาน เพราะหากประกาศมีข้อมูลที่คลาดเคลื่อน จะทำให้ผู้สมัครสูญเสียความเชื่อใจตั้งแต่วันแรก",
            "Here AI can draft job ads in different versions to suit each channel, and point out words that may sound discriminatory without meaning to. People are still needed to check the facts, especially pay, workplace and working hours. If the ad is wrong, applicants lose trust from the first day.",
          )}
        </p>
        <h3>{t("ช่วงที่ 3: การคัดกรองใบสมัคร (Resume Screening)", "Stage 3: Screen the applications")}</h3>
        <p>
          {t(
            "วิธีการใช้งาน AI ที่ปลอดภัยและแม่นยำกว่าการให้ระบบคำนวณคะแนนรวมออกมาเพียงตัวเลขเดียว คือการให้ AI ตรวจสอบและตอบแยกทีละเกณฑ์ พร้อมยกข้อความในใบสมัครที่ใช้อ้างอิงมาแสดง เพื่อให้ผู้คัดเลือกสามารถตรวจสอบย้อนหลังได้ว่าคำตอบนั้นถูกต้องหรือไม่ ตัวอย่างเช่น",
            "Do not ask AI for one total score. It is safer and more accurate to have it answer each criterion separately and show the words in the application that support the answer, so the person selecting can check whether it is right. For example:",
          )}
        </p>
        <table className="tb slim">
          <thead>
            <tr>
              <th scope="col">{rule}</th>
              <th scope="col">{result}</th>
              <th scope="col">{proof}</th>
            </tr>
          </thead>
          <tbody>
            {examples(t).map((example) => (
              <tr key={example.rule}>
                <th scope="row">{example.rule}</th>
                <td data-l={result}>{example.result}</td>
                <td data-l={t("หลักฐาน", "Evidence")}>{example.proof}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p>
          {t(
            "คำว่า “ไม่ระบุ” ถือเป็นสถานะที่สำคัญอย่างยิ่ง เพราะไม่ได้หมายความว่าผู้สมัครไม่ผ่านเกณฑ์ ดังนั้นทีมสรรหาควรติดต่อเพื่อสอบถามข้อมูลเพิ่มเติมก่อนทำการตัดสินใจเสมอ",
            "“Not stated” is a very important result, because it does not mean the applicant has failed. The recruitment team should always contact them for more information before deciding.",
          )}
        </p>
        <h3>{t("ช่วงที่ 4: การนัดหมายและสัมภาษณ์ (Scheduling & Interviewing)", "Stage 4: Arrange and hold interviews")}</h3>
        <ul>{plainLines(interviews(t))}</ul>
        <h3>
          {t("ช่วงที่ 5: การตัดสินใจและแจ้งผล (Decision & Feedback)", "Stage 5: Decide and tell applicants the result")}
        </h3>
        <p>
          {t(
            "การตัดสินใจรับหรือไม่รับผู้สมัครเข้าทำงานถือเป็นหน้าที่ความรับผิดชอบของมนุษย์เสมอ และควรมีการบันทึกเหตุผลที่เกี่ยวข้องกับการทำงานไว้อย่างชัดเจน ส่วน AI สามารถเข้ามาช่วยร่างข้อความแจ้งผลให้มีความสุภาพ เป็นมืออาชีพ และส่งออกได้อย่างรวดเร็ว เพราะการแจ้งผลที่ชัดเจนแม้ผู้สมัครจะไม่ผ่านการคัดเลือก จะช่วยรักษาภาพลักษณ์และความรู้สึกที่ดี ทำให้มีโอกาสที่พวกเขาจะกลับมาร่วมงานกับองค์กรในอนาคต",
            "Hiring or not hiring someone is always a person’s responsibility, and the job-related reasons should be recorded clearly. AI can help by drafting a polite, professional message that goes out quickly. A clear answer, even to people who were not selected, protects your image and leaves a good feeling, so they may come back to work with you in the future.",
          )}
        </p>
        <h2 id="part-3">{titles[2]}</h2>
        <p>
          {t(
            "เนื่องจากกระบวนการสรรหาต้องเกี่ยวข้องกับข้อมูลส่วนบุคคลจำนวนมาก องค์กรจึงควรปฏิบัติตามหลักเกณฑ์ทางกฎหมายอย่างเคร่งครัดดังนี้",
            "Recruitment involves a great deal of personal data, so follow the legal rules strictly:",
          )}
        </p>
        <ul>{lines(privacy(t))}</ul>
        <p>
          {t(
            "ในระดับสากล กฎหมาย AI ของสหภาพยุโรป (EU AI Act) จัดให้ระบบที่ใช้ในการคัดกรองใบสมัครงานอยู่ใน “กลุ่มความเสี่ยงสูง” (High-Risk) แม้กฎหมายดังกล่าวจะไม่ได้บังคับใช้กับการจ้างงานทั่วไปในประเทศไทย แต่ก็เป็นสัญญาณชัดเจนที่บ่งชี้ว่าองค์กรควรออกแบบกระบวนการสรรหาให้สามารถอธิบายและตรวจสอบย้อนหลังได้ตั้งแต่ตอนนี้",
            "Internationally, the European Union’s AI Act places systems that screen job applications in its “high-risk” group. The law does not apply to ordinary hiring in Thailand, but it is a clear sign that companies should design recruitment now so that it can be explained and checked afterwards.",
          )}
        </p>
        <h2 id="part-4">{titles[3]}</h2>
        <p>
          {t(
            "เทคโนโลยี AI สามารถช่วยให้งานสรรหาบุคลากรเป็นไปอย่างรวดเร็วขึ้นในขั้นตอนการร่างประกาศ การอ่านใบสมัคร และการนัดหมาย แต่คุณภาพของพนักงานที่องค์กรจะได้รับยังคงขึ้นอยู่กับการกำหนดเกณฑ์ที่ชัดเจน กระบวนการสัมภาษณ์ที่ดี และการตัดสินใจอย่างรอบคอบของมนุษย์",
            "AI can speed up recruitment when you draft ads, read applications and arrange interviews. The quality of the people you hire still depends on clear criteria, a good interview process and careful human decisions.",
          )}
        </p>
        <p>
          {t(
            "สำหรับองค์กรที่ต้องการเริ่มต้น สามารถเลือกดำเนินการจากเพียง 1 ตำแหน่งงานที่มีการเปิดรับสมัครเป็นประจำ กำหนดคุณสมบัติที่ “ต้องมี” ไม่เกิน 5 ข้อ แล้วนำผลลัพธ์ที่ AI คัดเลือกมาเปรียบเทียบกับผลที่คนคัดเลือกเอง จนมั่นใจในความแม่นยำก่อนขยายผลไปยังตำแหน่งอื่นๆ เพื่อให้การสรรหาบุคลากรรวดเร็ว คุ้มค่า และไม่พลาดคนที่ใช่สำหรับองค์กร",
            "To begin, choose just 1 position that you recruit for regularly and set no more than 5 “must have” requirements. Compare the AI’s selection with one made by people until you are confident it is accurate, then expand to other positions. That way, recruitment is fast and good value, and you do not miss the right person.",
          )}
        </p>
        <div className="src">
          {t("อ้างอิง", "References")}
          <ul>
            <li>
              {t(
                "พระราชบัญญัติคุ้มครองข้อมูลส่วนบุคคล พ.ศ. 2562 (PDPA)",
                "Personal Data Protection Act B.E. 2562 (2019), Thailand (PDPA)",
              )}
            </li>
            <li>
              <a
                href="https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai"
                target="_blank"
                rel="noopener"
              >
                European Commission, AI Act
              </a>
            </li>
          </ul>
        </div>
      </div>
    </Thai>
  );
}
