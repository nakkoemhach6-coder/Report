(() => {
  "use strict";

  const STORAGE_KEY = "lc_report_records_v2";
  const PREFS_KEY = "lc_report_prefs_v5";

  // ---------------------------------------------------------------------------
  // Translations (EN / Khmer / Both)
  // ---------------------------------------------------------------------------
  const I18N = {
    appTitle: {
      en: "LC Daily Data Manager",
      km: "កម្មវិធីគ្រប់គ្រងទិន្នន័យ LC ប្រចាំថ្ងៃ",
      both: "LC Daily Data Manager · គ្រប់គ្រងទិន្នន័យប្រចាំថ្ងៃ",
    },
    appSubtitle: {
      en: "LC Nov.1 Format · Production & Shipment Tracking",
      km: "ទម្រង់ LC Nov.1 · តាមដានការផលិត និងការដឹកជញ្ជូន",
      both: "LC Nov.1 Format · Production & Shipment Tracking",
    },
    importOrders: { en: "Import Orders", km: "នាំចូល Order (ទាំងអស់)", both: "Import Orders" },
    importPacking: {
      en: "Import Packing / Packplan",
      km: "នាំចូល Packing / Packplan",
      both: "Import Packing / Packplan",
    },
    addRecord: { en: "Add Record", km: "បន្ថែមទិន្នន័យ", both: "Add Record · បន្ថែម" },
    kpiTotalRows: { en: "Matching Rows", km: "ចំនួនជួរត្រូវគ្នា", both: "Matching Rows · ជួរត្រូវគ្នា" },
    kpiTotalQty: { en: "Total Qty", km: "បរិមាណ Qty សរុប", both: "Total Qty · បរិមាណសរុប" },
    kpiUniqueOrders: { en: "Unique PO / Styles", km: "PO / Style សរុប", both: "Unique PO / Styles" },
    kpiAbnormal: { en: "Abnormal Data", km: "ទិន្នន័យខុសប្រក្រតី", both: "Abnormal · ខុសប្រក្រតី" },
    kpiAbnormalHint: { en: "Click to inspect", km: "ចុចដើម្បីពិនិត្យ", both: "Click to inspect · ចុចពិនិត្យ" },
    searchFilterTitle: {
      en: "Search / Filter data",
      km: "ស្វែងរក / ច្រោះទិន្នន័យ",
      both: "Search / Filter data · ស្វែងរក និងច្រោះទិន្នន័យ",
    },
    columnsBtn: { en: "Columns", km: "ជួរឈរ", both: "Columns" },
    toggleColumns: { en: "Show / Hide Columns (41)", km: "បង្ហាញ / លាក់ជួរឈរ (41)", both: "Show / Hide Columns (41)" },
    coreCols: { en: "Core only", km: "ជួរសំខាន់ៗ", both: "Core only" },
    resetWidths: { en: "Reset widths", km: "កំណត់ទំហំដើម", both: "Reset widths" },
    showAll: { en: "Show all", km: "បង្ហាញទាំងអស់", both: "Show all" },
    resetDemo: { en: "Reset Sample", km: "កំណត់គំរូឡើងវិញ", both: "Reset Sample" },
    lblPo: { en: "PO Number", km: "PO Number", both: "PO Number" },
    lblBuyNumber: { en: "Buy Number", km: "Buy Number", both: "Buy Number" },
    lblCreateDate: { en: "Create Date", km: "ថ្ងៃបង្កើត", both: "Create Date" },
    phBuyNumber: { en: "Buy Number", km: "Buy Number", both: "Buy Number" },
    lblStyle: { en: "Style", km: "Style", both: "Style" },
    tabTable: { en: "Data Table", km: "តារាងទិន្នន័យ", both: "Data Table · តារាងទិន្នន័យ" },
    tabDashboard: { en: "Dashboard", km: "ផ្ទាំងសង្ខេប", both: "Dashboard · ផ្ទាំងសង្ខេប" },
    dashTitle: { en: "Daily Production Dashboard", km: "ផ្ទាំងសង្ខេបផលិតកម្មប្រចាំថ្ងៃ", both: "Daily Production Dashboard" },
    dashSubtitle: {
      en: "Live overview of Packing List & Packplan progress by date, Buy Number, and ShipTo.",
      km: "ទិដ្ឋភាពសង្ខេបនៃវឌ្ឍនភាព Packing List & Packplan តាមថ្ងៃ, Buy Number និង ShipTo។",
      both: "Live overview of Packing List & Packplan progress by date, Buy Number, and ShipTo.",
    },
    dashDailyChart: {
      en: "Daily Completion (Packing List vs Packplan)",
      km: "លទ្ធផលប្រចាំថ្ងៃ (Packing List ធៀបនឹង Packplan)",
      both: "Daily Completion (Packing List vs Packplan)",
    },
    dashCompletionRate: { en: "Completion Rate", km: "ភាគរយសម្រេចបាន", both: "Completion Rate" },
    dashBuyProgress: {
      en: "Top Buy Numbers (click to filter table)",
      km: "Buy Number ធំៗ (ចុចដើម្បីមើលក្នុងតារាង)",
      both: "Top Buy Numbers (click to filter table)",
    },
    dashDailyTable: {
      en: "Recent Daily Summary (click date to filter)",
      km: "សង្ខេបប្រចាំថ្ងៃថ្មីៗ (ចុចថ្ងៃដើម្បីមើល)",
      both: "Recent Daily Summary (click date to filter)",
    },
    dashShipTo: { en: "Top ShipTo Destinations", km: "គោលដៅ ShipTo សំខាន់ៗ", both: "Top ShipTo Destinations" },
    dashSeason: { en: "Season Summary", km: "សង្ខេបតាម Season", both: "Season Summary" },
    lblJobNo: { en: "JobNo", km: "JobNo", both: "JobNo" },
    phJobNo: { en: "JobNo", km: "JobNo", both: "JobNo" },
    lblPackingDate: { en: "Packing List Create Date", km: "ថ្ងៃបង្កើត Packing List", both: "Packing List Create Date" },
    lblPackplanDate: { en: "Packplan Create Date", km: "ថ្ងៃបង្កើត Packplan", both: "Packplan Create Date" },
    lblAbnormal: { en: "Abnormal Data", km: "ទិន្នន័យខុសប្រក្រតី", both: "Abnormal Data" },
    groupByPoItem: {
      en: "Group PO Number + PoItem (Sum Qty)",
      km: "បូកសរុប PO Number + PoItem (1 បន្ទាត់)",
      both: "Group PO Number + PoItem (Sum Qty)",
    },
    phPo: { en: "PO Number", km: "លេខ PO", both: "PO Number" },
    phStyle: { en: "Style", km: "Style / ម៉ូដ", both: "Style" },
    optAllSeasons: { en: "-- All Seasons --", km: "-- Season ទាំងអស់ --", both: "-- All Seasons --" },
    optAbnAll: {
      en: "Abnormal data: show all",
      km: "ទិន្នន័យខុសប្រក្រតី: បង្ហាញទាំងអស់",
      both: "Abnormal data: show all",
    },
    optAbnOnly: {
      en: "Abnormal data: abnormal only",
      km: "ទិន្នន័យខុសប្រក្រតី: តែខុសប្រក្រតី",
      both: "Abnormal data: abnormal only",
    },
    optAbnNormal: {
      en: "Abnormal data: normal only",
      km: "ទិន្នន័យខុសប្រក្រតី: តែទិន្នន័យធម្មតា",
      both: "Abnormal data: normal only",
    },
    searchBtn: { en: "Search", km: "ស្វែងរក", both: "Search" },
    clearFilters: { en: "Clear filters", km: "លុបការច្រោះ", both: "Clear filters" },
    exportExcel: { en: "Export Excel", km: "នាំចេញ Excel", both: "Export Excel" },
    printBtn: { en: "Print", km: "បោះពុម្ព", both: "Print" },
    clearPackplanBtn: {
      en: "Clear Packplan",
      km: "លុប Packplan",
      both: "Clear Packplan",
    },
    highlightAbnormal: { en: "Highlight abnormal", km: "បន្លិចទិន្នន័យខុសប្រក្រតី", both: "Highlight abnormal" },
    emptyTitle: { en: "No matching records found", km: "មិនមានទិន្នន័យត្រូវគ្នាទេ", both: "No matching records found" },
    emptyDesc: {
      en: "Try clearing your filters or import your LC Nov.1.xlsx file.",
      km: "សូមសាកល្បងលុបការច្រោះ ឬនាំចូលឯកសារ LC Nov.1.xlsx។",
      both: "Try clearing your filters or import your LC Nov.1.xlsx file.",
    },
    rowsPerPage: { en: "Rows per page:", km: "ចំនួនជួរក្នុងមួយទំព័រ:", both: "Rows per page:" },
    allRows: { en: "All", km: "ទាំងអស់", both: "All" },
    modalRecordHint: {
      en: "Enter LC Nov.1 order details below.",
      km: "បំពេញព័ត៌មានទិន្នន័យ LC Nov.1 ខាងក្រោម។",
      both: "Enter LC Nov.1 order details below.",
    },
    cancelBtn: { en: "Cancel", km: "បោះបង់", both: "Cancel" },
    saveBtn: { en: "Save Record", km: "រក្សាទុក", both: "Save Record" },
    importTitle: { en: "Import Excel / CSV Data", km: "នាំចូលទិន្នន័យ Excel / CSV", both: "Import Excel / CSV Data" },
    importHint: {
      en: "Supports .xlsx, .xls (XML/HTML), .csv, and .tsv — runs 100% offline.",
      km: "គាំទ្រឯកសារ .xlsx, .xls, .csv និង .tsv — ដំណើរការ Offline 100%។",
      both: "Supports .xlsx, .xls (XML/HTML), .csv, and .tsv — runs 100% offline.",
    },
    dropChoose: { en: "Click to choose Excel / CSV file", km: "ចុចជ្រើសរើសឯកសារ Excel / CSV", both: "Click to choose Excel / CSV file" },
    orDrag: { en: "or drag & drop here", km: "ឬទាញទម្លាក់ទីនេះ", both: "or drag & drop here" },
    sheetLabel: { en: "Worksheet / Sheet", km: "សន្លឹកការងារ (Sheet)", both: "Worksheet / Sheet" },
    importModeLabel: { en: "Import Mode", km: "របៀបនាំចូល", both: "Import Mode" },
    dupModeLabel: { en: "Duplicate PO + PoItem", km: "កាត់ទិន្នន័យជាន់ PO + PoItem", both: "Duplicate PO + PoItem" },
    dupSmart: {
      en: "Cut duplicates (keep sizes)",
      km: "កាត់ PO+PoItem ជាន់ (រក្សា Size)",
      both: "Cut duplicates (keep sizes)",
    },
    dupStrict: {
      en: "Cut all duplicate PO+PoItem (1 row)",
      km: "កាត់ជាន់ទាំងអស់ (1 PO+PoItem = 1 ជួរ)",
      both: "Cut all duplicate PO+PoItem (1 row)",
    },
    dupNone: { en: "Keep all rows", km: "រក្សាទុកទាំងអស់", both: "Keep all rows" },
    importAppend: { en: "Append to existing rows", km: "បន្ថែមពីលើទិន្នន័យចាស់", both: "Append to existing rows" },
    importReplace: { en: "Replace all rows", km: "ជំនួសទិន្នន័យទាំងអស់", both: "Replace all rows" },
    mappingSummary: {
      en: "Column Mapping (Auto-matched — click to customize)",
      km: "ការផ្គូផ្គងជួរឈរ (ផ្គូផ្គងស្វ័យប្រវត្តិ — ចុចកែប្រែបាន)",
      both: "Column Mapping (Auto-matched — click to customize)",
    },
    previewTitle: { en: "Preview (first 5 rows)", km: "មើលជាមុន (5 ជួរដំបូង)", both: "Preview (first 5 rows)" },
    autoDetectHint: {
      en: "Matches all LC Nov.1.xlsx headers & auto-fills Packing / Packplan Create Dates.",
      km: "ផ្គូផ្គងក្បាលជួរឈរ LC Nov.1.xlsx និងបំពេញថ្ងៃបង្កើត Packing / Packplan ដោយស្វ័យប្រវត្តិ។",
      both: "Matches all LC Nov.1.xlsx headers & auto-fills Packing / Packplan Create Dates.",
    },
    downloadTemplate: { en: "Download CSV Template", km: "ទាញយកគំរូ CSV", both: "Download CSV Template" },
    importNow: { en: "Import Data", km: "នាំចូលទិន្នន័យ", both: "Import Data" },
  };

  // ---------------------------------------------------------------------------
  // All 41 Columns (user-requested order first, remaining LC Nov.1 after)
  // ---------------------------------------------------------------------------
  const COLUMNS = [
    // Requested front columns (1–20)
    { key: "poNumber", label: "PO Number", type: "mono", core: true, requiredForNormal: true, group: "Order Info" },
    { key: "poItem", label: "PoItem", type: "text", core: true, group: "Order Info" },
    { key: "salesOrder", label: "Sales Order", type: "mono", core: true, requiredForNormal: true, group: "Order Info" },
    { key: "li", label: "Li", type: "mono", core: true, group: "Order Info" },
    { key: "size", label: "Size", type: "text", core: true, group: "Order Info" },
    { key: "qty", label: "Qty", type: "number", sum: true, core: true, group: "Order Info" },
    { key: "custNoKnref", label: "CustNo(KNREF)", type: "mono", core: true, group: "Customer & Shipping" },
    { key: "custOrderNo", label: "Cust Order No", type: "mono", core: true, group: "Customer & Shipping" },
    { key: "shipTo", label: "ShipTo", type: "text", core: true, group: "Customer & Shipping" },
    { key: "style", label: "Style", type: "text", core: true, requiredForNormal: true, group: "Product & Style" },
    { key: "jobNo", label: "JobNo", type: "mono", core: true, requiredForNormal: true, group: "Product & Style" },
    { key: "combi", label: "Combi", type: "text", core: true, group: "Product & Style" },
    { key: "season", label: "Season", type: "text", core: true, group: "Product & Style" },
    { key: "buyNumber", label: "Buy Number", type: "mono", core: true, group: "Product & Style" },
    { key: "fashionAttribute01", label: "FashionAttibute01", type: "text", core: true, group: "Product & Style" },
    { key: "fashionAttribute02", label: "FashionAttibute02", type: "text", core: true, group: "Product & Style" },
    { key: "packingNo", label: "Packing No", type: "mono", core: true, group: "Packing & Dates" },
    { key: "packplanNo", label: "Packplan NO", type: "mono", core: true, group: "Packing & Dates" },
    { key: "packingListCreateDate", label: "Packing List Create Date", type: "mono", core: true, group: "Packing & Dates" },
    { key: "packplanCreateDate", label: "Packplan Create Date", type: "mono", core: true, group: "Packing & Dates" },
    // Remaining columns (21–41)
    { key: "mark", label: "Mark", type: "text", core: false, group: "Other Details" },
    { key: "deliveryDate", label: "DeliveryDate", type: "mono", core: false, group: "Other Details" },
    { key: "deliveryDateShipment", label: "DeliveryDate(Shipment)", type: "mono", core: false, group: "Other Details" },
    { key: "uom", label: "UOM", type: "text", core: false, group: "Other Details" },
    { key: "fgStock", label: "FG Stock", type: "text", core: false, group: "Other Details" },
    { key: "fgGeneric", label: "FG(Generic)", type: "mono", core: false, group: "Other Details" },
    { key: "materialNumber", label: "Material Number", type: "mono", core: false, group: "Other Details" },
    { key: "shipMode", label: "ShipMode", type: "text", core: false, group: "Other Details" },
    { key: "productionOrder", label: "Production Order", type: "mono", core: false, group: "Other Details" },
    { key: "orderType", label: "OrderType", type: "badge-soft", core: false, group: "Other Details" },
    { key: "soliCategory", label: "SOLI Category", type: "text", core: false, group: "Other Details" },
    { key: "sapRefDoc", label: "SAPRefDoc", type: "mono", core: false, group: "SAP & Reference" },
    { key: "sapRefItem", label: "SAPRefItem", type: "mono", core: false, group: "SAP & Reference" },
    { key: "osapRefDoc", label: "OSAPRefDoc", type: "mono", core: false, group: "SAP & Reference" },
    { key: "osapRefItem", label: "OSAPRefItem", type: "mono", core: false, group: "SAP & Reference" },
    { key: "rejectReason", label: "Reject Reason", type: "text", core: false, group: "SAP & Reference" },
    { key: "rejectDesc", label: "Reject Desc", type: "text", core: false, group: "SAP & Reference" },
    { key: "changedLog", label: "Changed Log", type: "text", core: false, group: "SAP & Reference" },
    { key: "deliveryNo", label: "DeliveryNo", type: "mono", core: false, group: "SAP & Reference" },
    { key: "invoiceNo", label: "InvoiceNo", type: "mono", core: false, group: "SAP & Reference" },
    { key: "orderReason", label: "OrderReason", type: "text", core: false, group: "SAP & Reference" },
  ];

  // Auto-mapping lookup normalized by lowercase alphanumeric header
  function normalizeHeader(h) {
    return String(h || "")
      .toLowerCase()
      .replace(/[^a-z0-9]/g, "");
  }

  const HEADER_ALIASES = {};
  COLUMNS.forEach((c) => {
    HEADER_ALIASES[normalizeHeader(c.label)] = c.key;
  });
  // Handle common minor spelling variations (e.g., FashionAttribute01 with 'r')
  HEADER_ALIASES.fashionattribute01 = "fashionAttribute01";
  HEADER_ALIASES.fashionattribute02 = "fashionAttribute02";
  HEADER_ALIASES.orderqty = "qty";
  HEADER_ALIASES.quantity = "qty";
  HEADER_ALIASES.soli = "li";
  HEADER_ALIASES.tsize = "size";
  HEADER_ALIASES.csize = "size";
  // Packing / Packplan aliases (explicit separation so Packing No never maps to Packplan NO)
  HEADER_ALIASES.packingno = "packingNo";
  HEADER_ALIASES.packing = "packingNo";
  HEADER_ALIASES.packingnum = "packingNo";
  HEADER_ALIASES.packingnumber = "packingNo";
  HEADER_ALIASES.packinglist = "packingNo";
  HEADER_ALIASES.packinglistno = "packingNo";
  HEADER_ALIASES.packinglistnum = "packingNo";
  HEADER_ALIASES.packinglistnumber = "packingNo";
  HEADER_ALIASES.plno = "packingNo";
  HEADER_ALIASES.plnum = "packingNo";
  HEADER_ALIASES.plnumber = "packingNo";
  HEADER_ALIASES.pkl = "packingNo";
  HEADER_ALIASES.pklno = "packingNo";
  HEADER_ALIASES.packplanno = "packplanNo";
  HEADER_ALIASES.packplan = "packplanNo";
  HEADER_ALIASES.packplannum = "packplanNo";
  HEADER_ALIASES.packplannumber = "packplanNo";
  HEADER_ALIASES.packingplan = "packplanNo";
  HEADER_ALIASES.packingplanno = "packplanNo";
  HEADER_ALIASES.packingplannumber = "packplanNo";
  HEADER_ALIASES.ppno = "packplanNo";
  HEADER_ALIASES.ppnum = "packplanNo";
  HEADER_ALIASES.ppnumber = "packplanNo";
  HEADER_ALIASES.packinglistcreatedate = "packingListCreateDate";
  HEADER_ALIASES.packingcreatedate = "packingListCreateDate";
  HEADER_ALIASES.packinglistdate = "packingListCreateDate";
  HEADER_ALIASES.plcreatedate = "packingListCreateDate";
  HEADER_ALIASES.packplancreatedate = "packplanCreateDate";
  HEADER_ALIASES.packplandate = "packplanCreateDate";
  HEADER_ALIASES.ppcreatedate = "packplanCreateDate";
  HEADER_ALIASES.packingplancreatedate = "packplanCreateDate";

  function todayDateStr() {
    const d = new Date();
    const pad = (n) => String(n).padStart(2, "0");
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  }

  // Returns false for blank, 0, #N/A, Excel error strings, N/A, "-", null/none
  function isValidDocNo(val) {
    const s = String(val ?? "").trim();
    if (!s) return false;
    if (/^0+(?:\.0+)?$/.test(s)) return false;
    if (/^#(n\/a|ref!|value!|name\?|div\/0!|null!|num!|error!)$/i.test(s)) return false;
    const lower = s.toLowerCase();
    if (lower === "n/a" || lower === "na" || lower === "none" || lower === "null" || lower === "undefined") {
      return false;
    }
    if (/^-+$/.test(s)) return false;
    return true;
  }

  function isValidDateValue(val) {
    return isValidDocNo(val);
  }

  // Returns normalized PO Number + PoItem key (used to lock create dates & deduplicate)
  function getPoItemKey(rec) {
    const po = String(rec.poNumber || "").trim().toLowerCase();
    const item = String(rec.poItem || "").trim().toLowerCase();
    if (!po && !item) return "";
    return `${po}||${item}`;
  }

  // Builds lookup map of existing Packing/Packplan numbers & LOCKED create dates keyed by PO Number + PoItem.
  // If multiple rows share the same PO+PoItem, keeps the earliest valid date for each field.
  function buildExistingDateIndex() {
    const map = new Map();
    state.records.forEach((rec) => {
      const k = getPoItemKey(rec);
      if (!k) return;
      const cur = map.get(k) || {
        packingNo: "",
        packplanNo: "",
        packingListCreateDate: "",
        packplanCreateDate: "",
      };
      const plNo = isValidDocNo(rec.packingNo) ? String(rec.packingNo).trim() : "";
      const ppNo = isValidDocNo(rec.packplanNo) ? String(rec.packplanNo).trim() : "";
      const plDate = isValidDateValue(rec.packingListCreateDate) ? String(rec.packingListCreateDate).trim() : "";
      const ppDate = isValidDateValue(rec.packplanCreateDate) ? String(rec.packplanCreateDate).trim() : "";

      if (plNo && !cur.packingNo) cur.packingNo = plNo;
      if (ppNo && !cur.packplanNo) cur.packplanNo = ppNo;
      if (plDate && (!cur.packingListCreateDate || plDate < cur.packingListCreateDate)) {
        cur.packingListCreateDate = plDate;
      }
      if (ppDate && (!cur.packplanCreateDate || ppDate < cur.packplanCreateDate)) {
        cur.packplanCreateDate = ppDate;
      }
      map.set(k, cur);
    });
    return map;
  }

  // Automatically stamps today's date ONLY on first upload of a valid Packing No / Packplan NO
  // (never for blank, 0, #N/A, or Excel errors).
  // Once a PO Number + PoItem already has a saved Create Date, subsequent uploads NEVER change it.
  function applyAutoCreateDates(rec, existingIndex = null, todayStr = todayDateStr()) {
    const packingNo = String(rec.packingNo || "").trim();
    const packplanNo = String(rec.packplanNo || "").trim();
    const prev = existingIndex ? existingIndex.get(getPoItemKey(rec)) : null;

    // Packing List Create Date: locked permanently once set for PO Number + PoItem
    if (prev && isValidDateValue(prev.packingListCreateDate)) {
      rec.packingListCreateDate = prev.packingListCreateDate;
    } else if (!isValidDocNo(packingNo)) {
      rec.packingListCreateDate = "";
    } else if (!isValidDateValue(rec.packingListCreateDate)) {
      rec.packingListCreateDate = todayStr;
    }

    // Packplan Create Date: locked permanently once set for PO Number + PoItem
    if (prev && isValidDateValue(prev.packplanCreateDate)) {
      rec.packplanCreateDate = prev.packplanCreateDate;
    } else if (!isValidDocNo(packplanNo)) {
      rec.packplanCreateDate = "";
    } else if (!isValidDateValue(rec.packplanCreateDate)) {
      rec.packplanCreateDate = todayStr;
    }

    return rec;
  }

  // ---------------------------------------------------------------------------
  // Realistic Sample Rows matching LC Nov.1.xlsx structure
  // ---------------------------------------------------------------------------
  function makeEmptyRecord(overrides = {}) {
    const rec = { id: makeId() };
    COLUMNS.forEach((c) => {
      rec[c.key] = c.type === "number" ? 0 : "";
    });
    return { ...rec, ...overrides };
  }

  const SAMPLE_RECORDS = [
    makeEmptyRecord({
      id: "lc1",
      mark: "0",
      deliveryDate: "2027-02-07",
      salesOrder: "1000586644",
      li: "20",
      poNumber: "4502545406",
      combi: "KV1464",
      poItem: "1",
      qty: 29,
      uom: "PC",
      fgGeneric: "7000224584",
      materialNumber: "7000224584003",
      shipTo: "CH",
      shipMode: "SEA COLLECT",
      productionOrder: "502057238",
      jobNo: "SOKK26ADB0142",
      season: "SP27",
      style: "S2706GHTM620Y",
      orderType: "XMTO",
      size: "128",
      soliCategory: "XMTO",
      orderReason: "BLK",
      fashionAttribute01: "UNISEX",
      fashionAttribute02: "JUNIOR",
      buyNumber: "261102IN45",
    }),
    makeEmptyRecord({
      id: "lc2",
      mark: "0",
      deliveryDate: "2027-02-07",
      salesOrder: "1000586644",
      li: "50",
      poNumber: "4502545406",
      combi: "KV1464",
      poItem: "1",
      qty: 128,
      uom: "PC",
      fgGeneric: "7000224584",
      materialNumber: "7000224584006",
      shipTo: "CH",
      shipMode: "SEA COLLECT",
      productionOrder: "502057223",
      jobNo: "SOKK26ADB0142",
      season: "SP27",
      style: "S2706GHTM620Y",
      orderType: "XMTO",
      size: "164",
      soliCategory: "XMTO",
      orderReason: "BLK",
      fashionAttribute01: "UNISEX",
      fashionAttribute02: "JUNIOR",
      buyNumber: "261102IN45",
    }),
    makeEmptyRecord({
      id: "lc3",
      mark: "0",
      deliveryDate: "2027-02-07",
      salesOrder: "1000586644",
      li: "10",
      poNumber: "4502545406",
      combi: "KV1464",
      poItem: "1",
      qty: 9,
      uom: "PC",
      fgGeneric: "7000224584",
      materialNumber: "7000224584002",
      shipTo: "CH",
      shipMode: "SEA COLLECT",
      productionOrder: "502057231",
      jobNo: "SOKK26ADB0142",
      season: "SP27",
      style: "S2706GHTM620Y",
      orderType: "XMTO",
      size: "116",
      soliCategory: "XMTO",
      orderReason: "BLK",
      fashionAttribute01: "UNISEX",
      fashionAttribute02: "JUNIOR",
      buyNumber: "261102IN45",
    }),
    makeEmptyRecord({
      id: "lc4",
      mark: "0",
      deliveryDate: "2027-02-07",
      salesOrder: "1000586644",
      li: "30",
      poNumber: "4502545406",
      combi: "KV1464",
      poItem: "1",
      qty: 68,
      uom: "PC",
      fgGeneric: "7000224584",
      materialNumber: "7000224584004",
      shipTo: "CH",
      shipMode: "SEA COLLECT",
      productionOrder: "502057228",
      jobNo: "SOKK26ADB0142",
      season: "SP27",
      style: "S2706GHTM620Y",
      orderType: "XMTO",
      size: "140",
      soliCategory: "XMTO",
      orderReason: "BLK",
      fashionAttribute01: "UNISEX",
      fashionAttribute02: "JUNIOR",
      buyNumber: "261102IN45",
    }),
  ];

  // ---------------------------------------------------------------------------
  // State
  // ---------------------------------------------------------------------------
  const state = {
    records: [],
    matchedRawCount: 0,
    filtered: [],
    selectedIds: new Set(),
    expandedGroups: new Set(),
    topFilters: {
      po: "",
      buyNumber: "",
      style: "",
      jobNo: "",
      packingDate: "",
      packplanDate: "",
      abnormal: "ALL",
    },
    activeView: "table", // "table" | "dashboard"
    dashMetric: "po", // "po" (primary) | "qty"
    dashSelectedDates: new Set(), // empty Set = ALL dates
    dashSelectedBuys: new Set(), // empty Set = ALL buy numbers
    colFilters: {},
    sortKey: "deliveryDate",
    sortDir: "desc",
    page: 1,
    pageSize: 50,
    editingId: null,
    dataAsOf: new Date(),
    importSession: {
      kind: "orders", // "orders" | "packing"
      workbook: null,
      headers: [],
      rawRows: [],
      mapping: [],
      fileName: "",
    },
    prefs: {
      theme: "light",
      lang: "both",
      highlightAbnormal: true,
      groupByPoItem: true,
      visibleCols: Object.fromEntries(COLUMNS.map((c) => [c.key, true])),
      colWidths: {},
    },
  };

  // ---------------------------------------------------------------------------
  // DOM Cache
  // ---------------------------------------------------------------------------
  const el = {
    themeToggle: document.getElementById("themeToggle"),
    langBtns: document.querySelectorAll(".lang-btn"),
    openImportOrdersBtn: document.getElementById("openImportOrdersBtn"),
    openImportPackingBtn: document.getElementById("openImportPackingBtn"),
    openAddBtn: document.getElementById("openAddBtn"),
    kpiTotalCard: document.getElementById("kpiTotalCard"),
    kpiRowsValue: document.getElementById("kpiRowsValue"),
    kpiRowsMeta: document.getElementById("kpiRowsMeta"),
    kpiQtyValue: document.getElementById("kpiQtyValue"),
    kpiQtyMeta: document.getElementById("kpiQtyMeta"),
    kpiPoCount: document.getElementById("kpiPoCount"),
    kpiStyleCount: document.getElementById("kpiStyleCount"),
    kpiSoMeta: document.getElementById("kpiSoMeta"),
    kpiAbnormalCard: document.getElementById("kpiAbnormalCard"),
    kpiAbnormalValue: document.getElementById("kpiAbnormalValue"),
    columnsToggleBtn: document.getElementById("columnsToggleBtn"),
    columnsPopover: document.getElementById("columnsPopover"),
    columnsList: document.getElementById("columnsList"),
    showCoreColsBtn: document.getElementById("showCoreColsBtn"),
    resetColWidthsBtn: document.getElementById("resetColWidthsBtn"),
    showAllColsBtn: document.getElementById("showAllColsBtn"),
    resetSampleBtn: document.getElementById("resetSampleBtn"),
    topFilterForm: document.getElementById("topFilterForm"),
    filterPo: document.getElementById("filterPo"),
    filterBuyNumber: document.getElementById("filterBuyNumber"),
    buyNumberList: document.getElementById("buyNumberList"),
    filterStyle: document.getElementById("filterStyle"),
    filterJobNo: document.getElementById("filterJobNo"),
    jobNoList: document.getElementById("jobNoList"),
    filterPackingDate: document.getElementById("filterPackingDate"),
    filterPackplanDate: document.getElementById("filterPackplanDate"),
    filterAbnormal: document.getElementById("filterAbnormal"),
    clearFiltersBtn: document.getElementById("clearFiltersBtn"),
    emptyClearBtn: document.getElementById("emptyClearBtn"),
    exportExcelBtn: document.getElementById("exportExcelBtn"),
    exportCsvBtn: document.getElementById("exportCsvBtn"),
    printBtn: document.getElementById("printBtn"),
    clearPackplanBtn: document.getElementById("clearPackplanBtn"),
    clearPackplanLabel: document.getElementById("clearPackplanLabel"),
    clearPackingListBtn: document.getElementById("clearPackingListBtn"),
    clearPackingListLabel: document.getElementById("clearPackingListLabel"),
    viewTabs: document.querySelectorAll(".view-tab"),
    tableKpiSection: document.getElementById("tableKpiSection"),
    tableMainCard: document.getElementById("tableMainCard"),
    dashboardView: document.getElementById("dashboardView"),
    dashDateMulti: document.getElementById("dashDateMulti"),
    dashDateBtn: document.getElementById("dashDateBtn"),
    dashDateBtnText: document.getElementById("dashDateBtnText"),
    dashDatePanel: document.getElementById("dashDatePanel"),
    dashDateList: document.getElementById("dashDateList"),
    dashBuyMulti: document.getElementById("dashBuyMulti"),
    dashBuyBtn: document.getElementById("dashBuyBtn"),
    dashBuyBtnText: document.getElementById("dashBuyBtnText"),
    dashBuyPanel: document.getElementById("dashBuyPanel"),
    dashBuyListMs: document.getElementById("dashBuyListMs"),
    dashMetricBtns: document.querySelectorAll("[data-dash-metric]"),
    dashKpiGrid: document.getElementById("dashKpiGrid"),
    dashDailyChart: document.getElementById("dashDailyChart"),
    dashDonuts: document.getElementById("dashDonuts"),
    dashBuyList: document.getElementById("dashBuyList"),
    dashDailyTable: document.getElementById("dashDailyTable"),
    dashShipToList: document.getElementById("dashShipToList"),
    dashSeasonList: document.getElementById("dashSeasonList"),
    deleteSelectedBtn: document.getElementById("deleteSelectedBtn"),
    deleteSelectedLabel: document.getElementById("deleteSelectedLabel"),
    groupByPoItemToggle: document.getElementById("groupByPoItemToggle"),
    highlightAbnormalToggle: document.getElementById("highlightAbnormalToggle"),
    statusText: document.getElementById("statusText"),
    activeChips: document.getElementById("activeChips"),
    tableColgroup: document.getElementById("tableColgroup"),
    tableHead: document.getElementById("tableHead"),
    tableBody: document.getElementById("tableBody"),
    tableFoot: document.getElementById("tableFoot"),
    emptyState: document.getElementById("emptyState"),
    pageSizeSelect: document.getElementById("pageSizeSelect"),
    pageInfo: document.getElementById("pageInfo"),
    prevPageBtn: document.getElementById("prevPageBtn"),
    nextPageBtn: document.getElementById("nextPageBtn"),
    recordModal: document.getElementById("recordModal"),
    recordModalTitle: document.getElementById("recordModalTitle"),
    recordForm: document.getElementById("recordForm"),
    recordFormGrid: document.getElementById("recordFormGrid"),
    modalAbnormalBanner: document.getElementById("modalAbnormalBanner"),
    modalAbnormalReasons: document.getElementById("modalAbnormalReasons"),
    importModal: document.getElementById("importModal"),
    importModalTitle: document.getElementById("importModalTitle"),
    importModeBanner: document.getElementById("importModeBanner"),
    importModeGroup: document.getElementById("importModeGroup"),
    importDupGroup: document.getElementById("importDupGroup"),
    csvDropzone: document.getElementById("csvDropzone"),
    csvFileInput: document.getElementById("csvFileInput"),
    selectedFileLabel: document.getElementById("selectedFileLabel"),
    importStatus: document.getElementById("importStatus"),
    importParsedPanel: document.getElementById("importParsedPanel"),
    importSheetSelect: document.getElementById("importSheetSelect"),
    importModeSelect: document.getElementById("importModeSelect"),
    importDupModeSelect: document.getElementById("importDupModeSelect"),
    importSummaryBar: document.getElementById("importSummaryBar"),
    mappingGrid: document.getElementById("mappingGrid"),
    importPreviewTable: document.getElementById("importPreviewTable"),
    downloadTemplateBtn: document.getElementById("downloadTemplateBtn"),
    confirmImportBtn: document.getElementById("confirmImportBtn"),
    toastContainer: document.getElementById("toastContainer"),
  };

  let formFields = {};

  // ---------------------------------------------------------------------------
  // Utilities
  // ---------------------------------------------------------------------------
  function escapeHtml(val) {
    return String(val ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function escapeXml(val) {
    return String(val ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatNumber(n) {
    const num = Number(n) || 0;
    return num.toLocaleString("en-US");
  }

  function formatTime(date) {
    const pad = (n) => String(n).padStart(2, "0");
    return `${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`;
  }

  function formatDateTime(date) {
    const pad = (n) => String(n).padStart(2, "0");
    return (
      `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ` +
      `${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`
    );
  }

  function makeId() {
    return "rec_" + Date.now().toString(36) + "_" + Math.random().toString(36).slice(2, 7);
  }

  function getAbnormalReasons(row) {
    const reasons = [];
    if (!String(row.salesOrder || "").trim()) reasons.push("Missing Sales Order");
    if (!String(row.poNumber || "").trim()) reasons.push("Missing PO Number");
    if (!String(row.jobNo || "").trim()) reasons.push("Missing JobNo");
    if (!String(row.style || "").trim()) reasons.push("Missing Style");
    if ((Number(row.qty) || 0) <= 0) reasons.push("Qty = 0");
    return reasons;
  }

  function isAbnormal(row) {
    return getAbnormalReasons(row).length > 0;
  }

  function getVisibleColumns() {
    return COLUMNS.filter((c) => state.prefs.visibleCols[c.key] !== false);
  }

  function showToast(message, type = "info") {
    const toast = document.createElement("div");
    toast.className = `toast ${type}`;
    toast.textContent = message;
    el.toastContainer.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transition = "opacity 0.2s ease";
      setTimeout(() => toast.remove(), 220);
    }, 3000);
  }

  // ---------------------------------------------------------------------------
  // Persistence (IndexedDB for large Excel files + localStorage fallback)
  // ---------------------------------------------------------------------------
  const IDB_NAME = "DailyReportDB_v2";
  const IDB_STORE = "kv";

  function openIdb() {
    return new Promise((resolve, reject) => {
      if (typeof indexedDB === "undefined") {
        reject(new Error("IndexedDB unavailable"));
        return;
      }
      const req = indexedDB.open(IDB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(IDB_STORE)) {
          db.createObjectStore(IDB_STORE);
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  async function idbGet(key) {
    const db = await openIdb();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(IDB_STORE, "readonly");
      const req = tx.objectStore(IDB_STORE).get(key);
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  async function idbSet(key, value) {
    const db = await openIdb();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(IDB_STORE, "readwrite");
      const req = tx.objectStore(IDB_STORE).put(value, key);
      req.onsuccess = () => resolve();
      req.onerror = () => reject(req.error);
    });
  }

  async function loadState() {
    try {
      const savedPrefs = JSON.parse(localStorage.getItem(PREFS_KEY) || "null");
      if (savedPrefs) {
        state.prefs = {
          ...state.prefs,
          ...savedPrefs,
          visibleCols: {
            ...state.prefs.visibleCols,
            ...(savedPrefs.visibleCols || {}),
          },
        };
      }
    } catch {
      // ignore corrupted prefs
    }

    function sanitizeLoadedRecords(list) {
      return list.map((raw) => {
        const rec = makeEmptyRecord(raw);
        if (!isValidDocNo(rec.packingNo)) rec.packingListCreateDate = "";
        if (!isValidDocNo(rec.packplanNo)) rec.packplanCreateDate = "";
        if (!isValidDateValue(rec.packingListCreateDate)) rec.packingListCreateDate = "";
        if (!isValidDateValue(rec.packplanCreateDate)) rec.packplanCreateDate = "";
        return rec;
      });
    }

    try {
      const idbRecords = await idbGet(STORAGE_KEY);
      if (Array.isArray(idbRecords)) {
        state.records = sanitizeLoadedRecords(idbRecords);
        return;
      }
    } catch {
      // fall through
    }

    try {
      const savedRecords = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
      if (Array.isArray(savedRecords)) {
        state.records = sanitizeLoadedRecords(savedRecords);
      } else {
        state.records = SAMPLE_RECORDS.map((r) => ({ ...r }));
        saveRecords();
      }
    } catch {
      state.records = SAMPLE_RECORDS.map((r) => ({ ...r }));
    }
  }

  function saveRecords() {
    state.dataAsOf = new Date();
    idbSet(STORAGE_KEY, state.records).catch(() => {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state.records));
      } catch {
        showToast("Browser storage is full — please export your data.", "warning");
      }
    });
  }

  function savePrefs() {
    try {
      localStorage.setItem(PREFS_KEY, JSON.stringify(state.prefs));
    } catch {
      // ignore
    }
  }

  // ---------------------------------------------------------------------------
  // Language & Theme
  // ---------------------------------------------------------------------------
  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.prefs.theme);
  }

  function applyLanguage() {
    const lang = state.prefs.lang;
    el.langBtns.forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.lang === lang);
    });
    document.querySelectorAll("[data-i18n]").forEach((node) => {
      const entry = I18N[node.dataset.i18n];
      if (entry) node.textContent = entry[lang] || entry.en;
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((node) => {
      const entry = I18N[node.dataset.i18nPlaceholder];
      if (entry) node.placeholder = entry[lang] || entry.en;
    });
  }

  // ---------------------------------------------------------------------------
  // JobNo & Buy Number Autocomplete Options (dynamic from loaded records)
  // ---------------------------------------------------------------------------
  function refreshJobNoOptions() {
    const jobs = [...new Set(state.records.map((r) => String(r.jobNo || "").trim()).filter(Boolean))].sort();
    el.jobNoList.innerHTML = jobs.slice(0, 500).map((j) => `<option value="${escapeHtml(j)}"></option>`).join("");

    const buys = [...new Set(state.records.map((r) => String(r.buyNumber || "").trim()).filter(Boolean))].sort();
    if (el.buyNumberList) {
      el.buyNumberList.innerHTML = buys.slice(0, 500).map((b) => `<option value="${escapeHtml(b)}"></option>`).join("");
    }
    // Build PO+PoItem counts per Create Date and per Buy Number for multi-select checkboxes
    const dateCounts = new Map();
    const buyCounts = new Map();
    const seenDatePo = new Set();
    const seenBuyPo = new Set();
    state.records.forEach((r) => {
      const poKey = getPoItemKey(r) || r.id;
      const plD = isValidDateValue(r.packingListCreateDate) ? String(r.packingListCreateDate).slice(0, 10) : "";
      const ppD = isValidDateValue(r.packplanCreateDate) ? String(r.packplanCreateDate).slice(0, 10) : "";
      if (plD && !seenDatePo.has(`${plD}|${poKey}`)) {
        seenDatePo.add(`${plD}|${poKey}`);
        dateCounts.set(plD, (dateCounts.get(plD) || 0) + 1);
      }
      if (ppD && ppD !== plD && !seenDatePo.has(`${ppD}|${poKey}`)) {
        seenDatePo.add(`${ppD}|${poKey}`);
        dateCounts.set(ppD, (dateCounts.get(ppD) || 0) + 1);
      }
      const b = String(r.buyNumber || "").trim();
      if (b && !seenBuyPo.has(`${b}|${poKey}`)) {
        seenBuyPo.add(`${b}|${poKey}`);
        buyCounts.set(b, (buyCounts.get(b) || 0) + 1);
      }
    });

    const dates = [...dateCounts.keys()].sort((a, b) => b.localeCompare(a));
    // Remove stale selections
    for (const d of state.dashSelectedDates) {
      if (!dateCounts.has(d)) state.dashSelectedDates.delete(d);
    }
    for (const b of state.dashSelectedBuys) {
      if (!buyCounts.has(b)) state.dashSelectedBuys.delete(b);
    }

    if (el.dashDateList) {
      el.dashDateList.innerHTML = dates.length
        ? dates
            .map(
              (d) => `
                <label class="ms-option">
                  <span class="ms-option-left">
                    <input type="checkbox" data-ms-date="${escapeHtml(d)}" ${state.dashSelectedDates.has(d) ? "checked" : ""} />
                    <span class="ms-option-label">${escapeHtml(d)}</span>
                  </span>
                  <span class="ms-option-count">${formatNumber(dateCounts.get(d))} PO</span>
                </label>
              `
            )
            .join("")
        : `<div class="ms-empty">No Create Dates yet</div>`;
    }

    if (el.dashBuyListMs) {
      el.dashBuyListMs.innerHTML = buys.length
        ? buys
            .map(
              (b) => `
                <label class="ms-option">
                  <span class="ms-option-left">
                    <input type="checkbox" data-ms-buy="${escapeHtml(b)}" ${state.dashSelectedBuys.has(b) ? "checked" : ""} />
                    <span class="ms-option-label" title="${escapeHtml(b)}">${escapeHtml(b)}</span>
                  </span>
                  <span class="ms-option-count">${formatNumber(buyCounts.get(b) || 0)} PO</span>
                </label>
              `
            )
            .join("")
        : `<div class="ms-empty">No Buy Numbers yet</div>`;
    }

    updateDashMultiSelectLabels(dates.length, buys.length);
  }

  function updateDashMultiSelectLabels(totalDates, totalBuys) {
    if (el.dashDateBtnText) {
      const sel = [...state.dashSelectedDates];
      if (sel.length === 0) {
        el.dashDateBtnText.textContent = `All Create Dates (${totalDates ?? el.dashDateList.querySelectorAll("input").length})`;
        el.dashDateBtn.classList.remove("has-filter");
      } else if (sel.length === 1) {
        el.dashDateBtnText.textContent = sel[0];
        el.dashDateBtn.classList.add("has-filter");
      } else {
        el.dashDateBtnText.textContent = `${sel.length} Dates selected`;
        el.dashDateBtn.classList.add("has-filter");
      }
    }
    if (el.dashBuyBtnText) {
      const sel = [...state.dashSelectedBuys];
      if (sel.length === 0) {
        el.dashBuyBtnText.textContent = `All Buy Numbers (${totalBuys ?? el.dashBuyListMs.querySelectorAll("input").length})`;
        el.dashBuyBtn.classList.remove("has-filter");
      } else if (sel.length === 1) {
        el.dashBuyBtnText.textContent = sel[0];
        el.dashBuyBtn.classList.add("has-filter");
      } else {
        el.dashBuyBtnText.textContent = `${sel.length} Buy Numbers`;
        el.dashBuyBtn.classList.add("has-filter");
      }
    }
  }

  // ---------------------------------------------------------------------------
  // Filtering & Sorting
  // ---------------------------------------------------------------------------
  function syncTopFiltersFromInputs() {
    state.topFilters = {
      po: el.filterPo.value.trim(),
      buyNumber: el.filterBuyNumber.value.trim(),
      style: el.filterStyle.value.trim(),
      jobNo: el.filterJobNo.value.trim(),
      packingDate: el.filterPackingDate.value,
      packplanDate: el.filterPackplanDate.value,
      abnormal: el.filterAbnormal.value,
    };
  }

  function joinUniqueValues(vals) {
    const uniq = [...new Set(vals.map((v) => String(v ?? "").trim()).filter(Boolean))];
    if (uniq.length === 0) return { text: "", full: "" };
    if (uniq.length === 1) return { text: uniq[0], full: uniq[0] };
    const full = uniq.join(", ");
    const text = uniq.length > 3 ? `${uniq.slice(0, 3).join(", ")} (+${uniq.length - 3})` : full;
    return { text, full };
  }

  // Group records by PO Number + PoItem and sum Qty into one row
  function groupRecordsByPoItem(rows) {
    const groups = new Map();
    const unkeyed = [];

    rows.forEach((row) => {
      const po = String(row.poNumber || "").trim();
      const item = String(row.poItem || "").trim();
      if (!po && !item) {
        unkeyed.push({ ...row, _sourceIds: [row.id], _sourceRows: [row], _groupCount: 1, _fullTitles: {} });
        return;
      }
      const key = `${po.toLowerCase()}||${item.toLowerCase()}`;
      if (!groups.has(key)) {
        groups.set(key, []);
      }
      groups.get(key).push(row);
    });

    const merged = [];
    groups.forEach((items, key) => {
      if (items.length === 1) {
        const only = items[0];
        merged.push({ ...only, _sourceIds: [only.id], _sourceRows: [only], _groupCount: 1, _fullTitles: {} });
        return;
      }
      const combined = {
        id: `grp_${key}`,
        _sourceIds: items.map((r) => r.id),
        _sourceRows: items,
        _groupCount: items.length,
        _fullTitles: {},
      };
      COLUMNS.forEach((col) => {
        if (col.key === "qty") {
          combined.qty = items.reduce((sum, r) => sum + (Number(r.qty) || 0), 0);
        } else {
          const { text, full } = joinUniqueValues(items.map((r) => r[col.key]));
          combined[col.key] = text;
          if (full && full !== text) combined._fullTitles[col.key] = full;
        }
      });
      merged.push(combined);
    });

    return [...merged, ...unkeyed];
  }

  function computeFiltered() {
    const tf = state.topFilters;
    const poNeedle = tf.po.toLowerCase();
    const buyNeedle = tf.buyNumber.toLowerCase();
    const styleNeedle = tf.style.toLowerCase();
    const jobNeedle = tf.jobNo.toLowerCase();

    // 1. Apply top filters to raw rows first (accurate daily create-date sums)
    const rawMatched = state.records.filter((row) => {
      if (poNeedle && !String(row.poNumber || "").toLowerCase().includes(poNeedle)) return false;
      if (buyNeedle && !String(row.buyNumber || "").toLowerCase().includes(buyNeedle)) return false;
      if (styleNeedle && !String(row.style || "").toLowerCase().includes(styleNeedle)) return false;
      if (jobNeedle && !String(row.jobNo || "").toLowerCase().includes(jobNeedle)) return false;

      if (tf.packingDate) {
        const pDate = String(row.packingListCreateDate || "").slice(0, 10);
        if (pDate !== tf.packingDate) return false;
      }
      if (tf.packplanDate) {
        const ppDate = String(row.packplanCreateDate || "").slice(0, 10);
        if (ppDate !== tf.packplanDate) return false;
      }

      const abn = isAbnormal(row);
      if (tf.abnormal === "ABNORMAL" && !abn) return false;
      if (tf.abnormal === "NORMAL" && abn) return false;

      return true;
    });

    state.matchedRawCount = rawMatched.length;

    // 2. Optionally group by PO Number + PoItem & sum Qty into ONE row
    let rows = state.prefs.groupByPoItem
      ? groupRecordsByPoItem(rawMatched)
      : rawMatched.map((r) => ({ ...r, _sourceIds: [r.id], _sourceRows: [r], _groupCount: 1, _fullTitles: {} }));

    // 3. Apply inline column filters
    const activeColFilters = Object.entries(state.colFilters).filter(([, v]) => String(v || "").trim() !== "");
    if (activeColFilters.length > 0) {
      rows = rows.filter((row) =>
        activeColFilters.every(([colKey, val]) => {
          const needle = String(val).trim().toLowerCase();
          const fullVal = row._fullTitles && row._fullTitles[colKey] ? row._fullTitles[colKey] : row[colKey];
          return String(fullVal ?? "").toLowerCase().includes(needle);
        })
      );
    }

    // 4. Sort
    if (state.sortKey) {
      const key = state.sortKey;
      const dir = state.sortDir === "asc" ? 1 : -1;
      const colDef = COLUMNS.find((c) => c.key === key);
      rows.sort((a, b) => {
        if (colDef && colDef.type === "number") {
          return ((Number(a[key]) || 0) - (Number(b[key]) || 0)) * dir;
        }
        const av = String(a[key] ?? "").toLowerCase();
        const bv = String(b[key] ?? "").toLowerCase();
        if (av < bv) return -1 * dir;
        if (av > bv) return 1 * dir;
        return 0;
      });
    }

    state.filtered = rows;

    const validIds = new Set(state.records.map((r) => r.id));
    for (const id of state.selectedIds) {
      if (!validIds.has(id)) state.selectedIds.delete(id);
    }

    const totalPages = getTotalPages();
    if (state.page > totalPages) state.page = totalPages;
    if (state.page < 1) state.page = 1;
  }

  function getTotalPages() {
    if (state.pageSize === "ALL") return 1;
    return Math.max(1, Math.ceil(state.filtered.length / Number(state.pageSize)));
  }

  function getPageRows() {
    if (state.pageSize === "ALL") return state.filtered;
    const size = Number(state.pageSize);
    const start = (state.page - 1) * size;
    return state.filtered.slice(start, start + size);
  }

  // ---------------------------------------------------------------------------
  // Rendering
  // ---------------------------------------------------------------------------
  function renderColumnPopover() {
    el.columnsList.innerHTML = COLUMNS.map((col) => {
      const checked = state.prefs.visibleCols[col.key] !== false ? "checked" : "";
      return `
        <label class="popover-item">
          <input type="checkbox" data-col-toggle="${col.key}" ${checked} />
          <span>${escapeHtml(col.label)}</span>
        </label>
      `;
    }).join("");
  }

  // Compact default column widths (eliminates wasted empty space)
  const DEFAULT_COL_WIDTHS = {
    poNumber: 124,
    poItem: 64,
    salesOrder: 108,
    li: 96,
    size: 96,
    qty: 70,
    custNoKnref: 112,
    custOrderNo: 112,
    shipTo: 66,
    style: 126,
    jobNo: 122,
    combi: 78,
    season: 68,
    buyNumber: 106,
    fashionAttribute01: 118,
    fashionAttribute02: 118,
    packingNo: 110,
    packplanNo: 110,
    packingListCreateDate: 152,
    packplanCreateDate: 142,
    mark: 58,
    deliveryDate: 104,
    deliveryDateShipment: 148,
    uom: 56,
    fgStock: 76,
    fgGeneric: 104,
    materialNumber: 126,
    shipMode: 106,
    productionOrder: 116,
    orderType: 84,
    soliCategory: 100,
    sapRefDoc: 100,
    sapRefItem: 88,
    osapRefDoc: 104,
    osapRefItem: 92,
    rejectReason: 102,
    rejectDesc: 112,
    changedLog: 102,
    deliveryNo: 100,
    invoiceNo: 100,
    orderReason: 96,
  };

  function getColWidth(key) {
    const custom = state.prefs.colWidths && Number(state.prefs.colWidths[key]);
    if (Number.isFinite(custom) && custom >= 40) return Math.round(custom);
    return DEFAULT_COL_WIDTHS[key] || 100;
  }

  function renderColgroup(visibleCols) {
    const cols = visibleCols || getVisibleColumns();
    el.tableColgroup.innerHTML =
      `<col style="width:30px;">` +
      `<col style="width:30px;">` +
      cols.map((c) => `<col data-col-width="${c.key}" style="width:${getColWidth(c.key)}px;">`).join("") +
      `<col style="width:90px;">`;
  }

  function bindColumnResizers() {
    el.tableHead.querySelectorAll(".col-resizer").forEach((handle) => {
      handle.addEventListener("click", (e) => e.stopPropagation());
      handle.addEventListener("dblclick", (e) => {
        e.stopPropagation();
        const key = handle.dataset.resizeCol;
        if (!key) return;
        if (!state.prefs.colWidths) state.prefs.colWidths = {};
        delete state.prefs.colWidths[key];
        const colEl = el.tableColgroup.querySelector(`col[data-col-width="${key}"]`);
        if (colEl) colEl.style.width = `${getColWidth(key)}px`;
        savePrefs();
      });
      handle.addEventListener("pointerdown", (e) => {
        e.preventDefault();
        e.stopPropagation();
        const key = handle.dataset.resizeCol;
        if (!key) return;
        const colEl = el.tableColgroup.querySelector(`col[data-col-width="${key}"]`);
        if (!colEl) return;

        const startX = e.clientX;
        const startWidth = getColWidth(key);
        handle.classList.add("resizing");
        document.body.classList.add("is-resizing-col");
        if (handle.setPointerCapture) handle.setPointerCapture(e.pointerId);

        const onMove = (ev) => {
          const next = Math.max(40, Math.min(480, Math.round(startWidth + (ev.clientX - startX))));
          colEl.style.width = `${next}px`;
          if (!state.prefs.colWidths) state.prefs.colWidths = {};
          state.prefs.colWidths[key] = next;
        };

        const onUp = () => {
          handle.classList.remove("resizing");
          document.body.classList.remove("is-resizing-col");
          handle.removeEventListener("pointermove", onMove);
          handle.removeEventListener("pointerup", onUp);
          handle.removeEventListener("pointercancel", onUp);
          savePrefs();
        };

        handle.addEventListener("pointermove", onMove);
        handle.addEventListener("pointerup", onUp);
        handle.addEventListener("pointercancel", onUp);
      });
    });
  }

  function renderTableHead() {
    const visibleCols = getVisibleColumns();
    renderColgroup(visibleCols);

    const headerCells = visibleCols
      .map((col) => {
        const isSorted = state.sortKey === col.key;
        const sortClass = isSorted ? `sorted-${state.sortDir}` : "";
        const arrow = isSorted ? (state.sortDir === "asc" ? "▲" : "▼") : "⇅";
        const cls = ["sortable", sortClass, col.type === "number" ? "num-col" : ""].filter(Boolean).join(" ");
        return `
          <th class="${cls}" data-sort="${col.key}" title="${escapeHtml(col.label)} (drag edge to resize, double-click to reset)">
            <span class="th-inner">
              <span>${escapeHtml(col.label)}</span>
              <span class="sort-indicator">${arrow}</span>
            </span>
            <span class="col-resizer" data-resize-col="${col.key}"></span>
          </th>
        `;
      })
      .join("");

    const filterCells = visibleCols
      .map((col) => {
        const curVal = escapeHtml(state.colFilters[col.key] || "");
        return `
          <th>
            <input
              type="text"
              class="col-filter-input"
              data-col-filter="${col.key}"
              value="${curVal}"
              placeholder="Filter..."
              aria-label="Filter ${escapeHtml(col.label)}"
            />
          </th>
        `;
      })
      .join("");

    el.tableHead.innerHTML = `
      <tr class="header-row">
        <th class="sticky-col-check">
          <input type="checkbox" id="selectAllCheckbox" title="Select all visible rows" />
        </th>
        <th class="sticky-col-expand" title="Expand PO lines">+</th>
        ${headerCells}
        <th class="sticky-col-actions" style="text-align:center;">Actions</th>
      </tr>
      <tr class="filter-row">
        <th class="sticky-col-check"></th>
        <th class="sticky-col-expand"></th>
        ${filterCells}
        <th class="sticky-col-actions"></th>
      </tr>
    `;

    bindColumnResizers();

    el.tableHead.querySelectorAll("th[data-sort]").forEach((th) => {
      th.addEventListener("click", (e) => {
        if (e.target.closest(".col-resizer")) return;
        const key = th.dataset.sort;
        if (state.sortKey === key) {
          state.sortDir = state.sortDir === "asc" ? "desc" : "asc";
        } else {
          state.sortKey = key;
          state.sortDir = "asc";
        }
        renderTableHead();
        updateView();
      });
    });

    el.tableHead.querySelectorAll(".col-filter-input").forEach((inp) => {
      inp.addEventListener("input", () => {
        state.colFilters[inp.dataset.colFilter] = inp.value;
        state.page = 1;
        updateView();
      });
    });

    const selectAll = document.getElementById("selectAllCheckbox");
    if (selectAll) {
      selectAll.addEventListener("change", () => {
        const pageRows = getPageRows();
        pageRows.forEach((r) => {
          const ids = r._sourceIds || [r.id];
          if (selectAll.checked) ids.forEach((id) => state.selectedIds.add(id));
          else ids.forEach((id) => state.selectedIds.delete(id));
        });
        renderTableBody();
        renderSelectionControls();
      });
    }
  }

  function renderDataCells(row, visibleCols, showPoCountBadge) {
    const groupCount = row._groupCount || 1;
    return visibleCols
      .map((col) => {
        const raw = row[col.key];
        const fullTitle = row._fullTitles && row._fullTitles[col.key] ? ` title="${escapeHtml(row._fullTitles[col.key])}"` : "";
        if (col.type === "number") {
          const num = Number(raw) || 0;
          const warn = col.key === "qty" && num <= 0 ? " missing-cell" : "";
          return `<td class="num-col${warn}">${formatNumber(num)}</td>`;
        }
        const str = String(raw ?? "").trim();
        const cellTitle = fullTitle || (str ? ` title="${escapeHtml(str)}"` : "");
        if (col.type === "badge-soft" && str) {
          return `<td${cellTitle}><span class="kpi-mini-pill pill-blue" style="cursor:default;">${escapeHtml(str)}</span></td>`;
        }
        const cls = col.type === "mono" ? "mono-col" : "";
        if (!str && col.requiredForNormal) {
          return `<td class="${cls} missing-cell" title="Missing required field">—</td>`;
        }
        const badge =
          showPoCountBadge && col.key === "poNumber" && groupCount > 1
            ? `<span class="po-line-count" title="${groupCount} lines inside this PO Number + PoItem">${groupCount}</span>`
            : "";
        return `<td class="${cls}"${cellTitle}>${escapeHtml(str)}${badge}</td>`;
      })
      .join("");
  }

  function renderSingleRowActions(recId) {
    return `
      <button type="button" class="icon-action" data-action="edit" data-id="${escapeHtml(recId)}" title="Edit row">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M12 20h9M16.5 3.5a2.12 2.12 0 1 1 3 3L7 19l-4 1 1-4Z" stroke-linecap="round" stroke-linejoin="round"></path>
        </svg>
      </button>
      <button type="button" class="icon-action" data-action="duplicate" data-id="${escapeHtml(recId)}" title="Duplicate row">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <rect x="9" y="9" width="13" height="13" rx="2"></rect>
          <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
        </svg>
      </button>
      <button type="button" class="icon-action delete" data-action="delete" data-id="${escapeHtml(recId)}" title="Delete row">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M3 6h18M8 6V4h8v2M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" stroke-linecap="round" stroke-linejoin="round"></path>
        </svg>
      </button>
    `;
  }

  function renderTableBody() {
    const visibleCols = getVisibleColumns();
    const pageRows = getPageRows();

    el.emptyState.hidden = state.filtered.length > 0;
    if (pageRows.length === 0) {
      el.tableBody.innerHTML = "";
      return;
    }

    el.tableBody.innerHTML = pageRows
      .map((row) => {
        const reasons = getAbnormalReasons(row);
        const abn = reasons.length > 0;
        const sourceIds = row._sourceIds || [row.id];
        const sourceRows = row._sourceRows || [row];
        const groupCount = row._groupCount || 1;
        const isGroupedRow = groupCount > 1;
        const isExpanded = isGroupedRow && state.expandedGroups.has(row.id);
        const checked = sourceIds.length > 0 && sourceIds.every((id) => state.selectedIds.has(id)) ? "checked" : "";

        const rowClasses = [
          abn && state.prefs.highlightAbnormal ? "row-abnormal" : "",
          isExpanded ? "row-expanded-parent" : "",
        ]
          .filter(Boolean)
          .join(" ");

        const expandCell = isGroupedRow
          ? `<button type="button" class="expand-btn${isExpanded ? " expanded" : ""}" data-action="toggle-expand" data-group-id="${escapeHtml(row.id)}" title="${isExpanded ? "Collapse" : `Expand ${groupCount} lines`}">${isExpanded ? "−" : "+"}</button>`
          : `<span class="expand-leaf-dot" title="1 line"></span>`;

        const cells = renderDataCells(row, visibleCols, true);

        const actionBtns = isGroupedRow
          ? `
              <button type="button" class="icon-action" data-action="toggle-expand" data-group-id="${escapeHtml(row.id)}" title="${isExpanded ? "Collapse" : `View ${groupCount} lines`}">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                  <circle cx="12" cy="12" r="3"></circle>
                </svg>
              </button>
              <button type="button" class="icon-action delete" data-action="delete-group" data-ids="${escapeHtml(sourceIds.join(","))}" data-label="${escapeHtml(`PO ${row.poNumber} / Item ${row.poItem} (${groupCount} rows)`)}" title="Delete all ${groupCount} rows in this group">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M3 6h18M8 6V4h8v2M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" stroke-linecap="round" stroke-linejoin="round"></path>
                </svg>
              </button>
            `
          : renderSingleRowActions(sourceIds[0]);

        let html = `
          <tr class="${rowClasses}" data-id="${escapeHtml(row.id)}" ${abn ? `title="Abnormal: ${escapeHtml(reasons.join(", "))}"` : ""}>
            <td class="sticky-col-check">
              <input type="checkbox" class="row-checkbox" data-ids="${escapeHtml(sourceIds.join(","))}" ${checked} />
            </td>
            <td class="sticky-col-expand">${expandCell}</td>
            ${cells}
            <td class="sticky-col-actions" style="text-align:center;">
              <div class="row-actions">${actionBtns}</div>
            </td>
          </tr>
        `;

        // Render expanded child sub-rows right underneath parent PO row
        if (isExpanded) {
          html += sourceRows
            .map((child, idx) => {
              const isLast = idx === sourceRows.length - 1;
              const childChecked = state.selectedIds.has(child.id) ? "checked" : "";
              const childAbn = isAbnormal(child) && state.prefs.highlightAbnormal;
              const childCls = ["row-child", isLast ? "row-child-last" : "", childAbn ? "row-abnormal" : ""]
                .filter(Boolean)
                .join(" ");
              return `
                <tr class="${childCls}" data-child-of="${escapeHtml(row.id)}" data-id="${escapeHtml(child.id)}">
                  <td class="sticky-col-check">
                    <input type="checkbox" class="row-checkbox" data-ids="${escapeHtml(child.id)}" ${childChecked} />
                  </td>
                  <td class="sticky-col-expand"><span class="child-row-num">#${idx + 1}</span></td>
                  ${renderDataCells(child, visibleCols, false)}
                  <td class="sticky-col-actions" style="text-align:center;">
                    <div class="row-actions">${renderSingleRowActions(child.id)}</div>
                  </td>
                </tr>
              `;
            })
            .join("");
        }

        return html;
      })
      .join("");

    const selectAll = document.getElementById("selectAllCheckbox");
    if (selectAll) {
      selectAll.checked =
        pageRows.length > 0 &&
        pageRows.every((r) => (r._sourceIds || [r.id]).every((id) => state.selectedIds.has(id)));
    }
  }

  function renderTableFoot() {
    const visibleCols = getVisibleColumns();
    const totals = {};
    visibleCols.forEach((col) => {
      if (col.sum) {
        totals[col.key] = state.filtered.reduce((acc, row) => acc + (Number(row[col.key]) || 0), 0);
      }
    });

    const cells = visibleCols
      .map((col, idx) => {
        if (idx === 0) return `<td class="total-label">Total</td>`;
        if (col.sum) return `<td class="num-col total-value">${formatNumber(totals[col.key])}</td>`;
        return "<td></td>";
      })
      .join("");

    el.tableFoot.innerHTML = `
      <tr>
        <td class="sticky-col-check"></td>
        <td class="sticky-col-expand"></td>
        ${cells}
        <td class="sticky-col-actions"></td>
      </tr>
    `;
  }

  function renderKPIs() {
    const totalAll = state.records.length;
    const matched = state.filtered.length;
    const totalQty = state.filtered.reduce((s, r) => s + (Number(r.qty) || 0), 0);
    const avgQty = matched > 0 ? Math.round(totalQty / matched) : 0;

    const poSet = new Set();
    const styleSet = new Set();
    const soSet = new Set();
    state.filtered.forEach((r) => {
      if (String(r.poNumber || "").trim()) poSet.add(String(r.poNumber).trim());
      if (String(r.style || "").trim()) styleSet.add(String(r.style).trim());
      if (String(r.salesOrder || "").trim()) soSet.add(String(r.salesOrder).trim());
    });

    const abnormalAllCount = state.records.filter(isAbnormal).length;

    el.kpiRowsValue.textContent = formatNumber(matched);
    el.kpiRowsMeta.textContent = state.prefs.groupByPoItem
      ? `grouped from ${formatNumber(state.matchedRawCount)} rows (of ${formatNumber(totalAll)} total)`
      : `of ${formatNumber(totalAll)} total records`;
    el.kpiQtyValue.textContent = formatNumber(totalQty);
    el.kpiQtyMeta.textContent = `Avg: ${formatNumber(avgQty)} / line`;
    el.kpiPoCount.textContent = formatNumber(poSet.size);
    el.kpiStyleCount.textContent = formatNumber(styleSet.size);
    el.kpiSoMeta.textContent = `Sales Orders: ${formatNumber(soSet.size)}`;
    el.kpiAbnormalValue.textContent = formatNumber(abnormalAllCount);

    el.statusText.textContent = state.prefs.groupByPoItem
      ? `Found ${formatNumber(totalAll)} raw rows · Showing ${formatNumber(matched)} grouped line(s) (PO Number + PoItem) · Data as of ${formatTime(state.dataAsOf)}`
      : `Found ${formatNumber(totalAll)} rows in total (showing ${formatNumber(matched)} of ${formatNumber(totalAll)} matching rows) · Data as of ${formatTime(state.dataAsOf)}`;
  }

  function renderActiveChips() {
    const chips = [];
    const tf = state.topFilters;
    if (tf.po) chips.push({ label: `PO Number: ${tf.po}`, clear: () => { el.filterPo.value = ""; } });
    if (tf.buyNumber) chips.push({ label: `Buy Number: ${tf.buyNumber}`, clear: () => { el.filterBuyNumber.value = ""; } });
    if (tf.style) chips.push({ label: `Style: ${tf.style}`, clear: () => { el.filterStyle.value = ""; } });
    if (tf.jobNo) chips.push({ label: `JobNo: ${tf.jobNo}`, clear: () => { el.filterJobNo.value = ""; } });
    if (tf.packingDate) chips.push({ label: `Packing List Create Date: ${tf.packingDate}`, clear: () => { el.filterPackingDate.value = ""; } });
    if (tf.packplanDate) chips.push({ label: `Packplan Create Date: ${tf.packplanDate}`, clear: () => { el.filterPackplanDate.value = ""; } });
    if (tf.abnormal !== "ALL") {
      chips.push({
        label: tf.abnormal === "ABNORMAL" ? "Abnormal only" : "Normal only",
        clear: () => { el.filterAbnormal.value = "ALL"; },
      });
    }

    Object.entries(state.colFilters).forEach(([k, v]) => {
      if (String(v || "").trim()) {
        const col = COLUMNS.find((c) => c.key === k);
        chips.push({
          label: `${col ? col.label : k}: ${v}`,
          clear: () => {
            delete state.colFilters[k];
            const inp = el.tableHead.querySelector(`[data-col-filter="${k}"]`);
            if (inp) inp.value = "";
          },
        });
      }
    });

    el.activeChips.innerHTML = "";
    chips.forEach((c) => {
      const chip = document.createElement("span");
      chip.className = "filter-chip";
      chip.innerHTML = `${escapeHtml(c.label)} <button type="button" aria-label="Remove filter">×</button>`;
      chip.querySelector("button").addEventListener("click", () => {
        c.clear();
        syncTopFiltersFromInputs();
        state.page = 1;
        updateView();
      });
      el.activeChips.appendChild(chip);
    });
  }

  function renderPagination() {
    const totalPages = getTotalPages();
    el.pageInfo.textContent = `Page ${state.page} of ${totalPages}`;
    el.prevPageBtn.disabled = state.page <= 1;
    el.nextPageBtn.disabled = state.page >= totalPages;
  }

  function renderSelectionControls() {
    const count = state.selectedIds.size;
    el.deleteSelectedBtn.hidden = count === 0;
    el.deleteSelectedLabel.textContent = `Delete (${count})`;
    // Both Clear Packplan and Clear Packing List strictly require selecting row(s) or Select All
    el.clearPackplanBtn.disabled = count === 0;
    el.clearPackplanLabel.textContent = `Clear Packplan (${count})`;
    el.clearPackingListBtn.disabled = count === 0;
    el.clearPackingListLabel.textContent = `Clear Packing List (${count})`;
  }

  function switchView(view) {
    state.activeView = view === "dashboard" ? "dashboard" : "table";
    el.viewTabs.forEach((tab) => {
      const isActive = tab.dataset.view === state.activeView;
      tab.classList.toggle("active", isActive);
      tab.setAttribute("aria-selected", String(isActive));
    });
    const showDash = state.activeView === "dashboard";
    el.tableKpiSection.hidden = showDash;
    el.tableMainCard.hidden = showDash;
    el.dashboardView.hidden = !showDash;
    if (showDash) renderDashboard();
  }

  // ---------------------------------------------------------------------------
  // Offline Interactive Dashboard (SVG Bar Charts, Donuts, Breakdowns)
  // ---------------------------------------------------------------------------
  function buildDonutSvg(pct, color) {
    const r = 46;
    const circ = 2 * Math.PI * r;
    const clamped = Math.max(0, Math.min(100, pct));
    const dash = (clamped / 100) * circ;
    return `
      <svg viewBox="0 0 118 118" aria-hidden="true">
        <circle cx="59" cy="59" r="${r}" fill="none" stroke="var(--border)" stroke-width="12" />
        <circle cx="59" cy="59" r="${r}" fill="none" stroke="${color}" stroke-width="12"
          stroke-linecap="round" stroke-dasharray="${dash.toFixed(1)} ${circ.toFixed(1)}" />
      </svg>
    `;
  }

  function renderDashboard() {
    let sourceRows = state.records;

    if (state.dashSelectedBuys.size > 0) {
      sourceRows = sourceRows.filter((r) => state.dashSelectedBuys.has(String(r.buyNumber || "").trim()));
    }

    if (state.dashSelectedDates.size > 0) {
      sourceRows = sourceRows.filter((r) => {
        const plD = isValidDateValue(r.packingListCreateDate) ? String(r.packingListCreateDate).slice(0, 10) : "";
        const ppD = isValidDateValue(r.packplanCreateDate) ? String(r.packplanCreateDate).slice(0, 10) : "";
        return (plD && state.dashSelectedDates.has(plD)) || (ppD && state.dashSelectedDates.has(ppD));
      });
    }

    // Aggregate per PO Number + PoItem for accurate order progress
    const poGroups = new Map();
    let totalQty = 0;
    let abnormalRaw = 0;
    sourceRows.forEach((r) => {
      totalQty += Number(r.qty) || 0;
      if (isAbnormal(r)) abnormalRaw++;
      const key = getPoItemKey(r) || `row_${r.id}`;
      let g = poGroups.get(key);
      if (!g) {
        g = {
          qty: 0,
          hasPl: false,
          hasPp: false,
          plDate: "",
          ppDate: "",
          buyNumber: String(r.buyNumber || "").trim() || "(Blank)",
          shipTo: String(r.shipTo || "").trim() || "(Blank)",
          season: String(r.season || "").trim() || "(Blank)",
        };
        poGroups.set(key, g);
      }
      g.qty += Number(r.qty) || 0;
      if (isValidDocNo(r.packingNo)) g.hasPl = true;
      if (isValidDocNo(r.packplanNo)) g.hasPp = true;
      if (isValidDateValue(r.packingListCreateDate) && (!g.plDate || r.packingListCreateDate < g.plDate)) {
        g.plDate = String(r.packingListCreateDate).slice(0, 10);
      }
      if (isValidDateValue(r.packplanCreateDate) && (!g.ppDate || r.packplanCreateDate < g.ppDate)) {
        g.ppDate = String(r.packplanCreateDate).slice(0, 10);
      }
    });

    const totalPo = poGroups.size;
    let plDonePo = 0;
    let ppDonePo = 0;
    let plDoneQty = 0;
    let ppDoneQty = 0;
    const dailyMap = new Map();
    const buyMap = new Map();
    const shipMap = new Map();
    const seasonMap = new Map();

    poGroups.forEach((g) => {
      if (g.hasPl) {
        plDonePo++;
        plDoneQty += g.qty;
      }
      if (g.hasPp) {
        ppDonePo++;
        ppDoneQty += g.qty;
      }

      if (g.plDate) {
        const d = dailyMap.get(g.plDate) || { date: g.plDate, plPo: 0, plQty: 0, ppPo: 0, ppQty: 0 };
        d.plPo++;
        d.plQty += g.qty;
        dailyMap.set(g.plDate, d);
      }
      if (g.ppDate) {
        const d = dailyMap.get(g.ppDate) || { date: g.ppDate, plPo: 0, plQty: 0, ppPo: 0, ppQty: 0 };
        d.ppPo++;
        d.ppQty += g.qty;
        dailyMap.set(g.ppDate, d);
      }

      const b = buyMap.get(g.buyNumber) || { name: g.buyNumber, totalQty: 0, totalPo: 0, plPo: 0, ppPo: 0, plQty: 0, ppQty: 0 };
      b.totalQty += g.qty;
      b.totalPo++;
      if (g.hasPl) { b.plPo++; b.plQty += g.qty; }
      if (g.hasPp) { b.ppPo++; b.ppQty += g.qty; }
      buyMap.set(g.buyNumber, b);

      const s = shipMap.get(g.shipTo) || { name: g.shipTo, totalQty: 0, totalPo: 0, plPo: 0, ppPo: 0, plQty: 0, ppQty: 0 };
      s.totalQty += g.qty;
      s.totalPo++;
      if (g.hasPl) { s.plPo++; s.plQty += g.qty; }
      if (g.hasPp) { s.ppPo++; s.ppQty += g.qty; }
      shipMap.set(g.shipTo, s);

      const sn = seasonMap.get(g.season) || { name: g.season, totalQty: 0, totalPo: 0, plPo: 0, ppPo: 0, plQty: 0, ppQty: 0 };
      sn.totalQty += g.qty;
      sn.totalPo++;
      if (g.hasPl) { sn.plPo++; sn.plQty += g.qty; }
      if (g.hasPp) { sn.ppPo++; sn.ppQty += g.qty; }
      seasonMap.set(g.season, sn);
    });

    const pct = (part, whole) => (whole > 0 ? Math.round((part / whole) * 100) : 0);
    const plQtyPct = pct(plDoneQty, totalQty);
    const ppQtyPct = pct(ppDoneQty, totalQty);
    const plPoPct = pct(plDonePo, totalPo);
    const ppPoPct = pct(ppDonePo, totalPo);
    const pendingPlPo = Math.max(0, totalPo - plDonePo);
    const pendingPpPo = Math.max(0, totalPo - ppDonePo);
    const pendingPlQty = Math.max(0, totalQty - plDoneQty);

    // 1. Dashboard KPI Cards (PO + PoItem primary, Qty alongside)
    el.dashKpiGrid.innerHTML = `
      <div class="dash-kpi">
        <div class="dash-kpi-top">
          <span class="dash-kpi-label">Total Orders · សរុប</span>
          <span class="dash-kpi-badge pill-blue">${formatNumber(sourceRows.length)} rows</span>
        </div>
        <div class="dash-kpi-num">${formatNumber(totalPo)} <span style="font-size:13px;font-weight:600;color:var(--text-muted);">PO+Item</span></div>
        <div class="dash-kpi-sub">Total Qty: <strong>${formatNumber(totalQty)}</strong></div>
      </div>

      <div class="dash-kpi">
        <div class="dash-kpi-top">
          <span class="dash-kpi-label">Packing List Done</span>
          <span class="dash-kpi-badge pill-in">${plPoPct}%</span>
        </div>
        <div class="dash-kpi-num" style="color:var(--emerald);">${formatNumber(plDonePo)} <span style="font-size:13px;font-weight:600;color:var(--text-muted);">/ ${formatNumber(totalPo)}</span></div>
        <div class="dash-progress-track"><div class="dash-progress-fill fill-packing" style="width:${plPoPct}%"></div></div>
        <div class="dash-kpi-sub">Qty: <strong>${formatNumber(plDoneQty)}</strong> / ${formatNumber(totalQty)} (${plQtyPct}%)</div>
      </div>

      <div class="dash-kpi">
        <div class="dash-kpi-top">
          <span class="dash-kpi-label">Packplan Done</span>
          <span class="dash-kpi-badge pill-blue">${ppPoPct}%</span>
        </div>
        <div class="dash-kpi-num" style="color:var(--primary);">${formatNumber(ppDonePo)} <span style="font-size:13px;font-weight:600;color:var(--text-muted);">/ ${formatNumber(totalPo)}</span></div>
        <div class="dash-progress-track"><div class="dash-progress-fill fill-packplan" style="width:${ppPoPct}%"></div></div>
        <div class="dash-kpi-sub">Qty: <strong>${formatNumber(ppDoneQty)}</strong> / ${formatNumber(totalQty)} (${ppQtyPct}%)</div>
      </div>

      <div class="dash-kpi">
        <div class="dash-kpi-top">
          <span class="dash-kpi-label">Pending · នៅសល់</span>
          <span class="dash-kpi-badge" style="background:var(--amber-bg);color:var(--amber);border:1px solid var(--amber-border);">${formatNumber(abnormalRaw)} abnormal</span>
        </div>
        <div class="dash-kpi-num" style="color:var(--amber);">${formatNumber(pendingPlPo)} <span style="font-size:13px;font-weight:600;color:var(--text-muted);">PO+Item</span></div>
        <div class="dash-kpi-sub">No PL Qty: <strong>${formatNumber(pendingPlQty)}</strong> · No PP: ${formatNumber(pendingPpPo)} PO+Item</div>
      </div>
    `;

    // 2. Daily Completion SVG Bar Chart (with date & value labels right above each colored bar)
    const dailyList = [...dailyMap.values()].sort((a, b) => a.date.localeCompare(b.date)).slice(-14);
    const byQty = state.dashMetric === "qty";
    if (dailyList.length === 0) {
      el.dashDailyChart.innerHTML = `<div class="dash-empty">No Packing List or Packplan Create Dates recorded yet. Upload via <strong>Import Packing / Packplan</strong> to see daily trends.</div>`;
    } else {
      const maxVal = Math.max(1, ...dailyList.map((d) => Math.max(byQty ? d.plQty : d.plPo, byQty ? d.ppQty : d.ppPo)));
      const padL = 52;
      const padR = 20;
      const padT = 44; // generous top headroom for date + value labels above bars
      const padB = 34;
      const plotW = Math.max(320, dailyList.length * 74);
      const plotH = 152;
      const svgW = padL + plotW + padR;
      const svgH = padT + plotH + padB;
      const groupW = plotW / dailyList.length;
      const barW = Math.max(14, Math.min(24, groupW * 0.34));

      const gridLines = [0, 0.25, 0.5, 0.75, 1]
        .map((ratio) => {
          const y = padT + plotH - plotH * ratio;
          const label = formatNumber(Math.round(maxVal * ratio));
          return `
            <line x1="${padL}" y1="${y}" x2="${svgW - padR}" y2="${y}" stroke="var(--border)" stroke-dasharray="${ratio === 0 ? "" : "3 3"}" />
            <text x="${padL - 7}" y="${y + 4}" text-anchor="end" font-size="10.5" fill="var(--text-muted)">${label}</text>
          `;
        })
        .join("");

      const bars = dailyList
        .map((d, idx) => {
          const cx = padL + idx * groupW + groupW / 2;
          const v1 = byQty ? d.plQty : d.plPo;
          const v2 = byQty ? d.ppQty : d.ppPo;
          const h1 = (v1 / maxVal) * plotH;
          const h2 = (v2 / maxVal) * plotH;
          const y1 = padT + plotH - h1;
          const y2 = padT + plotH - h2;
          const b1Cx = cx - barW / 2 - 2;
          const b2Cx = cx + barW / 2 + 2;
          const shortDate = d.date.slice(5);
          const topY = Math.min(v1 > 0 ? y1 : padT + plotH, v2 > 0 ? y2 : padT + plotH);

          // Date badge placed cleanly above the colored bar(s)
          const dateAboveLabel = `
            <text x="${v1 > 0 && v2 === 0 ? b1Cx : v2 > 0 && v1 === 0 ? b2Cx : cx}" y="${topY - 21}" text-anchor="middle" font-size="10" font-weight="600" fill="var(--text-muted)">${escapeHtml(d.date)}</text>
          `;
          const val1Label = v1 > 0
            ? `<text x="${b1Cx}" y="${y1 - 6}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#059669">${formatNumber(v1)}</text>`
            : "";
          const val2Label = v2 > 0
            ? `<text x="${b2Cx}" y="${y2 - 6}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#2563eb">${formatNumber(v2)}</text>`
            : "";

          return `
            <g>
              <rect x="${cx - barW - 2}" y="${y1}" width="${barW}" height="${Math.max(0, h1)}" rx="3" fill="#10b981">
                <title>${escapeHtml(d.date)} · Packing List: ${formatNumber(d.plPo)} PO+PoItem, ${formatNumber(d.plQty)} Qty</title>
              </rect>
              <rect x="${cx + 2}" y="${y2}" width="${barW}" height="${Math.max(0, h2)}" rx="3" fill="#3b82f6">
                <title>${escapeHtml(d.date)} · Packplan: ${formatNumber(d.ppPo)} PO+PoItem, ${formatNumber(d.ppQty)} Qty</title>
              </rect>
              ${val1Label}
              ${val2Label}
              ${dateAboveLabel}
              <text x="${cx}" y="${padT + plotH + 17}" text-anchor="middle" font-size="10.5" fill="var(--text-secondary)">${escapeHtml(shortDate)}</text>
            </g>
          `;
        })
        .join("");

      el.dashDailyChart.innerHTML = `<svg class="dash-svg-chart" viewBox="0 0 ${svgW} ${svgH}" preserveAspectRatio="xMidYMid meet">${gridLines}${bars}</svg>`;
    }

    // 3. Completion Rate Donuts (PO + PoItem primary, Qty shown underneath)
    el.dashDonuts.innerHTML = `
      <div class="donut-box">
        <div class="donut-ring">
          ${buildDonutSvg(byQty ? plQtyPct : plPoPct, "#10b981")}
          <div class="donut-center">
            <span class="donut-pct" style="color:var(--emerald);">${byQty ? plQtyPct : plPoPct}%</span>
            <span class="donut-lbl">${byQty ? "Qty" : "PO+Item"}</span>
          </div>
        </div>
        <div class="donut-caption">
          <strong>Packing List</strong>
          <span>${formatNumber(plDonePo)} / ${formatNumber(totalPo)} PO+Item</span>
          <span style="display:block;">${formatNumber(plDoneQty)} / ${formatNumber(totalQty)} Qty</span>
        </div>
      </div>
      <div class="donut-box">
        <div class="donut-ring">
          ${buildDonutSvg(byQty ? ppQtyPct : ppPoPct, "#3b82f6")}
          <div class="donut-center">
            <span class="donut-pct" style="color:var(--primary);">${byQty ? ppQtyPct : ppPoPct}%</span>
            <span class="donut-lbl">${byQty ? "Qty" : "PO+Item"}</span>
          </div>
        </div>
        <div class="donut-caption">
          <strong>Packplan</strong>
          <span>${formatNumber(ppDonePo)} / ${formatNumber(totalPo)} PO+Item</span>
          <span style="display:block;">${formatNumber(ppDoneQty)} / ${formatNumber(totalQty)} Qty</span>
        </div>
      </div>
    `;

    // 4. Breakdown Lists (sorted & labeled with PO + PoItem primary, Qty alongside)
    function renderBreakdownList(container, itemsMap, clickAttr) {
      const sorted = [...itemsMap.values()]
        .sort((a, b) => (byQty ? b.totalQty - a.totalQty : b.totalPo - a.totalPo))
        .slice(0, 8);
      if (sorted.length === 0) {
        container.innerHTML = `<div class="dash-empty">No data available.</div>`;
        return;
      }
      container.innerHTML = sorted
        .map((item) => {
          const plP = byQty ? pct(item.plQty, item.totalQty) : pct(item.plPo, item.totalPo);
          const ppP = byQty ? pct(item.ppQty, item.totalQty) : pct(item.ppPo, item.totalPo);
          const canClick = clickAttr && item.name !== "(Blank)";
          return `
            <div class="dash-bar-item${canClick ? " clickable" : ""}" ${canClick ? `data-${clickAttr}="${escapeHtml(item.name)}"` : ""}>
              <div class="dash-bar-top">
                <span class="dash-bar-name" title="${escapeHtml(item.name)}">${escapeHtml(item.name)}</span>
                <span class="dash-bar-val"><strong>${formatNumber(item.totalPo)} PO+Item</strong> · ${formatNumber(item.totalQty)} Qty · PL ${plP}% / PP ${ppP}%</span>
              </div>
              <div class="dash-dual-bar">
                <div class="dash-progress-track" title="Packing List: ${formatNumber(item.plPo)}/${formatNumber(item.totalPo)} PO+Item (${formatNumber(item.plQty)} Qty)"><div class="dash-progress-fill fill-packing" style="width:${plP}%"></div></div>
                <div class="dash-progress-track" title="Packplan: ${formatNumber(item.ppPo)}/${formatNumber(item.totalPo)} PO+Item (${formatNumber(item.ppQty)} Qty)"><div class="dash-progress-fill fill-packplan" style="width:${ppP}%"></div></div>
              </div>
            </div>
          `;
        })
        .join("");
    }

    renderBreakdownList(el.dashBuyList, buyMap, "dash-buy");
    renderBreakdownList(el.dashShipToList, shipMap, "");
    renderBreakdownList(el.dashSeasonList, seasonMap, "");

    // 5. Recent Daily Summary Table
    const dailyDesc = [...dailyMap.values()].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 15);
    if (dailyDesc.length === 0) {
      el.dashDailyTable.innerHTML = `<div class="dash-empty">No daily create dates yet.</div>`;
    } else {
      el.dashDailyTable.innerHTML = `
        <table class="dash-mini-table">
          <thead>
            <tr>
              <th>Date</th>
              <th class="num">PL PO+Item</th>
              <th class="num">PL Qty</th>
              <th class="num">PP PO+Item</th>
              <th class="num">PP Qty</th>
            </tr>
          </thead>
          <tbody>
            ${dailyDesc
              .map(
                (d) => `
                  <tr>
                    <td>
                      <button type="button" class="dash-date-link" data-dash-date="${escapeHtml(d.date)}" data-dash-kind="${d.plPo > 0 ? "pl" : "pp"}" title="View records from ${escapeHtml(d.date)}">${escapeHtml(d.date)}</button>
                    </td>
                    <td class="num">${formatNumber(d.plPo)}</td>
                    <td class="num" style="color:var(--emerald);font-weight:600;">${formatNumber(d.plQty)}</td>
                    <td class="num">${formatNumber(d.ppPo)}</td>
                    <td class="num" style="color:var(--primary);font-weight:600;">${formatNumber(d.ppQty)}</td>
                  </tr>
                `
              )
              .join("")}
          </tbody>
        </table>
      `;
    }
  }

  function updateView() {
    computeFiltered();
    renderKPIs();
    renderActiveChips();
    renderTableBody();
    renderTableFoot();
    renderPagination();
    renderSelectionControls();
    if (state.activeView === "dashboard") renderDashboard();
  }

  // ---------------------------------------------------------------------------
  // Filters Actions
  // ---------------------------------------------------------------------------
  function clearAllFilters() {
    el.filterPo.value = "";
    el.filterBuyNumber.value = "";
    el.filterStyle.value = "";
    el.filterJobNo.value = "";
    el.filterPackingDate.value = "";
    el.filterPackplanDate.value = "";
    el.filterAbnormal.value = "ALL";
    state.colFilters = {};
    el.tableHead.querySelectorAll(".col-filter-input").forEach((inp) => {
      inp.value = "";
    });
    syncTopFiltersFromInputs();
    state.page = 1;
    updateView();
  }

  // ---------------------------------------------------------------------------
  // Dynamic Add / Edit Record Form (all 39 LC Nov.1 fields grouped nicely)
  // ---------------------------------------------------------------------------
  function buildRecordFormGrid() {
    let lastGroup = "";
    const parts = [];
    COLUMNS.forEach((col) => {
      if (col.group !== lastGroup) {
        lastGroup = col.group;
        parts.push(`<div class="form-section-title">${escapeHtml(lastGroup)}</div>`);
      }
      const inputType = col.type === "number" ? "number" : "text";
      const extraAttrs = col.type === "number" ? ' min="0" step="1"' : "";
      const reqStar = col.requiredForNormal ? " *" : "";
      parts.push(`
        <div class="form-group">
          <label for="f_${col.key}">${escapeHtml(col.label)}${reqStar}</label>
          <input type="${inputType}" id="f_${col.key}" data-field="${col.key}"${extraAttrs} />
        </div>
      `);
    });
    el.recordFormGrid.innerHTML = parts.join("");

    formFields = {};
    COLUMNS.forEach((col) => {
      formFields[col.key] = document.getElementById(`f_${col.key}`);
      formFields[col.key].addEventListener("input", () => {
        // Auto-fill create date only for valid Packing No / Packplan NO (not 0 / #N/A / blank)
        if (col.key === "packingNo") {
          const v = formFields.packingNo.value;
          if (isValidDocNo(v) && !isValidDateValue(formFields.packingListCreateDate.value)) {
            formFields.packingListCreateDate.value = todayDateStr();
          } else if (!isValidDocNo(v)) {
            formFields.packingListCreateDate.value = "";
          }
        }
        if (col.key === "packplanNo") {
          const v = formFields.packplanNo.value;
          if (isValidDocNo(v) && !isValidDateValue(formFields.packplanCreateDate.value)) {
            formFields.packplanCreateDate.value = todayDateStr();
          } else if (!isValidDocNo(v)) {
            formFields.packplanCreateDate.value = "";
          }
        }
        updateModalAbnormalPreview();
      });
    });
  }

  function openModal(modalEl) {
    modalEl.hidden = false;
  }

  function closeModal(modalEl) {
    modalEl.hidden = true;
  }

  function readRecordForm() {
    const rec = {};
    COLUMNS.forEach((col) => {
      const val = formFields[col.key].value.trim();
      rec[col.key] = col.type === "number" ? Math.max(0, Number(val) || 0) : val;
    });
    return rec;
  }

  function updateModalAbnormalPreview() {
    const draft = readRecordForm();
    const reasons = getAbnormalReasons(draft);
    el.modalAbnormalBanner.hidden = reasons.length === 0;
    el.modalAbnormalReasons.textContent = reasons.join(", ");
  }

  function populateRecordForm(rec) {
    COLUMNS.forEach((col) => {
      formFields[col.key].value = rec[col.key] ?? (col.type === "number" ? 0 : "");
    });
    updateModalAbnormalPreview();
  }

  function openAddModal() {
    state.editingId = null;
    el.recordModalTitle.textContent = "Add New Record · បន្ថែមទិន្នន័យថ្មី";
    populateRecordForm(
      makeEmptyRecord({
        mark: "0",
        poItem: "1",
        uom: "PC",
      })
    );
    openModal(el.recordModal);
  }

  function openEditModal(id) {
    const rec = state.records.find((r) => r.id === id);
    if (!rec) return;
    state.editingId = id;
    el.recordModalTitle.textContent = "Edit Record · កែប្រែទិន្នន័យ";
    populateRecordForm(rec);
    openModal(el.recordModal);
  }

  function duplicateRecord(id) {
    const rec = state.records.find((r) => r.id === id);
    if (!rec) return;
    state.records.unshift({ ...rec, id: makeId() });
    saveRecords();
    refreshJobNoOptions();
    updateView();
    showToast("Record duplicated.", "success");
  }

  function deleteRecord(id) {
    const rec = state.records.find((r) => r.id === id);
    if (!rec) return;
    const label = rec.poNumber ? `PO ${rec.poNumber}` : rec.salesOrder || "row";
    if (!confirm(`Delete record (${label})?`)) return;
    state.records = state.records.filter((r) => r.id !== id);
    state.selectedIds.delete(id);
    saveRecords();
    refreshJobNoOptions();
    updateView();
    showToast("Record deleted.", "warning");
  }

  // ---------------------------------------------------------------------------
  // Export Excel (.xls SpreadsheetML XML — exact 39 LC Nov.1 headers + SUM)
  // ---------------------------------------------------------------------------
  function getExcelColLetter(n) {
    let s = "";
    while (n > 0) {
      const m = (n - 1) % 26;
      s = String.fromCharCode(65 + m) + s;
      n = Math.floor((n - m) / 26);
    }
    return s;
  }

  function exportToExcel() {
    const rows = state.filtered;
    if (rows.length === 0) {
      showToast("No rows to export.", "warning");
      return;
    }

    const cols = COLUMNS;
    const headerCells = cols
      .map((c) => `<Cell ss:StyleID="Header"><Data ss:Type="String">${escapeXml(c.label)}</Data></Cell>`)
      .join("");

    const dataRowsXml = rows
      .map((row) => {
        const abn = isAbnormal(row);
        const cellsXml = cols
          .map((col) => {
            if (col.type === "number") {
              const num = Number(row[col.key]) || 0;
              return `<Cell ss:StyleID="${abn ? "AbnNum" : "Num"}"><Data ss:Type="Number">${num}</Data></Cell>`;
            }
            const expVal = row._fullTitles && row._fullTitles[col.key] ? row._fullTitles[col.key] : (row[col.key] ?? "");
            return `<Cell ss:StyleID="${abn ? "AbnCell" : "Cell"}"><Data ss:Type="String">${escapeXml(expVal)}</Data></Cell>`;
          })
          .join("");
        return `<Row>${cellsXml}</Row>`;
      })
      .join("");

    const lastDataRow = rows.length + 1;
    const totalCells = cols
      .map((col, idx) => {
        if (idx === 0) return `<Cell ss:StyleID="Total"><Data ss:Type="String">Total</Data></Cell>`;
        if (col.sum) {
          const letter = getExcelColLetter(idx + 1);
          return `<Cell ss:StyleID="TotalNum" ss:Formula="=SUM(${letter}2:${letter}${lastDataRow})"><Data ss:Type="Number">0</Data></Cell>`;
        }
        return `<Cell ss:StyleID="Total"><Data ss:Type="String"></Data></Cell>`;
      })
      .join("");

    const colWidths = cols
      .map((c) => {
        const w = Math.max(70, Math.min(155, c.label.length * 8 + 20));
        return `<Column ss:Width="${w}"/>`;
      })
      .join("");

    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<?mso-application progid="Excel.Sheet"?>
<Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet"
  xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet">
  <Styles>
    <Style ss:ID="Default" ss:Name="Normal">
      <Font ss:FontName="Calibri" ss:Size="10"/>
    </Style>
    <Style ss:ID="Header">
      <Font ss:Bold="1" ss:Color="#FFFFFF" ss:Size="10"/>
      <Interior ss:Color="#1D4ED8" ss:Pattern="Solid"/>
      <Alignment ss:Vertical="Center" ss:Horizontal="Center"/>
      <Borders>
        <Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#1E3A8A"/>
        <Border ss:Position="Right" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#3B82F6"/>
      </Borders>
    </Style>
    <Style ss:ID="Cell">
      <Borders>
        <Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#E2E8F0"/>
        <Border ss:Position="Right" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#E2E8F0"/>
      </Borders>
    </Style>
    <Style ss:ID="Num" ss:Parent="Cell">
      <Alignment ss:Horizontal="Right"/>
      <NumberFormat ss:Format="#,##0"/>
    </Style>
    <Style ss:ID="AbnCell" ss:Parent="Cell">
      <Interior ss:Color="#FFF7ED" ss:Pattern="Solid"/>
    </Style>
    <Style ss:ID="AbnNum" ss:Parent="AbnCell">
      <Alignment ss:Horizontal="Right"/>
      <NumberFormat ss:Format="#,##0"/>
    </Style>
    <Style ss:ID="Total">
      <Font ss:Bold="1" ss:Color="#1E293B"/>
      <Interior ss:Color="#FEF3C7" ss:Pattern="Solid"/>
      <Borders>
        <Border ss:Position="Top" ss:LineStyle="Continuous" ss:Weight="2" ss:Color="#F59E0B"/>
      </Borders>
    </Style>
    <Style ss:ID="TotalNum" ss:Parent="Total">
      <Alignment ss:Horizontal="Right"/>
      <NumberFormat ss:Format="#,##0"/>
    </Style>
  </Styles>
  <Worksheet ss:Name="LC Report">
    <Table>
      ${colWidths}
      <Row ss:Height="24">${headerCells}</Row>
      ${dataRowsXml}
      <Row ss:Height="22">${totalCells}</Row>
    </Table>
  </Worksheet>
</Workbook>`;

    const stamp = formatDateTime(new Date()).replace(/[: ]/g, "-");
    downloadBlob(xml, `LC_Report_${stamp}.xls`, "application/vnd.ms-excel;charset=utf-8");
    showToast(`Exported ${formatNumber(rows.length)} rows to Excel.`, "success");
  }

  function csvCell(val) {
    const s = String(val ?? "");
    if (/[",\n\r]/.test(s)) return `"${s.replace(/"/g, '""')}"`;
    return s;
  }

  function exportToCsv() {
    const rows = state.filtered;
    if (rows.length === 0) {
      showToast("No rows to export.", "warning");
      return;
    }
    const header = COLUMNS.map((c) => csvCell(c.label)).join(",");
    const lines = rows.map((row) =>
      COLUMNS.map((c) => {
        const expVal = row._fullTitles && row._fullTitles[c.key] ? row._fullTitles[c.key] : (row[c.key] ?? "");
        return csvCell(expVal);
      }).join(",")
    );
    const content = "\uFEFF" + [header, ...lines].join("\r\n");
    const stamp = formatDateTime(new Date()).replace(/[: ]/g, "-");
    downloadBlob(content, `LC_Report_${stamp}.csv`, "text/csv;charset=utf-8");
    showToast(`Exported ${formatNumber(rows.length)} rows to CSV.`, "success");
  }

  function downloadTemplateCsv() {
    const header = COLUMNS.map((c) => csvCell(c.label)).join(",");
    const example = COLUMNS.map((c) => csvCell(SAMPLE_RECORDS[0][c.key] ?? "")).join(",");
    downloadBlob("\uFEFF" + header + "\r\n" + example, "LC_Nov1_Template.csv", "text/csv;charset=utf-8");
    showToast("CSV template downloaded.", "success");
  }

  function downloadBlob(content, filename, mime) {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  // ---------------------------------------------------------------------------
  // Dual Import Pipeline:
  //   kind === "orders"  -> All order columns EXCEPT Packing No & Packplan NO
  //   kind === "packing" -> ONLY update Packing No & Packplan NO by PO Number + PoItem
  // ---------------------------------------------------------------------------
  const PACKING_FIELDS = new Set(["packingNo", "packplanNo", "packingListCreateDate", "packplanCreateDate"]);
  const PACKING_IMPORT_ALLOWED = new Set(["poNumber", "poItem", ...PACKING_FIELDS]);

  function setImportStatus(msg, kind = "info") {
    if (!msg) {
      el.importStatus.hidden = true;
      el.importStatus.textContent = "";
      return;
    }
    el.importStatus.hidden = false;
    el.importStatus.className = `import-status${kind === "error" ? " error" : kind === "success" ? " success" : ""}`;
    el.importStatus.textContent = msg;
  }

  function resetImportModal(kind = "orders") {
    state.importSession = { kind, workbook: null, headers: [], rawRows: [], mapping: [], fileName: "" };
    el.csvFileInput.value = "";
    el.selectedFileLabel.textContent = "No file selected";
    el.importParsedPanel.hidden = true;
    el.confirmImportBtn.disabled = true;
    setImportStatus("");

    if (kind === "packing") {
      el.importModalTitle.textContent = "Import Packing / Packplan · នាំចូល Packing No & Packplan NO";
      el.importModeBanner.className = "import-mode-banner packing";
      el.importModeBanner.innerHTML =
        "<strong>Update Mode (Packing / Packplan only):</strong> Matches existing rows by <strong>PO Number + PoItem</strong> and updates only <strong>Packing No</strong> &amp; <strong>Packplan NO</strong>. Ignores <code>0</code>, <code>#N/A</code>, and blank cells. Once a Create Date is saved, it stays <strong>locked</strong>.";
      el.importModeGroup.hidden = true;
      el.importDupGroup.hidden = true;
      el.confirmImportBtn.textContent = "Update Packing / Packplan";
    } else {
      el.importModalTitle.textContent = "Import Orders · នាំចូលទិន្នន័យ Order ទាំងអស់";
      el.importModeBanner.className = "import-mode-banner";
      el.importModeBanner.innerHTML =
        "<strong>Orders Mode (All columns EXCEPT Packing No &amp; Packplan NO):</strong> Automatically skips Packing No, Packplan NO, and Create Date columns. Existing Packing / Packplan values and locked dates are preserved on Replace.";
      el.importModeGroup.hidden = false;
      el.importDupGroup.hidden = false;
      el.confirmImportBtn.textContent = "Import Orders";
    }
  }

  function autoMapHeaders(headers) {
    const kind = state.importSession.kind;
    const used = new Set();
    return headers.map((h) => {
      const norm = normalizeHeader(h);
      let target = HEADER_ALIASES[norm] || "";
      // Extra guard: "packing no" / "packing list..." must map to packingNo (never packplanNo)
      if (!target && /^packing(?!plan)/.test(norm) && !norm.includes("date")) {
        target = "packingNo";
      } else if (!target && (norm.includes("packplan") || norm.includes("packingplan")) && !norm.includes("date")) {
        target = "packplanNo";
      }
      if (!target || used.has(target)) return "";

      if (kind === "orders" && PACKING_FIELDS.has(target)) return "";
      if (kind === "packing" && !PACKING_IMPORT_ALLOWED.has(target)) return "";

      used.add(target);
      return target;
    });
  }

  function buildMappedRecord(cols, mapping, existingIndex = null, todayStr = todayDateStr()) {
    const rec = makeEmptyRecord();
    mapping.forEach((targetKey, i) => {
      if (!targetKey) return;
      // Orders mode never takes Packing / Packplan values from the uploaded file
      if (state.importSession.kind === "orders" && PACKING_FIELDS.has(targetKey)) return;
      const val = String(cols[i] ?? "").trim();
      if (targetKey === "qty") {
        rec.qty = Number(val.replace(/,/g, "")) || 0;
      } else {
        rec[targetKey] = val;
      }
    });

    // In Orders mode, preserve any existing Packing / Packplan & locked Create Dates for the same PO+PoItem
    if (state.importSession.kind === "orders" && existingIndex) {
      const prev = existingIndex.get(getPoItemKey(rec));
      if (prev) {
        if (prev.packingNo) rec.packingNo = prev.packingNo;
        if (prev.packplanNo) rec.packplanNo = prev.packplanNo;
        if (prev.packingListCreateDate) rec.packingListCreateDate = prev.packingListCreateDate;
        if (prev.packplanCreateDate) rec.packplanCreateDate = prev.packplanCreateDate;
      }
    }

    return applyAutoCreateDates(rec, existingIndex, todayStr);
  }

  function renderMappingGrid() {
    const { headers, mapping, kind } = state.importSession;
    const allowedCols =
      kind === "packing"
        ? COLUMNS.filter((c) => PACKING_IMPORT_ALLOWED.has(c.key))
        : COLUMNS.filter((c) => !PACKING_FIELDS.has(c.key));

    const optionHtml = (selected) =>
      `<option value="">— Ignore —</option>` +
      allowedCols
        .map((c) => `<option value="${c.key}"${c.key === selected ? " selected" : ""}>${escapeHtml(c.label)}</option>`)
        .join("");

    el.mappingGrid.innerHTML = headers
      .map(
        (h, i) => `
          <label class="mapping-item">
            <span title="${escapeHtml(h)}">${escapeHtml(h)}</span>
            <select data-map-idx="${i}">${optionHtml(mapping[i])}</select>
          </label>
        `
      )
      .join("");
  }

  // Computes a safe, lock-preserving update plan for Import Packing / Packplan mode
  function computePackingUpdatePlan(rawRows, mapping, todayStr = todayDateStr()) {
    const poIdx = mapping.indexOf("poNumber");
    const itemIdx = mapping.indexOf("poItem");
    const plIdx = mapping.indexOf("packingNo");
    const ppIdx = mapping.indexOf("packplanNo");
    const plDateIdx = mapping.indexOf("packingListCreateDate");
    const ppDateIdx = mapping.indexOf("packplanCreateDate");

    const hasKeyCols = poIdx >= 0 && itemIdx >= 0;
    const hasDataCols = plIdx >= 0 || ppIdx >= 0;
    const existingIndex = buildExistingDateIndex();

    // First collect unique updates per PO Number + PoItem (keeps first valid value per file)
    const incomingMap = new Map();
    let ignoredInvalidCount = 0;

    rawRows.forEach((cols) => {
      if (!hasKeyCols) return;
      const po = String(cols[poIdx] ?? "").trim();
      const item = String(cols[itemIdx] ?? "").trim();
      const key = getPoItemKey({ poNumber: po, poItem: item });
      if (!key) return;

      const rawPl = plIdx >= 0 ? String(cols[plIdx] ?? "").trim() : "";
      const rawPp = ppIdx >= 0 ? String(cols[ppIdx] ?? "").trim() : "";
      const rawPlDate = plDateIdx >= 0 ? String(cols[plDateIdx] ?? "").trim() : "";
      const rawPpDate = ppDateIdx >= 0 ? String(cols[ppDateIdx] ?? "").trim() : "";

      const validPl = isValidDocNo(rawPl) ? rawPl : "";
      const validPp = isValidDocNo(rawPp) ? rawPp : "";
      if (!validPl && !validPp) {
        ignoredInvalidCount++;
        return;
      }

      const cur = incomingMap.get(key) || {
        po,
        item,
        packingNo: "",
        packplanNo: "",
        packingListCreateDate: "",
        packplanCreateDate: "",
      };
      if (validPl && !cur.packingNo) {
        cur.packingNo = validPl;
        if (isValidDateValue(rawPlDate)) cur.packingListCreateDate = rawPlDate;
      }
      if (validPp && !cur.packplanNo) {
        cur.packplanNo = validPp;
        if (isValidDateValue(rawPpDate)) cur.packplanCreateDate = rawPpDate;
      }
      incomingMap.set(key, cur);
    });

    const updatesByKey = new Map();
    const previewRows = [];
    let matchedCount = 0;
    let notFoundCount = 0;
    let plUpdatedCount = 0;
    let ppUpdatedCount = 0;
    let lockedCount = 0;

    incomingMap.forEach((inc, key) => {
      const prev = existingIndex.get(key);
      if (!prev) {
        notFoundCount++;
        return;
      }
      matchedCount++;

      const nextPl = inc.packingNo || prev.packingNo;
      const nextPp = inc.packplanNo || prev.packplanNo;

      // Permanent lock on first saved Create Date per PO Number + PoItem
      let nextPlDate = prev.packingListCreateDate;
      let plDateLocked = false;
      if (inc.packingNo) {
        plUpdatedCount++;
        if (isValidDateValue(prev.packingListCreateDate)) {
          nextPlDate = prev.packingListCreateDate;
          plDateLocked = true;
          lockedCount++;
        } else {
          nextPlDate = isValidDateValue(inc.packingListCreateDate) ? inc.packingListCreateDate : todayStr;
        }
      }

      let nextPpDate = prev.packplanCreateDate;
      let ppDateLocked = false;
      if (inc.packplanNo) {
        ppUpdatedCount++;
        if (isValidDateValue(prev.packplanCreateDate)) {
          nextPpDate = prev.packplanCreateDate;
          ppDateLocked = true;
          lockedCount++;
        } else {
          nextPpDate = isValidDateValue(inc.packplanCreateDate) ? inc.packplanCreateDate : todayStr;
        }
      }

      const patch = {
        updatePl: Boolean(inc.packingNo),
        updatePp: Boolean(inc.packplanNo),
        packingNo: nextPl,
        packplanNo: nextPp,
        packingListCreateDate: nextPlDate,
        packplanCreateDate: nextPpDate,
      };
      updatesByKey.set(key, patch);

      if (previewRows.length < 6) {
        previewRows.push({
          po: inc.po,
          item: inc.item,
          oldPl: prev.packingNo,
          newPl: patch.packingNo,
          plDate: patch.packingListCreateDate,
          plDateLocked,
          oldPp: prev.packplanNo,
          newPp: patch.packplanNo,
          ppDate: patch.packplanCreateDate,
          ppDateLocked,
        });
      }
    });

    return {
      hasKeyCols,
      hasDataCols,
      updatesByKey,
      previewRows,
      matchedCount,
      notFoundCount,
      ignoredInvalidCount,
      plUpdatedCount,
      ppUpdatedCount,
      lockedCount,
    };
  }

  function getExactLineKey(rec) {
    const poItem = getPoItemKey(rec);
    if (!poItem) return "";
    const so = String(rec.salesOrder || "").trim().toLowerCase();
    const li = String(rec.li || "").trim().toLowerCase();
    const size = String(rec.size || "").trim().toLowerCase();
    const mat = String(rec.materialNumber || "").trim().toLowerCase();
    const prod = String(rec.productionOrder || "").trim().toLowerCase();
    return [poItem, so, li, size, mat, prod].join("|");
  }

  // Filters out duplicate PO Number + PoItem records according to selected mode.
  function deduplicateImportedRecords(candidates, mode, dupMode) {
    if (dupMode === "none") {
      return { kept: candidates, skippedCount: 0 };
    }

    const existingPoItemKeys = new Set();
    if (mode === "append") {
      state.records.forEach((r) => {
        const k = getPoItemKey(r);
        if (k) existingPoItemKeys.add(k);
      });
    }

    const seenInFilePoItem = new Set();
    const seenInFileExact = new Set();
    const kept = [];
    let skippedCount = 0;

    for (let i = 0; i < candidates.length; i++) {
      const rec = candidates[i];
      const poItemKey = getPoItemKey(rec);

      if (poItemKey) {
        // Always skip any PO Number + PoItem that already exists in table (when appending)
        if (existingPoItemKeys.has(poItemKey)) {
          skippedCount++;
          continue;
        }
        if (dupMode === "strict") {
          if (seenInFilePoItem.has(poItemKey)) {
            skippedCount++;
            continue;
          }
          seenInFilePoItem.add(poItemKey);
        } else {
          // smart mode: preserve distinct size/li lines within the same uploaded PO+PoItem,
          // while cutting exact duplicate lines inside the same file
          const exactKey = getExactLineKey(rec);
          if (exactKey && seenInFileExact.has(exactKey)) {
            skippedCount++;
            continue;
          }
          if (exactKey) seenInFileExact.add(exactKey);
        }
      }

      kept.push(rec);
    }

    return { kept, skippedCount };
  }

  function renderImportPreview() {
    const { rawRows, mapping, kind } = state.importSession;
    const todayStr = todayDateStr();

    // --- Packing / Packplan UPDATE Preview ---
    if (kind === "packing") {
      const plan = computePackingUpdatePlan(rawRows, mapping, todayStr);
      if (!plan.hasKeyCols) {
        el.importSummaryBar.innerHTML =
          `<span style="color:var(--rose);font-weight:600;">Please map both PO Number and PoItem in Column Mapping below.</span>`;
        el.importPreviewTable.innerHTML = "";
        el.confirmImportBtn.disabled = true;
        return;
      }
      if (!plan.hasDataCols) {
        el.importSummaryBar.innerHTML =
          `<span style="color:var(--rose);font-weight:600;">Please map Packing No and/or Packplan NO in Column Mapping below.</span>`;
        el.importPreviewTable.innerHTML = "";
        el.confirmImportBtn.disabled = true;
        return;
      }

      el.importSummaryBar.innerHTML = `
        <span>File rows: <strong>${formatNumber(rawRows.length)}</strong></span>
        <span>Matched PO+PoItem: <strong style="color:var(--emerald);">${formatNumber(plan.matchedCount)}</strong></span>
        <span>Packing No updates: <strong>${formatNumber(plan.plUpdatedCount)}</strong></span>
        <span>Packplan NO updates: <strong>${formatNumber(plan.ppUpdatedCount)}</strong></span>
        <span>Dates locked (kept): <strong style="color:var(--primary);">${formatNumber(plan.lockedCount)}</strong></span>
        <span>Ignored (0/#N/A/blank): <strong style="color:var(--text-muted);">${formatNumber(plan.ignoredInvalidCount)}</strong></span>
        <span>Not in table: <strong style="color:${plan.notFoundCount > 0 ? "var(--amber)" : "var(--text-muted)"};">${formatNumber(plan.notFoundCount)}</strong></span>
      `;

      el.importPreviewTable.innerHTML = `
        <thead>
          <tr>
            <th>PO Number</th>
            <th>PoItem</th>
            <th>Packing No</th>
            <th>Packing List Create Date</th>
            <th>Packplan NO</th>
            <th>Packplan Create Date</th>
          </tr>
        </thead>
        <tbody>
          ${plan.previewRows.length > 0
            ? plan.previewRows
                .map((p) => {
                  const plCell = p.oldPl && p.oldPl !== p.newPl
                    ? `<span class="diff-old">${escapeHtml(p.oldPl)}</span><span class="diff-new">${escapeHtml(p.newPl)}</span>`
                    : `<span class="${p.newPl ? "diff-new" : ""}">${escapeHtml(p.newPl || "—")}</span>`;
                  const ppCell = p.oldPp && p.oldPp !== p.newPp
                    ? `<span class="diff-old">${escapeHtml(p.oldPp)}</span><span class="diff-new">${escapeHtml(p.newPp)}</span>`
                    : `<span class="${p.newPp ? "diff-new" : ""}">${escapeHtml(p.newPp || "—")}</span>`;
                  const plDateCell = p.plDate
                    ? `<span class="${p.plDateLocked ? "diff-locked" : "diff-new"}">${escapeHtml(p.plDate)}${p.plDateLocked ? " 🔒" : ""}</span>`
                    : "—";
                  const ppDateCell = p.ppDate
                    ? `<span class="${p.ppDateLocked ? "diff-locked" : "diff-new"}">${escapeHtml(p.ppDate)}${p.ppDateLocked ? " 🔒" : ""}</span>`
                    : "—";
                  return `
                    <tr>
                      <td>${escapeHtml(p.po)}</td>
                      <td>${escapeHtml(p.item)}</td>
                      <td>${plCell}</td>
                      <td>${plDateCell}</td>
                      <td>${ppCell}</td>
                      <td>${ppDateCell}</td>
                    </tr>
                  `;
                })
                .join("")
            : `<tr><td colspan="6" style="text-align:center;color:var(--text-muted);padding:12px;">No matching PO Number + PoItem with valid Packing No / Packplan NO found.</td></tr>`}
        </tbody>
      `;

      el.confirmImportBtn.disabled = plan.matchedCount === 0;
      return;
    }

    // --- Orders Import Preview (all columns EXCEPT Packing No & Packplan NO) ---
    const mappedKeys = [...new Set(mapping.filter(Boolean))];
    const existingIndex = buildExistingDateIndex();
    const mode = el.importModeSelect.value;
    const dupMode = el.importDupModeSelect.value;

    const allMapped = rawRows.map((r) => buildMappedRecord(r, mapping, existingIndex, todayStr));
    const { kept, skippedCount } = deduplicateImportedRecords(allMapped, mode, dupMode);

    let totalQty = 0;
    let abnormalCount = 0;
    let preservedCount = 0;

    for (let i = 0; i < kept.length; i++) {
      const rec = kept[i];
      totalQty += Number(rec.qty) || 0;
      if (isAbnormal(rec)) abnormalCount++;
      const prev = existingIndex.get(getPoItemKey(rec));
      if (prev && (prev.packingNo || prev.packplanNo || prev.packingListCreateDate || prev.packplanCreateDate)) {
        preservedCount++;
      }
    }

    el.importSummaryBar.innerHTML = `
      <span>File rows: <strong>${formatNumber(rawRows.length)}</strong></span>
      <span>Will import: <strong style="color:var(--emerald);">${formatNumber(kept.length)}</strong></span>
      <span>Duplicates cut: <strong style="color:${skippedCount > 0 ? "var(--rose)" : "var(--text-muted)"};">${formatNumber(skippedCount)}</strong></span>
      ${mode === "replace" && preservedCount > 0 ? `<span>Packing kept: <strong style="color:var(--primary);">${formatNumber(preservedCount)}</strong></span>` : ""}
      <span>Total Qty: <strong>${formatNumber(totalQty)}</strong></span>
      <span>Abnormal: <strong style="color:var(--amber);">${formatNumber(abnormalCount)}</strong></span>
    `;

    const sample = kept.slice(0, 5);
    const finalPreviewCols = COLUMNS.filter((c) => mappedKeys.includes(c.key));
    const displayCols = finalPreviewCols.length > 0 ? finalPreviewCols.slice(0, 14) : COLUMNS.slice(0, 10);
    el.importPreviewTable.innerHTML = `
      <thead>
        <tr>${displayCols.map((c) => `<th>${escapeHtml(c.label)}</th>`).join("")}</tr>
      </thead>
      <tbody>
        ${sample.length > 0
          ? sample
              .map(
                (rec) =>
                  `<tr>${displayCols
                    .map((c) => {
                      const val = c.type === "number" ? formatNumber(rec[c.key]) : String(rec[c.key] ?? "");
                      return `<td>${escapeHtml(val)}</td>`;
                    })
                    .join("")}</tr>`
              )
              .join("")
          : `<tr><td colspan="${displayCols.length}" style="text-align:center;color:var(--text-muted);padding:12px;">All rows were duplicates and cut out (0 new rows to import).</td></tr>`}
      </tbody>
    `;

    el.confirmImportBtn.disabled = kept.length === 0 || mappedKeys.length === 0;
  }

  async function loadWorkbookSheet(sheetName) {
    const wb = state.importSession.workbook;
    if (!wb) return;
    setImportStatus(`Reading sheet "${sheetName}"...`);
    await new Promise((r) => setTimeout(r, 15));

    const { headers, rows } = await wb.loadSheet(sheetName);
    if (headers.length === 0 || rows.length === 0) {
      el.importParsedPanel.hidden = true;
      el.confirmImportBtn.disabled = true;
      setImportStatus(`Sheet "${sheetName}" appears empty.`, "error");
      return;
    }

    state.importSession.headers = headers;
    state.importSession.rawRows = rows;
    state.importSession.mapping = autoMapHeaders(headers);

    renderMappingGrid();
    renderImportPreview();
    el.importParsedPanel.hidden = false;
    setImportStatus(
      `Ready: ${formatNumber(rows.length)} rows loaded from "${sheetName}" (${wb.format.toUpperCase()}).`,
      "success"
    );
  }

  async function handleImportFile(file) {
    if (!file) return;
    if (!window.FileImporter) {
      setImportStatus("importer.js failed to load. Please refresh the page.", "error");
      return;
    }

    el.selectedFileLabel.textContent = `${file.name} (${(file.size / 1024).toFixed(0)} KB)`;
    el.importParsedPanel.hidden = true;
    el.confirmImportBtn.disabled = true;
    setImportStatus(`Parsing ${file.name}... Please wait for large Excel files.`);

    try {
      const workbook = await window.FileImporter.parseFile(file);
      state.importSession.workbook = workbook;
      state.importSession.fileName = file.name;

      el.importSheetSelect.innerHTML = workbook.sheetNames
        .map((name) => `<option value="${escapeHtml(name)}">${escapeHtml(name)}</option>`)
        .join("");

      await loadWorkbookSheet(workbook.sheetNames[0]);
    } catch (err) {
      setImportStatus(err && err.message ? err.message : "Failed to parse file.", "error");
      showToast("Import failed — check the error message.", "error");
    }
  }

  // ---------------------------------------------------------------------------
  // Event Binding
  // ---------------------------------------------------------------------------
  function bindEvents() {
    el.themeToggle.addEventListener("click", () => {
      state.prefs.theme = state.prefs.theme === "dark" ? "light" : "dark";
      applyTheme();
      savePrefs();
    });

    el.langBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        state.prefs.lang = btn.dataset.lang;
        applyLanguage();
        refreshJobNoOptions();
        savePrefs();
      });
    });

    el.kpiTotalCard.addEventListener("click", clearAllFilters);
    el.kpiAbnormalCard.addEventListener("click", () => {
      el.filterAbnormal.value = el.filterAbnormal.value === "ABNORMAL" ? "ALL" : "ABNORMAL";
      syncTopFiltersFromInputs();
      state.page = 1;
      updateView();
    });

    el.topFilterForm.addEventListener("submit", (e) => {
      e.preventDefault();
      syncTopFiltersFromInputs();
      state.page = 1;
      updateView();
    });
    [el.filterPo, el.filterBuyNumber, el.filterStyle, el.filterJobNo].forEach((inp) => {
      inp.addEventListener("input", () => {
        syncTopFiltersFromInputs();
        state.page = 1;
        updateView();
      });
    });

    // View tabs & Dashboard controls
    el.viewTabs.forEach((tab) => {
      tab.addEventListener("click", () => switchView(tab.dataset.view));
    });
    // Dashboard Multi-Select Checkbox Dropdowns (Create Date & Buy Number)
    function closeDashMultiPanels() {
      el.dashDatePanel.hidden = true;
      el.dashDateBtn.setAttribute("aria-expanded", "false");
      el.dashBuyPanel.hidden = true;
      el.dashBuyBtn.setAttribute("aria-expanded", "false");
    }

    el.dashDateBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const willOpen = el.dashDatePanel.hidden;
      closeDashMultiPanels();
      el.dashDatePanel.hidden = !willOpen;
      el.dashDateBtn.setAttribute("aria-expanded", String(willOpen));
    });
    el.dashBuyBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const willOpen = el.dashBuyPanel.hidden;
      closeDashMultiPanels();
      el.dashBuyPanel.hidden = !willOpen;
      el.dashBuyBtn.setAttribute("aria-expanded", String(willOpen));
    });
    [el.dashDatePanel, el.dashBuyPanel].forEach((panel) => {
      panel.addEventListener("click", (e) => e.stopPropagation());
    });

    el.dashDateList.addEventListener("change", (e) => {
      const val = e.target.dataset.msDate;
      if (!val) return;
      if (e.target.checked) state.dashSelectedDates.add(val);
      else state.dashSelectedDates.delete(val);
      updateDashMultiSelectLabels();
      renderDashboard();
    });
    el.dashBuyListMs.addEventListener("change", (e) => {
      const val = e.target.dataset.msBuy;
      if (!val) return;
      if (e.target.checked) state.dashSelectedBuys.add(val);
      else state.dashSelectedBuys.delete(val);
      updateDashMultiSelectLabels();
      renderDashboard();
    });

    document.querySelectorAll("[data-ms-action]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const isAll = btn.dataset.msAction === "all";
        const isDate = btn.dataset.msTarget === "date";
        const listEl = isDate ? el.dashDateList : el.dashBuyListMs;
        const set = isDate ? state.dashSelectedDates : state.dashSelectedBuys;
        const attr = isDate ? "msDate" : "msBuy";
        set.clear();
        listEl.querySelectorAll("input[type='checkbox']").forEach((cb) => {
          cb.checked = isAll;
          if (isAll) set.add(cb.dataset[attr]);
        });
        updateDashMultiSelectLabels();
        renderDashboard();
      });
    });

    document.addEventListener("click", closeDashMultiPanels);
    el.dashMetricBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        state.dashMetric = btn.dataset.dashMetric;
        el.dashMetricBtns.forEach((b) => b.classList.toggle("active", b === btn));
        renderDashboard();
      });
    });
    el.dashBuyList.addEventListener("click", (e) => {
      const card = e.target.closest("[data-dash-buy]");
      if (!card) return;
      clearAllFilters();
      el.filterBuyNumber.value = card.dataset.dashBuy;
      syncTopFiltersFromInputs();
      switchView("table");
      updateView();
    });
    el.dashDailyTable.addEventListener("click", (e) => {
      const link = e.target.closest("[data-dash-date]");
      if (!link) return;
      clearAllFilters();
      if (link.dataset.dashKind === "pl") {
        el.filterPackingDate.value = link.dataset.dashDate;
      } else {
        el.filterPackplanDate.value = link.dataset.dashDate;
      }
      syncTopFiltersFromInputs();
      switchView("table");
      updateView();
    });
    [el.filterPackingDate, el.filterPackplanDate, el.filterAbnormal].forEach((sel) => {
      sel.addEventListener("change", () => {
        syncTopFiltersFromInputs();
        state.page = 1;
        updateView();
      });
    });

    el.clearFiltersBtn.addEventListener("click", clearAllFilters);
    el.emptyClearBtn.addEventListener("click", clearAllFilters);

    el.groupByPoItemToggle.checked = state.prefs.groupByPoItem !== false;
    el.groupByPoItemToggle.addEventListener("change", () => {
      state.prefs.groupByPoItem = el.groupByPoItemToggle.checked;
      savePrefs();
      state.page = 1;
      updateView();
    });

    el.highlightAbnormalToggle.checked = state.prefs.highlightAbnormal;
    el.highlightAbnormalToggle.addEventListener("change", () => {
      state.prefs.highlightAbnormal = el.highlightAbnormalToggle.checked;
      savePrefs();
      renderTableBody();
    });

    // Column visibility popover
    el.columnsToggleBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const willOpen = el.columnsPopover.hidden;
      el.columnsPopover.hidden = !willOpen;
      el.columnsToggleBtn.setAttribute("aria-expanded", String(willOpen));
    });
    el.columnsPopover.addEventListener("click", (e) => e.stopPropagation());
    el.columnsList.addEventListener("change", (e) => {
      const key = e.target.dataset.colToggle;
      if (!key) return;
      state.prefs.visibleCols[key] = e.target.checked;
      savePrefs();
      renderTableHead();
      updateView();
    });
    el.resetColWidthsBtn.addEventListener("click", () => {
      state.prefs.colWidths = {};
      savePrefs();
      renderColgroup();
      showToast("Column widths reset to compact defaults.", "info");
    });
    el.showCoreColsBtn.addEventListener("click", () => {
      COLUMNS.forEach((c) => {
        state.prefs.visibleCols[c.key] = Boolean(c.core);
      });
      savePrefs();
      renderColumnPopover();
      renderTableHead();
      updateView();
    });
    el.showAllColsBtn.addEventListener("click", () => {
      COLUMNS.forEach((c) => {
        state.prefs.visibleCols[c.key] = true;
      });
      savePrefs();
      renderColumnPopover();
      renderTableHead();
      updateView();
    });
    document.addEventListener("click", () => {
      if (!el.columnsPopover.hidden) {
        el.columnsPopover.hidden = true;
        el.columnsToggleBtn.setAttribute("aria-expanded", "false");
      }
    });

    el.resetSampleBtn.addEventListener("click", () => {
      if (!confirm("Reset table back to the LC Nov.1 sample rows?")) return;
      state.records = SAMPLE_RECORDS.map((r) => ({ ...r }));
      state.selectedIds.clear();
      saveRecords();
      refreshJobNoOptions();
      clearAllFilters();
      showToast("Sample dataset restored.", "success");
    });

    el.exportExcelBtn.addEventListener("click", exportToExcel);
    el.exportCsvBtn.addEventListener("click", exportToCsv);
    el.printBtn.addEventListener("click", () => window.print());

    // Clear Packplan STRICTLY requires selecting row(s) one-by-one or via Select All
    el.clearPackplanBtn.addEventListener("click", () => {
      const selectedCount = state.selectedIds.size;
      if (selectedCount === 0) {
        showToast("Please select row(s) or use Select All first.", "warning");
        return;
      }
      const affectedCount = state.records.filter(
        (r) =>
          state.selectedIds.has(r.id) &&
          (String(r.packplanNo || "").trim() || String(r.packplanCreateDate || "").trim())
      ).length;
      if (affectedCount === 0) {
        showToast("Selected row(s) have no Packplan NO or Packplan Create Date to clear.", "info");
        return;
      }
      if (
        !confirm(
          `Clear Packplan NO & Packplan Create Date from ${formatNumber(affectedCount)} selected row(s)?\n(Unselected rows and all other columns will stay unchanged.)`
        )
      ) {
        return;
      }
      state.records = state.records.map((r) =>
        state.selectedIds.has(r.id)
          ? { ...r, packplanNo: "", packplanCreateDate: "" }
          : r
      );
      state.selectedIds.clear();
      saveRecords();
      updateView();
      showToast(`Cleared Packplan NO & Create Date from ${formatNumber(affectedCount)} selected row(s).`, "success");
    });

    // Clear Packing List STRICTLY requires selecting row(s) one-by-one or via Select All
    el.clearPackingListBtn.addEventListener("click", () => {
      const selectedCount = state.selectedIds.size;
      if (selectedCount === 0) {
        showToast("Please select row(s) or use Select All first.", "warning");
        return;
      }
      const affectedCount = state.records.filter(
        (r) =>
          state.selectedIds.has(r.id) &&
          (String(r.packingNo || "").trim() || String(r.packingListCreateDate || "").trim())
      ).length;
      if (affectedCount === 0) {
        showToast("Selected row(s) have no Packing No or Packing List Create Date to clear.", "info");
        return;
      }
      if (
        !confirm(
          `Clear Packing No & Packing List Create Date from ${formatNumber(affectedCount)} selected row(s)?\n(Unselected rows and all other columns will stay unchanged.)`
        )
      ) {
        return;
      }
      state.records = state.records.map((r) =>
        state.selectedIds.has(r.id)
          ? { ...r, packingNo: "", packingListCreateDate: "" }
          : r
      );
      state.selectedIds.clear();
      saveRecords();
      updateView();
      showToast(`Cleared Packing No & Create Date from ${formatNumber(affectedCount)} selected row(s).`, "success");
    });

    el.deleteSelectedBtn.addEventListener("click", () => {
      const count = state.selectedIds.size;
      if (count === 0) return;
      if (!confirm(`Delete ${count} selected record(s)?`)) return;
      state.records = state.records.filter((r) => !state.selectedIds.has(r.id));
      state.selectedIds.clear();
      saveRecords();
      refreshJobNoOptions();
      updateView();
      showToast(`Deleted ${count} record(s).`, "warning");
    });

    el.tableBody.addEventListener("change", (e) => {
      if (e.target.classList.contains("row-checkbox")) {
        const ids = String(e.target.dataset.ids || "")
          .split(",")
          .filter(Boolean);
        ids.forEach((id) => {
          if (e.target.checked) state.selectedIds.add(id);
          else state.selectedIds.delete(id);
        });
        renderSelectionControls();
        const pageRows = getPageRows();
        const selectAll = document.getElementById("selectAllCheckbox");
        if (selectAll) {
          selectAll.checked =
            pageRows.length > 0 &&
            pageRows.every((r) => (r._sourceIds || [r.id]).every((id) => state.selectedIds.has(id)));
        }
      }
    });
    el.tableBody.addEventListener("click", (e) => {
      const btn = e.target.closest("button[data-action]");
      if (!btn) return;
      const { action, id } = btn.dataset;
      if (action === "edit") openEditModal(id);
      else if (action === "duplicate") duplicateRecord(id);
      else if (action === "delete") deleteRecord(id);
      else if (action === "toggle-expand") {
        const gid = btn.dataset.groupId;
        if (!gid) return;
        if (state.expandedGroups.has(gid)) state.expandedGroups.delete(gid);
        else state.expandedGroups.add(gid);
        renderTableBody();
      } else if (action === "delete-group") {
        const ids = String(btn.dataset.ids || "")
          .split(",")
          .filter(Boolean);
        if (ids.length === 0) return;
        if (!confirm(`Delete ${btn.dataset.label}?`)) return;
        const idSet = new Set(ids);
        state.records = state.records.filter((r) => !idSet.has(r.id));
        ids.forEach((gid) => state.selectedIds.delete(gid));
        saveRecords();
        refreshJobNoOptions();
        updateView();
        showToast(`Deleted ${ids.length} row(s).`, "warning");
      }
    });

    el.pageSizeSelect.addEventListener("change", () => {
      state.pageSize = el.pageSizeSelect.value;
      state.page = 1;
      updateView();
    });
    el.prevPageBtn.addEventListener("click", () => {
      if (state.page > 1) {
        state.page--;
        updateView();
      }
    });
    el.nextPageBtn.addEventListener("click", () => {
      if (state.page < getTotalPages()) {
        state.page++;
        updateView();
      }
    });

    // Add / Edit modal
    el.openAddBtn.addEventListener("click", openAddModal);
    el.recordForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const payload = applyAutoCreateDates(readRecordForm());
      if (state.editingId) {
        const idx = state.records.findIndex((r) => r.id === state.editingId);
        if (idx >= 0) {
          state.records[idx] = { ...state.records[idx], ...payload };
          showToast("Record updated.", "success");
        }
      } else {
        state.records.unshift({ id: makeId(), ...payload });
        showToast("New record added.", "success");
      }
      saveRecords();
      refreshJobNoOptions();
      closeModal(el.recordModal);
      updateView();
    });

    // Dual Import modals
    el.openImportOrdersBtn.addEventListener("click", () => {
      resetImportModal("orders");
      openModal(el.importModal);
    });
    el.openImportPackingBtn.addEventListener("click", () => {
      resetImportModal("packing");
      openModal(el.importModal);
    });
    el.csvDropzone.addEventListener("click", () => el.csvFileInput.click());
    el.csvFileInput.addEventListener("change", () => handleImportFile(el.csvFileInput.files[0]));
    el.csvDropzone.addEventListener("dragover", (e) => {
      e.preventDefault();
      el.csvDropzone.classList.add("dragover");
    });
    el.csvDropzone.addEventListener("dragleave", () => {
      el.csvDropzone.classList.remove("dragover");
    });
    el.csvDropzone.addEventListener("drop", (e) => {
      e.preventDefault();
      el.csvDropzone.classList.remove("dragover");
      const file = e.dataTransfer.files[0];
      if (file) handleImportFile(file);
    });
    el.importSheetSelect.addEventListener("change", () => {
      loadWorkbookSheet(el.importSheetSelect.value);
    });
    el.importModeSelect.addEventListener("change", () => {
      if (state.importSession.rawRows.length) renderImportPreview();
    });
    el.importDupModeSelect.addEventListener("change", () => {
      if (state.importSession.rawRows.length) renderImportPreview();
    });
    el.mappingGrid.addEventListener("change", (e) => {
      const idx = e.target.dataset.mapIdx;
      if (idx === undefined) return;
      state.importSession.mapping[Number(idx)] = e.target.value;
      renderImportPreview();
    });
    el.downloadTemplateBtn.addEventListener("click", downloadTemplateCsv);
    el.confirmImportBtn.addEventListener("click", () => {
      const { rawRows, mapping, fileName, kind } = state.importSession;
      if (!rawRows || rawRows.length === 0) return;
      const todayStr = todayDateStr();

      // --- Mode 2: Update Packing No & Packplan NO only ---
      if (kind === "packing") {
        const plan = computePackingUpdatePlan(rawRows, mapping, todayStr);
        if (plan.matchedCount === 0) {
          showToast("No matching PO Number + PoItem found to update.", "warning");
          return;
        }
        let updatedRowCount = 0;
        state.records = state.records.map((rec) => {
          const patch = plan.updatesByKey.get(getPoItemKey(rec));
          if (!patch) return rec;
          updatedRowCount++;
          return {
            ...rec,
            packingNo: patch.updatePl ? patch.packingNo : rec.packingNo,
            packingListCreateDate: patch.updatePl ? patch.packingListCreateDate : rec.packingListCreateDate,
            packplanNo: patch.updatePp ? patch.packplanNo : rec.packplanNo,
            packplanCreateDate: patch.updatePp ? patch.packplanCreateDate : rec.packplanCreateDate,
          };
        });
        saveRecords();
        closeModal(el.importModal);
        updateView();
        showToast(
          `Updated ${formatNumber(plan.matchedCount)} PO+PoItem (${formatNumber(updatedRowCount)} rows) from ${fileName}` +
            (plan.lockedCount ? ` · ${formatNumber(plan.lockedCount)} date(s) kept locked` : "") +
            (plan.notFoundCount ? ` · ${formatNumber(plan.notFoundCount)} not found` : "") +
            ".",
          "success"
        );
        return;
      }

      // --- Mode 1: Import Orders (all data EXCEPT Packing No & Packplan NO) ---
      const existingIndex = buildExistingDateIndex();
      const mode = el.importModeSelect.value;
      const dupMode = el.importDupModeSelect.value;
      const allMapped = rawRows.map((cols) => buildMappedRecord(cols, mapping, existingIndex, todayStr));
      const { kept, skippedCount } = deduplicateImportedRecords(allMapped, mode, dupMode);

      if (kept.length === 0) {
        showToast(`All ${formatNumber(skippedCount)} rows were duplicate PO Number + PoItem and skipped.`, "warning");
        return;
      }

      if (mode === "replace") {
        state.records = kept;
        state.selectedIds.clear();
      } else {
        state.records = [...kept, ...state.records];
      }

      saveRecords();
      refreshJobNoOptions();
      closeModal(el.importModal);
      clearAllFilters();
      const dupNote = skippedCount > 0 ? ` · Cut ${formatNumber(skippedCount)} duplicate(s)` : "";
      showToast(`Imported ${formatNumber(kept.length)} order rows from ${fileName}${dupNote}.`, "success");
    });

    document.querySelectorAll("[data-close]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = document.getElementById(btn.dataset.close);
        if (target) closeModal(target);
      });
    });
    [el.recordModal, el.importModal].forEach((backdrop) => {
      backdrop.addEventListener("click", (e) => {
        if (e.target === backdrop) closeModal(backdrop);
      });
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeModal(el.recordModal);
        closeModal(el.importModal);
      }
    });
  }

  // ---------------------------------------------------------------------------
  // Init
  // ---------------------------------------------------------------------------
  async function init() {
    await loadState();
    applyTheme();
    applyLanguage();
    buildRecordFormGrid();
    refreshJobNoOptions();
    renderColumnPopover();
    renderTableHead();
    bindEvents();
    updateView();
  }

  init();
})();
