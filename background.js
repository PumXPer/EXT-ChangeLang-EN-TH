// // background.js

// // 1) ฟังก์ชันหลักที่จะถูก inject เข้าไปทำงานในหน้าเว็บ
// function convertInPage() {
//   console.log("[TH-EN KeyFix] convertInPage running on", window.location.href);

//   // --- EN -> TH Mapping (Kedmanee) ---
//   const enToThMap = {
//     '`': '_', '~': '%',
//     '1': 'ๅ', '!': '+',
//     '2': '/', '@': '๑',
//     '3': '-', '#': '๒',
//     '4': 'ภ', '$': '๓',
//     '5': 'ถ', '%': '๔',
//     '6': 'ุ', '^': 'ู',
//     '7': 'ึ', '&': '฿',
//     '8': 'ค', '*': '๕',
//     '9': 'ต', '(': '๖',
//     '0': 'จ', ')': '๗',
//     '-': 'ข', '_': '๘',
//     '=': 'ช', '+': '๙',

//     'q': 'ๆ', 'Q': '๐',
//     'w': 'ไ', 'W': '"',
//     'e': 'ำ', 'E': 'ฎ',
//     'r': 'พ', 'R': 'ฑ',
//     't': 'ะ', 'T': 'ธ',
//     'y': 'ั', 'Y': 'ํ',
//     'u': 'ี', 'U': '๊',
//     'i': 'ร', 'I': 'ณ',
//     'o': 'น', 'O': 'ฯ',
//     'p': 'ย', 'P': 'ญ',
//     '[': 'บ', '{': 'ฐ',
//     ']': 'ล', '}': ',',
//     '\\': 'ฃ', '|': 'ฅ',

//     'a': 'ฟ', 'A': 'ฤ',
//     's': 'ห', 'S': 'ฆ',
//     'd': 'ก', 'D': 'ฏ',
//     'f': 'ด', 'F': 'โ',
//     'g': 'เ', 'G': 'ฌ',
//     'h': '้', 'H': '็',
//     'j': '่', 'J': '๋',
//     'k': 'า', 'K': 'ษ',
//     'l': 'ส', 'L': 'ศ',
//     ';': 'ว', ':': 'ซ',
//     '\'': 'ง', '"': '.',

//     'z': 'ผ', 'Z': '(',
//     'x': 'ป', 'X': ')',
//     'c': 'แ', 'C': 'ฉ',
//     'v': 'อ', 'V': 'ฮ',
//     'b': 'ิ', 'B': 'ฺ',
//     'n': 'ื', 'N': '์',
//     'm': 'ท', 'M': '?',
//     ',': 'ม', '<': 'ฒ',
//     '.': 'ใ', '>': 'ฬ',
//     '/': 'ฝ', '?': 'ฦ'
//   };

//   // --- TH -> EN Mapping (reverse) ---
//   const thToEnMap = {};
//   for (const [enChar, thChar] of Object.entries(enToThMap)) {
//     if (!thToEnMap[thChar]) {
//       thToEnMap[thChar] = enChar;
//     }
//   }

//   function detectDirection(text) {
//     let enHits = 0;
//     let thHits = 0;
//     for (const ch of text) {
//       if (enToThMap[ch]) enHits++;
//       if (thToEnMap[ch]) thHits++;
//     }
//     if (enHits > thHits) return "EN_TO_TH";
//     if (thHits > enHits) return "TH_TO_EN";
//     return "EN_TO_TH";
//   }

//   function convertChar(c, direction) {
//     if (direction === "EN_TO_TH") {
//       return enToThMap[c] || c;
//     } else {
//       return thToEnMap[c] || c;
//     }
//   }

//   function convertSmart(text) {
//     const direction = detectDirection(text);
//     let out = "";
//     for (const ch of text) {
//       out += convertChar(ch, direction);
//     }
//     console.log("[TH-EN KeyFix] direction:", direction, "input:", text, "output:", out);
//     return out;
//   }

//   function convertSelectionInInputLike(el) {
//     if (typeof el.selectionStart !== "number" || typeof el.selectionEnd !== "number") {
//       return false;
//     }
//     const start = el.selectionStart;
//     const end = el.selectionEnd;
//     if (start === end) return false;

//     const originalText = el.value.substring(start, end);
//     if (!originalText) return false;

//     const converted = convertSmart(originalText);
//     el.setRangeText(converted, start, end, "end");
//     return true;
//   }

//   function convertSelectionInDOM() {
//     const sel = window.getSelection();
//     if (!sel || sel.rangeCount === 0) return false;

//     const range = sel.getRangeAt(0);
//     const selectedText = range.toString();
//     if (!selectedText) return false;

//     const converted = convertSmart(selectedText);

//     range.deleteContents();
//     range.insertNode(document.createTextNode(converted));
//     sel.removeAllRanges();
//     return true;
//   }

//   function handleConvertSelection() {
//     const active = document.activeElement;
//     console.log("[TH-EN KeyFix] handleConvertSelection, activeElement:", active?.tagName);

//     let done = false;

//     if (active && (active.tagName === "INPUT" || active.tagName === "TEXTAREA")) {
//       done = convertSelectionInInputLike(active);
//     }
//     if (!done) {
//       done = convertSelectionInDOM();
//     }

//     console.log("[TH-EN KeyFix] converted?", done);
//   }

//   handleConvertSelection();
// }

// // 2) สร้าง context menu
// chrome.runtime.onInstalled.addListener(() => {
//   chrome.contextMenus.create({
//     id: "th-en-key-fix-smart",
//     title: "แก้คีย์ TH/EN (ตรวจอัตโนมัติ)",
//     contexts: ["selection"]
//   });
// });

// // 3) เรียกใช้ convertInPage เมื่อคลิกเมนู
// chrome.contextMenus.onClicked.addListener((info, tab) => {
//   if (info.menuItemId === "th-en-key-fix-smart" && tab && tab.id != null) {
//     chrome.scripting.executeScript({
//       target: { tabId: tab.id },
//       func: convertInPage
//     });
//   }
// });

// // 4) เรียกใช้ convertInPage เมื่อกดคีย์ลัด
// chrome.commands.onCommand.addListener((command, tab) => {
//   if (command === "convert-selection-smart" && tab && tab.id != null) {
//     chrome.scripting.executeScript({
//       target: { tabId: tab.id },
//       func: convertInPage
//     });
//   }
// });

// background.js
// background.js

// ฟังก์ชันหลักที่จะถูก inject เข้าไปทำงานในหน้าเว็บ
function convertInPage() {
  console.log("[TH-EN KeyFix] convertInPage running on", window.location.href);

  // --- EN -> TH Mapping (Kedmanee) ---
  const enToThMap = {
    '`': '_', '~': '%',
    '1': 'ๅ', '!': '+',
    '2': '/', '@': '๑',
    '3': '-', '#': '๒',
    '4': 'ภ', '$': '๓',
    '5': 'ถ', '%': '๔',
    '6': 'ุ', '^': 'ู',
    '7': 'ึ', '&': '฿',
    '8': 'ค', '*': '๕',
    '9': 'ต', '(': '๖',
    '0': 'จ', ')': '๗',
    '-': 'ข', '_': '๘',
    '=': 'ช', '+': '๙',

    'q': 'ๆ', 'Q': '๐',
    'w': 'ไ', 'W': '"',
    'e': 'ำ', 'E': 'ฎ',
    'r': 'พ', 'R': 'ฑ',
    't': 'ะ', 'T': 'ธ',
    'y': 'ั', 'Y': 'ํ',
    'u': 'ี', 'U': '๊',
    'i': 'ร', 'I': 'ณ',
    'o': 'น', 'O': 'ฯ',
    'p': 'ย', 'P': 'ญ',
    '[': 'บ', '{': 'ฐ',
    ']': 'ล', '}': ',',
    '\\': 'ฃ', '|': 'ฅ',

    'a': 'ฟ', 'A': 'ฤ',
    's': 'ห', 'S': 'ฆ',
    'd': 'ก', 'D': 'ฏ',
    'f': 'ด', 'F': 'โ',
    'g': 'เ', 'G': 'ฌ',
    'h': '้', 'H': '็',
    'j': '่', 'J': '๋',
    'k': 'า', 'K': 'ษ',
    'l': 'ส', 'L': 'ศ',
    ';': 'ว', ':': 'ซ',
    '\'': 'ง', '"': '.',

    'z': 'ผ', 'Z': '(',
    'x': 'ป', 'X': ')',
    'c': 'แ', 'C': 'ฉ',
    'v': 'อ', 'V': 'ฮ',
    'b': 'ิ', 'B': 'ฺ',
    'n': 'ื', 'N': '์',
    'm': 'ท', 'M': '?',
    ',': 'ม', '<': 'ฒ',
    '.': 'ใ', '>': 'ฬ',
    '/': 'ฝ', '?': 'ฦ'
  };

  // --- TH -> EN Mapping (reverse) ---
  const thToEnMap = {};
  for (const [enChar, thChar] of Object.entries(enToThMap)) {
    if (!thToEnMap[thChar]) {
      thToEnMap[thChar] = enChar;
    }
  }

  // แปลงตัวอักษรเดียวตามทิศทางที่สั่ง
  function convertCharWithDirection(c, direction) {
    if (direction === "EN_TO_TH") {
      return enToThMap[c] || c;
    } else if (direction === "TH_TO_EN") {
      return thToEnMap[c] || c;
    }
    return c;
  }

  // แปลงแบบ multi-layout: ตัดสินทีละตัวอักขระ
  function convertSmartMulti(text) {
    let out = "";
    let lastDir = null;

    for (const ch of text) {
      const hasEn = Object.prototype.hasOwnProperty.call(enToThMap, ch);
      const hasTh = Object.prototype.hasOwnProperty.call(thToEnMap, ch);

      let dir = null;

      // ถ้าเจอ char ที่อยู่ใน enToThMap แต่ไม่อยู่ใน thToEnMap → ถือว่าเป็น EN ที่หลุด → EN_TO_TH
      if (hasEn && !hasTh) {
        dir = "EN_TO_TH";
      }
      // ถ้าอยู่ใน thToEnMap แต่ไม่อยู่ใน enToThMap → ถือว่าเป็น TH ที่หลุด → TH_TO_EN
      else if (hasTh && !hasEn) {
        dir = "TH_TO_EN";
      }
      // ถ้าทั้งคู่ หรือทั้งคู่ไม่เจอ → ใช้ทิศทางล่าสุด (ถ้ามี)
      else {
        dir = lastDir;
      }

      if (!dir) {
        out += ch;   // ตัวนี้ไม่รู้จะทำไง ปล่อยไว้เหมือนเดิม
      } else {
        out += convertCharWithDirection(ch, dir);
      }

      if (dir) {
        lastDir = dir;
      }
    }

    console.log("[TH-EN KeyFix] multi input:", text, "output:", out);
    return out;
  }

  function convertSelectionInInputLike(el) {
    if (typeof el.selectionStart !== "number" || typeof el.selectionEnd !== "number") {
      return false;
    }
    const start = el.selectionStart;
    const end = el.selectionEnd;
    if (start === end) return false;

    const originalText = el.value.substring(start, end);
    if (!originalText) return false;

    const converted = convertSmartMulti(originalText);
    el.setRangeText(converted, start, end, "end");
    return true;
  }

  function convertSelectionInDOM() {
    const sel = window.getSelection();
    if (!sel || sel.rangeCount === 0) return false;

    const range = sel.getRangeAt(0);
    const selectedText = range.toString();
    if (!selectedText) return false;

    const converted = convertSmartMulti(selectedText);

    range.deleteContents();
    range.insertNode(document.createTextNode(converted));
    sel.removeAllRanges();
    return true;
  }

  function handleConvertSelection() {
    const active = document.activeElement;
    console.log("[TH-EN KeyFix] handleConvertSelection, activeElement:", active?.tagName);

    let done = false;

    if (active && (active.tagName === "INPUT" || active.tagName === "TEXTAREA")) {
      done = convertSelectionInInputLike(active);
    }
    if (!done) {
      done = convertSelectionInDOM();
    }

    console.log("[TH-EN KeyFix] converted?", done);
  }

  handleConvertSelection();
}

// --- ส่วน background: context menu + hotkey เรียก convertInPage ---

chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id: "th-en-key-fix-smart",
    title: "แก้คีย์ TH/EN (multi-layout อัตโนมัติ)",
    contexts: ["selection"]
  });
});

chrome.contextMenus.onClicked.addListener((info, tab) => {
  if (info.menuItemId === "th-en-key-fix-smart" && tab && tab.id != null) {
    chrome.scripting.executeScript({
      target: { tabId: tab.id },
      func: convertInPage
    });
  }
});

chrome.commands.onCommand.addListener((command, tab) => {
  if (command === "convert-selection-smart" && tab && tab.id != null) {
    chrome.scripting.executeScript({
      target: { tabId: tab.id },
      func: convertInPage
    });
  }
});

