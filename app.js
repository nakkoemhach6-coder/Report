(() => {
  "use strict";

  const STORAGE_KEY = "daily_report_records_v1";
  const PREFS_KEY = "daily_report_prefs_v1";

  // ---------------------------------------------------------------------------
  // Translations (EN / Khmer / Both)
  // ---------------------------------------------------------------------------
  const I18N = {
    appTitle: {
      en: "Daily Data Manager",
      km: "កម្មវិធីគ្រប់គ្រងទិន្នន័យប្រចាំថ្ងៃ",
      both: "Daily Data Manager · គ្រប់គ្រងទិន្នន័យប្រចាំថ្ងៃ",
    },
    appSubtitle: {
      en: "Production Scan & Daily Report Tracking",
      km: "តាមដានការស្កេនផលិតកម្ម និងរបាយការណ៍ប្រចាំថ្ងៃ",
      both: "Production Scan & Daily Report Tracking",
    },
    importCsv: { en: "Import Excel / CSV", km: "នាំចូល Excel / CSV", both: "Import Excel / CSV" },
    addRecord: { en: "Add Record", km: "បន្ថែមទិន្នន័យ", both: "Add Record · បន្ថែម" },
    kpiTotalRows: { en: "Matching Rows", km: "ចំនួនជួរដែលត្រូវគ្នា", both: "Matching Rows · ជួរត្រូវគ្នា" },
    kpiOrderQty: { en: "Total Order Qty", km: "បរិមាណ Order សរុប", both: "Total Order Qty · សរុប" },
    kpiTypeSplit: { en: "IN / OUT Breakdown", km: "ចំនួន IN / OUT", both: "IN / OUT Breakdown" },
    kpiAbnormal: { en: "Abnormal Data", km: "ទិន្នន័យខុសប្រក្រតី", both: "Abnormal · ខុសប្រក្រតី" },
    kpiAbnormalHint: { en: "Click to inspect", km: "ចុចដើម្បីពិនិត្យ", both: "Click to inspect · ចុចពិនិត្យ" },
    searchFilterTitle: {
      en: "Search / Filter data",
      km: "ស្វែងរក / ច្រោះទិន្នន័យ",
      both: "Search / Filter data · ស្វែងរក និងច្រោះទិន្នន័យ",
    },
    columnsBtn: { en: "Columns", km: "ជួរឈរ", both: "Columns" },
    toggleColumns: { en: "Show / Hide Columns", km: "បង្ហាញ / លាក់ជួរឈរ", both: "Show / Hide Columns" },
    showAll: { en: "Show all", km: "បង្ហាញទាំងអស់", both: "Show all" },
    resetDemo: { en: "Reset Sample", km: "កំណត់គំរូឡើងវិញ", both: "Reset Sample" },
    phPo: { en: "PO Number", km: "លេខ PO", both: "PO Number" },
    phStyle: { en: "Style", km: "Style / ម៉ូដ", both: "Style" },
    optAllTypes: { en: "-- All types --", km: "-- ប្រភេទទាំងអស់ --", both: "-- All types --" },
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
    highlightAbnormal: { en: "Highlight abnormal", km: "បន្លិចទិន្នន័យខុសប្រក្រតី", both: "Highlight abnormal" },
    emptyTitle: { en: "No matching records found", km: "មិនមានទិន្នន័យត្រូវគ្នាទេ", both: "No matching records found" },
    emptyDesc: {
      en: "Try clearing your filters or add a new daily record.",
      km: "សូមសាកល្បងលុបការច្រោះ ឬបន្ថែមទិន្នន័យថ្មី។",
      both: "Try clearing your filters or add a new daily record.",
    },
    rowsPerPage: { en: "Rows per page:", km: "ចំនួនជួរក្នុងមួយទំព័រ:", both: "Rows per page:" },
    allRows: { en: "All", km: "ទាំងអស់", both: "All" },
    modalRecordHint: {
      en: "Enter daily production scan details below.",
      km: "បំពេញព័ត៌មានទិន្នន័យផលិតកម្មប្រចាំថ្ងៃខាងក្រោម។",
      both: "Enter daily production scan details below.",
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
    defaultTypeLabel: { en: "Default Type (if missing)", km: "ប្រភេទលំនាំដើម (បើគ្មាន)", both: "Default Type (if missing)" },
    importModeLabel: { en: "Import Mode", km: "របៀបនាំចូល", both: "Import Mode" },
    importAppend: { en: "Append to existing rows", km: "បន្ថែមពីលើទិន្នន័យចាស់", both: "Append to existing rows" },
    importReplace: { en: "Replace all rows", km: "ជំនួសទិន្នន័យទាំងអស់", both: "Replace all rows" },
    mappingSummary: {
      en: "Column Mapping (Auto-matched — click to customize)",
      km: "ការផ្គូផ្គងជួរឈរ (ផ្គូផ្គងស្វ័យប្រវត្តិ — ចុចកែប្រែបាន)",
      both: "Column Mapping (Auto-matched — click to customize)",
    },
    previewTitle: { en: "Preview (first 5 rows)", km: "មើលជាមុន (5 ជួរដំបូង)", both: "Preview (first 5 rows)" },
    autoDetectHint: {
      en: "Auto-detects both Production Scan & SAP/LC Excel headers (like LC Nov.1.xlsx).",
      km: "ស្គាល់ក្បាលជួរឈរស្វ័យប្រវត្តិ ទាំង Production Scan និង SAP/LC Excel (ដូចជា LC Nov.1.xlsx)។",
      both: "Auto-detects both Production Scan & SAP/LC Excel headers (like LC Nov.1.xlsx).",
    },
    downloadTemplate: { en: "Download CSV Template", km: "ទាញយកគំរូ CSV", both: "Download CSV Template" },
    importNow: { en: "Import Data", km: "នាំចូលទិន្នន័យ", both: "Import Data" },
  };

  // ---------------------------------------------------------------------------
  // Table Column Definitions (matching reference screenshot + useful extras)
  // ---------------------------------------------------------------------------
  const COLUMNS = [
    { key: "type", label: "Type", type: "badge", sticky: "type", visible: true },
    { key: "timestamp", label: "TimeStamp", type: "mono", visible: true },
    { key: "mcNo", label: "M/C No", type: "text", visible: true },
    { key: "section", label: "Section", type: "text", visible: true },
    { key: "poNumber", label: "PO Number", type: "mono", requiredForNormal: true, visible: true },
    { key: "poItem", label: "PoItem", type: "text", visible: true },
    { key: "actualSew", label: "ActualSew", type: "mono", visible: true },
    { key: "actualFactory", label: "Actual Factory", type: "mono", visible: true },
    { key: "style", label: "Style", type: "text", requiredForNormal: true, visible: true },
    { key: "combi", label: "Combi", type: "text", visible: true },
    { key: "jobno", label: "Jobno", type: "mono", requiredForNormal: true, visible: true },
    { key: "salesOrder", label: "Sales Order", type: "mono", requiredForNormal: true, visible: true },
    { key: "soLi", label: "SO Li", type: "mono", visible: true },
    { key: "tSize", label: "TSize", type: "text", visible: true },
    { key: "cSize", label: "CSize", type: "text", visible: true },
    { key: "orderQty", label: "Order Qty", type: "number", sum: true, visible: true },
    { key: "cutQty", label: "Cut Qty", type: "number", sum: true, visible: true },
    { key: "deliveryDate", label: "Delivery Date", type: "mono", visible: false, optional: true },
    { key: "prodOrder", label: "Prod Order", type: "mono", visible: false, optional: true },
    { key: "shipTo", label: "ShipTo", type: "text", visible: false, optional: true },
    { key: "shipMode", label: "ShipMode", type: "text", visible: false, optional: true },
    { key: "season", label: "Season", type: "text", visible: false, optional: true },
    { key: "buyNumber", label: "Buy Number", type: "mono", visible: false, optional: true },
    { key: "remark", label: "Remark", type: "remark", visible: true },
  ];

  // Auto-mapping aliases (supports both Production Scan & SAP/LC Excel files)
  const HEADER_ALIASES = {
    type: "type",
    inout: "type",
    timestamp: "timestamp",
    datecompleted: "timestamp",
    completeddate: "timestamp",
    scandate: "timestamp",
    date: "timestamp",
    deliverydate: "deliveryDate",
    deliverydateshipment: "deliveryDate",
    mcno: "mcNo",
    mc: "mcNo",
    machine: "mcNo",
    machineno: "mcNo",
    section: "section",
    line: "section",
    ponumber: "poNumber",
    po: "poNumber",
    pono: "poNumber",
    poitem: "poItem",
    actualsew: "actualSew",
    sewfactory: "actualSew",
    actualfactory: "actualFactory",
    factory: "actualFactory",
    style: "style",
    styleno: "style",
    combi: "combi",
    color: "combi",
    jobno: "jobno",
    jobnumber: "jobno",
    salesorder: "salesOrder",
    so: "salesOrder",
    sono: "salesOrder",
    soli: "soLi",
    li: "soLi",
    lineitem: "soLi",
    tsize: "tSize",
    csize: "cSize",
    size: "tSize",
    orderqty: "orderQty",
    qty: "orderQty",
    quantity: "orderQty",
    cutqty: "cutQty",
    productionorder: "prodOrder",
    prodorder: "prodOrder",
    shipto: "shipTo",
    shipmode: "shipMode",
    season: "season",
    buynumber: "buyNumber",
    buyno: "buyNumber",
    remark: "remark",
    note: "remark",
    rejectdesc: "remark",
    rejectreason: "remark",
  };

  // ---------------------------------------------------------------------------
  // Initial Sample Data (19 rows matching the reference screenshot; Order Qty = 7,134)
  // ---------------------------------------------------------------------------
  const SAMPLE_RECORDS = [
    { id: "r1", type: "OUT", timestamp: "2026-12-24 14:04:38", mcNo: "D", section: "", poNumber: "4502552815", poItem: "1", actualSew: "1412", actualFactory: "1412", style: "S2715KSWI356", combi: "LH4708", jobno: "SOKK26ADC0276", salesOrder: "1000589219", soLi: "120", tSize: "92", cSize: "92", orderQty: 26, cutQty: 26, remark: "" },
    { id: "r2", type: "OUT", timestamp: "2026-12-24 14:02:16", mcNo: "D", section: "", poNumber: "0903778775", poItem: "1", actualSew: "1412", actualFactory: "1412", style: "S231CSPM141B", combi: "IB8243", jobno: "SOKK26ADA0265", salesOrder: "1000585482", soLi: "50", tSize: "A50", cSize: "J/XL", orderQty: 306, cutQty: 306, remark: "" },
    { id: "r3", type: "OUT", timestamp: "2026-12-24 13:59:29", mcNo: "D", section: "", poNumber: "0903778775", poItem: "1", actualSew: "1412", actualFactory: "1412", style: "S231CSPM141B", combi: "IB8243", jobno: "SOKK26ADA0265", salesOrder: "1000585482", soLi: "50", tSize: "A50", cSize: "J/XL", orderQty: 306, cutQty: 306, remark: "" },
    { id: "r4", type: "OUT", timestamp: "2026-12-24 13:57:01", mcNo: "D", section: "", poNumber: "0903778775", poItem: "1", actualSew: "1412", actualFactory: "1412", style: "S231CSPM141B", combi: "IB8243", jobno: "SOKK26ADA0265", salesOrder: "1000585482", soLi: "10", tSize: "A38", cSize: "J/XS", orderQty: 90, cutQty: 90, remark: "" },
    { id: "r5", type: "OUT", timestamp: "2026-12-24 13:53:09", mcNo: "D", section: "", poNumber: "0903778775", poItem: "1", actualSew: "1412", actualFactory: "1412", style: "S231CSPM141B", combi: "IB8243", jobno: "SOKK26ADA0265", salesOrder: "1000585482", soLi: "40", tSize: "A46", cSize: "J/L", orderQty: 522, cutQty: 522, remark: "" },
    { id: "r6", type: "OUT", timestamp: "2026-12-24 13:48:42", mcNo: "D", section: "", poNumber: "0903504406", poItem: "1", actualSew: "1412", actualFactory: "1412", style: "F2654MHOT300", combi: "KF4728", jobno: "SOKK26ADC0110", salesOrder: "1000569459", soLi: "20", tSize: "A46", cSize: "A/M", orderQty: 1034, cutQty: 1034, remark: "" },
    { id: "r7", type: "OUT", timestamp: "2026-12-24 13:46:56", mcNo: "D", section: "", poNumber: "0903504406", poItem: "1", actualSew: "1412", actualFactory: "1412", style: "F2654MHOT300", combi: "KF4728", jobno: "SOKK26ADC0110", salesOrder: "1000569459", soLi: "10", tSize: "A42", cSize: "A/S", orderQty: 343, cutQty: 343, remark: "" },
    { id: "r8", type: "OUT", timestamp: "2026-12-24 13:43:59", mcNo: "D", section: "", poNumber: "0903504406", poItem: "1", actualSew: "1412", actualFactory: "1412", style: "F2654MHOT300", combi: "KF4728", jobno: "SOKK26ADC0110", salesOrder: "1000569459", soLi: "20", tSize: "A46", cSize: "A/M", orderQty: 1034, cutQty: 1034, remark: "" },
    { id: "r9", type: "OUT", timestamp: "2026-12-24 13:41:45", mcNo: "D", section: "", poNumber: "", poItem: "", actualSew: "1412", actualFactory: "1412", style: "", combi: "", jobno: "", salesOrder: "", soLi: "", tSize: "", cSize: "", orderQty: 0, cutQty: 0, remark: "" },
    { id: "r10", type: "OUT", timestamp: "2026-12-24 13:27:53", mcNo: "D", section: "", poNumber: "0903733039", poItem: "1", actualSew: "1412", actualFactory: "1412", style: "F2706LHFH201MN", combi: "LK5527", jobno: "SOKK26ADB0093", salesOrder: "1000580496", soLi: "30", tSize: "50", cSize: "M", orderQty: 775, cutQty: 775, remark: "" },
    { id: "r11", type: "OUT", timestamp: "2026-12-24 13:25:24", mcNo: "D", section: "", poNumber: "0903733039", poItem: "1", actualSew: "1412", actualFactory: "1412", style: "F2706LHFH201MN", combi: "LK5527", jobno: "SOKK26ADB0093", salesOrder: "1000580496", soLi: "30", tSize: "50", cSize: "M", orderQty: 775, cutQty: 775, remark: "" },
    { id: "r12", type: "OUT", timestamp: "2026-12-24 13:23:09", mcNo: "D", section: "", poNumber: "0903733039", poItem: "1", actualSew: "1412", actualFactory: "1412", style: "F2706LHFH201MN", combi: "LK5527", jobno: "SOKK26ADB0093", salesOrder: "1000580496", soLi: "50", tSize: "58", cSize: "XL", orderQty: 475, cutQty: 475, remark: "" },
    { id: "r13", type: "OUT", timestamp: "2026-12-24 13:16:45", mcNo: "D", section: "", poNumber: "0903733039", poItem: "1", actualSew: "1412", actualFactory: "1412", style: "F2706LHFH201MN", combi: "LK5527", jobno: "SOKK26ADB0093", salesOrder: "1000580496", soLi: "50", tSize: "58", cSize: "XL", orderQty: 475, cutQty: 475, remark: "" },
    { id: "r14", type: "OUT", timestamp: "2026-12-24 13:15:16", mcNo: "D", section: "", poNumber: "0903733039", poItem: "1", actualSew: "1412", actualFactory: "1412", style: "F2706LHFH201MN", combi: "LK5527", jobno: "SOKK26ADB0093", salesOrder: "1000580496", soLi: "50", tSize: "58", cSize: "XL", orderQty: 475, cutQty: 475, remark: "" },
    { id: "r15", type: "OUT", timestamp: "2026-12-24 12:50:20", mcNo: "D", section: "", poNumber: "0903622941", poItem: "1", actualSew: "1412", actualFactory: "1412", style: "S2715KSPJ753", combi: "KW9395", jobno: "SOKK26ADB0056", salesOrder: "1000573493", soLi: "30", tSize: "152", cSize: "152", orderQty: 190, cutQty: 190, remark: "" },
    { id: "r16", type: "OUT", timestamp: "2026-12-24 12:43:46", mcNo: "D", section: "", poNumber: "0903618265", poItem: "1", actualSew: "1412", actualFactory: "1412", style: "S2715KSPJ753", combi: "KW9395", jobno: "SOKK26ADB0056", salesOrder: "1000573371", soLi: "40", tSize: "152", cSize: "152", orderQty: 100, cutQty: 100, remark: "" },
    { id: "r17", type: "OUT", timestamp: "2026-12-24 12:38:12", mcNo: "D", section: "", poNumber: "0903618265", poItem: "1", actualSew: "1412", actualFactory: "1412", style: "S2715KSPJ753", combi: "KW9395", jobno: "SOKK26ADB0056", salesOrder: "1000573371", soLi: "20", tSize: "140", cSize: "140", orderQty: 80, cutQty: 80, remark: "" },
    { id: "r18", type: "OUT", timestamp: "2026-12-24 12:24:05", mcNo: "D", section: "", poNumber: "0903618265", poItem: "1", actualSew: "1412", actualFactory: "1412", style: "S2715KSPJ753", combi: "KW9395", jobno: "SOKK26ADB0056", salesOrder: "1000573371", soLi: "10", tSize: "128", cSize: "128", orderQty: 68, cutQty: 68, remark: "" },
    { id: "r19", type: "IN", timestamp: "2026-12-24 11:58:30", mcNo: "D", section: "", poNumber: "0903618265", poItem: "1", actualSew: "1412", actualFactory: "1412", style: "S2715KSPJ753", combi: "KW9395", jobno: "SOKK26ADB0056", salesOrder: "1000573371", soLi: "10", tSize: "128", cSize: "128", orderQty: 60, cutQty: 60, remark: "Sample IN" },
  ];

  // ---------------------------------------------------------------------------
  // State
  // ---------------------------------------------------------------------------
  const state = {
    records: [],
    filtered: [],
    selectedIds: new Set(),
    topFilters: {
      po: "",
      style: "",
      type: "ALL",
      dateFrom: "",
      dateTo: "",
      abnormal: "ALL",
    },
    colFilters: {},
    sortKey: "timestamp",
    sortDir: "desc",
    page: 1,
    pageSize: 50,
    editingId: null,
    dataAsOf: new Date(),
    importSession: {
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
      visibleCols: Object.fromEntries(COLUMNS.map((c) => [c.key, c.visible])),
    },
  };

  // ---------------------------------------------------------------------------
  // DOM Cache
  // ---------------------------------------------------------------------------
  const el = {
    themeToggle: document.getElementById("themeToggle"),
    langBtns: document.querySelectorAll(".lang-btn"),
    openImportBtn: document.getElementById("openImportBtn"),
    openAddBtn: document.getElementById("openAddBtn"),
    kpiTotalCard: document.getElementById("kpiTotalCard"),
    kpiRowsValue: document.getElementById("kpiRowsValue"),
    kpiRowsMeta: document.getElementById("kpiRowsMeta"),
    kpiOrderQtyValue: document.getElementById("kpiOrderQtyValue"),
    kpiCutQtyMeta: document.getElementById("kpiCutQtyMeta"),
    kpiInBtn: document.getElementById("kpiInBtn"),
    kpiOutBtn: document.getElementById("kpiOutBtn"),
    kpiInCount: document.getElementById("kpiInCount"),
    kpiOutCount: document.getElementById("kpiOutCount"),
    kpiTypeQtyMeta: document.getElementById("kpiTypeQtyMeta"),
    kpiAbnormalCard: document.getElementById("kpiAbnormalCard"),
    kpiAbnormalValue: document.getElementById("kpiAbnormalValue"),
    columnsToggleBtn: document.getElementById("columnsToggleBtn"),
    columnsPopover: document.getElementById("columnsPopover"),
    columnsList: document.getElementById("columnsList"),
    showAllColsBtn: document.getElementById("showAllColsBtn"),
    resetSampleBtn: document.getElementById("resetSampleBtn"),
    topFilterForm: document.getElementById("topFilterForm"),
    filterPo: document.getElementById("filterPo"),
    filterStyle: document.getElementById("filterStyle"),
    filterType: document.getElementById("filterType"),
    filterDateFrom: document.getElementById("filterDateFrom"),
    filterDateTo: document.getElementById("filterDateTo"),
    filterAbnormal: document.getElementById("filterAbnormal"),
    clearFiltersBtn: document.getElementById("clearFiltersBtn"),
    emptyClearBtn: document.getElementById("emptyClearBtn"),
    exportExcelBtn: document.getElementById("exportExcelBtn"),
    exportCsvBtn: document.getElementById("exportCsvBtn"),
    printBtn: document.getElementById("printBtn"),
    deleteSelectedBtn: document.getElementById("deleteSelectedBtn"),
    deleteSelectedLabel: document.getElementById("deleteSelectedLabel"),
    highlightAbnormalToggle: document.getElementById("highlightAbnormalToggle"),
    statusText: document.getElementById("statusText"),
    activeChips: document.getElementById("activeChips"),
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
    modalAbnormalBanner: document.getElementById("modalAbnormalBanner"),
    modalAbnormalReasons: document.getElementById("modalAbnormalReasons"),
    fillNowBtn: document.getElementById("fillNowBtn"),
    importModal: document.getElementById("importModal"),
    csvDropzone: document.getElementById("csvDropzone"),
    csvFileInput: document.getElementById("csvFileInput"),
    selectedFileLabel: document.getElementById("selectedFileLabel"),
    importStatus: document.getElementById("importStatus"),
    importParsedPanel: document.getElementById("importParsedPanel"),
    importSheetSelect: document.getElementById("importSheetSelect"),
    importDefaultType: document.getElementById("importDefaultType"),
    importModeSelect: document.getElementById("importModeSelect"),
    importSummaryBar: document.getElementById("importSummaryBar"),
    mappingGrid: document.getElementById("mappingGrid"),
    importPreviewTable: document.getElementById("importPreviewTable"),
    downloadTemplateBtn: document.getElementById("downloadTemplateBtn"),
    confirmImportBtn: document.getElementById("confirmImportBtn"),
    toastContainer: document.getElementById("toastContainer"),
  };

  const formFields = {
    type: document.getElementById("fType"),
    timestamp: document.getElementById("fTimestamp"),
    mcNo: document.getElementById("fMcNo"),
    section: document.getElementById("fSection"),
    poNumber: document.getElementById("fPoNumber"),
    poItem: document.getElementById("fPoItem"),
    actualSew: document.getElementById("fActualSew"),
    actualFactory: document.getElementById("fActualFactory"),
    style: document.getElementById("fStyle"),
    combi: document.getElementById("fCombi"),
    jobno: document.getElementById("fJobno"),
    salesOrder: document.getElementById("fSalesOrder"),
    soLi: document.getElementById("fSoLi"),
    tSize: document.getElementById("fTSize"),
    cSize: document.getElementById("fCSize"),
    orderQty: document.getElementById("fOrderQty"),
    cutQty: document.getElementById("fCutQty"),
    remark: document.getElementById("fRemark"),
  };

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
    if (!String(row.poNumber || "").trim()) reasons.push("Missing PO Number");
    if (!String(row.style || "").trim()) reasons.push("Missing Style");
    if (!String(row.jobno || "").trim()) reasons.push("Missing Jobno");
    if (!String(row.salesOrder || "").trim()) reasons.push("Missing Sales Order");
    if ((Number(row.orderQty) || 0) <= 0) reasons.push("Order Qty = 0");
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
  const IDB_NAME = "DailyReportDB";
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

    try {
      const idbRecords = await idbGet(STORAGE_KEY);
      if (Array.isArray(idbRecords)) {
        state.records = idbRecords;
        return;
      }
    } catch {
      // fall through to localStorage
    }

    try {
      const savedRecords = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
      if (Array.isArray(savedRecords)) {
        state.records = savedRecords;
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
        showToast("Browser storage is full — data kept for this session. Please export to Excel.", "warning");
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
      const key = node.dataset.i18n;
      const entry = I18N[key];
      if (entry) node.textContent = entry[lang] || entry.en;
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((node) => {
      const key = node.dataset.i18nPlaceholder;
      const entry = I18N[key];
      if (entry) node.placeholder = entry[lang] || entry.en;
    });
  }

  // ---------------------------------------------------------------------------
  // Filtering & Sorting
  // ---------------------------------------------------------------------------
  function syncTopFiltersFromInputs() {
    state.topFilters = {
      po: el.filterPo.value.trim(),
      style: el.filterStyle.value.trim(),
      type: el.filterType.value,
      dateFrom: el.filterDateFrom.value,
      dateTo: el.filterDateTo.value,
      abnormal: el.filterAbnormal.value,
    };
  }

  function computeFiltered() {
    const tf = state.topFilters;
    const poNeedle = tf.po.toLowerCase();
    const styleNeedle = tf.style.toLowerCase();

    let rows = state.records.filter((row) => {
      if (poNeedle && !String(row.poNumber || "").toLowerCase().includes(poNeedle)) return false;
      if (styleNeedle && !String(row.style || "").toLowerCase().includes(styleNeedle)) return false;
      if (tf.type !== "ALL" && String(row.type || "").toUpperCase() !== tf.type) return false;

      if (tf.dateFrom || tf.dateTo) {
        const rowDate = String(row.timestamp || "").slice(0, 10);
        if (tf.dateFrom && rowDate < tf.dateFrom) return false;
        if (tf.dateTo && rowDate > tf.dateTo) return false;
      }

      const abn = isAbnormal(row);
      if (tf.abnormal === "ABNORMAL" && !abn) return false;
      if (tf.abnormal === "NORMAL" && abn) return false;

      // Per-column inline filters
      for (const [colKey, val] of Object.entries(state.colFilters)) {
        const needle = String(val || "").trim().toLowerCase();
        if (!needle) continue;
        if (colKey === "remark") {
          const combined = `${row.remark || ""} ${getAbnormalReasons(row).join(" ")}`.toLowerCase();
          if (!combined.includes(needle)) return false;
        } else {
          if (!String(row[colKey] ?? "").toLowerCase().includes(needle)) return false;
        }
      }

      return true;
    });

    // Sort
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

    // Clean up stale selections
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

  function renderTableHead() {
    const visibleCols = getVisibleColumns();

    const headerCells = visibleCols
      .map((col) => {
        const isSorted = state.sortKey === col.key;
        const sortClass = isSorted ? `sorted-${state.sortDir}` : "";
        const arrow = isSorted ? (state.sortDir === "asc" ? "▲" : "▼") : "⇅";
        const cls = [
          "sortable",
          sortClass,
          col.sticky === "type" ? "sticky-col-type" : "",
          col.type === "number" ? "num-col" : "",
        ]
          .filter(Boolean)
          .join(" ");
        return `
          <th class="${cls}" data-sort="${col.key}">
            <span class="th-inner">
              <span>${escapeHtml(col.label)}</span>
              <span class="sort-indicator">${arrow}</span>
            </span>
          </th>
        `;
      })
      .join("");

    const filterCells = visibleCols
      .map((col) => {
        const cls = col.sticky === "type" ? "sticky-col-type" : "";
        const curVal = escapeHtml(state.colFilters[col.key] || "");
        return `
          <th class="${cls}">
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
        ${headerCells}
        <th class="sticky-col-actions" style="text-align:center;">Actions</th>
      </tr>
      <tr class="filter-row">
        <th class="sticky-col-check"></th>
        ${filterCells}
        <th class="sticky-col-actions"></th>
      </tr>
    `;

    // Bind sort clicks
    el.tableHead.querySelectorAll("th[data-sort]").forEach((th) => {
      th.addEventListener("click", () => {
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

    // Bind inline column filter inputs (updates body/footer without losing focus!)
    el.tableHead.querySelectorAll(".col-filter-input").forEach((inp) => {
      inp.addEventListener("input", () => {
        state.colFilters[inp.dataset.colFilter] = inp.value;
        state.page = 1;
        updateView();
      });
    });

    // Select all checkbox
    const selectAll = document.getElementById("selectAllCheckbox");
    if (selectAll) {
      selectAll.addEventListener("change", () => {
        const pageRows = getPageRows();
        if (selectAll.checked) {
          pageRows.forEach((r) => state.selectedIds.add(r.id));
        } else {
          pageRows.forEach((r) => state.selectedIds.delete(r.id));
        }
        renderTableBody();
        renderSelectionControls();
      });
    }
  }

  function renderTableBody() {
    const visibleCols = getVisibleColumns();
    const pageRows = getPageRows();

    el.emptyState.hidden = state.filtered.length > 0;

    if (pageRows.length === 0) {
      el.tableBody.innerHTML = "";
      return;
    }

    const html = pageRows
      .map((row) => {
        const reasons = getAbnormalReasons(row);
        const abn = reasons.length > 0;
        const rowClass = abn && state.prefs.highlightAbnormal ? "row-abnormal" : "";
        const checked = state.selectedIds.has(row.id) ? "checked" : "";

        const cells = visibleCols
          .map((col) => {
            const raw = row[col.key];
            if (col.type === "badge") {
              const isIn = String(raw || "").toUpperCase() === "IN";
              return `
                <td class="sticky-col-type">
                  <span class="type-badge ${isIn ? "type-in" : "type-out"}">${escapeHtml(isIn ? "IN" : "OUT")}</span>
                </td>
              `;
            }
            if (col.type === "number") {
              const num = Number(raw) || 0;
              const warn = col.key === "orderQty" && num <= 0 ? " missing-cell" : "";
              return `<td class="num-col${warn}">${formatNumber(num)}</td>`;
            }
            if (col.type === "remark") {
              const remarkText = String(raw || "").trim();
              if (abn) {
                return `<td title="${escapeHtml(reasons.join(", "))}"><span class="remark-abnormal">⚠ ${escapeHtml(remarkText || reasons[0])}</span></td>`;
              }
              return `<td>${escapeHtml(remarkText)}</td>`;
            }
            const cls = col.type === "mono" ? "mono-col" : "";
            const str = String(raw ?? "").trim();
            if (!str && col.requiredForNormal) {
              return `<td class="${cls} missing-cell" title="Missing required field">—</td>`;
            }
            return `<td class="${cls}">${escapeHtml(str)}</td>`;
          })
          .join("");

        return `
          <tr class="${rowClass}" data-id="${escapeHtml(row.id)}" ${abn ? `title="Abnormal: ${escapeHtml(reasons.join(", "))}"` : ""}>
            <td class="sticky-col-check">
              <input type="checkbox" class="row-checkbox" data-id="${escapeHtml(row.id)}" ${checked} />
            </td>
            ${cells}
            <td class="sticky-col-actions" style="text-align:center;">
              <div class="row-actions">
                <button type="button" class="icon-action" data-action="edit" data-id="${escapeHtml(row.id)}" title="Edit row">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M12 20h9M16.5 3.5a2.12 2.12 0 1 1 3 3L7 19l-4 1 1-4Z" stroke-linecap="round" stroke-linejoin="round"></path>
                  </svg>
                </button>
                <button type="button" class="icon-action" data-action="duplicate" data-id="${escapeHtml(row.id)}" title="Duplicate row">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <rect x="9" y="9" width="13" height="13" rx="2"></rect>
                    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
                  </svg>
                </button>
                <button type="button" class="icon-action delete" data-action="delete" data-id="${escapeHtml(row.id)}" title="Delete row">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M3 6h18M8 6V4h8v2M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" stroke-linecap="round" stroke-linejoin="round"></path>
                  </svg>
                </button>
              </div>
            </td>
          </tr>
        `;
      })
      .join("");

    el.tableBody.innerHTML = html;

    // Sync select-all checkbox state
    const selectAll = document.getElementById("selectAllCheckbox");
    if (selectAll) {
      const allChecked = pageRows.length > 0 && pageRows.every((r) => state.selectedIds.has(r.id));
      selectAll.checked = allChecked;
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
        if (idx === 0) {
          return `<td class="${col.sticky === "type" ? "sticky-col-type" : ""} total-label">Total</td>`;
        }
        if (col.sum) {
          return `<td class="num-col total-value">${formatNumber(totals[col.key])}</td>`;
        }
        return "<td></td>";
      })
      .join("");

    el.tableFoot.innerHTML = `
      <tr>
        <td class="sticky-col-check"></td>
        ${cells}
        <td class="sticky-col-actions"></td>
      </tr>
    `;
  }

  function renderKPIs() {
    const totalAll = state.records.length;
    const matched = state.filtered.length;
    const totalOrderQty = state.filtered.reduce((s, r) => s + (Number(r.orderQty) || 0), 0);
    const totalCutQty = state.filtered.reduce((s, r) => s + (Number(r.cutQty) || 0), 0);

    let inCount = 0;
    let outCount = 0;
    let inQty = 0;
    let outQty = 0;
    state.filtered.forEach((r) => {
      const qty = Number(r.orderQty) || 0;
      if (String(r.type || "").toUpperCase() === "IN") {
        inCount++;
        inQty += qty;
      } else {
        outCount++;
        outQty += qty;
      }
    });

    const abnormalAllCount = state.records.filter(isAbnormal).length;

    el.kpiRowsValue.textContent = formatNumber(matched);
    el.kpiRowsMeta.textContent = `of ${formatNumber(totalAll)} total records`;
    el.kpiOrderQtyValue.textContent = formatNumber(totalOrderQty);
    el.kpiCutQtyMeta.textContent = `Cut Qty: ${formatNumber(totalCutQty)}`;
    el.kpiInCount.textContent = formatNumber(inCount);
    el.kpiOutCount.textContent = formatNumber(outCount);
    el.kpiTypeQtyMeta.textContent = `IN Qty: ${formatNumber(inQty)} · OUT Qty: ${formatNumber(outQty)}`;
    el.kpiAbnormalValue.textContent = formatNumber(abnormalAllCount);

    el.statusText.textContent =
      `Found ${formatNumber(totalAll)} rows in total (showing ${formatNumber(matched)} of ${formatNumber(totalAll)} matching rows)` +
      ` · Data as of ${formatTime(state.dataAsOf)}`;
  }

  function renderActiveChips() {
    const chips = [];
    const tf = state.topFilters;
    if (tf.po) chips.push({ label: `PO: ${tf.po}`, clear: () => { el.filterPo.value = ""; } });
    if (tf.style) chips.push({ label: `Style: ${tf.style}`, clear: () => { el.filterStyle.value = ""; } });
    if (tf.type !== "ALL") chips.push({ label: `Type: ${tf.type}`, clear: () => { el.filterType.value = "ALL"; } });
    if (tf.dateFrom) chips.push({ label: `From: ${tf.dateFrom}`, clear: () => { el.filterDateFrom.value = ""; } });
    if (tf.dateTo) chips.push({ label: `To: ${tf.dateTo}`, clear: () => { el.filterDateTo.value = ""; } });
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
  }

  function updateView() {
    computeFiltered();
    renderKPIs();
    renderActiveChips();
    renderTableBody();
    renderTableFoot();
    renderPagination();
    renderSelectionControls();
  }

  // ---------------------------------------------------------------------------
  // Filters Actions
  // ---------------------------------------------------------------------------
  function clearAllFilters() {
    el.filterPo.value = "";
    el.filterStyle.value = "";
    el.filterType.value = "ALL";
    el.filterDateFrom.value = "";
    el.filterDateTo.value = "";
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
  // Record Modal (Add / Edit / Duplicate)
  // ---------------------------------------------------------------------------
  function openModal(modalEl) {
    modalEl.hidden = false;
  }

  function closeModal(modalEl) {
    modalEl.hidden = true;
  }

  function updateModalAbnormalPreview() {
    const draft = readRecordForm();
    const reasons = getAbnormalReasons(draft);
    el.modalAbnormalBanner.hidden = reasons.length === 0;
    el.modalAbnormalReasons.textContent = reasons.join(", ");
  }

  function readRecordForm() {
    return {
      type: formFields.type.value,
      timestamp: formFields.timestamp.value.trim(),
      mcNo: formFields.mcNo.value.trim(),
      section: formFields.section.value.trim(),
      poNumber: formFields.poNumber.value.trim(),
      poItem: formFields.poItem.value.trim(),
      actualSew: formFields.actualSew.value.trim(),
      actualFactory: formFields.actualFactory.value.trim(),
      style: formFields.style.value.trim(),
      combi: formFields.combi.value.trim(),
      jobno: formFields.jobno.value.trim(),
      salesOrder: formFields.salesOrder.value.trim(),
      soLi: formFields.soLi.value.trim(),
      tSize: formFields.tSize.value.trim(),
      cSize: formFields.cSize.value.trim(),
      orderQty: Math.max(0, Number(formFields.orderQty.value) || 0),
      cutQty: Math.max(0, Number(formFields.cutQty.value) || 0),
      remark: formFields.remark.value.trim(),
    };
  }

  function populateRecordForm(rec) {
    Object.entries(formFields).forEach(([k, input]) => {
      input.value = rec[k] ?? "";
    });
    updateModalAbnormalPreview();
  }

  function openAddModal() {
    state.editingId = null;
    el.recordModalTitle.textContent = "Add New Record · បន្ថែមទិន្នន័យថ្មី";
    populateRecordForm({
      type: "OUT",
      timestamp: formatDateTime(new Date()),
      mcNo: "D",
      section: "",
      poNumber: "",
      poItem: "1",
      actualSew: "1412",
      actualFactory: "1412",
      style: "",
      combi: "",
      jobno: "",
      salesOrder: "",
      soLi: "",
      tSize: "",
      cSize: "",
      orderQty: 0,
      cutQty: 0,
      remark: "",
    });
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
    const copy = {
      ...rec,
      id: makeId(),
      timestamp: formatDateTime(new Date()),
    };
    state.records.unshift(copy);
    saveRecords();
    updateView();
    showToast("Record duplicated.", "success");
  }

  function deleteRecord(id) {
    const rec = state.records.find((r) => r.id === id);
    if (!rec) return;
    const label = rec.poNumber ? `PO ${rec.poNumber}` : rec.timestamp;
    if (!confirm(`Delete record (${label})?`)) return;
    state.records = state.records.filter((r) => r.id !== id);
    state.selectedIds.delete(id);
    saveRecords();
    updateView();
    showToast("Record deleted.", "warning");
  }

  // ---------------------------------------------------------------------------
  // Export Excel (.xls SpreadsheetML XML with formatting & SUM formula)
  // ---------------------------------------------------------------------------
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
            let styleId = abn ? "AbnCell" : "Cell";
            if (col.key === "type") {
              styleId = String(row.type).toUpperCase() === "IN" ? "TypeIn" : "TypeOut";
            }
            let val = row[col.key] ?? "";
            if (col.key === "remark" && abn && !String(val).trim()) {
              val = getAbnormalReasons(row).join("; ");
            }
            return `<Cell ss:StyleID="${styleId}"><Data ss:Type="String">${escapeXml(val)}</Data></Cell>`;
          })
          .join("");
        return `<Row>${cellsXml}</Row>`;
      })
      .join("");

    const lastDataRow = rows.length + 1;
    const totalCells = cols
      .map((col, idx) => {
        if (idx === 0) {
          return `<Cell ss:StyleID="Total"><Data ss:Type="String">Total</Data></Cell>`;
        }
        if (col.sum) {
          const colLetter = getExcelColLetter(idx + 1);
          return `<Cell ss:StyleID="TotalNum" ss:Formula="=SUM(${colLetter}2:${colLetter}${lastDataRow})"><Data ss:Type="Number">0</Data></Cell>`;
        }
        return `<Cell ss:StyleID="Total"><Data ss:Type="String"></Data></Cell>`;
      })
      .join("");

    const colWidths = cols
      .map((c) => {
        let w = 90;
        if (c.key === "timestamp") w = 132;
        else if (c.key === "style" || c.key === "jobno") w = 122;
        else if (c.key === "poNumber" || c.key === "salesOrder") w = 104;
        else if (c.key === "remark") w = 160;
        else if (c.key === "type" || c.key === "mcNo" || c.key === "poItem" || c.key === "soLi") w = 62;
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
    <Style ss:ID="TypeIn" ss:Parent="Cell">
      <Font ss:Bold="1" ss:Color="#047857"/>
      <Interior ss:Color="#ECFDF5" ss:Pattern="Solid"/>
      <Alignment ss:Horizontal="Center"/>
    </Style>
    <Style ss:ID="TypeOut" ss:Parent="Cell">
      <Font ss:Bold="1" ss:Color="#B91C1C"/>
      <Interior ss:Color="#FEF2F2" ss:Pattern="Solid"/>
      <Alignment ss:Horizontal="Center"/>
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
  <Worksheet ss:Name="Daily Report">
    <Table>
      ${colWidths}
      <Row ss:Height="24">${headerCells}</Row>
      ${dataRowsXml}
      <Row ss:Height="22">${totalCells}</Row>
    </Table>
  </Worksheet>
</Workbook>`;

    const stamp = formatDateTime(new Date()).replace(/[: ]/g, "-");
    downloadBlob(xml, `Daily_Report_${stamp}.xls`, "application/vnd.ms-excel;charset=utf-8");
    showToast(`Exported ${rows.length} rows to Excel.`, "success");
  }

  function getExcelColLetter(n) {
    let s = "";
    while (n > 0) {
      const m = (n - 1) % 26;
      s = String.fromCharCode(65 + m) + s;
      n = Math.floor((n - m) / 26);
    }
    return s;
  }

  // ---------------------------------------------------------------------------
  // Export CSV (UTF-8 with BOM so Khmer displays correctly in Excel)
  // ---------------------------------------------------------------------------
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
    const lines = rows.map((row) => COLUMNS.map((c) => csvCell(row[c.key] ?? "")).join(","));
    const content = "\uFEFF" + [header, ...lines].join("\r\n");
    const stamp = formatDateTime(new Date()).replace(/[: ]/g, "-");
    downloadBlob(content, `Daily_Report_${stamp}.csv`, "text/csv;charset=utf-8");
    showToast(`Exported ${rows.length} rows to CSV.`, "success");
  }

  function downloadTemplateCsv() {
    const header = COLUMNS.map((c) => csvCell(c.label)).join(",");
    const example = COLUMNS.map((c) => csvCell(SAMPLE_RECORDS[0][c.key] ?? "")).join(",");
    downloadBlob("\uFEFF" + header + "\r\n" + example, "Daily_Report_Template.csv", "text/csv;charset=utf-8");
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
  // Smart Excel / CSV Import Pipeline
  // ---------------------------------------------------------------------------
  function normalizeHeader(h) {
    return String(h || "")
      .toLowerCase()
      .replace(/[^a-z0-9]/g, "");
  }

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

  function resetImportModal() {
    state.importSession = { workbook: null, headers: [], rawRows: [], mapping: [], fileName: "" };
    el.csvFileInput.value = "";
    el.selectedFileLabel.textContent = "No file selected";
    el.importParsedPanel.hidden = true;
    el.confirmImportBtn.disabled = true;
    setImportStatus("");
  }

  function autoMapHeaders(headers) {
    const used = new Set();
    return headers.map((h) => {
      const norm = normalizeHeader(h);
      const target = HEADER_ALIASES[norm] || "";
      if (!target) return "";
      // Allow only first exact match unless it's remark
      if (used.has(target) && target !== "remark") return "";
      used.add(target);
      return target;
    });
  }

  function buildMappedRecord(cols, mapping, defaultType) {
    const rec = {
      id: makeId(),
      type: defaultType,
      timestamp: "",
      mcNo: "",
      section: "",
      poNumber: "",
      poItem: "",
      actualSew: "",
      actualFactory: "",
      style: "",
      combi: "",
      jobno: "",
      salesOrder: "",
      soLi: "",
      tSize: "",
      cSize: "",
      orderQty: 0,
      cutQty: 0,
      deliveryDate: "",
      prodOrder: "",
      shipTo: "",
      shipMode: "",
      season: "",
      buyNumber: "",
      remark: "",
    };

    let hasExplicitCSize = false;
    let hasExplicitTimestamp = false;
    const remarkParts = [];

    mapping.forEach((targetKey, i) => {
      if (!targetKey) return;
      const val = String(cols[i] ?? "").trim();
      if (!val) return;
      if (targetKey === "orderQty" || targetKey === "cutQty") {
        rec[targetKey] = Number(val.replace(/,/g, "")) || 0;
      } else if (targetKey === "type") {
        const up = val.toUpperCase();
        rec.type = up === "IN" ? "IN" : up === "OUT" ? "OUT" : defaultType;
      } else if (targetKey === "cSize") {
        hasExplicitCSize = true;
        rec.cSize = val;
      } else if (targetKey === "timestamp") {
        hasExplicitTimestamp = true;
        rec.timestamp = val;
      } else if (targetKey === "remark") {
        remarkParts.push(val);
      } else {
        rec[targetKey] = val;
      }
    });

    if (remarkParts.length) rec.remark = remarkParts.join(" · ");
    if (!hasExplicitCSize && rec.tSize) rec.cSize = rec.tSize;
    if (!hasExplicitTimestamp && rec.deliveryDate) rec.timestamp = rec.deliveryDate;
    if (!rec.timestamp) rec.timestamp = formatDateTime(new Date()).slice(0, 10);

    return rec;
  }

  function renderMappingGrid() {
    const { headers, mapping } = state.importSession;
    const optionHtml = (selected) =>
      `<option value="">— Ignore —</option>` +
      COLUMNS.map(
        (c) => `<option value="${c.key}"${c.key === selected ? " selected" : ""}>${escapeHtml(c.label)}</option>`
      ).join("");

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

  function renderImportPreview() {
    const { rawRows, mapping } = state.importSession;
    const defaultType = el.importDefaultType.value;
    const mappedKeys = [...new Set(mapping.filter(Boolean))];
    const previewCols = COLUMNS.filter((c) => mappedKeys.includes(c.key));

    // Calculate quick summary across all rows
    let totalOrderQty = 0;
    let abnormalCount = 0;
    const qtyIdx = mapping.indexOf("orderQty");
    const poIdx = mapping.indexOf("poNumber");
    const styleIdx = mapping.indexOf("style");
    const jobIdx = mapping.indexOf("jobno");
    const soIdx = mapping.indexOf("salesOrder");

    for (let i = 0; i < rawRows.length; i++) {
      const r = rawRows[i];
      const q = qtyIdx >= 0 ? Number(String(r[qtyIdx] ?? "").replace(/,/g, "")) || 0 : 0;
      totalOrderQty += q;
      const missingKey =
        (poIdx < 0 || !String(r[poIdx] || "").trim()) ||
        (styleIdx < 0 || !String(r[styleIdx] || "").trim()) ||
        (jobIdx < 0 || !String(r[jobIdx] || "").trim()) ||
        (soIdx < 0 || !String(r[soIdx] || "").trim()) ||
        q <= 0;
      if (missingKey) abnormalCount++;
    }

    el.importSummaryBar.innerHTML = `
      <span>Rows: <strong>${formatNumber(rawRows.length)}</strong></span>
      <span>Mapped columns: <strong>${mappedKeys.length}</strong> / ${state.importSession.headers.length}</span>
      <span>Total Order Qty: <strong>${formatNumber(totalOrderQty)}</strong></span>
      <span>Abnormal rows: <strong style="color:var(--amber);">${formatNumber(abnormalCount)}</strong></span>
    `;

    // Render first 5 rows preview
    const sample = rawRows.slice(0, 5).map((r) => buildMappedRecord(r, mapping, defaultType));
    const displayCols = previewCols.length > 0 ? previewCols.slice(0, 12) : COLUMNS.slice(0, 8);
    el.importPreviewTable.innerHTML = `
      <thead>
        <tr>${displayCols.map((c) => `<th>${escapeHtml(c.label)}</th>`).join("")}</tr>
      </thead>
      <tbody>
        ${sample
          .map(
            (rec) =>
              `<tr>${displayCols
                .map((c) => {
                  const val = c.type === "number" ? formatNumber(rec[c.key]) : String(rec[c.key] ?? "");
                  return `<td>${escapeHtml(val)}</td>`;
                })
                .join("")}</tr>`
          )
          .join("")}
      </tbody>
    `;

    el.confirmImportBtn.disabled = rawRows.length === 0 || mappedKeys.length === 0;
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
    // Theme toggle
    el.themeToggle.addEventListener("click", () => {
      state.prefs.theme = state.prefs.theme === "dark" ? "light" : "dark";
      applyTheme();
      savePrefs();
    });

    // Language switch
    el.langBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        state.prefs.lang = btn.dataset.lang;
        applyLanguage();
        savePrefs();
      });
    });

    // KPI shortcuts
    el.kpiTotalCard.addEventListener("click", () => {
      clearAllFilters();
    });
    el.kpiInBtn.addEventListener("click", () => {
      el.filterType.value = "IN";
      syncTopFiltersFromInputs();
      state.page = 1;
      updateView();
    });
    el.kpiOutBtn.addEventListener("click", () => {
      el.filterType.value = "OUT";
      syncTopFiltersFromInputs();
      state.page = 1;
      updateView();
    });
    el.kpiAbnormalCard.addEventListener("click", () => {
      el.filterAbnormal.value = el.filterAbnormal.value === "ABNORMAL" ? "ALL" : "ABNORMAL";
      syncTopFiltersFromInputs();
      state.page = 1;
      updateView();
    });

    // Top search form (instant + submit button)
    el.topFilterForm.addEventListener("submit", (e) => {
      e.preventDefault();
      syncTopFiltersFromInputs();
      state.page = 1;
      updateView();
    });
    [el.filterPo, el.filterStyle].forEach((inp) => {
      inp.addEventListener("input", () => {
        syncTopFiltersFromInputs();
        state.page = 1;
        updateView();
      });
    });
    [el.filterType, el.filterDateFrom, el.filterDateTo, el.filterAbnormal].forEach((sel) => {
      sel.addEventListener("change", () => {
        syncTopFiltersFromInputs();
        state.page = 1;
        updateView();
      });
    });

    el.clearFiltersBtn.addEventListener("click", clearAllFilters);
    el.emptyClearBtn.addEventListener("click", clearAllFilters);

    // Highlight abnormal toggle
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

    // Reset sample dataset
    el.resetSampleBtn.addEventListener("click", () => {
      if (!confirm("Reset table back to the 19 sample rows?")) return;
      state.records = SAMPLE_RECORDS.map((r) => ({ ...r }));
      state.selectedIds.clear();
      saveRecords();
      clearAllFilters();
      showToast("Sample dataset restored.", "success");
    });

    // Export & Print
    el.exportExcelBtn.addEventListener("click", exportToExcel);
    el.exportCsvBtn.addEventListener("click", exportToCsv);
    el.printBtn.addEventListener("click", () => window.print());

    // Bulk delete
    el.deleteSelectedBtn.addEventListener("click", () => {
      const count = state.selectedIds.size;
      if (count === 0) return;
      if (!confirm(`Delete ${count} selected record(s)?`)) return;
      state.records = state.records.filter((r) => !state.selectedIds.has(r.id));
      state.selectedIds.clear();
      saveRecords();
      updateView();
      showToast(`Deleted ${count} record(s).`, "warning");
    });

    // Table body delegation (checkboxes & row actions)
    el.tableBody.addEventListener("change", (e) => {
      if (e.target.classList.contains("row-checkbox")) {
        const id = e.target.dataset.id;
        if (e.target.checked) state.selectedIds.add(id);
        else state.selectedIds.delete(id);
        renderSelectionControls();
        const pageRows = getPageRows();
        const selectAll = document.getElementById("selectAllCheckbox");
        if (selectAll) {
          selectAll.checked = pageRows.length > 0 && pageRows.every((r) => state.selectedIds.has(r.id));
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
    });

    // Pagination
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
    el.fillNowBtn.addEventListener("click", () => {
      formFields.timestamp.value = formatDateTime(new Date());
    });
    Object.values(formFields).forEach((inp) => {
      inp.addEventListener("input", updateModalAbnormalPreview);
      inp.addEventListener("change", updateModalAbnormalPreview);
    });
    el.recordForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const payload = readRecordForm();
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
      closeModal(el.recordModal);
      updateView();
    });

    // Import Excel / CSV modal
    el.openImportBtn.addEventListener("click", () => {
      resetImportModal();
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
    el.importDefaultType.addEventListener("change", () => {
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
      const { rawRows, mapping, fileName } = state.importSession;
      if (!rawRows || rawRows.length === 0) return;

      const defaultType = el.importDefaultType.value;
      const imported = rawRows.map((cols) => buildMappedRecord(cols, mapping, defaultType));
      const mode = el.importModeSelect.value;

      if (mode === "replace") {
        state.records = imported;
        state.selectedIds.clear();
      } else {
        state.records = [...imported, ...state.records];
      }

      // Auto-reveal any optional SAP/LC columns that were mapped
      let colsChanged = false;
      COLUMNS.forEach((col) => {
        if (col.optional && mapping.includes(col.key) && !state.prefs.visibleCols[col.key]) {
          state.prefs.visibleCols[col.key] = true;
          colsChanged = true;
        }
      });
      if (colsChanged) {
        savePrefs();
        renderColumnPopover();
        renderTableHead();
      }

      saveRecords();
      closeModal(el.importModal);
      clearAllFilters();
      showToast(`Imported ${formatNumber(imported.length)} rows from ${fileName}.`, "success");
    });

    // Close modals via [data-close], backdrop click, or Escape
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
    renderColumnPopover();
    renderTableHead();
    bindEvents();
    updateView();
  }

  init();
})();
