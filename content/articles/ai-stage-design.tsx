import { say, type Lang, type Say } from "@/lib/lang";
import { Thai } from "@/lib/thai";
import { lines, plainLines, sources, stages, type Item, type Source, type Stage } from "./labelled";

/* Section titles for the contents list. Heading number n has id="part-n". */
export const headings = (t: Say) => [
  t("บทนำ", "Introduction"),
  t("ภาพจาก AI ช่วยได้มากที่สุดในช่วงคิดงาน (Ideation Phase)", "AI images help most while ideas are forming"),
  t("คนต้องคิดก่อน แล้วจึงค่อยให้ AI วาด", "People think first, then AI draws"),
  t("การส่งต่อจากภาพแนวคิดไปสู่แบบผลิตจริง (Concept to Production)", "From concept image to production drawing"),
  t("ข้อควรระวังสำคัญ: อย่าใช้ภาพแนวคิดเป็นคำสัญญา", "Take care: a concept image is not a promise"),
  t("ประเด็นด้านลิขสิทธิ์และสิทธิที่ต้องเคลียร์ก่อนใช้งาน", "Copyright and other rights to clear before use"),
  t("บทสรุป", "Conclusion"),
];

const promptParts = (t: Say): Item[] => [
  [
    t("ประเภทงานและบรรยากาศ:", "Type of event and mood:"),
    t("ความรู้สึกที่ต้องการสื่อสาร เช่น อบอุ่น เป็นทางการ หรือสนุกสนาน", "the feeling you want to give, such as warm, formal or fun"),
  ],
  [
    t("สเกลและพื้นที่จริง:", "Scale and real space:"),
    t(
      "ขนาดพื้นที่โดยประมาณ ความสูงของเพดาน และจำนวนคนที่ปรากฏในภาพ",
      "the approximate floor area, the ceiling height and how many people appear in the image",
    ),
  ],
  [
    t("องค์ประกอบด้านดีไซน์:", "Design elements:"),
    t("วัสดุที่ต้องการใช้ โทนสีประจำแบรนด์ และลักษณะการจัดแสง", "the materials, the brand’s colours and the style of lighting"),
  ],
  [
    t("มุมมองของภาพ (Perspective):", "Point of view:"),
    t(
      "เช่น มุมมองจากที่นั่งแถวกลาง หรือมุมมองจากบริเวณทางเข้าบูธ",
      "for example, from a seat in the middle rows or from the booth entrance",
    ),
  ],
  [
    t("ข้อห้ามและข้อจำกัด:", "What to leave out:"),
    t(
      "สิ่งที่ไม่ต้องการให้ปรากฏ เช่น โลโก้ของผู้อื่น ตัวละครที่มีลิขสิทธิ์ หรือโครงสร้างขนาดใหญ่ที่ไม่สามารถสร้างได้จริงภายใต้งบประมาณ",
      "anything that must not appear, such as other companies’ logos, copyrighted characters or large structures the budget cannot cover",
    ),
  ],
];

const handover = (t: Say): Stage[] => {
  const ai = t("บทบาทของ AI:", "AI’s role:");
  const people = t("สิ่งที่คนต้องยืนยัน:", "What people must confirm:");
  return [
    [
      t("ขั้นตอนแนวคิด (Concept):", "Concept:"),
      [
        [ai, t("สร้างภาพหลายทิศทางให้ลูกค้าเลือกเปรียบเทียบ", "create images in several directions for the client to compare")],
        [
          people,
          t(
            "ตรวจสอบว่าภาพตรงกับภาพลักษณ์แบรนด์ เป้าหมายของงาน และงบประมาณหรือไม่",
            "whether the image fits the brand, the goal of the event and the budget",
          ),
        ],
      ],
    ],
    [
      t("ขั้นตอนผังพื้นที่ (Layout):", "Layout:"),
      [
        [ai, t("ช่วยนำเสนอแนวคิดในการจัดวางโซนต่างๆ", "suggest ways to arrange the zones")],
        [
          people,
          t(
            "ตรวจสอบขนาดพื้นที่จริง ระยะทางเดิน ทางหนีไฟ และพื้นที่รองรับจุดรอคิว",
            "the real floor size, walkway widths, fire exits and space for queues",
          ),
        ],
      ],
    ],
    [
      t("ขั้นตอนแบบผลิต (Production Drawing):", "Production drawing:"),
      [
        [ai, t("ช่วยร่างรายการวัสดุที่ต้องใช้ในเบื้องต้น", "draft a first list of materials")],
        [
          people,
          t(
            "คำนวณระยะจริง น้ำหนักโครงสร้าง จุดยึด และการวางระบบไฟฟ้า",
            "real measurements, structural weight, fixing points and the electrical system",
          ),
        ],
      ],
    ],
    [
      t("ขั้นตอนเสนอราคา (Quotation):", "Quotation:"),
      [
        [ai, t("ช่วยจัดหมวดหมู่รายการวัสดุเพื่อให้เปรียบเทียบได้ง่าย", "group the materials so they are easy to compare")],
        [
          people,
          t(
            "ตรวจสอบราคาและระยะเวลาการผลิตจริงจากผู้ผลิตหรือซัพพลายเออร์",
            "actual prices and production times from the manufacturer or supplier",
          ),
        ],
      ],
    ],
  ];
};

const rightsChecks = (t: Say) => [
  t(
    "อ่านเงื่อนไขการใช้งานของเครื่องมือ AI ให้ชัดเจนว่าอนุญาตให้นำภาพไปใช้ในเชิงพาณิชย์ได้หรือไม่",
    "Read the AI tool’s terms of use to be clear whether its images may be used commercially.",
  ),
  t(
    "หลีกเลี่ยงการสั่งให้ระบบเลียนแบบสไตล์ผลงานของศิลปินหรือแบรนด์ที่มีการระบุชื่ออย่างชัดเจน",
    "Do not ask the system to copy the style of a named artist or brand.",
  ),
  t(
    "ตรวจสอบรายละเอียดในภาพว่าไม่มีโลโก้ ใบหน้าบุคคลจริง หรือชิ้นงานของผู้อื่นติดมาโดยไม่ตั้งใจ",
    "Look closely at the image to be sure no logo, real person’s face or other people’s work has slipped in.",
  ),
  t(
    "จัดเก็บคำสั่ง (Prompt) ไฟล์ต้นฉบับ และวันที่สร้างภาพไว้เป็นหลักฐาน พร้อมบันทึกว่าส่วนใดที่มนุษย์เข้ามาแก้ไขเพิ่มเติม",
    "Keep the prompt, the original file and the date the image was made as evidence, and note which parts a person changed.",
  ),
];

const references = (t: Say): Source[] => [
  [
    "Blooloop, How AI design is changing the attractions industry",
    "https://blooloop.com/technology/opinion/ai-design/",
    t("(2566)", "(2023)"),
  ],
  [
    "PCMA Convene, Adventures with MidJourney: Creating Futuristic Event Spaces",
    "https://www.pcma.org/midjourney-adventures-creating-futuristic-event-spaces/",
  ],
  [
    t(
      "BBC Scotland เผยแพร่ผ่าน RNZ, How did the viral Willy Wonka experience go so wrong?",
      "BBC Scotland via RNZ, How did the viral Willy Wonka experience go so wrong?",
    ),
    "https://www.rnz.co.nz/news/world/510686/how-did-the-viral-willy-wonka-experience-go-so-wrong",
    t("(2567)", "(2024)"),
  ],
];

export default function AiStageDesign({ lang }: { lang: Lang }) {
  const t = say(lang);
  const titles = headings(t);
  return (
    <Thai>
      <div className="prose">
        <h2 id="part-1">{titles[0]}</h2>
        <p>
          {t(
            "ในกระบวนการจัดงานอีเวนต์ ลูกค้าหลายรายมักไม่สามารถระบุได้ชัดเจนว่าต้องการเวทีหรือบูธในรูปแบบใดจนกว่าจะได้เห็นภาพจริง เดิมทีทีมออกแบบต้องใช้เวลาหลายวันกว่าจะขึ้นภาพร่างแรกให้พิจารณาได้ และหากไม่ตรงใจก็ต้องเสียเวลารื้อและเริ่มต้นใหม่ทั้งหมด ปัจจุบันเครื่องมือสร้างภาพด้วยปัญญาประดิษฐ์ (AI) เข้ามาช่วยให้ทีมงานและลูกค้าสามารถพูดคุยเรื่องอารมณ์และทิศทางของงานได้ทันทีตั้งแต่การประชุมครั้งแรก",
            "Many clients cannot say exactly what kind of stage or booth they want until they see a picture. In the past, designers needed several days to produce a first sketch, and if it was not right they had to take it apart and start again. Today, tools that create images with artificial intelligence (AI) let the team and the client talk about the mood and direction of the event from the very first meeting.",
          )}
        </p>
        <p>
          {t(
            "อย่างไรก็ตาม ภาพที่สวยงามจาก AI ยังไม่ใช่แบบแปลนที่ช่างสามารถนำไปก่อสร้างจริงได้ ในบทความนี้ เราจะพาไปทำความเข้าใจว่าควรนำภาพจาก AI มาใช้ในขั้นตอนใด จุดใดที่ต้องส่งต่อให้ผู้เชี่ยวชาญที่เป็นมนุษย์รับช่วงต่อ และมีวิธีนำเสนออย่างไรไม่ให้ลูกค้าหรือผู้เข้าร่วมงานเกิดความเข้าใจผิด",
            "A beautiful AI image, however, is not a plan that builders can work from. This article explains at which stage to use AI images, where human specialists must take over, and how to present the images so that clients and guests are not misled.",
          )}
        </p>
        <h2 id="part-2">{titles[1]}</h2>
        <p>
          {t(
            "สตูดิโอออกแบบประสบการณ์ในสหรัฐอเมริกาอย่าง Creative Principals ได้แบ่งปันบทเรียนหลังจากใช้งานเครื่องมือสร้างภาพ AI เป็นเวลา 6 เดือนว่า เทคโนโลยีนี้ทำงานได้ดีที่สุดใน 3 ช่วงหลัก ได้แก่ การสร้างภาพขึ้นทันทีระหว่างการประชุมระดมความคิด การจัดทำบอร์ดอารมณ์งาน (Mood Board) ด้วยภาพที่ออกแบบเฉพาะโครงการแทนการนำภาพผลงานของผู้อื่นมาอ้างอิง และการทำภาพร่างเบื้องต้นก่อนขึ้นแบบเสมือนจริง ซึ่งช่วยให้ลูกค้าสามารถท้วงติงหรือปรับทิศทางได้ก่อนที่ทีมงานจะลงแรงทำแบบละเอียด",
            "Creative Principals, an experience design studio in the United States, shared what it learned after 6 months of using AI image tools. The technology works best at 3 points: creating images on the spot during brainstorming meetings, making mood boards from images designed for the project instead of borrowing pictures of other people’s work, and producing rough sketches before the realistic render. Clients can then object or change direction before the team puts effort into detailed drawings.",
          )}
        </p>
        <p>
          {t(
            "แม้บทความดังกล่าวจะเขียนขึ้นเมื่อต้นปี 2566 และระบุข้อจำกัดไว้อย่างชัดเจนว่าภาพจาก AI ยังขาดความแม่นยำเมื่อพื้นที่จริงมีขนาดและองค์ประกอบถูกกำหนดไว้ตายตัวแล้ว ซึ่งแม้ปัจจุบันเครื่องมือจะพัฒนาไปไกลมาก แต่หลักคิดสำคัญยังคงใช้ได้เสมอ นั่นคือ “ภาพแนวคิดมีไว้บอกความรู้สึก ส่วนแบบผลิตมีไว้บอกตัวเลข”",
            "The article was written in early 2023 and clearly states a limit: AI images are not accurate enough once the size and elements of the real space are fixed. The tools have come a long way since then, but the main idea still holds: “A concept image tells you the feeling. A production drawing tells you the numbers.”",
          )}
        </p>
        <h2 id="part-3">{titles[2]}</h2>
        <p>
          {t(
            "ทีมงาน Convene ที่เคยทดลองให้ AI สร้างภาพพื้นที่จัดงานแห่งอนาคตได้สรุปบทเรียนไว้อย่างน่าสนใจว่า มนุษย์ยังคงต้องเป็นฝ่ายจินตนาการและวางกรอบความคิดก่อน ยิ่งสามารถป้อนรายละเอียดได้มากเท่าไร ภาพที่ได้ก็จะยิ่งใกล้เคียงกับสิ่งที่คิดไว้มากเท่านั้น ดังนั้น คำสั่ง (Prompt) สำหรับสร้างภาพเวทีหรือบูธจึงควรประกอบไปด้วยข้อมูล 5 ส่วนสำคัญ ดังนี้:",
            "The Convene team once asked AI to picture event spaces of the future, and drew an interesting lesson: people still have to imagine first and set the idea. The more detail you give, the closer the image comes to what you had in mind. A prompt for a stage or booth image should therefore include 5 kinds of information:",
          )}
        </p>
        <ul>{lines(promptParts(t))}</ul>
        <h2 id="part-4">{titles[3]}</h2>
        <p>
          {t(
            "เมื่อลูกค้าเลือกทิศทางที่ต้องการได้แล้ว ทีมงานควรหยุดสร้างภาพจาก AI เพิ่มเติม และส่งมอบงานเข้าสู่กระบวนการของนักออกแบบ วิศวกร และผู้ผลิต โดยสามารถแบ่งหน้าที่ความรับผิดชอบในแต่ละขั้นตอนได้ดังนี้:",
            "Once the client has chosen a direction, stop making more AI images and pass the work to the designers, engineers and manufacturers. The responsibilities at each step can be divided like this:",
          )}
        </p>
        <ol>{stages(handover(t))}</ol>
        <p>
          {t(
            "ก่อนที่จะอนุมัติเข้าสู่ขั้นตอนการผลิต ทีมงานควรจัดทำภาพเสมือนจริง (3D Render) ที่ขึ้นจากแบบจริงจำนวน 1 ชุด เพื่อให้ลูกค้าเห็นภาพของจริงที่จะได้รับ ไม่ใช่ภาพที่ AI วาดไว้ในวันแรก",
            "Before production is approved, prepare 1 set of 3D renders made from the real drawings, so the client sees what they will actually get and not the picture AI drew on the first day.",
          )}
        </p>
        <h2 id="part-5">{titles[4]}</h2>
        <p>
          {t(
            "ในช่วงต้นปี 2567 มีกรณีศึกษาโด่งดังระดับโลกจากงานอีเวนต์สำหรับครอบครัวในเมืองกลาสโกว์ ประเทศสกอตแลนด์ ซึ่งได้แรงบันดาลใจจากโรงงานช็อกโกแลต โดยผู้จัดงานได้นำภาพที่สร้างด้วย AI มาใช้โปรโมตโลกขนมหวานสุดอลังการพร้อมจำหน่ายบัตรราคาสูงสุดถึง 35 ปอนด์ แต่เมื่อผู้ปกครองเดินทางไปถึงกลับพบเพียงโกดังที่เกือบจะว่างเปล่า ส่งผลให้งานต้องถูกยกเลิกภายในไม่กี่ชั่วโมง จนมีการเรียกตำรวจเข้ามาระงับเหตุและต้องประกาศคืนเงินในที่สุด",
            "In early 2024 a family event in Glasgow, Scotland, inspired by a chocolate factory, became known around the world. The organiser used AI-made images to promote a spectacular world of sweets and sold tickets for up to £35. Parents arrived to find an almost empty warehouse. The event was cancelled within hours, the police were called and refunds had to be announced.",
          )}
        </p>
        <p>
          {t(
            "ปัญหาของเหตุการณ์นี้ไม่ได้เกิดจากการใช้เทคโนโลยี AI แต่เกิดจากการนำ “ภาพที่ไม่ตรงกับของจริง” ไปใช้สื่อสารกับผู้บริโภค ดังนั้น ทีมงานจึงควรเขียนระบุกำกับไว้อย่างชัดเจนว่า “ภาพแนวคิด” ทุกครั้งที่นำภาพจาก AI ไปใส่ในเอกสารเสนองาน และควรเลือกใช้ภาพจากแบบผลิตจริงหรือภาพถ่ายสถานที่จริงเท่านั้นเมื่อต้องสื่อสารกับผู้ซื้อบัตร",
            "The problem was not the use of AI. It was showing the public “images that did not match the real thing”. Label every AI image in a proposal clearly as a “concept image”, and when you speak to ticket buyers, use only images from the real production drawings or photos of the real venue.",
          )}
        </p>
        <h2 id="part-6">{titles[5]}</h2>
        <p>
          {t(
            "เพื่อป้องกันความเสี่ยงทางกฎหมายในการนำภาพไปใช้เชิงพาณิชย์ ทีมออกแบบควรตรวจสอบ 4 ข้อต่อไปนี้เสมอ:",
            "To avoid legal risk when images are used commercially, the design team should always check these 4 points:",
          )}
        </p>
        <ul>{plainLines(rightsChecks(t))}</ul>
        <h2 id="part-7">{titles[6]}</h2>
        <p>
          {t(
            "เทคโนโลยี AI ช่วยให้การพูดคุยและตกลงเรื่องทิศทางการออกแบบเวทีและบูธรวดเร็วยิ่งขึ้น เพราะทุกฝ่ายสามารถมองเห็นภาพรวมตรงกันได้ตั้งแต่เริ่มต้น อย่างไรก็ตาม ช่วงเวลาที่คุ้มค่าที่สุดสำหรับการใช้ AI คือช่วงก่อนสรุปคอนเซปต์ หลังจากนั้นจำเป็นต้องส่งต่อให้เป็นหน้าที่ของทีมงานผู้เชี่ยวชาญที่มีความรู้เรื่องขนาด น้ำหนัก วัสดุ และกฎระเบียบของสถานที่จริง",
            "AI makes it faster to discuss and agree on the direction of a stage or booth, because everyone sees the same picture from the start. The best time to use it, though, is before the concept is settled. After that, the work must pass to specialists who understand sizes, weights, materials and the rules of the real venue.",
          )}
        </p>
        <p>
          {t(
            "หลักการง่ายๆ ที่องค์กรสามารถยึดถือได้คือ ใช้ภาพจาก AI เพื่อถามว่า “ไปทางนี้ใช่ไหม” และใช้แบบผลิตจริงเพื่อตอบว่า “นี่คือสิ่งที่จะได้”",
            "A simple rule any company can follow: use AI images to ask “Is this the right direction?” and use the real production drawings to answer “This is what you will get.”",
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
