/**
 * Offline zero-dependency Excel (.xlsx / XML .xls / HTML .xls) & CSV/TSV parser.
 * Uses native browser DecompressionStream('deflate-raw') — works 100% offline.
 */
(() => {
  "use strict";

  const textDecoder = new TextDecoder("utf-8");

  // ---------------------------------------------------------------------------
  // XML & Excel helpers
  // ---------------------------------------------------------------------------
  function decodeXmlEntities(str) {
    if (!str || str.indexOf("&") === -1) return str || "";
    return str.replace(/&(#x[0-9a-fA-F]+|#[0-9]+|amp|lt|gt|quot|apos);/g, (_, ent) => {
      if (ent === "amp") return "&";
      if (ent === "lt") return "<";
      if (ent === "gt") return ">";
      if (ent === "quot") return '"';
      if (ent === "apos") return "'";
      if (ent[0] === "#") {
        const code = ent[1] === "x" || ent[1] === "X"
          ? parseInt(ent.slice(2), 16)
          : parseInt(ent.slice(1), 10);
        return Number.isFinite(code) ? String.fromCodePoint(code) : "";
      }
      return _;
    });
  }

  function colRefToIndex(ref) {
    let idx = 0;
    for (let i = 0; i < ref.length; i++) {
      const code = ref.charCodeAt(i);
      if (code >= 65 && code <= 90) {
        idx = idx * 26 + (code - 64);
      } else if (code >= 97 && code <= 122) {
        idx = idx * 26 + (code - 96);
      } else {
        break;
      }
    }
    return idx - 1;
  }

  function excelSerialToString(serial) {
    const num = Number(serial);
    if (!Number.isFinite(num) || num <= 0) return String(serial ?? "");
    // Excel 1900 epoch (with 1900 leap-year bug offset -> Dec 30, 1899)
    const totalMs = Math.round(num * 86400 * 1000);
    const epochMs = Date.UTC(1899, 11, 30);
    const d = new Date(epochMs + totalMs);
    if (isNaN(d.getTime())) return String(serial ?? "");
    const pad = (n) => String(n).padStart(2, "0");
    const datePart = `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())}`;
    const frac = num - Math.floor(num);
    if (frac > 0.00001) {
      return `${datePart} ${pad(d.getUTCHours())}:${pad(d.getUTCMinutes())}:${pad(d.getUTCSeconds())}`;
    }
    return datePart;
  }

  const BUILTIN_DATE_FMT_IDS = new Set([14, 15, 16, 17, 18, 19, 20, 21, 22, 45, 46, 47]);

  function isDateFormatCode(code) {
    if (!code) return false;
    const cleaned = String(code)
      .replace(/"[^"]*"/g, "")
      .replace(/\[[^\]]*\]/g, "")
      .replace(/\\./g, "")
      .toLowerCase();
    // Avoid matching pure elapsed time or currency/number formats containing "m" in text
    if (!/[ydhs]/.test(cleaned)) return false;
    if (/[#0]\.[0#]/.test(cleaned) && !/[yd]/.test(cleaned)) return false;
    return true;
  }

  // ---------------------------------------------------------------------------
  // Minimal ZIP Archive Reader (Central Directory + DecompressionStream)
  // ---------------------------------------------------------------------------
  function readZipIndex(buffer) {
    const view = new DataView(buffer);
    const len = buffer.byteLength;

    // Locate End of Central Directory (0x06054b50)
    const minPos = Math.max(0, len - 65557);
    let eocdOffset = -1;
    for (let i = len - 22; i >= minPos; i--) {
      if (view.getUint32(i, true) === 0x06054b50) {
        eocdOffset = i;
        break;
      }
    }
    if (eocdOffset === -1) {
      throw new Error("Invalid .xlsx file (ZIP directory not found).");
    }

    const totalEntries = view.getUint16(eocdOffset + 10, true);
    const cdOffset = view.getUint32(eocdOffset + 16, true);
    const bytes = new Uint8Array(buffer);
    const entries = new Map();

    let pos = cdOffset;
    for (let i = 0; i < totalEntries; i++) {
      if (pos + 46 > len || view.getUint32(pos, true) !== 0x02014b50) break;
      const method = view.getUint16(pos + 10, true);
      const compressedSize = view.getUint32(pos + 20, true);
      const uncompressedSize = view.getUint32(pos + 24, true);
      const nameLen = view.getUint16(pos + 28, true);
      const extraLen = view.getUint16(pos + 30, true);
      const commentLen = view.getUint16(pos + 32, true);
      const localHeaderOffset = view.getUint32(pos + 42, true);
      const nameBytes = bytes.subarray(pos + 46, pos + 46 + nameLen);
      const name = textDecoder.decode(nameBytes).replace(/\\/g, "/");

      entries.set(name.toLowerCase(), {
        name,
        method,
        compressedSize,
        uncompressedSize,
        localHeaderOffset,
      });

      pos += 46 + nameLen + extraLen + commentLen;
    }

    return entries;
  }

  async function extractZipEntryBytes(buffer, entry) {
    const view = new DataView(buffer);
    const lfh = entry.localHeaderOffset;
    if (view.getUint32(lfh, true) !== 0x04034b50) {
      throw new Error(`Corrupt ZIP entry: ${entry.name}`);
    }
    const nameLen = view.getUint16(lfh + 26, true);
    const extraLen = view.getUint16(lfh + 28, true);
    const dataStart = lfh + 30 + nameLen + extraLen;
    const rawSlice = new Uint8Array(buffer, dataStart, entry.compressedSize);

    if (entry.method === 0) {
      return rawSlice;
    }
    if (entry.method === 8) {
      if (typeof DecompressionStream === "undefined") {
        throw new Error("Your browser does not support offline .xlsx decompression. Please use a modern Chrome or Edge browser, or save the file as CSV.");
      }
      const ds = new DecompressionStream("deflate-raw");
      const stream = new Blob([rawSlice]).stream().pipeThrough(ds);
      const outBuf = await new Response(stream).arrayBuffer();
      return new Uint8Array(outBuf);
    }
    throw new Error(`Unsupported ZIP compression method (${entry.method}) in ${entry.name}`);
  }

  async function extractZipText(buffer, entries, targetPath) {
    const key = targetPath.replace(/^\/+/, "").replace(/\\/g, "/").toLowerCase();
    const entry = entries.get(key);
    if (!entry) return null;
    const bytes = await extractZipEntryBytes(buffer, entry);
    return textDecoder.decode(bytes);
  }

  // ---------------------------------------------------------------------------
  // XLSX Parsing
  // ---------------------------------------------------------------------------
  function parseSharedStrings(xmlText) {
    if (!xmlText) return [];
    const strings = [];
    // Fast scanner for <si>...</si> (much faster than DOMParser on large files)
    const siRe = /<si\b[^>]*>([\s\S]*?)<\/si>/g;
    const tRe = /<t(?:\s[^>]*)?>([\s\S]*?)<\/t>/g;
    let m;
    while ((m = siRe.exec(xmlText)) !== null) {
      const inner = m[1];
      let combined = "";
      tRe.lastIndex = 0;
      let tm;
      while ((tm = tRe.exec(inner)) !== null) {
        combined += decodeXmlEntities(tm[1]);
      }
      strings.push(combined);
    }
    return strings;
  }

  function parseDateStyles(stylesXml) {
    const dateStyleFlags = [];
    if (!stylesXml) return dateStyleFlags;
    const doc = new DOMParser().parseFromString(stylesXml, "application/xml");
    const customFmts = new Map();
    const numFmts = doc.getElementsByTagName("numFmt");
    for (let i = 0; i < numFmts.length; i++) {
      const node = numFmts[i];
      const id = Number(node.getAttribute("numFmtId"));
      const code = node.getAttribute("formatCode") || "";
      customFmts.set(id, code);
    }
    const cellXfsContainer = doc.getElementsByTagName("cellXfs")[0];
    if (cellXfsContainer) {
      const xfs = cellXfsContainer.getElementsByTagName("xf");
      for (let i = 0; i < xfs.length; i++) {
        const numFmtId = Number(xfs[i].getAttribute("numFmtId") || 0);
        dateStyleFlags[i] =
          BUILTIN_DATE_FMT_IDS.has(numFmtId) ||
          isDateFormatCode(customFmts.get(numFmtId));
      }
    }
    return dateStyleFlags;
  }

  function parseSheetXml(xmlText, sharedStrings, dateStyleFlags) {
    const rows = [];
    let maxCol = 0;

    // Linear regex scan over <row>...</row> for high performance on 5MB+ sheets
    const rowRe = /<row\b[^>]*>([\s\S]*?)<\/row>/g;
    const cellRe = /<c\b([^>]*?)(?:\/>|>([\s\S]*?)<\/c>)/g;
    let rm;

    while ((rm = rowRe.exec(xmlText)) !== null) {
      const rowContent = rm[1];
      const rowArr = [];
      let fallbackCol = 0;
      let hasAnyValue = false;

      cellRe.lastIndex = 0;
      let cm;
      while ((cm = cellRe.exec(rowContent)) !== null) {
        const attrs = cm[1];
        const inner = cm[2] || "";

        const refMatch = /\br="([A-Za-z]+\d+)"/.exec(attrs);
        const colIdx = refMatch ? colRefToIndex(refMatch[1]) : fallbackCol;
        fallbackCol = colIdx + 1;

        if (!inner) continue;

        const tMatch = /\bt="([^"]+)"/.exec(attrs);
        const cellType = tMatch ? tMatch[1] : "";
        const sMatch = /\bs="(\d+)"/.exec(attrs);
        const styleIdx = sMatch ? Number(sMatch[1]) : -1;

        let value = "";
        if (cellType === "inlineStr") {
          const tMatches = inner.match(/<t(?:\s[^>]*)?>([\s\S]*?)<\/t>/g);
          if (tMatches) {
            value = tMatches
              .map((seg) => decodeXmlEntities(seg.replace(/^<t[^>]*>|<\/t>$/g, "")))
              .join("");
          }
        } else {
          const vMatch = /<v\b[^>]*>([\s\S]*?)<\/v>/.exec(inner);
          if (!vMatch) continue;
          const rawVal = decodeXmlEntities(vMatch[1]);
          if (cellType === "s") {
            value = sharedStrings[Number(rawVal)] ?? "";
          } else if (cellType === "b") {
            value = rawVal === "1" ? "TRUE" : "FALSE";
          } else if (cellType === "str" || cellType === "e") {
            value = rawVal;
          } else if (styleIdx >= 0 && dateStyleFlags[styleIdx]) {
            value = excelSerialToString(rawVal);
          } else {
            value = rawVal;
          }
        }

        if (value !== "") hasAnyValue = true;
        rowArr[colIdx] = value;
        if (colIdx + 1 > maxCol) maxCol = colIdx + 1;
      }

      if (hasAnyValue) {
        rows.push(rowArr);
      }
    }

    if (rows.length === 0) {
      return { headers: [], rows: [] };
    }

    // Normalize row lengths & treat first non-empty row as header
    const headers = [];
    const headerRow = rows[0];
    for (let c = 0; c < maxCol; c++) {
      headers.push(String(headerRow[c] ?? "").trim() || `Column ${c + 1}`);
    }

    const dataRows = rows.slice(1).map((r) => {
      const out = new Array(maxCol);
      for (let c = 0; c < maxCol; c++) {
        out[c] = r[c] == null ? "" : String(r[c]).trim();
      }
      return out;
    });

    return { headers, rows: dataRows };
  }

  async function openXlsx(buffer) {
    const entries = readZipIndex(buffer);
    const workbookXml = await extractZipText(buffer, entries, "xl/workbook.xml");
    if (!workbookXml) {
      throw new Error("Could not find xl/workbook.xml inside .xlsx file.");
    }

    const relsXml = (await extractZipText(buffer, entries, "xl/_rels/workbook.xml.rels")) || "";
    const relsDoc = new DOMParser().parseFromString(relsXml, "application/xml");
    const relMap = new Map();
    const relNodes = relsDoc.getElementsByTagName("Relationship");
    for (let i = 0; i < relNodes.length; i++) {
      const rel = relNodes[i];
      const id = rel.getAttribute("Id");
      let target = (rel.getAttribute("Target") || "").replace(/\\/g, "/");
      if (target.startsWith("/")) {
        target = target.slice(1);
      } else if (!target.toLowerCase().startsWith("xl/")) {
        target = "xl/" + target.replace(/^\.\//, "");
      }
      if (id) relMap.set(id, target);
    }

    const wbDoc = new DOMParser().parseFromString(workbookXml, "application/xml");
    const sheets = [];
    const sheetNodes = wbDoc.getElementsByTagName("sheet");
    for (let i = 0; i < sheetNodes.length; i++) {
      const sheetNode = sheetNodes[i];
      const name = sheetNode.getAttribute("name") || `Sheet${i + 1}`;
      const rid =
        sheetNode.getAttribute("r:id") ||
        sheetNode.getAttributeNS("http://schemas.openxmlformats.org/officeDocument/2006/relationships", "id");
      const target = relMap.get(rid) || `xl/worksheets/sheet${i + 1}.xml`;
      sheets.push({ name, path: target });
    }

    if (sheets.length === 0) {
      throw new Error("No sheets found in workbook.");
    }

    // Lazily parse shared strings & styles once
    let sharedStrings = null;
    let dateStyleFlags = null;

    return {
      format: "xlsx",
      sheetNames: sheets.map((s) => s.name),
      async loadSheet(sheetName) {
        const sheet = sheets.find((s) => s.name === sheetName) || sheets[0];
        if (sharedStrings === null) {
          const ssXml = await extractZipText(buffer, entries, "xl/sharedStrings.xml");
          sharedStrings = parseSharedStrings(ssXml);
        }
        if (dateStyleFlags === null) {
          const stylesXml = await extractZipText(buffer, entries, "xl/styles.xml");
          dateStyleFlags = parseDateStyles(stylesXml);
        }
        const sheetXml = await extractZipText(buffer, entries, sheet.path);
        if (!sheetXml) {
          throw new Error(`Sheet XML not found: ${sheet.path}`);
        }
        return parseSheetXml(sheetXml, sharedStrings, dateStyleFlags);
      },
    };
  }

  // ---------------------------------------------------------------------------
  // SpreadsheetML (.xls XML) & HTML Table (.xls) Parsing
  // ---------------------------------------------------------------------------
  function openXmlSpreadsheet(text) {
    const doc = new DOMParser().parseFromString(text, "application/xml");
    const worksheets = Array.from(doc.getElementsByTagName("Worksheet"));
    if (worksheets.length === 0) {
      throw new Error("No worksheets found in XML .xls file.");
    }
    const sheets = worksheets.map((ws, i) => ({
      name: ws.getAttribute("ss:Name") || ws.getAttribute("name") || `Sheet${i + 1}`,
      node: ws,
    }));

    return {
      format: "xls-xml",
      sheetNames: sheets.map((s) => s.name),
      async loadSheet(sheetName) {
        const sheet = sheets.find((s) => s.name === sheetName) || sheets[0];
        const rows = [];
        let maxCol = 0;
        const rowNodes = Array.from(sheet.node.getElementsByTagName("Row"));
        rowNodes.forEach((rowNode) => {
          const rowArr = [];
          let colIdx = 0;
          Array.from(rowNode.getElementsByTagName("Cell")).forEach((cell) => {
            const idxAttr = cell.getAttribute("ss:Index") || cell.getAttribute("Index");
            if (idxAttr) colIdx = Number(idxAttr) - 1;
            const dataNode = cell.getElementsByTagName("Data")[0];
            rowArr[colIdx] = dataNode ? (dataNode.textContent || "").trim() : "";
            colIdx++;
          });
          if (rowArr.length > maxCol) maxCol = rowArr.length;
          if (rowArr.some((v) => String(v || "").trim() !== "")) rows.push(rowArr);
        });
        if (rows.length === 0) return { headers: [], rows: [] };
        const headers = Array.from({ length: maxCol }, (_, c) => String(rows[0][c] ?? "").trim() || `Column ${c + 1}`);
        const dataRows = rows.slice(1).map((r) => Array.from({ length: maxCol }, (_, c) => String(r[c] ?? "").trim()));
        return { headers, rows: dataRows };
      },
    };
  }

  function openHtmlTable(text) {
    const doc = new DOMParser().parseFromString(text, "text/html");
    const tables = Array.from(doc.querySelectorAll("table"));
    if (tables.length === 0) {
      throw new Error("No table found in HTML .xls file.");
    }
    return {
      format: "xls-html",
      sheetNames: tables.map((_, i) => `Table ${i + 1}`),
      async loadSheet(sheetName) {
        const idx = Math.max(0, Number(String(sheetName).replace(/\D+/g, "")) - 1);
        const table = tables[idx] || tables[0];
        const rows = Array.from(table.querySelectorAll("tr"))
          .map((tr) => Array.from(tr.querySelectorAll("th, td")).map((td) => td.textContent.trim()))
          .filter((r) => r.some((v) => v !== ""));
        if (rows.length === 0) return { headers: [], rows: [] };
        const maxCol = rows.reduce((m, r) => Math.max(m, r.length), 0);
        const headers = Array.from({ length: maxCol }, (_, c) => rows[0][c] || `Column ${c + 1}`);
        const dataRows = rows.slice(1).map((r) => Array.from({ length: maxCol }, (_, c) => r[c] ?? ""));
        return { headers, rows: dataRows };
      },
    };
  }

  // ---------------------------------------------------------------------------
  // CSV / TSV Parsing (auto delimiter)
  // ---------------------------------------------------------------------------
  function detectDelimiter(text) {
    const firstLine = text.split(/\r?\n/, 1)[0] || "";
    const counts = [
      { delim: ",", count: (firstLine.match(/,/g) || []).length },
      { delim: "\t", count: (firstLine.match(/\t/g) || []).length },
      { delim: ";", count: (firstLine.match(/;/g) || []).length },
    ];
    counts.sort((a, b) => b.count - a.count);
    return counts[0].count > 0 ? counts[0].delim : ",";
  }

  function parseDelimited(text) {
    const cleaned = text.replace(/^\uFEFF/, "");
    const delim = detectDelimiter(cleaned);
    const rows = [];
    let row = [];
    let field = "";
    let inQuotes = false;

    for (let i = 0; i < cleaned.length; i++) {
      const ch = cleaned[i];
      const next = cleaned[i + 1];
      if (inQuotes) {
        if (ch === '"' && next === '"') {
          field += '"';
          i++;
        } else if (ch === '"') {
          inQuotes = false;
        } else {
          field += ch;
        }
      } else {
        if (ch === '"') {
          inQuotes = true;
        } else if (ch === delim) {
          row.push(field);
          field = "";
        } else if (ch === "\r" && next === "\n") {
          row.push(field);
          rows.push(row);
          row = [];
          field = "";
          i++;
        } else if (ch === "\n" || ch === "\r") {
          row.push(field);
          rows.push(row);
          row = [];
          field = "";
        } else {
          field += ch;
        }
      }
    }
    if (field.length > 0 || row.length > 0) {
      row.push(field);
      rows.push(row);
    }

    const nonEmpty = rows.filter((r) => r.some((cell) => String(cell).trim() !== ""));
    if (nonEmpty.length === 0) return { headers: [], rows: [] };
    const maxCol = nonEmpty.reduce((m, r) => Math.max(m, r.length), 0);
    const headers = Array.from({ length: maxCol }, (_, c) => String(nonEmpty[0][c] ?? "").trim() || `Column ${c + 1}`);
    const dataRows = nonEmpty.slice(1).map((r) => Array.from({ length: maxCol }, (_, c) => String(r[c] ?? "").trim()));
    return { headers, rows: dataRows };
  }

  // ---------------------------------------------------------------------------
  // Public Entry Point
  // ---------------------------------------------------------------------------
  async function parseFile(file) {
    const ext = (file.name.split(".").pop() || "").toLowerCase();
    const buffer = await file.arrayBuffer();
    const headBytes = new Uint8Array(buffer, 0, Math.min(8, buffer.byteLength));

    // Check magic bytes: PK (0x50 0x4B) -> real ZIP/.xlsx/.xlsm
    if (headBytes[0] === 0x50 && headBytes[1] === 0x4b) {
      return openXlsx(buffer);
    }

    // Legacy binary Excel (.xls OLE Compound File: D0 CF 11 E0)
    if (headBytes[0] === 0xd0 && headBytes[1] === 0xcf && headBytes[2] === 0x11 && headBytes[3] === 0xe0) {
      throw new Error(
        "Legacy binary Excel (.xls 97–2003) is not supported directly offline. Please open it in Excel and Save As .xlsx or .csv, then import again."
      );
    }

    const text = textDecoder.decode(buffer);
    const trimmed = text.replace(/^\uFEFF/, "").trimStart().slice(0, 500).toLowerCase();

    if (ext === "xls" || trimmed.includes("schemas-microsoft-com:office:spreadsheet") || trimmed.includes("<workbook")) {
      if (trimmed.includes("<table") || trimmed.includes("<html")) {
        return openHtmlTable(text);
      }
      if (trimmed.includes("<workbook") || trimmed.includes("schemas-microsoft-com:office:spreadsheet")) {
        return openXmlSpreadsheet(text);
      }
    }

    if (trimmed.startsWith("<html") || (ext === "xls" && trimmed.includes("<table"))) {
      return openHtmlTable(text);
    }

    // Default: CSV / TSV
    const parsed = parseDelimited(text);
    return {
      format: "csv",
      sheetNames: ["CSV Data"],
      async loadSheet() {
        return parsed;
      },
    };
  }

  window.FileImporter = {
    parseFile,
    excelSerialToString,
  };
})();
