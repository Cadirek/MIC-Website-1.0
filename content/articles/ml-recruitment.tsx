import { say, type Lang, type Say } from "@/lib/lang";
import { Thai } from "@/lib/thai";
import { lines, plainLines, type Item } from "./labelled";

/* Section titles for the contents list. Heading number n has id="part-n". */
export const headings = (t: Say) => [
  t("บทนำ", "Introduction"),
  t(
    "ความแตกต่างระหว่าง “ระบบตามกฎ” กับ “ระบบที่เรียนรู้จากข้อมูล” (Machine Learning)",
    "Rule-based systems and systems that learn from data (machine learning)",
  ),
  t("กรณีศึกษา: ข้อมูลในอดีตสอนอะไรให้กับระบบ?", "Case studies: what does past data teach a system?"),
  t(
    "3 วิธีตรวจสอบระบบ Machine Learning ด้วยตนเองก่อนเชื่อผลลัพธ์",
    "3 ways to check a machine learning system yourself before you trust it",
  ),
  t("คำถามสำคัญที่ควรถามผู้ขายระบบก่อนตัดสินใจ", "Questions to ask the vendor before you decide"),
  t("บทสรุป", "Conclusion"),
];

const systems = (t: Say): Item[] => [
  [
    t("ระบบตามกฎ (Rule-Based System):", "Rule-based system:"),
    t(
      "ทำงานตามเงื่อนไขที่มนุษย์เขียนกำหนดไว้ เช่น ผู้สมัครต้องมีใบขับขี่จึงจะผ่านเกณฑ์ จุดแข็งคืออธิบายเหตุผลได้ง่ายและให้ผลลัพธ์เหมือนเดิมทุกครั้ง แต่มีจุดอ่อนคือไม่ยืดหยุ่นเมื่อพบกรณีใหม่ๆ ที่อยู่นอกเหนือเงื่อนไข",
      "follows conditions written by people, for example, an applicant must have a driving licence to pass. Its strengths are that the reasons are easy to explain and the result is the same every time. Its weakness is that it is not flexible when a new case falls outside the conditions.",
    ),
  ],
  [
    t("ระบบเรียนรู้จากข้อมูล (Machine Learning):", "Machine learning:"),
    t(
      "ทำงานโดยการค้นหารูปแบบจากข้อมูลจำนวนมากในอดีต เช่น ให้คะแนนสูงกับผู้สมัครที่มีประวัติคล้ายคลึงกับพนักงานปัจจุบันที่ทำงานได้ดี จุดแข็งคือสามารถค้นพบความเชื่อมโยงที่มนุษย์อาจมองไม่เห็น แต่มีจุดอ่อนคือระบบมักทำตามอดีต รวมถึงอาจทำซ้ำอคติที่เคยเกิดขึ้นในอดีตด้วย",
      "looks for patterns in a large amount of past data, for example, by giving high scores to applicants whose background is similar to current employees who perform well. Its strength is that it can find connections people may not see. Its weakness is that it tends to follow the past, and may repeat past bias too.",
    ),
  ],
];

const cases = (t: Say): Item[] => [
  [
    t("กรณีศึกษา Amazon:", "Amazon:"),
    t(
      "บริษัทเคยพัฒนาเครื่องมือให้คะแนนเรซูเม่โดยเรียนรู้จากใบสมัครย้อนหลัง 10 ปี สำนักข่าว Reuters รายงานในปี 2561 ว่าเนื่องจากใบสมัครส่วนใหญ่ในอดีตมาจากผู้ชาย ระบบจึงเรียนรู้และทำการลดคะแนนเรซูเม่ที่มีคำว่า “women’s” แม้ทีมงานจะพยายามแก้ไขคำที่พบแล้ว แต่ก็ยังไม่มั่นใจว่าระบบจะไม่หาวิธีเลือกปฏิบัติในรูปแบบอื่น จึงตัดสินใจยกเลิกโครงการดังกล่าวไป",
      "the company once developed a tool that scored résumés by learning from 10 years of applications. Reuters reported in 2018 that because most past applications came from men, the system learned to lower the score of résumés containing the word “women’s”. The team tried to correct the words they found, but could not be sure the system would not discriminate in some other way, and the project was dropped.",
    ),
  ],
  [
    t("กรณีศึกษา HireVue:", "HireVue:"),
    t(
      "ผู้ให้บริการแพลตฟอร์มสัมภาษณ์งานผ่านวิดีโอ ได้ประกาศในปี 2564 ว่าขอยุติการใช้เทคโนโลยีวิเคราะห์ใบหน้าในการประเมินผู้สมัคร โดยผู้บริหารให้เหตุผลว่าประโยชน์ที่ได้รับไม่คุ้มค่ากับความกังวลด้านความเป็นธรรมที่เกิดขึ้น",
      "the video interview platform announced in 2021 that it would stop using facial analysis to assess applicants. Its management explained that the benefit was not worth the concerns about fairness.",
    ),
  ],
];

const groups = (t: Say) => [
  {
    group: t("กลุ่มอายุไม่เกิน 35 ปี", "Aged 35 or under"),
    applied: t("200 คน", "200 people"),
    passed: t("80 คน (อัตราผ่าน 40%)", "80 people (pass rate 40%)"),
  },
  {
    group: t("กลุ่มอายุเกิน 35 ปี", "Aged over 35"),
    applied: t("100 คน", "100 people"),
    passed: t("25 คน (อัตราผ่าน 25%)", "25 people (pass rate 25%)"),
  },
];

const questions = (t: Say) => [
  t(
    "โมเดล AI เรียนรู้จากข้อมูลของใคร และมีชุดข้อมูลจากประเทศไทยรวมอยู่ด้วยหรือไม่",
    "Whose data did the AI model learn from, and does it include data from Thailand?",
  ),
  t(
    "ระบบสามารถอธิบายเหตุผลได้หรือไม่ว่าเหตุใดผู้สมัครคนหนึ่งจึงได้รับคะแนนเท่านี้",
    "Can the system explain why a particular applicant got this score?",
  ),
  t(
    "เคยมีการทดสอบความเป็นธรรมของระบบกับกลุ่มผู้สมัครใดบ้าง และสามารถขอดูผลการทดสอบได้หรือไม่",
    "Which groups of applicants has the system been tested on for fairness, and can we see the results?",
  ),
  t(
    "ข้อมูลผู้สมัครขององค์กรจะถูกนำไปใช้ในการฝึกฝนโมเดลให้แก่ลูกค้ารายอื่นหรือไม่",
    "Will our applicants’ data be used to train models for other clients?",
  ),
  t(
    "องค์กรสามารถเลือกปิดฟังก์ชันการให้คะแนน แล้วใช้งานเฉพาะเครื่องมือส่วนอื่นได้หรือไม่",
    "Can we turn off scoring and use only the other tools?",
  ),
];

export default function MlRecruitment({ lang }: { lang: Lang }) {
  const t = say(lang);
  const titles = headings(t);
  const applied = t("สมัคร", "Applied");
  const passed = t("ผ่าน", "Passed");
  return (
    <Thai>
      <div className="prose">
        <h2 id="part-1">{titles[0]}</h2>
        <p>
          {t(
            "ในยุคดิจิทัลที่เทคโนโลยีเข้ามามีบทบาทในฝ่ายทรัพยากรบุคคล (HR) ระบบสรรหาบุคลากรจำนวนมากมักแสดง “คะแนนความเหมาะสม” ของผู้สมัครออกมาเป็นตัวเลขที่ดูแม่นยำ เช่น 87% แม้ตัวเลขเหล่านี้จะช่วยสร้างความมั่นใจได้ในเบื้องต้น แต่คำถามสำคัญที่ผู้บริหารและฝ่ายบุคคลควรตั้งคำถามก่อนตัดสินใจคือ “87% นี้คิดมาจากอะไร และระบบเรียนรู้เกณฑ์การให้คะแนนมาจากใคร”",
            "Technology now plays a part in human resources (HR), and many recruitment systems show each applicant’s “match score” as a precise-looking number, such as 87%. It may give some confidence at first. But before deciding, managers and HR should ask: “Where does this 87% come from, and who did the system learn its scoring from?”",
          )}
        </p>
        <p>
          {t(
            "ในบทความนี้ เราจะพาไปทำความเข้าใจหลักการทำงานพื้นฐานของเทคโนโลยี Machine Learning เท่าที่จำเป็นต่อการบริหารจัดการ พร้อมแนะนำ 3 วิธีการตรวจสอบที่องค์กรสามารถลงมือทำได้ด้วยตนเอง โดยไม่จำเป็นต้องมีพื้นฐานด้านวิทยาศาสตร์ข้อมูล (Data Science)",
            "This article explains the basics of machine learning, as far as a manager needs them, and suggests 3 checks you can do yourself with no background in data science.",
          )}
        </p>
        <h2 id="part-2">{titles[1]}</h2>
        <p>
          {t(
            "เพื่อให้เลือกใช้เครื่องมือได้อย่างเหมาะสม องค์กรควรเข้าใจความแตกต่างของระบบคัดกรองทั้ง 2 รูปแบบดังนี้",
            "To choose the right tool, understand how the 2 types of screening system differ:",
          )}
        </p>
        <ol>{lines(systems(t))}</ol>
        <p>
          {t(
            "สำหรับคุณสมบัติที่มีความชัดเจนตายตัว การใช้ระบบตามกฎมักเพียงพอและตรวจสอบได้ง่ายกว่า ส่วน Machine Learning จะเหมาะกับองค์กรที่มีฐานข้อมูลขนาดใหญ่ และมีผลลัพธ์การทำงานจริงให้เปรียบเทียบ เช่น ผลการประเมินหลังผ่านช่วงทดลองงาน",
            "For clear, fixed requirements, a rule-based system is usually enough and easier to check. Machine learning suits companies with a large amount of data and real work results to compare with, such as reviews after the probation period.",
          )}
        </p>
        <h2 id="part-3">{titles[2]}</h2>
        <p>
          {t(
            "บทเรียนจากองค์กรระดับโลกชี้ให้เห็นอย่างชัดเจนว่า ข้อมูลในอดีตสามารถส่งผลกระทบต่อความเป็นธรรมของระบบได้อย่างไร",
            "Lessons from global companies show clearly how past data can affect the fairness of a system:",
          )}
        </p>
        <ul>{lines(cases(t))}</ul>
        <p>
          {t(
            "บทเรียนสำคัญจากทั้งสองกรณีคือ การลบช่องระบุเพศออกจากระบบยังไม่เพียงพอ เพราะข้อมูลอื่นๆ ในใบสมัคร เช่น ชื่อสถานศึกษา กิจกรรม หรือช่วงเวลาที่หยุดงาน อาจบ่งบอกถึงข้อมูลเดียวกันได้ทางอ้อม",
            "The main lesson from both cases is that removing the gender field is not enough. Other details in an application, such as the name of a school, activities or a break from work, may reveal the same information indirectly.",
          )}
        </p>
        <h2 id="part-4">{titles[3]}</h2>
        <h3>
          {t(
            "วิธีที่ 1: เปิดดูรายชื่อคนที่ระบบคัดออก (False Negative Check)",
            "Check 1: Look at the people the system rejected (false negatives)",
          )}
        </h3>
        <p>
          {t(
            "ทีมงานสรรหามักเปิดดูเฉพาะรายชื่อผู้สมัครที่ระบบแนะนำเข้ามา จนไม่มีใครมองเห็นคนเก่งที่อาจถูกคัดตกหล่นไป ดังนั้น ทุกๆ เดือนควรสุ่มใบสมัครที่ถูกระบบคัดออกมาจำนวน 30 ใบ แล้วให้คนอ่านประเมินโดยไม่บอกผลคะแนนจากระบบ หากพบผู้สมัครที่ควรได้รับการเรียกสัมภาษณ์หลายราย แสดงว่าเกณฑ์หรือโมเดลของระบบกำลังมีปัญหา",
            "Recruitment teams often look only at the applicants the system recommends, so nobody sees the good people who may have been missed. Every month, take a random sample of 30 rejected applications and have someone assess them without being told the system’s scores. If several should have been called for an interview, there is a problem with the criteria or the model.",
          )}
        </p>
        <h3>
          {t(
            "วิธีที่ 2: เปรียบเทียบอัตราการผ่านเกณฑ์ระหว่างกลุ่ม (Adverse Impact Check)",
            "Check 2: Compare pass rates between groups (adverse impact)",
          )}
        </h3>
        <p>
          {t(
            "ในสหรัฐอเมริกามีวิธีคัดกรองเบื้องต้นที่เรียกว่า “กฎสี่ในห้า” (Four-fifths Rule) ซึ่งระบุว่าหากอัตราการผ่านเกณฑ์ของกลุ่มผู้สมัครใดต่ำกว่า 80% ของกลุ่มที่มีอัตราผ่านสูงสุด ควรดำเนินการตรวจสอบหาสาเหตุทันที ตัวอย่างสมมติเช่น",
            "The United States has a first check called the “four-fifths rule”. If the pass rate of any group is below 80% of the rate of the group with the highest pass rate, look for the cause straight away. A made-up example:",
          )}
        </p>
        <table className="tb">
          <thead>
            <tr>
              <th scope="col">{t("กลุ่มผู้สมัคร", "Group")}</th>
              <th scope="col">{applied}</th>
              <th scope="col">{passed}</th>
            </tr>
          </thead>
          <tbody>
            {groups(t).map((row) => (
              <tr key={row.group}>
                <th scope="row">{row.group}</th>
                <td data-l={applied}>{row.applied}</td>
                <td data-l={passed}>{row.passed}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p>
          {t(
            "เมื่อนำอัตราผ่านของกลุ่มที่สอง (25%) หารด้วยกลุ่มแรก (40%) จะได้ผลลัพธ์ประมาณ 63% ซึ่งต่ำกว่าเกณฑ์ 80% จึงควรตรวจสอบว่ามีเกณฑ์ใดที่กีดกันโดยไม่เกี่ยวข้องกับเนื้องานหรือไม่ แม้กฎต้นฉบับจะใช้กับเรื่องเชื้อชาติ เพศ และกลุ่มชาติพันธุ์ แต่องค์กรสามารถนำวิธีคิดนี้มาปรับใช้ตรวจสอบกลุ่มผู้สมัครอื่นๆ ได้ โดยถือเป็นเพียงสัญญาณเตือนเบื้องต้น โดยเฉพาะในกรณีที่มีจำนวนผู้สมัครน้อย",
            "Divide the second group’s pass rate (25%) by the first group’s (40%) and you get about 63%, which is below 80%. So check whether any criterion shuts people out without being related to the job. The original rule covers race, sex and ethnic group, but you can apply the same thinking to other groups of applicants. Treat it only as an early warning, especially when there are few applicants.",
          )}
        </p>
        <h3>
          {t(
            "วิธีที่ 3: เปรียบเทียบคะแนนคัดเลือกกับผลงานจริง (Outcome Validation)",
            "Check 3: Compare selection scores with real performance (outcome validation)",
          )}
        </h3>
        <p>
          {t(
            "หลังจากรับพนักงานเข้าทำงานไปแล้วเป็นเวลา 6 เดือน ให้นำคะแนนที่ได้ตอนคัดเลือกมาเปรียบเทียบกับผลการปฏิบัติงานจริงและอัตราการอยู่ต่อของพนักงาน หากพบว่ากลุ่มพนักงานที่ได้คะแนนสูงจากระบบไม่ได้ทำงานดีไปกว่ากลุ่มที่ได้คะแนนปานกลาง คะแนนดังกล่าวก็ไม่ควรถูกนำมาให้น้ำหนักในการตัดสินใจอีกต่อไป",
            "Once people have worked for you for 6 months, compare their selection scores with their real performance and with how many have stayed. If those with high scores do not perform better than those with average scores, the score should no longer carry weight in your decisions.",
          )}
        </p>
        <h2 id="part-5">{titles[4]}</h2>
        <p>
          {t(
            "เพื่อให้มั่นใจว่าระบบมีความโปร่งใสและน่าเชื่อถือ องค์กรควรสอบถามผู้ให้บริการใน 5 ประเด็นต่อไปนี้",
            "To be sure the system is open and reliable, ask the provider these 5 questions:",
          )}
        </p>
        <ul>{plainLines(questions(t))}</ul>
        <h2 id="part-6">{titles[5]}</h2>
        <p>
          {t(
            "เทคโนโลยี Machine Learning ช่วยให้องค์กรสามารถมองเห็นรูปแบบความเชื่อมโยงในข้อมูลจำนวนมากได้อย่างรวดเร็ว อย่างไรก็ตาม เนื่องจากระบบเรียนรู้จากข้อมูลในอดีต จึงอาจเผลอทำซ้ำรูปแบบหรืออคติที่องค์กรต้องการเปลี่ยนแปลงได้ ดังนั้น คะแนนจากระบบจึงควรเป็นเพียง “ข้อมูลประกอบ” ไม่ใช่คำตัดสินสุดท้าย",
            "Machine learning helps companies see patterns in large amounts of data quickly. But because it learns from the past, it may repeat the very patterns or bias you want to change. Treat its score as supporting information, not the final verdict.",
          )}
        </p>
        <p>
          {t(
            "ก่อนที่จะเชื่อถือผลลัพธ์จากระบบ องค์กรควรตรวจสอบทั้ง 3 เรื่องเป็นประจำ ได้แก่ การสุ่มตรวจคนที่ถูกคัดออก การเปรียบเทียบอัตราผ่านระหว่างกลุ่ม และการวัดความสัมพันธ์กับผลงานจริง และหากผู้ขายไม่สามารถตอบคำถามพื้นฐานเหล่านี้ได้อย่างชัดเจน องค์กรควรเริ่มต้นใช้งานจาก “ระบบตามกฎ” ที่สามารถอธิบายเหตุผลได้อย่างโปร่งใสก่อนเสมอ",
            "Before you trust the results, do all 3 checks regularly: sample the people who were rejected, compare pass rates between groups, and measure the scores against real performance. If a vendor cannot answer these basic questions clearly, always start with a rule-based system whose reasons can be explained openly.",
          )}
        </p>
        <div className="src">
          {t("อ้างอิง", "References")}
          <ul>
            <li>
              <a
                href="https://www.euronews.com/2018/10/10/amazon-scraps-secret-ai-recruiting-tool-that-showed-bias-against-women"
                target="_blank"
                rel="noopener"
              >
                Euronews (Reuters), Amazon scraps secret AI recruiting tool that showed bias against women
              </a>{" "}
              {t("(2561)", "(2018)")}
            </li>
            <li>
              <a
                href="https://www.shrm.org/in/topics-tools/news/talent-acquisition/hirevue-discontinues-facial-analysis-screening"
                target="_blank"
                rel="noopener"
              >
                SHRM, HireVue Discontinues Facial Analysis Screening
              </a>{" "}
              {t("(2564)", "(2021)")}
            </li>
            <li>
              <a href="https://www.law.cornell.edu/cfr/text/29/1607.4" target="_blank" rel="noopener">
                U.S. Code of Federal Regulations, 29 CFR 1607.4 (Four-fifths rule)
              </a>
            </li>
          </ul>
        </div>
      </div>
    </Thai>
  );
}
