import { say, type Lang, type Say } from "@/lib/lang";
import { Thai } from "@/lib/thai";
import { plainLines, sources, type Source } from "./labelled";

/* Section titles for the contents list. Heading number n has id="part-n". */
export const headings = (t: Say) => [
  t("บทนำ", "Introduction"),
  t("ทำไมงานอีเวนต์สมัยใหม่จึงผูกโยงกันมากกว่าเดิม?", "Why are the parts of a modern event more closely tied than before?"),
  t(
    "เปรียบเทียบชัดๆ: ผู้จัดรายเดียวครบวงจร vs. แยกจ้างทีละราย",
    "Side by side: one full-service organiser vs. separate suppliers",
  ),
  t("ต้นทุนการประสานงานที่ซ่อนอยู่ (Hidden Coordination Cost)", "The hidden cost of coordination"),
  t("ทางเลือกที่ลงตัว: รูปแบบผสมผสาน (Hybrid Approach)", "A balanced option: the hybrid approach"),
  t("6 คำถามสำคัญก่อนเลือกผู้จัดงานครบวงจร", "6 key questions before you choose a full-service organiser"),
  t("บทสรุป", "Conclusion"),
];

const compare = (t: Say) => [
  {
    topic: t("ผู้รับผิดชอบ", "Who is responsible"),
    one: t("ถามคนเดียวได้คำตอบทั้งงาน", "One person can answer for the whole event"),
    many: t("ผู้ว่าจ้างต้องประสานงานเองทั้งหมด", "The client coordinates everything"),
  },
  {
    topic: t("โครงสร้างราคา", "Pricing"),
    one: t("เห็นราคารวม (ต้องขอแจกแจงรายการ)", "You see a total (ask for a breakdown)"),
    many: t("สามารถต่อรองราคาได้ทีละส่วน", "You can negotiate each part"),
  },
  {
    topic: t("ความเชี่ยวชาญ", "Expertise"),
    one: t("ครอบคลุมกว้าง (บางส่วนอาจจ้างช่วงต่อ)", "Broad (some parts may be subcontracted)"),
    many: t("เลือกผู้ที่เก่งเฉพาะด้านแต่ละงานได้เอง", "You choose a specialist for each job"),
  },
  {
    topic: t("การเปลี่ยนแผน", "Changes of plan"),
    one: t("ปรับแก้ทุกฝ่ายพร้อมกันได้รวดเร็ว", "Every side can be adjusted quickly, at the same time"),
    many: t("ต้องแจ้งและเจรจาตกลงใหม่ทุกราย", "You must tell every supplier and agree new terms"),
  },
  {
    topic: t("ความเสี่ยงหลัก", "Main risk"),
    one: t("พึ่งพาผู้ให้บริการรายเดียวมากเกินไป", "Depending too much on one provider"),
    many: t("รอยต่อระหว่างงานมักไม่มีเจ้าภาพรับผิดชอบ", "Often nobody owns the gaps between jobs"),
  },
  {
    topic: t("งานที่เหมาะสม", "Best for"),
    one: t("งานที่มีความซับซ้อน ทีมภายในขนาดเล็ก", "Complex events with a small in-house team"),
    many: t("งานที่เรียบง่าย มีทีมอีเวนต์ดูแลเองอยู่แล้ว", "Simple events with an in-house events team"),
  },
];

const questions = (t: Say) => [
  t(
    "ส่วนงานใดที่ดำเนินการเอง และส่วนงานใดที่จ้างช่วงต่อ (Subcontract) พร้อมทั้งสามารถเปิดเผยรายชื่อผู้รับช่วงได้หรือไม่",
    "Which parts do you do yourselves, which do you subcontract, and can you name the subcontractors?",
  ),
  t(
    "ใครคือผู้ควบคุมงานตัวจริงในวันจัดงาน และบุคคลนั้นจะเข้ามาดูแลโครงการตั้งแต่วันแรกหรือไม่",
    "Who will really be in control on the event day, and will that person look after the project from day one?",
  ),
  t(
    "สามารถแยกรายละเอียดราคาออกตามหมวดหมู่ได้หรือไม่ และมีวิธีคิดค่าบริหารจัดการ (Management Fee) อย่างไร",
    "Can you break the price down by category, and how do you work out the management fee?",
  ),
  t(
    "หากมีการปรับเปลี่ยนแบบหลังจากได้รับการอนุมัติไปแล้ว มีหลักเกณฑ์การคิดค่าใช้จ่ายเพิ่มเติมอย่างไร",
    "If the design changes after it has been approved, how do you charge for the extra work?",
  ),
  t(
    "มีแผนสำรองฉุกเฉินอย่างไร หากผู้รับช่วงรายสำคัญไม่สามารถเดินทางมาปฏิบัติงานได้ในวันจริง",
    "What is your emergency plan if a key subcontractor cannot make it on the day?",
  ),
  t(
    "หลังจบงานจะมีการส่งมอบสิ่งใดให้แก่องค์กรบ้าง เช่น ไฟล์งานต้นฉบับ รายงานสรุปผล และฐานข้อมูลรายชื่อผู้ร่วมงาน",
    "What will you hand over after the event, such as original files, a final report and the guest database?",
  ),
];

const references: Source[] = [
  [
    "Encore, Why More Organizations are Turning to Full-Service Event Production Partners",
    "https://www.encoreglobal.com/event-planning-resources/industry-insights/why-more-organizations-are-turning-to-full-service-event-production-partners/",
  ],
  ["DJ Will Gill, Bundled Entertainment vs. Multiple Vendors", "https://djwillgill.com/?p=35962"],
];

export default function OneOrganizer({ lang }: { lang: Lang }) {
  const t = say(lang);
  const titles = headings(t);
  const one = t("ผู้จัดรายเดียวครบวงจร", "One full-service organiser");
  const many = t("แยกจ้างทีละราย", "Separate suppliers");
  return (
    <Thai>
      <div className="prose">
        <h2 id="part-1">{titles[0]}</h2>
        <p>
          {t(
            "เมื่อองค์กรเริ่มต้นวางแผนจัดงานอีเวนต์ คำถามแรกของฝ่ายจัดซื้อมักหนีไม่พ้นเรื่องราคา การจ้างผู้จัดงานรายเดียวดูแลทั้งหมด (Full-Service Organizer) ย่อมสะดวกและประสานงานง่ายกว่า แต่การแยกจ้างซัพพลายเออร์ทีละราย ทั้งงานเวที ระบบแสงเสียง อาหาร ทีมงาน และสื่อ ก็ดูเหมือนจะช่วยประหยัดงบประมาณได้มากกว่า",
            "When an organisation starts planning an event, the purchasing team’s first question is nearly always about price. One full-service organiser for everything is easier to work with. But hiring separate suppliers for the stage, light and sound, food, staff and media seems to save more money.",
          )}
        </p>
        <p>
          {t(
            "อย่างไรก็ตาม คำตอบที่คุ้มค่าที่สุดไม่ได้อยู่ที่ตัวเลขในใบเสนอราคาเพียงอย่างเดียว ในบทความนี้ เราจะพาไปเปรียบเทียบข้อดีข้อเสียของทั้งสองรูปแบบ ชี้ให้เห็นต้นทุนแฝงที่มักไม่ถูกนำมาคิดคำนวณ พร้อมนำเสนอทางเลือกแบบผสมผสานที่หลายองค์กรสามารถนำไปใช้งานได้จริง",
            "The best value, however, is not only in the figures on a quotation. This article compares the pros and cons of both approaches, points out hidden costs that are often left out, and suggests a mixed option that many organisations can really use.",
          )}
        </p>
        <h2 id="part-2">{titles[1]}</h2>
        <p>
          {t(
            <>
              <em>Encore</em> ผู้ให้บริการด้านการผลิตงานอีเวนต์ระดับโลกได้อธิบายไว้อย่างชัดเจนว่า องค์ประกอบต่างๆ
              ของงานอีเวนต์ในปัจจุบันมีความเกี่ยวพันกันอย่างใกล้ชิด การแก้ไขสไลด์นำเสนอเพียงครั้งเดียวอาจส่งผลกระทบต่อทีมกราฟิก คิวไฟ เวลาบนเวที
              และระบบถ่ายทอดสดไปพร้อมๆ กัน เมื่อผู้รับจ้างแต่ละรายดูแลเพียงเฉพาะส่วนของตนเอง
              จึงไม่มีใครมองเห็นผลกระทบในภาพรวมทั้งหมดจนกระทั่งใกล้ถึงวันงาน
            </>,
            <>
              <em>Encore</em>, a global event production company, explains clearly that the parts of an event are now
              closely linked. One change to a slide can affect the graphics team, the lighting cues, the timing on stage
              and the live stream all at once. When each supplier looks after only its own part, nobody sees the overall
              effect until the event is close.
            </>,
          )}
        </p>
        <p>
          {t(
            <>
              ปัญหาลักษณะนี้ไม่ได้หมายความว่าผู้รับจ้างรายใดทำงานไม่มีประสิทธิภาพ แต่เกิดขึ้นจากโครงสร้างการบริหารที่ขาด “เจ้าของภาพรวม”{" "}
              <em>(หมายเหตุ: ควรพิจารณาข้อมูลนี้ควบคู่ไปกับการรับทราบว่า Encore เป็นผู้ให้บริการแบบครบวงจรเองด้วย)</em>
            </>,
            <>
              This does not mean that any supplier works badly. It comes from a management structure with no “owner of
              the whole picture”. <em>(Note: bear in mind that Encore is itself a full-service provider.)</em>
            </>,
          )}
        </p>
        <h2 id="part-3">{titles[2]}</h2>
        <p>
          {t(
            "เพื่อให้เห็นภาพความแตกต่างก่อนตัดสินใจ สามารถเปรียบเทียบทั้งสองแนวทางได้ใน 6 มิติหลัก ดังนี้:",
            "To see the difference before you decide, compare the two approaches on 6 main points:",
          )}
        </p>
        <table className="tb">
          <thead>
            <tr>
              <th scope="col">{t("เรื่อง", "Point")}</th>
              <th scope="col">{one}</th>
              <th scope="col">{many}</th>
            </tr>
          </thead>
          <tbody>
            {compare(t).map((row) => (
              <tr key={row.topic}>
                <th scope="row">{row.topic}</th>
                <td data-l={one}>{row.one}</td>
                <td data-l={many}>{row.many}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <h2 id="part-4">{titles[3]}</h2>
        <p>
          {t(
            <>
              บทความจากผู้ให้บริการความบันเทิงในงานองค์กรรายหนึ่งในสหรัฐอเมริกาอ้างว่า งานองค์กรขนาดกลางทั่วไปมักต้องประสานงานกับผู้รับจ้างเฉลี่ย{" "}
              <strong>8–15 ราย</strong> แม้ตัวเลขนี้จะมาจากฝั่งผู้ขายบริการ
              แต่ก็เป็นจุดเริ่มต้นที่ดีที่ชวนให้องค์กรลองนับเวลาการทำงานจริงของทีมตนเอง
            </>,
            <>
              An article by a US corporate entertainment provider claims that a typical mid-size corporate event means
              coordinating <strong>8–15 suppliers</strong> on average. The figure comes from someone selling a service,
              but it is a good reason to start counting the hours your own team really spends.
            </>,
          )}
        </p>
        <p>
          {t(
            <>
              <strong>ตัวอย่างสมมติ:</strong> หากองค์กรแยกจ้างผู้รับจ้างจำนวน 10 ราย โดยแต่ละรายใช้เวลาพูดคุย แก้ไขเอกสาร
              และติดตามงานเฉลี่ยรายละ 6 ชั่วโมง จะรวมเป็นเวลาทั้งหมด <strong>60 ชั่วโมง</strong> หากคิดต้นทุนเวลาของพนักงานที่ชั่วโมงละ
              300 บาท จะเท่ากับต้นทุนแฝงถึง <strong>18,000 บาท</strong> (ซึ่งยังไม่รวมค่าแก้ไขปัญหาหากมีสองรายสื่อสารเข้าใจไม่ตรงกัน) ดังนั้น
              หากการแยกจ้างช่วยให้ประหยัดได้ 100,000 บาทก็อาจยังคงคุ้มค่า แต่หากประหยัดได้เพียง 15,000 บาท
              ก็อาจไม่คุ้มกับเวลาและความเสี่ยงที่เสียไป
            </>,
            <>
              <strong>A made-up example:</strong> you hire 10 separate suppliers, and each one takes an average of 6
              hours of talking, correcting documents and following up. That adds up to <strong>60 hours</strong>. If
              staff time costs 300 baht an hour, the hidden cost is <strong>18,000 baht</strong>, not counting the cost
              of fixing problems when two suppliers misunderstand each other. If hiring separately saves 100,000 baht,
              it may still be worth it. If it saves only 15,000 baht, it may not be worth the time and the risk.
            </>,
          )}
        </p>
        <h2 id="part-5">{titles[4]}</h2>
        <p>
          {t(
            <>
              สำหรับหลายองค์กร ทางออกที่เหมาะสมที่สุดคือการใช้ <strong>ผู้จัดงานหลัก 1 ราย</strong> เป็นเจ้าของแผนงานภาพรวมทั้งหมด
              แล้วผู้ว่าจ้างค่อยเข้าไปเลือกผู้เชี่ยวชาญเฉพาะทางบางส่วนเข้ามาเสริมด้วยตนเอง (เช่น วิทยากร หรือช่างภาพประจำแบรนด์)
              โดยมีเงื่อนไขสำคัญคือผู้รับจ้างทุกรายจะต้องใช้กำหนดการฉบับเดียวกัน และรับคำสั่งการหน้างานจากผู้ควบคุมคนเดียวกันเท่านั้น
            </>,
            <>
              For many organisations the best answer is <strong>1 main organiser</strong> who owns the whole plan, while
              the client picks a few specialists to add, such as speakers or the brand’s regular photographer. The key
              condition is that every supplier works from the same schedule and takes on-site instructions from the same
              person only.
            </>,
          )}
        </p>
        <h2 id="part-6">{titles[5]}</h2>
        <p>
          {t(
            "เพื่อให้มั่นใจว่าองค์กรจะได้รับความคุ้มค่าและสามารถตรวจสอบการทำงานได้ ควรสอบถามผู้ให้บริการในประเด็นต่อไปนี้ก่อนลงนามในสัญญา:",
            "To be sure of good value and work you can check, ask the provider these questions before you sign:",
          )}
        </p>
        <ol>{plainLines(questions(t))}</ol>
        <h2 id="part-7">{titles[6]}</h2>
        <p>
          {t(
            <>
              การจ้างผู้จัดงานรายเดียวครบวงจรจะตอบโจทย์ที่สุดเมื่อความเสี่ยงหลักของงานอยู่ที่ <strong>“รอยต่อระหว่างงาน”</strong>{" "}
              ส่วนการแยกจ้างทีละรายจะคุ้มค่าก็ต่อเมื่อองค์กรมีทีมงานภายในที่ควบคุมภาพรวมเป็นและมีเวลาเพียงพอ อย่างไรก็ตาม
              ทั้งสองรูปแบบสามารถล้มเหลวได้เช่นเดียวกันหากขาด “เจ้าของแผนงานตัวจริง” คอยกำกับดูแล
            </>,
            <>
              One full-service organiser suits you best when the main risk lies in{" "}
              <strong>“the gaps between jobs”</strong>. Hiring separately is worth it only if your own team knows how to
              control the whole picture and has enough time. Either way can fail without a “real owner of the plan” to
              oversee it.
            </>,
          )}
        </p>
        <p>
          {t(
            <>
              ก่อนตัดสินใจขั้นสุดท้าย องค์กรควรลองนับชั่วโมงการประสานงานของทีมงานตนเอง ขอรายละเอียดราคาแยกหมวดจากผู้จัดงานครบวงจร
              แล้วนำมาเปรียบเทียบในรูปแบบของ <strong>“ต้นทุนรวมที่แท้จริง”</strong>{" "}
              ซึ่งจะช่วยให้มองเห็นคำตอบที่ชัดเจนยิ่งกว่าการดูเพียงยอดรวมท้ายใบเสนอราคา
            </>,
            <>
              Before the final decision, count the hours your team spends on coordination, ask the full-service
              organiser for prices by category, and compare the <strong>“true total cost”</strong>. You will see the
              answer more clearly than by looking only at the total at the bottom of a quotation.
            </>,
          )}
        </p>
        <div className="src">
          {t("อ้างอิง", "References")}
          <ul>{sources(references)}</ul>
        </div>
      </div>
    </Thai>
  );
}
