import { say, type Lang, type Say } from "@/lib/lang";
import { Thai } from "@/lib/thai";
import { lines, type Item } from "./labelled";

/* Section titles for the contents list. Heading number n has id="part-n". */
export const headings = (t: Say) => [
  t("บทนำ", "Introduction"),
  t("กรณีศึกษาและบทเรียนจาก 2 บริษัทระดับโลก", "Lessons from 2 global companies"),
  t(
    "กลยุทธ์การแบ่งงานตาม “ระดับความเสี่ยงของเรื่อง” (Risk-Based Task Allocation)",
    "Divide the work by the risk of each issue",
  ),
  t(
    "การวัดความคุ้มค่าที่แท้จริงจาก “ต้นทุนต่อเรื่องที่แก้จบ” (Cost per Resolved Issue)",
    "Measure real value by the cost per resolved issue",
  ),
  t("การออกแบบจุดส่งต่องานจาก AI ไปยังพนักงาน (Seamless Hand-off)", "Design a smooth hand-off from AI to people"),
  t("บทสรุป", "Conclusion"),
];

const cases = (t: Say): Item[] => [
  [
    t("กรณีศึกษา Klarna (ผู้ให้บริการทางการเงินจากสวีเดน):", "Klarna (financial services, Sweden):"),
    t(
      "ในปี 2567 บริษัทได้ประกาศความสำเร็จว่าผู้ช่วย AI สามารถดูแลแชตของลูกค้าได้ถึง 2 ใน 3 ภายในเดือนแรก หรือเทียบเท่ากับพนักงานเต็มเวลาถึง 700 คน อย่างไรก็ตาม ในปี 2568 บริษัทกลับตัดสินใจเปิดรับสมัครพนักงานบริการลูกค้าเพิ่ม โดยผู้บริหารยอมรับอย่างตรงไปตรงมาว่าก่อนหน้านี้เคยให้น้ำหนักกับการลดต้นทุนมากเกินไป จนส่งผลให้คุณภาพการบริการลดลง",
      "in 2024 the company announced that its AI assistant had handled two-thirds of customer chats in its first month, equal to the work of 700 full-time staff. In 2025, however, it began hiring customer service staff again. Its chief executive openly admitted that too much weight had been given to cutting costs, and that service quality had dropped as a result.",
    ),
  ],
  [
    t("กรณีศึกษา Air Canada (สายการบินระดับสากล):", "Air Canada (international airline):"),
    t(
      "แชตบอตบนเว็บไซต์ของสายการบินได้ให้ข้อมูลส่วนลดค่าโดยสารผิดพลาด ส่งผลให้ผู้โดยสารยื่นเรื่องต่อหน่วยงานชี้ขาดข้อพิพาททางแพ่งของรัฐบริติชโคลัมเบีย (Civil Resolution Tribunal) ในปี 2567 ศาลตัดสินให้สายการบินต้องจ่ายค่าชดเชย และข้อโต้แย้งที่ว่าแชตบอตควรรับผิดชอบต่อคำตอบของตัวเองนั้นฟังไม่ขึ้น",
      "the chatbot on the airline’s website gave wrong information about a fare discount, and a passenger took the case to British Columbia’s Civil Resolution Tribunal. In 2024 the tribunal ordered the airline to pay compensation. It did not accept the argument that the chatbot was responsible for its own answers.",
    ),
  ],
];

const risks = (t: Say): Item[] => [
  [
    t("ความเสี่ยงระดับต่ำ (Low Risk):", "Low risk:"),
    t(
      "เช่น การสอบถามเวลาทำการ สถานะการจัดส่ง หรือวิธีใช้งานเบื้องต้น ผู้ดูแลหลักคือ AI ซึ่งสามารถตอบคำถามและปิดงานได้ทันทีตลอด 24 ชั่วโมง",
      "for example, opening hours, delivery status or basic instructions. AI takes the lead. It can answer and close the issue at once, 24 hours a day.",
    ),
  ],
  [
    t("ความเสี่ยงระดับกลาง (Medium Risk):", "Medium risk:"),
    t(
      "เช่น การขอเปลี่ยนที่อยู่ การเลื่อนนัดหมาย หรือการแก้ไขคำสั่งซื้อ ผู้ดูแลหลักคือการทำงานร่วมกัน โดยให้ AI ทำหน้าที่รวบรวมข้อมูลที่จำเป็น จากนั้นส่งต่อให้ลูกค้าหรือพนักงานเป็นผู้ตรวจสอบและยืนยันความถูกต้อง",
      "for example, changing an address, moving an appointment or editing an order. AI and people work together: AI gathers the details, then the customer or a member of staff checks and confirms them.",
    ),
  ],
  [
    t("ความเสี่ยงระดับสูง (High Risk):", "High risk:"),
    t(
      "เช่น การขอคืนเงิน เรื่องร้องเรียน ปัญหาสุขภาพ หรือข้อพิพาททางกฎหมาย ผู้ดูแลหลักคือพนักงาน โดยมี AI ทำหน้าที่เป็นผู้ช่วยในการค้นหาข้อมูลและสรุปประเด็นสำคัญ เพื่อให้พนักงานแก้ไขปัญหาได้อย่างรวดเร็วและแม่นยำ",
      "for example, refunds, complaints, health problems or legal disputes. Staff take the lead. AI assists by finding information and summarising the key points, so they can solve the problem quickly and accurately.",
    ),
  ],
];

const models = (t: Say): Item[] => [
  [
    t("รูปแบบที่ 1 (ใช้พนักงานเป็นหลัก):", "Model 1 (mainly staff):"),
    t(
      "มีค่าใช้จ่ายต่อเดือน 100,000 บาท สามารถแก้ปัญหาจบได้ 4,000 เรื่อง (คิดเป็น 80%) จะมีต้นทุนต่อเรื่องที่แก้จบอยู่ที่ 25 บาท",
      "costs 100,000 baht a month and resolves 4,000 issues (80%), so each resolved issue costs 25 baht",
    ),
  ],
  [
    t("รูปแบบที่ 2 (ใช้ AI เป็นหลัก):", "Model 2 (mainly AI):"),
    t(
      "มีค่าใช้จ่ายต่อเดือน 70,000 บาท สามารถแก้ปัญหาจบได้ 2,500 เรื่อง (คิดเป็น 50%) จะมีต้นทุนต่อเรื่องที่แก้จบอยู่ที่ 28 บาท",
      "costs 70,000 baht a month and resolves 2,500 issues (50%), so each resolved issue costs 28 baht",
    ),
  ],
];

const handOff = (t: Say): Item[] => [
  [
    t("ลูกค้าต้องการคุยกับพนักงาน:", "The customer wants a person:"),
    t("ไม่ว่าลูกค้าจะพูดหรือพิมพ์ร้องขอด้วยรูปแบบประโยคใดก็ตาม", "however they say it or type it"),
  ],
  [
    t("ระบบตอบไม่ตรงคำถาม:", "The system misses the question:"),
    t(
      "เมื่อ AI ตอบคำถามไม่ตรงประเด็นหรือแก้ไขไม่ได้ครบ 2 ครั้ง",
      "the AI has missed the point or failed to solve the problem twice",
    ),
  ],
  [
    t("ตรวจพบอารมณ์เชิงลบ:", "Negative feelings:"),
    t(
      "ข้อความของลูกค้าแสดงออกถึงความไม่พอใจ ความโกรธ หรือความเดือดร้อน",
      "the customer’s message shows dissatisfaction, anger or distress",
    ),
  ],
  [
    t("เรื่องที่มีความละเอียดอ่อน:", "Sensitive issues:"),
    t("ประเด็นที่เกี่ยวข้องกับเงิน สุขภาพ หรือข้อกฎหมาย", "anything about money, health or the law"),
  ],
];

export default function AiCallCenter({ lang }: { lang: Lang }) {
  const t = say(lang);
  const titles = headings(t);
  return (
    <Thai>
      <div className="prose">
        <h2 id="part-1">{titles[0]}</h2>
        <p>
          {t(
            "ในยุคดิจิทัลที่เทคโนโลยีปัญญาประดิษฐ์ (AI) เข้ามามีบทบาทอย่างมากในงานบริการลูกค้า คำถามแรกที่ผู้บริหารมักสอบถามคือ “หากนำ AI มาใช้แล้วจะสามารถลดพนักงานรับสายลงได้กี่คน” แม้ว่าจะเป็นคำถามที่เข้าใจได้ในมุมของการบริหารต้นทุน แต่หากเริ่มต้นการวางแผนจากจุดนี้เพียงอย่างเดียว องค์กรอาจประหยัดค่าแรงได้ในระยะสั้น แต่ต้องสูญเสียลูกค้าและความไว้วางใจไปในระยะยาว",
            "Artificial intelligence (AI) now plays a large part in customer service. The first question managers tend to ask is “if we use AI, how many call staff can we cut?” It is understandable from a cost point of view. But if planning starts only from there, a company may save on wages in the short term and lose customers and their trust in the long term.",
          )}
        </p>
        <p>
          {t(
            "คำถามที่ช่วยให้ตัดสินใจได้อย่างมีประสิทธิภาพและยั่งยืนกว่าคือ “เรื่องใดที่ลูกค้าพึงพอใจจะจบปัญหากับระบบอัตโนมัติ และเรื่องใดที่ลูกค้ายังคงต้องการพูดคุยกับคน” ในบทความนี้ เราจะมานำเสนอแนวทางการแบ่งงานระหว่าง AI กับพนักงาน รวมถึงวิธีคำนวณความคุ้มค่าที่แท้จริง โดยเริ่มต้นจากบทเรียนสำคัญขององค์กรระดับโลกที่ได้ทดลองใช้งานจริงมาก่อนแล้ว",
            "A question that leads to better, more lasting decisions is “which issues are customers happy to settle with an automated system, and which do they still want to discuss with a person?” This article shows how to divide work between AI and staff and how to calculate real value, starting with lessons from global companies that have already tried it.",
          )}
        </p>
        <h2 id="part-2">{titles[1]}</h2>
        <p>
          {t(
            "ก่อนที่จะตัดสินใจออกแบบระบบ Call Center การศึกษาจากประสบการณ์จริงขององค์กรอื่นถือเป็นกุญแจสำคัญในการลดความเสี่ยง",
            "Before you design a call center, learning from other companies’ real experience is key to reducing risk:",
          )}
        </p>
        <ul>{lines(cases(t))}</ul>
        <p>
          {t(
            "บทเรียนจากทั้งสองกรณีไม่ได้ชี้ว่าองค์กรไม่ควรใช้งาน AI แต่เน้นย้ำความจริงสำคัญว่า องค์กรยังคงเป็นเจ้าของคุณภาพการบริการ และต้องรับผิดชอบต่อทุกคำตอบที่ระบบอัตโนมัติพูดแทนบริษัทเสมอ",
            "Neither case means that companies should not use AI. Both underline an important truth: the company still owns the quality of its service, and is always responsible for every answer an automated system gives on its behalf.",
          )}
        </p>
        <h2 id="part-3">{titles[2]}</h2>
        <p>
          {t(
            "หลายองค์กรมักแบ่งงานระหว่าง AI กับพนักงานตามช่องทางการติดต่อ เช่น ให้ AI ตอบแชต และให้คนรับโทรศัพท์ แต่ในความเป็นจริง ปัญหาที่มีความซับซ้อนและละเอียดอ่อนก็สามารถเข้ามาทางช่องทางแชตได้เช่นเดียวกัน ดังนั้น การแบ่งงานตาม “ระดับความเสี่ยงของเรื่อง” จึงเป็นแนวทางที่ตอบโจทย์และนำไปใช้ได้จริงมากกว่า",
            "Many companies divide the work by channel: AI answers chats and people answer the phone. In reality, complex and sensitive problems arrive by chat too. Dividing the work by the risk of each issue is more practical:",
          )}
        </p>
        <ol>{lines(risks(t))}</ol>
        <h2 id="part-4">{titles[3]}</h2>
        <p>
          {t(
            "การวัดผลด้วย “ต้นทุนต่อสาย” (Cost per Call) อาจทำให้ผู้บริหารเข้าใจผิดได้ง่าย เพราะหากลูกค้าไม่ได้รับคำตอบที่ชัดเจน พวกเขาก็จะติดต่อกลับมาใหม่อีกครั้ง ดังนั้น ตัวเลขที่องค์กรควรนำมาใช้ประเมินคือ “ต้นทุนต่อเรื่องที่แก้จบ” ซึ่งคำนวณจากค่าใช้จ่ายทั้งหมด หารด้วยจำนวนเรื่องที่สามารถปิดงานได้จริงโดยที่ลูกค้าไม่ต้องติดต่อซ้ำ",
            "The cost per call can easily mislead managers, because customers who do not get a clear answer will contact you again. The figure to use instead is the cost per resolved issue: total spending divided by the number of issues that are really closed, without the customer having to get in touch again.",
          )}
        </p>
        <p>
          {t(
            "ลองพิจารณาตัวอย่างสมมติ หากมีลูกค้าติดต่อเข้ามาเดือนละ 5,000 เรื่อง",
            "Take a made-up example in which customers contact you about 5,000 issues a month:",
          )}
        </p>
        <ul>{lines(models(t))}</ul>
        <p>
          {t(
            "จะเห็นได้ว่ารูปแบบที่สองแม้จะจ่ายค่าใช้จ่ายรวมน้อยกว่าถึง 30% แต่ต้นทุนต่อเรื่องที่แก้จบกลับสูงกว่า แถมยังมีลูกค้าอีกครึ่งหนึ่งที่ไม่ได้รับคำตอบที่ต้องการ แม้ตัวเลขจริงของแต่ละองค์กรจะแตกต่างกันไป แต่วิธีคิดนี้สามารถนำไปประยุกต์ใช้เพื่อวัดความคุ้มค่าได้อย่างแม่นยำ",
            "The second model costs 30% less in total, yet each resolved issue costs more, and half of the customers still do not get the answer they need. Your real figures will differ, but the same method lets you measure value accurately.",
          )}
        </p>
        <h2 id="part-5">{titles[4]}</h2>
        <p>
          {t(
            "ประสบการณ์ที่แย่ที่สุดของลูกค้ามักเกิดขึ้นในจังหวะที่ต้องเปลี่ยนผ่านจากระบบอัตโนมัติไปคุยกับพนักงาน องค์กรจึงควรกำหนดเงื่อนไขการส่งต่องาน (Escalation Rules) ไว้ล่วงหน้าอย่างชัดเจน ดังนี้",
            "Customers’ worst experiences often come at the moment they move from an automated system to a person. Set clear escalation rules in advance, and hand over when:",
          )}
        </p>
        <ul>{lines(handOff(t))}</ul>
        <p>
          {t(
            "นอกจากนี้ เมื่อระบบส่งต่อเรื่องมาแล้ว พนักงานจำเป็นต้องมองเห็นประวัติบทสนทนาและข้อมูลที่ลูกค้าได้ให้ไว้ก่อนหน้า เพื่อไม่ให้ลูกค้าต้องเริ่มเล่าปัญหาใหม่ตั้งแต่ต้น ส่วนในช่วงเวลานอกทำการที่ไม่มีพนักงานคอยรับเรื่อง ระบบควรแจ้งระยะเวลาที่จะติดต่อกลับให้ลูกค้าทราบอย่างชัดเจน",
            "Once an issue is handed over, staff must be able to see the conversation so far and the details the customer has given, so nobody has to explain the problem again from the start. Outside working hours, when no one is there to take over, the system should say clearly when the customer will hear back.",
          )}
        </p>
        <h2 id="part-6">{titles[5]}</h2>
        <p>
          {t(
            "การออกแบบ Call Center ที่คุ้มค่าและมีประสิทธิภาพ ไม่ได้วัดกันที่การใช้จำนวนคนให้น้อยที่สุด แต่วัดกันที่ความสามารถในการแก้ไขปัญหาของลูกค้าให้จบลงได้จริงด้วยต้นทุนที่เหมาะสม โดยใช้ AI เป็นเครื่องมือหลักสำหรับงานความเสี่ยงต่ำที่มีปริมาณมาก และเปิดโอกาสให้พนักงานได้ใช้เวลาอย่างเต็มที่กับเรื่องที่ต้องอาศัยวิจารณญาณและความเข้าใจในมนุษย์",
            "A call center that is efficient and good value is not the one with the fewest people. It is the one that really solves customers’ problems at a reasonable cost. Use AI as the main tool for high-volume, low-risk work, and give staff the time for issues that need judgement and an understanding of people.",
          )}
        </p>
        <p>
          {t(
            "สำหรับองค์กรที่กำลังพิจารณาเลือกผู้ให้บริการ Outsourcing ด้าน Call Center ควรขอดูรายละเอียดสำคัญ 3 ประการ ได้แก่ โครงสร้างการแบ่งงานระหว่าง AI กับคน ตัวเลขต้นทุนต่อเรื่องที่แก้จบ และกระบวนการส่งต่อลูกค้าในสถานการณ์จริง เพราะทั้งสามสิ่งนี้จะสะท้อนคุณภาพการบริการได้อย่างชัดเจนยิ่งกว่าการดูเพียงการสาธิตการทำงานของแชตบอต",
            "If you are choosing an outsourced call center provider, ask to see 3 things: how work is divided between AI and people, the cost per resolved issue, and how customers are handed over in real situations. Together they show service quality far more clearly than a chatbot demonstration.",
          )}
        </p>
        <div className="src">
          {t("อ้างอิง", "References")}
          <ul>
            <li>
              <a
                href="https://www.entrepreneur.com/business-news/klarna-ceo-reverses-course-by-hiring-more-humans-not-ai/491396"
                target="_blank"
                rel="noopener"
              >
                Entrepreneur, Klarna Is Hiring Customer Service Agents After AI Couldn’t Cut It on Calls
              </a>{" "}
              {t("(2568)", "(2025)")}
            </li>
            <li>
              <a
                href="https://www.ctvnews.ca/vancouver/article/air-canadas-chatbot-gave-a-bc-man-the-wrong-information-now-the-airline-has-to-pay-for-the-mistake/"
                target="_blank"
                rel="noopener"
              >
                CTV News, Air Canada’s chatbot gave a B.C. man the wrong information
              </a>{" "}
              {t("(2567)", "(2024)")}
            </li>
          </ul>
        </div>
      </div>
    </Thai>
  );
}
