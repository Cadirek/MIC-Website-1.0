# เว็บไซต์ MIC Organize

Next.js (App Router), TypeScript และ Tailwind CSS ย้ายมาจากต้นแบบใน `../mic-homepage-prototype`

## เริ่มใช้งาน

```bash
npm install     # ครั้งแรกเท่านั้น
npm run dev     # เปิด http://localhost:3000 แก้ไฟล์แล้วหน้าเว็บเปลี่ยนทันที
npm run lint    # ตรวจโค้ด
npm run build   # สร้างเว็บสำหรับใช้งานจริง
npm start       # รันเว็บที่ build แล้ว
```

## ขึ้น Cloudflare

ทุกครั้งที่ push ขึ้น `master` Cloudflare จะ build และเปิดเว็บใหม่ให้เอง ใช้ `npm run build` แล้ว `npx wrangler deploy`

- ตอน build บน Cloudflare เว็บจะถูกเขียนเป็นไฟล์ล้วนไว้ใน `out/` (ดู `next.config.ts`) และ `wrangler.jsonc` บอกให้เอาโฟลเดอร์นี้ขึ้น
- ฟอร์มทั้ง 3 แบบส่งไปที่ `/api/form` ซึ่ง `worker/index.ts` รับแล้วส่งเป็นอีเมล ไม่ได้เก็บลงฐานข้อมูล เพิ่มช่องในฟอร์มแล้วต้องเพิ่มชื่อช่องใน `FORMS` ของไฟล์นี้ด้วย
- อีเมลที่รับข้อมูลคือ secret ชื่อ `FORM_TO` ใน Cloudflare (Worker → Settings → Variables and Secrets) และต้องยืนยันอีเมลนั้นใน Email Routing ก่อน
- `npm run dev` และ `npm start` ไม่มี `/api/form` ฟอร์มจึงขึ้นว่าส่งไม่สำเร็จ ทดสอบด้วย `npx wrangler dev`
- อย่า deploy จากเครื่อง Windows เพราะ Next.js ตั้งชื่อไฟล์โหลดล่วงหน้าผิด ให้ Cloudflare build จาก GitHub

## แก้อะไร ที่ไหน

| อยากแก้ | ไฟล์ |
| --- | --- |
| ที่อยู่ เบอร์โทร ตัวเลขหน้าแรก ทีมผู้บริหาร | `content/company.ts` |
| บริการ Outsourcing / Events | `content/outsourcing.ts`, `content/events.ts` |
| สไลด์บนสุดของหน้าแรก (Hero) | รายการ `slides` ใน `views/home-banner.tsx` ใช้ Prompt ใน `docs/hero-slide-prompt.md` |
| ผลงาน (สั่งทำพร้อมสไลด์ได้ด้วย Prompt เดียวกัน) | `content/works.ts` และรูปใน `public/photos` |
| รูปถ่าย | วางไฟล์ `.webp` ใน `public/photos` แล้วรัน `npm run photos` (ดูหัวข้อ "รูปถ่าย") |
| ตำแหน่งงาน | `content/jobs.ts` |
| บทความ | `content/posts.ts` และ `content/articles/` |
| หัวข้อและข้อความของแต่ละหน้า | `views/<ชื่อหน้า>.tsx` |
| เมนู / ท้ายเว็บ / ลิงก์โซเชียล | `components/header.tsx`, `components/footer.tsx` |
| สีของโหมดมืดและโหมดสว่าง | `styles/theme.css` |
| สไตล์อื่น | `styles/site.css`, `styles/pages.css` |
| ภาพประกอบที่วาดด้วยโค้ด | `scripts/draw-scenes.mjs` แล้วรัน `node scripts/draw-scenes.mjs` |

- **สองภาษา:** หน้าไทยอยู่ที่ `/about` หน้าอังกฤษอยู่ที่ `/en/about` ทั้งสองหน้าใช้ไฟล์เดียวกัน ข้อความเขียนคู่กันเป็น `t("ไทย", "English")` แก้ข้อความไทยแล้วอย่าลืมแก้อังกฤษข้างๆ
- ลิงก์ในเว็บให้ใช้ `Link` จาก `@/components/link` และใส่ที่อยู่ของหน้าไทย หน้าอังกฤษจะเติม `/en` ให้เอง
- เพิ่มหน้าใหม่: สร้างเนื้อหาใน `views/` แล้วเพิ่ม `page.tsx` ใน `app/(site)/` และ `app/en/`
- ใช้คลาสของ Tailwind ได้ทุกที่ และจะชนะสไตล์เดิมเสมอ สีของแบรนด์คือ `bg-brand`, `text-glow`, `text-muted`
- ข้อความใน `[วงเล็บเหลี่ยม]` ในโฟลเดอร์ `content` คือวลีที่ต้องอยู่บรรทัดเดียวกัน
- คำไทยที่ถูกตัดกลางคำ ให้เพิ่มใน `lib/thai-words.ts`
- `<Soon>` คือปุ่มที่ยังไม่มีปลายทางจริง ค้นคำนี้เพื่อหาลิงก์ที่ต้องใส่

## รูปถ่าย

มือถือกับคอมไม่ต้องโหลดรูปขนาดเดียวกัน ทุกรูปใน `public/photos` จึงมีฉบับย่อหลายขนาดแบบ AVIF ใน `public/photos/sized`

- เพิ่มหรือเปลี่ยนรูป: วางไฟล์ `.webp` ใน `public/photos` แล้วรัน `npm run photos` จะได้ฉบับย่อและรายชื่อใน `content/photos.json` เอง (`npm run dev` และ `npm run build` ก็รันให้)
- commit รูปเดิม ฉบับย่อ และ `content/photos.json` ไปพร้อมกัน ไม่อย่างนั้น Cloudflare ต้องย่อรูปเองตอน build ซึ่งช้ากว่ามาก
- ไม่ต้องแก้ไฟล์ใน `public/photos/sized` เอง ชื่อไฟล์เปลี่ยนตามรูป เบราว์เซอร์จึงเก็บไว้ใช้ซ้ำได้โดยไม่ค้างรูปเก่า

## ให้เว็บเบาอยู่เสมอ

- เนื้อหาใน `content/` ให้ใช้จากไฟล์ที่ไม่มี `"use client"` แล้วส่งข้อความที่ต้องใช้ต่อไปเป็น props ไม่อย่างนั้นผู้ชมทุกคนต้องโหลดเนื้อหานั้นเป็นโค้ดด้วย
- `lib/thai.tsx` และ `components/media.tsx` ใช้ในไฟล์ `"use client"` ไม่ได้ ถ้าเผลอใช้ `npm run build` จะแจ้งเตือน

## ฟอนต์มาตรฐาน

ทั้งเว็บใช้ฟอนต์ตระกูลเดียว ห้ามเพิ่มฟอนต์อื่น

| ใช้กับ | ฟอนต์ | น้ำหนัก |
| --- | --- | --- |
| ภาษาไทย | IBM Plex Sans Thai | 400, 500, 600, 700 |
| ภาษาอังกฤษและตัวเลข | IBM Plex Sans | 400, 500, 600, 700 |
| ข้อความเล็กเหนือหัวข้อ | IBM Plex Sans | 300 ตัวเอียง |

ไฟล์ฟอนต์อยู่ใน `public/fonts` ประกาศใน `styles/fonts.css` และใช้ผ่านตัวแปร `var(--f)` ใน `styles/theme.css` เวลาเขียนสไตล์ใหม่ให้ใช้ `var(--f)` หรือไม่ต้องระบุฟอนต์เลย

## ยังไม่เสร็จ

- ข้อมูลจริงของบริษัทที่แสดงว่า "รอใส่" หรือ X
- คำแปลอังกฤษยังไม่ได้ให้ MIC หรือเจ้าของภาษาตรวจ
- หน้านโยบายความเป็นส่วนตัว และนโยบายคุกกี้

## Google

- เปิดให้ Google แสดงเว็บในผลค้นหาแล้ว ถ้าต้องการปิด เปลี่ยน `DRAFT` เป็น `true` ใน `content/company.ts`
- แผนผังเว็บอยู่ใน `app/sitemap.ts` บทความและผลงานใหม่เข้าเอง ส่วนหน้าใหม่ใน `app/` ต้องเพิ่มเอง
