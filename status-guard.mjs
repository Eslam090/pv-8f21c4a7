// status-guard.mjs — بوابة قبل أي رفعة: بتمنع أي بيانات عميل في الملفات المنشورة علنًا.
// التشغيل: node status-guard.mjs   (بيرجع 1 لو لقى حاجة، فماينفعش ترفع)
import { readFileSync, readdirSync } from 'node:fs';

// أسماء/كلمات ممنوعة في الملفات العامة
const NAMES = ['محمد أبو حلاوة', 'ابو حلاوة', 'أبو حلاوة'];
const LATIN = /(mohamed|muhammad|mohammad|abu[\s._-]?hala)/i; // نفس الاسم بحروف لاتينية
const PHONE = /(?<!\d)01\d{9}(?!\d)/;          // أرقام موبايل مصرية
const MAIL = /[\w.+-]+@[\w-]+\.[\w.]+/g;      // إيميلات
// أرقام إسلام نفسه لطرق الدفع (منشورة عن قصد في pf.js) — مش بيانات عميل
const OWNER_NUMBERS = ['01094042817', '01013146020'];
// عناوين مش إيميلات حقيقية
const NOT_MAIL = /(wght@|@font|you@email\.com|name@email\.com|example\.)/;
const FILES = readdirSync('.').filter(f =>
  (f.endsWith('.json') || f.endsWith('.js') || f.endsWith('.html')) &&
  !f.startsWith('status-guard') && !f.startsWith('exassets') && !f.startsWith('dimg'));

let bad = 0;
for (const f of FILES) {
  const t = readFileSync(f, 'utf8');
  for (const n of NAMES) if (t.includes(n)) { console.log(`✗ ${f}: اسم عميل «${n}»`); bad++; }
  if (LATIN.test(t)) { console.log(`✗ ${f}: اسم عميل مكتوب بحروف لاتينية`); bad++; }
  for (const p of t.matchAll(new RegExp(PHONE, 'g'))) {
    if (!OWNER_NUMBERS.includes(p[0])) { console.log(`✗ ${f}: رقم موبايل ${p[0]}`); bad++; }
  }
  for (const m of t.matchAll(MAIL)) {
    if (!NOT_MAIL.test(m[0])) { console.log(`✗ ${f}: إيميل ${m[0]}`); bad++; }
  }
}
console.log(bad ? `\nفيه ${bad} مشكلة — متـرفعـش.` : 'تمام: مفيش أسماء عملاء ولا أرقام ولا إيميلات في الملفات العامة.');
process.exit(bad ? 1 : 0);
