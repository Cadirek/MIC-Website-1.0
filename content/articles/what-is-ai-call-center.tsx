import { say, type Lang, type Say } from "@/lib/lang";
import { Thai } from "@/lib/thai";
import { lines, plainLines, type Item } from "./labelled";

/* Section titles for the contents list. Heading number n has id="part-n". */
export const headings = (t: Say) => [
  t("บทนำ", "Introduction"),
  t("เบื้องหลังการทำงาน: เกิดอะไรขึ้นบ้างใน 1 สาย?", "Behind the scenes: what happens in 1 call?"),
  t("AI Call Center แตกต่างจากระบบเดิม (IVR) อย่างไร?", "How is an AI call center different from an older system (IVR)?"),
  t("แบบประเมินความพร้อม: ธุรกิจของคุณควรเริ่มใช้หรือยัง?", "Readiness check: is it time for your business to start?"),
  t("ข้อควรระวังสำคัญสำหรับการใช้งานภาษาไทย", "What to watch for when customers speak Thai"),
  t("5 ขั้นตอนการเริ่มทดลองใช้งานอย่างปลอดภัย", "5 steps to a safe trial"),
  t("บทสรุป", "Conclusion"),
];

const stages = (t: Say): Item[] => [
  [
    t("แปลงเสียงเป็นข้อความ (Speech-to-Text):", "Speech to text:"),
    t(
      "แปลงคำพูดของลูกค้าให้กลายเป็นตัวอักษรเพื่อนำไปประมวลผล",
      "the customer’s words are turned into text that can be processed.",
    ),
  ],
  [
    t("จับใจความสำคัญ (Intent Recognition):", "Intent recognition:"),
    t(
      "วิเคราะห์และทำความเข้าใจว่าความต้องการของลูกค้าคือการ “ติดตามสถานะพัสดุ”",
      "the system works out that the customer wants to track a parcel.",
    ),
  ],
  [
    t("ดึงข้อมูลที่เกี่ยวข้อง (Data Integration):", "Data integration:"),
    t(
      "สอบถามข้อมูลที่ขาดหายไป เช่น หมายเลขคำสั่งซื้อ แล้วนำไปค้นหาในระบบจัดส่งขององค์กร",
      "it asks for anything missing, such as the order number, and looks it up in your delivery system.",
    ),
  ],
  [
    t("โต้ตอบกลับลูกค้า (Response Generation):", "Response:"),
    t(
      "แจ้งสถานะล่าสุดของพัสดุให้ลูกค้าทราบในรูปแบบเสียงพูดหรือข้อความ",
      "it tells the customer the latest status of the parcel by voice or text.",
    ),
  ],
  [
    t("บันทึกและส่งต่อ (Summary & Hand-off):", "Summary and hand-off:"),
    t(
      "บันทึกสรุปใจความสำคัญของการสนทนา และโอนสายให้พนักงานจริงดูแลต่อทันทีหากพบว่าพัสดุสูญหายหรือลูกค้าเริ่มแสดงความไม่พอใจ",
      "it saves a summary of the conversation, and transfers the call to a person at once if the parcel is lost or the customer starts to sound unhappy.",
    ),
  ],
];

const differences = (t: Say): Item[] => [
  [
    t("วิธีการสื่อสาร:", "How customers communicate:"),
    t(
      "ระบบเดิมให้ลูกค้าเลือกกดหมายเลขตามเมนูที่กำหนดไว้เท่านั้น ส่วน AI Call Center เปิดโอกาสให้ลูกค้าพูดหรือพิมพ์เป็นประโยคสนทนาปกติได้",
      "the older system only lets them press numbers from a fixed menu. An AI call center lets them speak or type in normal sentences.",
    ),
  ],
  [
    t("ขอบเขตของคำตอบ:", "Range of answers:"),
    t(
      "ระบบเดิมจำกัดคำตอบอยู่แค่ตามผังเมนูที่วางไว้ ส่วน AI Call Center สามารถตอบคำถามได้กว้างขวางขึ้นตามฐานความรู้ (Knowledge Base) และระบบฐานข้อมูลที่เชื่อมต่อไว้",
      "the older system can answer only what is on its menu. An AI call center can answer more widely, using its knowledge base and the databases connected to it.",
    ),
  ],
  [
    t("การปรับปรุงเมื่อมีเรื่องใหม่:", "Adding something new:"),
    t(
      "ระบบเดิมจำเป็นต้องแก้ไขผังเมนูและบันทึกเสียงพากย์ใหม่ทั้งหมด ส่วน AI Call Center เพียงแค่เพิ่มข้อมูลใหม่เข้าไปในฐานความรู้ แล้วทำการทดสอบก็พร้อมใช้งานได้ทันที",
      "with the older system, you change the menu and record all the voice messages again. With an AI call center, you add the new information to the knowledge base, test it, and it is ready to use.",
    ),
  ],
  [
    t("ความเสี่ยงหลักที่ต้องระวัง:", "Main risk:"),
    t(
      "ความเสี่ยงของระบบเดิมคือลูกค้าหลงทางในเมนูที่ซับซ้อนแล้ววางสายทิ้ง ส่วนความเสี่ยงของ AI Call Center คือระบบอาจเข้าใจความหมายผิดพลาดหรือตอบข้อมูลเกินกว่าความเป็นจริง",
      "in the older system, customers get lost in a complicated menu and hang up. An AI call center may misunderstand what they mean, or say more than is true.",
    ),
  ],
];

const readiness = (t: Say) => [
  t(
    "มีลูกค้าติดต่อเข้ามามากจนทีมงานตอบไม่ทันในบางช่วงเวลา",
    "At certain times, so many customers contact you that the team cannot keep up",
  ),
  t(
    "คำถามเดิมๆ ที่พบบ่อย 10 เรื่องแรก คิดเป็นสัดส่วนใหญ่ของปริมาณการติดต่อทั้งหมด",
    "Your 10 most common questions make up a large share of all contacts",
  ),
  t(
    "มีการจัดทำคำตอบมาตรฐาน (FAQ / Script) ไว้เป็นลายลักษณ์อักษรชัดเจนแล้ว",
    "You already have clear standard answers in writing (FAQ or script)",
  ),
  t(
    "ข้อมูลลูกค้าหรือสถานะคำสั่งซื้อถูกจัดเก็บอยู่ในระบบดิจิทัลที่สามารถเชื่อมต่อได้",
    "Customer data or order status is kept in a digital system that can be connected",
  ),
  t(
    "มีพนักงานคอยรับช่วงต่อและแก้ไขปัญหาทันทีเมื่อระบบไม่สามารถตอบคำถามได้",
    "Staff are ready to take over and solve the problem at once when the system cannot answer",
  ),
  t(
    "มีผู้รับผิดชอบคอยตรวจสอบและปรับปรุงฐานข้อมูลคำตอบอย่างสม่ำเสมอทุกสัปดาห์",
    "Someone is responsible for checking and updating the answers every week",
  ),
];

const thaiLanguage = (t: Say): Item[] => [
  [
    t("การถอดเสียงคำเฉพาะ:", "Names and special words:"),
    t(
      "ชื่อบุคคล ชื่อถนน และชื่อสินค้าที่ผสมภาษาอังกฤษ มักเกิดความผิดพลาดในการถอดเสียง จึงควรตั้งค่าให้ระบบทวนข้อมูลยืนยันกับลูกค้าก่อนทำรายการเสมอ",
      "people’s names, street names and product names mixed with English are often transcribed wrongly. Set the system to repeat the details back to the customer before it does anything.",
    ),
  ],
  [
    t("รูปแบบการพูดของลูกค้า:", "The way customers talk:"),
    t(
      "ลูกค้ามักพูดอ้อมหรือแจ้งปัญหาหลายเรื่องรวมกันในประโยคเดียว จึงควรทดสอบระบบด้วยบทสนทนาจริง แทนการทดสอบตามบทสคริปต์ที่เขียนขึ้นอย่างเป็นทางการ",
      "they often speak indirectly or report several problems in one sentence. Test with real conversations, not a formal script.",
    ),
  ],
  [
    t("ภาษาถิ่นและเสียงรบกวน:", "Dialects and noise:"),
    t(
      "สำเนียงภาษาถิ่นและเสียงแทรกจากสภาพแวดล้อมมีผลอย่างมากต่อความแม่นยำ ควรทดสอบระบบกับกลุ่มลูกค้าจริงของธุรกิจ",
      "regional accents and background noise have a strong effect on accuracy. Test with your own real customers.",
    ),
  ],
  [
    t("ระดับความสุภาพ:", "Politeness:"),
    t(
      "ควรตรวจสอบน้ำเสียงและคำลงท้ายของคำตอบอยู่เสมอ เพราะแม้ข้อมูลจะถูกต้อง แต่หากคำพูดฟังดูห้วนเกินไปก็อาจทำให้ลูกค้าเกิดความไม่พอใจได้",
      "keep checking the tone of the answers and the polite words that end Thai sentences. Even a correct answer can upset a customer if it sounds too blunt.",
    ),
  ],
];

const steps = (t: Say): Item[] => [
  [
    t("เลือกงานนำร่อง 1 เรื่อง:", "Choose 1 pilot task:"),
    t(
      "เริ่มต้นจากเรื่องที่สามารถดึงข้อมูลจริงมาตอบได้อย่างชัดเจน เช่น การติดตามสถานะพัสดุ",
      "start with something the system can answer clearly from real data, such as parcel tracking.",
    ),
  ],
  [
    t("ทดสอบหาจุดอ่อนภายใน:", "Look for weak points internally:"),
    t(
      "ให้พนักงานในบริษัททดลองโทรเข้ามาใช้งานและพยายามตั้งคำถามเพื่อให้ระบบตอบผิด เพื่อค้นหาข้อบกพร่องก่อนเปิดใช้จริง",
      "ask your own staff to call in and try to make the system answer wrongly, so you find the faults before it goes live.",
    ),
  ],
  [
    t("เปิดใช้งานในวงจำกัด:", "Open it to a few:"),
    t(
      "เริ่มเปิดให้ระบบรับสายเพียงส่วนน้อย เช่น 1 ใน 10 ของสายทั้งหมด พร้อมแจ้งให้ลูกค้าทราบล่วงหน้าว่ากำลังสนทนากับระบบอัตโนมัติ",
      "let the system take a small share of calls, such as 1 in 10, and tell customers in advance that they are talking to an automated system.",
    ),
  ],
  [
    t("ติดตามผลอย่างใกล้ชิด:", "Follow it closely:"),
    t(
      "เข้าไปอ่านบันทึกบทสนทนาทุกวันในช่วง 2 สัปดาห์แรก เพื่อแก้ไขคำตอบที่คลาดเคลื่อนได้อย่างทันท่วงที",
      "read the conversation records every day for the first 2 weeks, so wrong answers are corrected in time.",
    ),
  ],
  [
    t("ขยายผลเมื่อพร้อม:", "Expand when ready:"),
    t(
      "ขยายการใช้งานไปยังหัวข้อถัดไปเมื่อพบว่าอัตราการแก้ปัญหาจบและความพึงพอใจของลูกค้าไม่ต่ำกว่ามาตรฐานเดิม",
      "move on to the next topic when the resolution rate and customer satisfaction are no lower than before.",
    ),
  ],
];

export default function WhatIsAiCallCenter({ lang }: { lang: Lang }) {
  const t = say(lang);
  const titles = headings(t);
  return (
    <Thai>
      <div className="prose">
        <h2 id="part-1">{titles[0]}</h2>
        <p>
          {t(
            "ในยุคดิจิทัลที่เทคโนโลยีการสื่อสารก้าวหน้าไปอย่างรวดเร็ว หลายคนเมื่อได้ยินคำว่า “AI Call Center” อาจยังคงนึกภาพถึงเสียงตอบรับอัตโนมัติแบบเดิมที่บังคับให้ลูกค้าต้องกดหมายเลขตามเมนูไปเรื่อยๆ แต่เทคโนโลยีรุ่นใหม่ได้พัฒนาไปไกลกว่านั้นมาก โดยลูกค้าสามารถพูดหรือพิมพ์สื่อสารเป็นประโยคธรรมดาได้ทันที ซึ่งระบบจะทำหน้าที่จับใจความ ค้นหาคำตอบ และดำเนินการรายการง่ายๆ ให้จนเสร็จสิ้น",
            "Communication technology is moving fast. When people hear “AI call center”, many still picture an old automated voice that makes customers press one number after another. Newer technology has gone much further. Customers can speak or type in ordinary sentences, and the system understands the point, finds the answer and completes simple requests for them.",
          )}
        </p>
        <p>
          {t(
            "ในบทความนี้ เราจะพาไปทำความเข้าใจเบื้องหลังการทำงานของ AI Call Center ด้วยภาษาที่เข้าใจง่ายโดยไม่จำเป็นต้องมีพื้นฐานทางเทคนิค พร้อมแบบตรวจสอบความพร้อมและขั้นตอนการเริ่มต้น เพื่อให้องค์กรของคุณสามารถตัดสินใจได้อย่างมั่นใจว่าควรนำระบบนี้มาใช้ในตอนนี้หรือควรเตรียมความพร้อมในด้านใดก่อน",
            "This article explains how an AI call center works in plain language, with no technical background needed. It also gives you a readiness check and the steps to begin, so you can decide with confidence whether to use one now or what to prepare first.",
          )}
        </p>
        <h2 id="part-2">{titles[1]}</h2>
        <p>
          {t(
            "ลองสมมติเหตุการณ์ว่าลูกค้าโทรเข้ามาและพูดว่า “ของที่สั่งเมื่อวันจันทร์ยังไม่ถึงเลย” ระบบ AI Call Center จะประมวลผลเบื้องหลังผ่าน 5 ขั้นตอนภายในเวลาอันสั้น ดังนี้",
            "Imagine a customer calls and says, “What I ordered on Monday still hasn’t arrived.” Within a short time, the AI call center goes through 5 stages:",
          )}
        </p>
        <ol>{lines(stages(t))}</ol>
        <p>
          {t(
            "ทั้งนี้ ขั้นตอนที่ 3 คือจุดชี้วัดสำคัญว่าระบบจะมีประโยชน์จริงหรือไม่ เพราะหาก AI ไม่สามารถเชื่อมต่อกับฐานข้อมูลคำสั่งซื้อได้ ระบบก็ทำได้เพียงบอกให้ลูกค้ารอสายพนักงานเช่นเดิม",
            "Stage 3 decides whether the system is really useful. If the AI cannot connect to your order database, all it can do is ask the customer to wait for a member of staff, just as before.",
          )}
        </p>
        <h2 id="part-3">{titles[2]}</h2>
        <p>
          {t(
            "เพื่อให้เห็นภาพการเปลี่ยนแปลงได้ชัดเจนยิ่งขึ้น สามารถเปรียบเทียบความแตกต่างระหว่างระบบกดหมายเลขแบบเดิม (IVR) และ AI Call Center ได้ใน 4 มิติหลัก ดังนี้",
            "To see the change more clearly, compare the older press-a-number system (IVR) with an AI call center in 4 main areas:",
          )}
        </p>
        <ol>{lines(differences(t))}</ol>
        <h2 id="part-4">{titles[3]}</h2>
        <p>
          {t(
            "องค์กรสามารถตรวจสอบความพร้อมเบื้องต้นได้จากคำถาม 6 ข้อต่อไปนี้ หากคุณสามารถตอบว่า “ใช่” ได้ตั้งแต่ 4 ข้อขึ้นไป ถือว่าธุรกิจพร้อมสำหรับการเริ่มทดลองใช้งานแล้ว",
            "Check your readiness with these 6 points. If you can say “yes” to 4 or more, your business is ready for a trial:",
          )}
        </p>
        <ul>{plainLines(readiness(t))}</ul>
        <p>
          {t(
            "หากองค์กรของคุณยังตอบได้ไม่ถึง 4 ข้อ แนะนำให้เริ่มต้นจากการรวบรวมคำถามที่พบบ่อยและจัดทำคำตอบมาตรฐานให้เป็นระบบก่อน เพราะงานส่วนนี้จะช่วยเพิ่มประสิทธิภาพการทำงานให้กับพนักงานได้ทันทีแม้จะยังไม่ได้นำ AI มาใช้งานก็ตาม",
            "If you have fewer than 4, start by collecting your common questions and organising standard answers. This helps your staff work better straight away, even before you use any AI.",
          )}
        </p>
        <h2 id="part-5">{titles[4]}</h2>
        <p>
          {t(
            "การนำ AI Call Center มาให้บริการลูกค้าในประเทศไทย มีรายละเอียดทางภาษาเฉพาะตัวที่องค์กรควรให้ความใส่ใจเป็นพิเศษ",
            "Serving customers in Thailand with an AI call center involves some points of language that need special care:",
          )}
        </p>
        <ul>{lines(thaiLanguage(t))}</ul>
        <h2 id="part-6">{titles[5]}</h2>
        <p>
          {t(
            "เพื่อให้การปรับใช้ AI Call Center เป็นไปอย่างราบรื่นและลดความเสี่ยงต่อภาพลักษณ์ขององค์กร สามารถดำเนินการตามขั้นตอนต่อไปนี้",
            "To introduce an AI call center smoothly and lower the risk to your company’s image, follow these steps:",
          )}
        </p>
        <ol>{lines(steps(t))}</ol>
        <h2 id="part-7">{titles[6]}</h2>
        <p>
          {t(
            "AI Call Center คือระบบอัตโนมัติที่สามารถเข้าใจประโยคของลูกค้า ค้นหาข้อมูล และดำเนินการรายการพื้นฐานแทนพนักงานได้ในเรื่องที่ไม่ซับซ้อน อย่างไรก็ตาม คุณค่าที่แท้จริงของระบบนี้ไม่ได้ขึ้นอยู่กับความฉลาดของตัว AI เพียงอย่างเดียว แต่ขึ้นอยู่กับคุณภาพของฐานข้อมูลที่เชื่อมต่อและคำตอบมาตรฐานที่องค์กรจัดเตรียมไว้",
            "An AI call center is an automated system that can understand what customers say, find information and handle basic requests in place of staff when the issue is simple. Its real value does not depend on how clever the AI is alone. It depends on the quality of the data it is connected to and the standard answers you prepare.",
          )}
        </p>
        <p>
          {t(
            "สำหรับธุรกิจที่มีคำถามซ้ำจำนวนมากและมีฐานข้อมูลที่ชัดเจนแล้ว สามารถเริ่มต้นทดลองใช้งานได้ทันทีจากเพียง 1 เรื่องหลัก ส่วนธุรกิจที่ข้อมูลยังกระจัดกระจาย ควรลงทุนเวลาในการจัดระเบียบข้อมูลให้พร้อมเสียก่อน แล้วจึงค่อยตัดสินใจเลือกระบบ เพื่อให้การลงทุนเกิดประโยชน์สูงสุดและเติบโตได้อย่างยั่งยืนในยุคดิจิทัลนี้",
            "If your business gets many repeated questions and has clear data, you can start a trial now with just 1 main topic. If your data is still scattered, spend time organising it first and choose a system afterwards. That way, the investment gives you the greatest benefit and supports lasting growth.",
          )}
        </p>
      </div>
    </Thai>
  );
}
