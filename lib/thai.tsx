import "server-only";
import { Children, cloneElement, createElement, isValidElement, type ReactElement, type ReactNode } from "react";
import { THAI_WORDS } from "./thai-words";

/*
 * Thai has no spaces between words, so a browser can break a line in the middle of a compound word.
 * <Thai> goes through the text it wraps and keeps the words in thai-words.ts, and numbers with their unit, in one piece.
 * It sees the elements written inside it, not what other components render, so those use <Thai> themselves.
 */
const NUMBERS =
  "หัก ณ ที่จ่าย|[+]66 2 [0-9]{3} [0-9]{4}|พ[.]ศ[.] [0-9]{4}|[0-9]+ ใน [0-9]+|วันที่ [0-9]+|ปี [0-9]{4}(?:–[0-9]{4})?|[0-9]+–[0-9]+%|× [0-9]+|มาตรา [0-9]+(?:/[0-9]+)?|[0-9X][0-9X,–]* (?:มกราคม|กุมภาพันธ์|มีนาคม|เมษายน|พฤษภาคม|มิถุนายน|กรกฎาคม|สิงหาคม|กันยายน|ตุลาคม|พฤศจิกายน|ธันวาคม|ไตรมาส|คะแนน|ฉากทัศน์|ชั่วโมงทำการ|วันทำการ|แผนก|สาขา|ระบบ|ช่วงเวลา|ช่วง|ฝ่าย|ตัวชี้วัด|ตัวอย่าง|ตัว|กะ|ขั้นตอน|รูปแบบ|ช่องทาง|ประเทศ|เมืองหลัก|สัปดาห์|ชั่วโมง|ประโยค|วินาที|เดือน|เรื่อง|ระดับ|กล้อง|คำถาม|องศา|เมตร|นาที|มิติ|เท่า|กิโลกรัม|รายการ|ราย|ครั้ง|กลุ่ม|จุด|ด้าน|ส่วน|กอง|ขนาด|รอบ|งาน|ตัน|ถัง|นัด|ชั้น|แห่ง|บาท|ล้านล้านบาท|ล้านดอลลาร์สหรัฐ|ล้านบาท|ล้านคน|ล้าน|แสน|วัน|ข้อ|คน|ปี)";
const WHOLE = new RegExp(`(${NUMBERS}|${[...THAI_WORDS].sort((a, b) => b.length - a.length).join("|")})`);

/* Buttons and choice pills never wrap, and form options cannot hold elements. */
const SKIP_CLASS = /(^|\s)(btn|ch)(\s|$)/;
const SKIP_TAG = new Set<unknown>(["option", "textarea", "title", "svg", "n-b"]);

const keepWords = (text: string, key?: number): ReactNode => {
  const parts = text.split(WHOLE);
  if (parts.length === 1) return text;
  return createElement("n-t", { key }, ...parts.map((part, i) => (i % 2 ? createElement("n-b", null, part) : part)));
};

type AnyElement = ReactElement<{ children?: ReactNode; className?: string }>;

const walk = (node: ReactNode, key?: number): ReactNode => {
  if (typeof node === "string") return keepWords(node, key);
  if (Array.isArray(node)) return Children.toArray(node).map((child, i) => walk(child, i));
  if (!isValidElement(node)) return node;
  const { type, props } = node as AnyElement;
  if (props.children == null || typeof props.children === "function") return node;
  if (SKIP_TAG.has(type) || SKIP_CLASS.test(props.className ?? "")) return node;
  const children = Children.toArray(props.children).map((child, i) => walk(child, i));
  return cloneElement(node as AnyElement, undefined, ...children);
};

export function Thai({ children }: { children: ReactNode }) {
  return <>{walk(children)}</>;
}

/* Turns "ข้อความ [วลีที่ต้องอยู่บรรทัดเดียว]" into text with the bracketed phrase kept on one line. */
export const phrases = (text: string): ReactNode =>
  text.split(/\[([^\]]+)\]/).map((part, i) =>
    i % 2 ? (
      <span className="nw" key={i}>
        {part}
      </span>
    ) : (
      part
    ),
  );

/* The same text without brackets, for page titles, form options and search. */
export const plain = (text: string) => text.replace(/[[\]]/g, "");
