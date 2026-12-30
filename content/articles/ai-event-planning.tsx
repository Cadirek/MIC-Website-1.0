import { say, type Lang, type Say } from "@/lib/lang";
import { Thai } from "@/lib/thai";
import { lines, sources, type Item, type Source } from "./labelled";

/* Section titles for the contents list. Heading number n has id="part-n". */
export const headings = (t: Say) => [
  t("บทนำ", "Introduction"),
  t("ให้ AI ช่วยหาสิ่งที่บรีฟยังไม่ได้บอก", "Let AI find what the brief does not say"),
  t("5 ส่วนประกอบของการเขียนคำสั่ง (Prompt) เพื่อให้ได้แผนที่ใช้งานได้จริง", "5 parts of a prompt that gives you a usable plan"),
  t("ตัวอย่างสมมติ: แผนงานย้อนหลังจากวันงาน (Reverse Timeline)", "Made-up example: planning back from the event day"),
  t("ตรวจข้อเท็จจริงทุกครั้งก่อนส่งออก (Fact-Checking)", "Check the facts every time before you send"),
  t("การเปลี่ยนแผนหลักให้ทีมหน้างานหยิบไปใช้ได้จริง", "Turning the main plan into something the on-site team can use"),
  t("บทสรุป", "Conclusion"),
];

const questions = (t: Say): Item[] => [
  [
    t("เป้าหมายและตัวชี้วัด:", "Goals and measures:"),
    t(
      "เป้าหมายหลักของงานคืออะไร และตัวเลขใดที่ลูกค้าจะใช้ตัดสินว่างานนี้ประสบความสำเร็จ",
      "what is the main goal, and which figures will the client use to decide whether the event was a success?",
    ),
  ],
  [
    t("ข้อมูลผู้เข้าร่วมงาน:", "The guests:"),
    t(
      "กลุ่มผู้ร่วมงานคือใคร จำนวนประมาณเท่าไร และมีแขกคนสำคัญที่ต้องดูแลเป็นพิเศษหรือไม่",
      "who is coming, roughly how many, and are there important guests who need special care?",
    ),
  ],
  [
    t("ขอบเขตงบประมาณ:", "The budget:"),
    t(
      "งบประมาณที่แจ้งมารวมภาษีหรือยัง และมีรายการใดที่ลูกค้าจะจัดหามาเองบ้าง",
      "does the figure include tax, and what will the client supply?",
    ),
  ],
  [
    t("ผู้มีอำนาจตัดสินใจ:", "The decision-makers:"),
    t(
      "ใครคือผู้มีอำนาจอนุมัติแบบ งบประมาณ และการเปลี่ยนแปลงต่างๆ ที่อาจเกิดขึ้นหน้างาน",
      "who can approve the design, the budget and any changes on site?",
    ),
  ],
  [
    t("ข้อจำกัดและข้อห้าม:", "Limits and restrictions:"),
    t(
      "ข้อห้ามสำคัญของแบรนด์ กฎระเบียบของสถานที่จัดงาน และหน่วยงานที่ต้องดำเนินการขออนุญาต",
      "what does the brand not allow, what are the venue’s rules, and which authorities must give permission?",
    ),
  ],
];

const promptParts = (t: Say): Item[] => [
  [
    t("บริบท (Context):", "Context:"),
    t(
      "ระบุประเภทของงาน กลุ่มผู้ร่วมงาน จำนวนคน วันที่ และสถานที่จัดงาน",
      "give the type of event, the guests, the headcount, the date and the venue.",
    ),
  ],
  [
    t("ข้อจำกัด (Constraints):", "Constraints:"),
    t(
      "ระบุงบประมาณ เวลาที่สามารถเข้าติดตั้งได้ ข้อจำกัดเรื่องเสียง ไฟฟ้า และกฎระเบียบของสถานที่",
      "give the budget, set-up times, limits on sound and power, and the venue’s rules.",
    ),
  ],
  [
    t("สิ่งที่ต้องการ (Output):", "Output:"),
    t(
      "ระบุรูปแบบงานที่ต้องการให้ชัด เช่น ตารางงานย้อนหลังจากวันงาน พร้อมระบุผู้รับผิดชอบและวันครบกำหนด",
      "say exactly what you want, such as a schedule worked back from the event day, with the person responsible and due date for each task.",
    ),
  ],
  [
    t("ตัวอย่างอ้างอิง (Example):", "Example:"),
    t(
      "แนบโครงสร้างแผนงานจากโครงการก่อนหน้าที่ทีมงานพึงพอใจ โดยลบชื่อลูกค้าและตัวเลขราคาออกก่อน",
      "attach the outline of an earlier plan your team was happy with, after removing the client’s name and all prices.",
    ),
  ],
  [
    t("ข้อกำกับ (Guardrails):", "Guardrails:"),
    t(
      "สั่งให้ AI ระบุอย่างชัดเจนว่าข้อใดเป็นเพียงการคาดเดา และห้ามแต่งชื่อผู้ขายหรือตัวเลขราคาขึ้นมาเองโดยเด็ดขาด",
      "tell AI to mark clearly what is only a guess, and never to make up supplier names or prices.",
    ),
  ],
];

const milestones = (t: Say): Item[] => [
  [
    t("ก่อนวันงาน 8 สัปดาห์:", "8 weeks before:"),
    t(
      "ยืนยันเป้าหมาย งบประมาณ วันที่ และสถานที่จัดงาน (ผู้อนุมัติ: ลูกค้าและผู้จัดการโครงการ)",
      "confirm the goals, budget, date and venue (approved by: the client and the project manager)",
    ),
  ],
  [
    t("ก่อนวันงาน 6 สัปดาห์:", "6 weeks before:"),
    t(
      "สรุปคอนเซปต์ แบบเวที และคัดเลือกผู้ขายหลัก (ผู้อนุมัติ: ลูกค้า)",
      "settle the concept and stage design, and choose the main suppliers (approved by: the client)",
    ),
  ],
  [
    t("ก่อนวันงาน 4 สัปดาห์:", "4 weeks before:"),
    t(
      "เปิดระบบลงทะเบียน และส่งแบบผลิตให้ทางสถานที่ตรวจสอบ (ผู้อนุมัติ: ผู้จัดการโครงการ)",
      "open registration and send the production drawings to the venue for checking (approved by: the project manager)",
    ),
  ],
  [
    t("ก่อนวันงาน 2 สัปดาห์:", "2 weeks before:"),
    t(
      "ยืนยันทีมงาน กำหนดการทั้งหมด และแผนสำรองฉุกเฉิน (ผู้อนุมัติ: ผู้จัดการหน้างาน)",
      "confirm the crew, the full schedule and the emergency back-up plan (approved by: the on-site manager)",
    ),
  ],
  [
    t("ก่อนวันงาน 3 วัน:", "3 days before:"),
    t(
      "ประชุมทีมงานทั้งหมดเพื่อยืนยันรายการของเข้าพื้นที่และจำนวนแขกจริง (ผู้อนุมัติ: ผู้จัดการหน้างาน)",
      "meet with the whole team to confirm what is arriving on site and the final number of guests (approved by: the on-site manager)",
    ),
  ],
];

const references = (t: Say): Source[] => [
  [
    t(
      "CNN เผยแพร่ผ่าน RNZ, AI on Australian travel company website sends tourists to nonexistent hot springs",
      "CNN via RNZ, AI on Australian travel company website sends tourists to nonexistent hot springs",
    ),
    "https://www.rnz.co.nz/news/world/585370/ai-on-australian-travel-company-website-sends-tourists-to-nonexistent-hot-springs",
    t("(2569)", "(2026)"),
  ],
];

export default function AiEventPlanning({ lang }: { lang: Lang }) {
  const t = say(lang);
  const titles = headings(t);
  return (
    <Thai>
      <div className="prose">
        <h2 id="part-1">{titles[0]}</h2>
        <p>
          {t(
            "ในงานอีเวนต์ บรีฟจากลูกค้ามักเริ่มต้นด้วยข้อความสั้นๆ เช่น “อยากได้งานเปิดตัวสินค้าที่คนพูดถึง งบไม่เกินเท่านี้ จัดเดือนหน้า” ทำให้ทีมงานต้องใช้เวลาไม่น้อยในการแปลงประโยคกว้างๆ เหล่านี้ให้กลายเป็นแผนงาน กำหนดการ รายการอุปกรณ์ และผู้รับผิดชอบที่ชัดเจน ซึ่งหากต้องทำแข่งกับเวลา ก็อาจเกิดข้อผิดพลาดหรือตกหล่นในรายละเอียดสำคัญได้ง่าย",
            "In event work, a client’s brief often begins with a short message such as “We want a product launch people will talk about, the budget is no more than this, and it’s next month.” The team then spends a good deal of time turning broad sentences like these into a clear plan, schedule, equipment list and set of responsibilities. When it is a race against time, mistakes happen and important details are easily missed.",
          )}
        </p>
        <p>
          {t(
            "เทคโนโลยีปัญญาประดิษฐ์ (AI) สามารถเข้ามาช่วยร่างแผนงานฉบับแรกได้อย่างรวดเร็ว แต่คุณภาพของแผนยังคงขึ้นอยู่กับความครบถ้วนของข้อมูลที่ป้อนเข้าไปและการตรวจสอบอย่างรอบคอบจากคนในทีม ในบทความนี้ เราจะพาไปดูแนวทางการใช้ AI อย่างเป็นระบบ ตั้งแต่ขั้นตอนรับบรีฟจากลูกค้าจนออกมาเป็นแผนปฏิบัติการที่ทีมหน้างานสามารถหยิบไปใช้ได้จริง",
            "Artificial intelligence (AI) can draft a first plan quickly, but the quality still depends on how complete your information is and how carefully your team checks the result. This article shows an orderly way to use AI, from receiving the client’s brief to a working plan the on-site team can really use.",
          )}
        </p>
        <h2 id="part-2">{titles[1]}</h2>
        <p>
          {t(
            "ประโยชน์แรกของการนำ AI มาใช้วางแผนงานอีเวนต์ ไม่ใช่การปล่อยให้ระบบคิดแผนงานทั้งหมดแทนเรา แต่คือการให้ AI ช่วย “ตั้งคำถาม” ลองป้อนบรีฟที่ได้มาแล้วสั่งให้ระบบช่วยเขียนคำถามสำคัญที่ทีมงานจำเป็นต้องได้คำตอบก่อนเริ่มลงมือทำ จากนั้นคัดเลือกเฉพาะข้อที่จำเป็นไปสอบถามลูกค้าเพิ่มเติม โดยหัวข้อสำคัญที่ควรได้คำตอบให้ครบถ้วน ได้แก่:",
            "The first benefit of AI in event planning is not that it does all the thinking for you. It is that AI can help you “ask questions”. Enter the brief and tell the system to write the key questions your team must have answered before work starts, then choose the ones you really need to ask the client. The main points to settle are:",
          )}
        </p>
        <ul>{lines(questions(t))}</ul>
        <h2 id="part-3">{titles[2]}</h2>
        <p>
          {t(
            "การสั่งงาน AI ด้วยคำสั่งกว้างๆ อย่าง “ช่วยวางแผนงานเปิดตัวสินค้า” จะได้ผลลัพธ์เป็นแผนงานกลางๆ ที่นำไปใช้จริงได้ยาก คำสั่งที่ดีและมีประสิทธิภาพควรประกอบไปด้วย 5 ส่วนสำคัญ ดังนี้:",
            "A broad instruction such as “Help me plan a product launch” gives you a general plan that is hard to use. A good, effective prompt should have 5 parts:",
          )}
        </p>
        <ol>{lines(promptParts(t))}</ol>
        <h2 id="part-4">{titles[3]}</h2>
        <p>
          {t(
            "สำหรับงานเปิดตัวสินค้า 1 วัน ที่มีแขกเข้าร่วม 300 คน และมีระยะเวลาเตรียมตัว 8 สัปดาห์ เมื่อนำแผนฉบับแรกที่ได้จาก AI มาให้ทีมงานตรวจสอบและปรับแก้แล้ว จุดตัดสินใจสำคัญ (Key Milestones) ที่ต้องควบคุมให้ได้ มีดังนี้:",
            "Take a one-day product launch with 300 guests and 8 weeks to prepare. After the team has checked and corrected AI’s first draft, these are the key milestones to keep under control:",
          )}
        </p>
        <ul>{lines(milestones(t))}</ul>
        <p>
          {t(
            "ตารางลักษณะนี้ไม่ใช่แผนงานทั้งหมด แต่เป็นจุดสำคัญที่หากผิดพลาดแล้วจะส่งผลกระทบต่อส่วนอื่นทันที ส่วนรายละเอียดปลีกย่อยในแต่ละขั้นตอน สามารถให้แต่ละฝ่ายนำไปเติมเต็มต่อยอดจากประสบการณ์จริงได้",
            "A schedule like this is not the whole plan. It shows the points where a mistake would affect everything else at once. Each department can fill in the smaller details of every step from its own experience.",
          )}
        </p>
        <h2 id="part-5">{titles[4]}</h2>
        <p>
          {t(
            "ข้อควรระวังสำคัญคือ AI สามารถเขียนข้อมูลที่ไม่มีอยู่จริงออกมาได้อย่างน่าเชื่อถือ ดังเช่นกรณีข่าวในเดือนมกราคม 2569 ที่เว็บไซต์บริษัททัวร์แห่งหนึ่งในประเทศออสเตรเลียเผยแพร่บทความที่เขียนโดย AI และแนะนำบ่อน้ำพุร้อนที่ไม่มีอยู่จริงในรัฐแทสเมเนีย ส่งผลให้มีนักท่องเที่ยวเดินทางไปตามหาจริง โดยเจ้าของโรงแรมในพื้นที่เปิดเผยว่าต้องรับสายสอบถามเรื่องนี้ราววันละ 5 สาย ซึ่งทางบริษัททัวร์ได้ชี้แจงว่าจ้างบุคคลภายนอกผลิตเนื้อหา และบทความถูกเผยแพร่โดยยังไม่ได้ผ่านการตรวจสอบตามปกติ",
            "The main thing to watch is that AI can write convincingly about things that do not exist. In January 2026 the news reported that an Australian tour company’s website had published an article written by AI recommending hot springs in Tasmania that were not real. Tourists travelled there to look for them, and the owner of a local hotel said they were taking around 5 calls a day about it. The company explained that outside contractors produced its content and that the article had gone out without the usual checks.",
          )}
        </p>
        <p>
          {t(
            "งานอีเวนต์เองก็มีความเสี่ยงในลักษณะเดียวกัน ข้อมูลสำคัญที่ทีมงานจำเป็นต้องตรวจสอบกับแหล่งต้นทางเสมอ ได้แก่ ชื่อและความจุของสถานที่ เวลาเข้า-ออกพื้นที่ เบอร์โทรศัพท์ติดต่อ ชื่อวิทยากร ใบอนุญาตต่างๆ และตัวเลขราคา นอกจากนี้ หากมีการว่าจ้างผู้รับเหมาหรือฟรีแลนซ์ภายนอกมาช่วยจัดทำเนื้อหาหรือแผนงาน ควรระบุไว้ในสัญญาให้ชัดเจนว่าใครเป็นผู้รับผิดชอบในการตรวจสอบและรับผิดชอบหากข้อมูลเกิดความผิดพลาด",
            "Events carry the same risk. Always check these with the original source: venue names and capacity, access times, contact numbers, speakers’ names, permits and prices. If you hire outside contractors or freelancers to help with content or plans, the contract should also state clearly who checks the information and who is responsible if it is wrong.",
          )}
        </p>
        <h2 id="part-6">{titles[5]}</h2>
        <p>
          {t(
            "เมื่อแผนงานหลักได้รับการอนุมัติเรียบร้อยแล้ว AI สามารถช่วยแตกไฟล์เอกสารออกมาเป็นฉบับย่อยให้เหมาะสมกับแต่ละทีมได้เป็นอย่างดี เช่น กำหนดการรายนาทีสำหรับทีมคุมเวที รายการตรวจสอบ (Checklist) สำหรับฝ่ายต้อนรับ และข้อความสรุปสั้นๆ สำหรับส่งในกลุ่มแชตของทีมงาน",
            "Once the main plan is approved, AI is very good at breaking it into smaller documents that suit each team, such as a minute-by-minute schedule for the stage crew, a checklist for the reception team and a short summary for the team’s group chat.",
          )}
        </p>
        <p>
          {t(
            <>
              ข้อสำคัญคือเอกสารฉบับย่อยทุกชิ้นต้องดึงข้อมูลมาจาก “ไฟล์หลักไฟล์เดียวกัน” พร้อมทั้งระบุ <strong>เลขรุ่น (Version)</strong> และ{" "}
              <strong>เวลาที่แก้ไขล่าสุด</strong> ไว้อย่างชัดเจน เพื่อป้องกันไม่ให้ทีมงานแต่ละฝ่ายถือเอกสารคนละฉบับในวันงานจริง
            </>,
            <>
              Every smaller document must take its information from “the same main file” and clearly show its{" "}
              <strong>version number</strong> and <strong>the time it was last edited</strong>, so that no team is
              holding a different copy on the day.
            </>,
          )}
        </p>
        <h2 id="part-7">{titles[6]}</h2>
        <p>
          {t(
            "เทคโนโลยี AI ช่วยให้กระบวนการวางแผนงานอีเวนต์เริ่มต้นได้รวดเร็วยิ่งขึ้น ตั้งแต่การช่วยตั้งคำถาม การร่างแผนงานฉบับแรก ไปจนถึงการแตกเอกสารสำหรับแต่ละฝ่าย แต่แผนงานที่จะสามารถนำไปปฏิบัติได้จริงยังคงต้องอาศัยการตรวจสอบ ปรับแก้ และความรับผิดชอบจากทีมงานที่มีประสบการณ์หน้างาน",
            "AI gets event planning started faster, from asking the right questions and drafting the first plan to preparing documents for each department. A plan that works in practice still needs a team with on-site experience to check it, correct it and take responsibility for it.",
          )}
        </p>
        <p>
          {t(
            "ก่อนที่จะส่งแผนงานฉบับสมบูรณ์ให้ลูกค้า ทีมงานควรถามตัวเองให้ครบ 3 ข้อ ได้แก่ ข้อมูลทุกจุดมีแหล่งที่มาชัดเจนหรือไม่ ใครคือผู้รับผิดชอบหลักในแต่ละงาน และหากมีขั้นตอนใดเกิดความล่าช้าจะมีแผนรับมืออย่างไรต่อไป เพื่อให้การจัดงานเป็นไปอย่างราบรื่นและน่าเชื่อถือ",
            "Before you send the finished plan to the client, ask 3 questions: does every piece of information have a clear source, who is mainly responsible for each task, and what will you do if a step runs late? The answers help the event run smoothly and earn trust.",
          )}
        </p>
        <div className="src">
          {t("อ้างอิง", "References")}
          <ul>{sources(references(t))}</ul>
        </div>
      </div>
    </Thai>
  );
}
