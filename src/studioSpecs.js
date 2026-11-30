const IMG_P1_T1 = "./src/assets/images/pulp_anatomy_upright_1796043076931.jpg";
const IMG_P1_T2 = "./src/assets/images/treatment_decisions_trio_1796043078398.jpg";
const IMG_P2_T1 = "./src/assets/images/p2_t1_connective_macro.jpg";
const IMG_P2_T2 = "./src/assets/images/p2_t2_rigid_box_upright.jpg";
const IMG_P3_T1 = "./src/assets/images/pulpitis_causes_clinical_1796037932522.jpg";
const IMG_P3_T2 = "./src/assets/images/barotrauma_altitude_pulp_1796043078762.jpg";
const IMG_P4_T1 = "./src/assets/images/p4_t1_partial_vs_total.jpg";
const IMG_P4_T2 = "./src/assets/images/p4_t2_irreversible_collapse.jpg";
const IMG_P5_T1 = "./src/assets/images/pulpal_pressure_drainage_1796043078310.jpg";
const IMG_P6_T1 = "./src/assets/images/reversible_vs_irreversible_clinical_1796037933377.jpg";
const IMG_P7_T1 = "./src/assets/images/p7_t1_histology_only.jpg";
const IMG_P7_T2 = "./src/assets/images/p7_t2_polyp_only.jpg";
const IMG_P8_T1 = "./src/assets/images/pulp_abscess_chronic_1796043080306.jpg";
const IMG_P8_T2 = "./src/assets/images/p8_t2_necrotic_tooth.jpg";
const IMG_P9_T1 = "./src/assets/images/pulp_necrosis_and_diagnosis_1796037936675.jpg";
const IMG_P9_T2 = "./src/assets/images/pain_referral_sinus_1796043081203.jpg";
const IMG_P10_T1 = "./src/assets/images/p10_t1_pulp_stone_only.jpg";
const IMG_P10_T2 = "./src/assets/images/p10_t2_young_vs_aged.jpg";

const TOPIC_STUDIOS = {
  // ================= PAGE 1 =================
  "p1-t1": {
    topicId: "p1-t1",
    simId: "p1-pulp-def-sim",
    imageUrl: IMG_P1_T1,
    supportsXray: false,
    imageAlt: "Upright human mandibular molar longitudinal cross-section showing enamel crown at top, thick dentin walls, soft central pulp chamber, and narrow apical foramina below",
    hudTitleAr: "تشريح اللب الهلامي داخل جدران العاج المغلقة",
    hudBadgeEn: "Soft Gelatinous Pulp · Encapsulated in Dentin",
    interactiveParam: {
      labelAr: "شدة الالتهاب والتورم الوعائي داخل غرفة اللب:",
      minLabel: "طبيعي 0%",
      maxLabel: "احتقان 100%",
      defaultVal: 25,
      formatReadout: (v) =>
        v <= 30
          ? { text: `حالة طبيعية هادئة (${Math.round(v)}%) ✓`, tone: "ok" }
          : v <= 65
            ? { text: `بداية احتقان وتمدد (${Math.round(v)}%)`, tone: "info" }
            : { text: `انحباس وضغط حاد (${Math.round(v)}%) ⚠️`, tone: "warn" }
    },
    dragGizmo: {
      kind: "radial",
      center: { x: 0.5, y: 0.34 },
      minR: 0.04,
      maxR: 0.14,
      angleRad: -0.45,
      handleLabel: "اسحب مستوى الضغط ⇄"
    },
    targets: [
      {
        id: "t1",
        labelAr: "المينا والغطاء الصلب",
        titleEn: "Enamel & Hard Dentin Shell",
        descIq: "جدران العاج والمينا تحيط باللب من كل جهة فتمنع رؤيته أو لمسه مباشرة أثناء الفحص السريري.",
        syncKeywords: ["encapsulated", "dentin"],
        posPct: { x: 44, y: 15 },
        color: "#FBBF24"
      },
      {
        id: "t2",
        labelAr: "اللب الهلامي الرخو",
        titleEn: "Soft Gelatinous Pulp",
        descIq: "نسيج رخو وهلامي يعطي السن الحيوية والتغذية والإحساس بالألم ولا يمكن فحصه مباشرة.",
        syncKeywords: ["gelatinous", "cannot be seen"],
        posPct: { x: 50, y: 34 },
        color: "#FB7185"
      },
      {
        id: "t3",
        labelAr: "جدار العاج الواقي",
        titleEn: "Protective Dentin Wall",
        descIq: "الحاجز الصلب غير القابل للتمدد الذي يفرض علينا تقييم اللب عبر الأعراض والاختبارات والأشعة.",
        syncKeywords: ["symptoms", "vitality"],
        posPct: { x: 37, y: 29 },
        color: "#38BDF8"
      },
      {
        id: "t4",
        labelAr: "الثقب الذروي الضيق",
        titleEn: "Narrow Apical Foramen",
        descIq: "المنفذ الوحيد لدخول الأوعية الدموية والأعصاب وخروجها من السن نحو العظم المحيط.",
        syncKeywords: ["pulp diseases", "evaluated"],
        posPct: { x: 45, y: 83 },
        color: "#2DD4BF"
      }
    ],
    scenarios: [
      {
        id: "sc-def",
        labelAr: "1. النسيج الهلامي المحبوس بالعاج",
        badgeEn: "Encapsulated Gelatinous Tissue",
        duration: 8,
        focus: { cx: 0.5, cy: 0.45, scale: 1 },
        highlightTargetId: "t2",
        defaultParam: 25,
        seeIq: "مقطع طولي عمودي للضرس يظهر التاج بالأعلى وغرفة اللب الحمراء الهلامية بالوسط محاطة تماماً بالعاج السميك.",
        whyIq: "لأن اللب مخفي ومغلف بالعاج الصلب ما نكدر نشوفه بعيوننا أو نلزمه بأيدينا فلازم نفحصه بطرق غير مباشرة.",
        tipIq: "اللب نسيج هلامي رخو محاط بالعاج لذلك لا يُرى ولا يُلمس ويُقيّم عبر الأعراض واختبارات الحيوية والأشعة.",
        tipEn: "Dental pulp is a soft gelatinous tissue encapsulated in dentin; evaluated by symptoms, vitality tests & imaging.",
        drawCue: "chamber-pulse"
      },
      {
        id: "sc-shell",
        labelAr: "2. التقييم السريري غير المباشر",
        badgeEn: "Indirect Clinical Evaluation",
        duration: 8,
        focus: { cx: 0.5, cy: 0.34, scale: 1.32 },
        highlightTargetId: "t1",
        defaultParam: 70,
        seeIq: "تركيز الكاميرا على جدران المينا والعاج المغلقة حول الغرفة وارتفاع الضغط الداخلي بلا منفذ للتورم.",
        whyIq: "التقييم السريري يجمع قصة الألم من المريض واختبارات الحرارة والكهرباء وصور الأشعة قبل أي قرار.",
        tipIq: "سؤال متكرر: لماذا يعتمد تشخيص اللب على الفحوص غير المباشرة؟ لأنه محبوس داخل جدران العاج الصلبة.",
        tipEn: "Because pulp cannot be seen or touched directly, clinicians rely on symptoms, vitality tests & radiography.",
        drawCue: "shell-focus"
      }
    ],
    drawOverlay(ctx, _w, _h, t, st, toPx, hlp) {
      const pApex = toPx(0.45, 0.83);
      const pCanal = toPx(0.43, 0.58);
      const pChamber = toPx(0.5, 0.34);
      hlp.drawFlowTrack(ctx, [pApex, pCanal, pChamber], t, st.paramVal > 60 ? "#FB7185" : "#38BDF8", {
        speed: 0.6 + st.paramVal / 120,
        pulseCount: 3,
        showTip: true
      });
      if (st.paramVal > 45) {
        hlp.drawShockRings(ctx, pChamber.x, pChamber.y, t, 20 + st.paramVal * 0.24, "#FB7185");
      }
      if (st.scenario.drawCue === "shell-focus") {
        hlp.drawFocusAperture(ctx, { x: 0.5, y: 0.34 }, 0.22, 0.38);
      }
      if (st.labelsVisible !== false) {
        const tag = toPx(0.5, 0.08);
        hlp.drawCanvasPill(
          ctx,
          tag.x,
          tag.y,
          st.paramVal > 60 ? "ضغط محصور عالٍ ⚠️" : "نسيج لب هلامي محمي",
          st.paramVal > 60 ? "#FB7185" : "#2DD4BF"
        );
      }
    }
  },

  "p1-t2": {
    topicId: "p1-t2",
    simId: "p1-decisions-sim",
    imageUrl: IMG_P1_T2,
    supportsXray: false,
    imageAlt: "Three upright human molars side by side illustrating the three pulpal treatment decisions: left restored with filling, middle root canal obturation, right extracted broken molar",
    hudTitleAr: "القرارات العلاجية الثلاثة بعد التشخيص",
    hudBadgeEn: "Restore · Root Canal · Extract",
    interactiveParam: {
      labelAr: "درجة تلف اللب واتجاه القرار العلاجي:",
      minLabel: "راجع (ترميم)",
      maxLabel: "غير راجع (عصب/قلع)",
      defaultVal: 22,
      formatReadout: (v) =>
        v <= 38
          ? { text: "1. التهاب راجع: ترميم وحشوة ✓", tone: "ok" }
          : v <= 72
            ? { text: "2. غير راجع قابل للبناء: علاج جذور ⚕️", tone: "info" }
            : { text: "3. تاج مهدم غير قابل للترميم: قلع ⚠️", tone: "warn" }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.21, y: 0.45 },
      p1: { x: 0.79, y: 0.45 },
      handleLabel: "اسحب القرار السريري ⇄"
    },
    targets: [
      {
        id: "t1",
        labelAr: "1. ترميم السن (Restore)",
        titleEn: "Reversible → Restore Tooth",
        descIq: "السن الأيسر: تسوس خفيف بالتهاب راجع يُعالج بإزالة المسبب وحشوة تحفظ حيوية اللب.",
        syncKeywords: ["restore", "reversible"],
        posPct: { x: 21, y: 38 },
        color: "#2DD4BF"
      },
      {
        id: "t2",
        labelAr: "2. علاج الجذور (Endodontic)",
        titleEn: "Irreversible → Endodontic Therapy",
        descIq: "السن الأوسط: التهاب غير راجع بتاج قابل للبناء يُعالج باستئصال اللب وحشو القنوات بالكوتا بيركا.",
        syncKeywords: ["endodontic", "irreversible"],
        posPct: { x: 49, y: 52 },
        color: "#38BDF8"
      },
      {
        id: "t3",
        labelAr: "3. قلع السن المهدم (Extract)",
        titleEn: "Non-Restorable → Extraction",
        descIq: "السن الأيمن: التهاب غير راجع مع تاج مهدم بالكامل لا يقبل الترميم فيُتخذ قرار القلع.",
        syncKeywords: ["extract", "decisions"],
        posPct: { x: 79, y: 26 },
        color: "#FB7185"
      },
      {
        id: "t4",
        labelAr: "الحشوة الحافظة للحيوية",
        titleEn: "Protective Coronal Restoration",
        descIq: "الحشوة المحكمة تغلق الأنابيب العاجية وتسمح للب السليم بالتعافي والاستقرار.",
        syncKeywords: ["assessment", "clinical"],
        posPct: { x: 21, y: 19 },
        color: "#FBBF24"
      }
    ],
    scenarios: [
      {
        id: "sc-restore",
        labelAr: "1. الالتهاب الراجع ← ترميم السن",
        badgeEn: "Decision 1 · Restore",
        duration: 8,
        focus: { cx: 0.26, cy: 0.48, scale: 1.28 },
        highlightTargetId: "t1",
        defaultParam: 20,
        seeIq: "السن على اليسار بيه حشوة تاجية ملساء فوق لب وردي سليم وحي بالكامل.",
        whyIq: "ما دام الالتهاب ما عبر عتبة اللاعودة فإزالة التسوس والحشوة كافية حتى يرجع اللب لطبيعته.",
        tipIq: "أول قرار من القرارات الثلاثة: إذا كان الالتهاب راجعاً فالحل هو الترميم فقط للحفاظ على حيوية السن.",
        tipEn: "Three treatment decisions: Restore the tooth (reversible), Endodontic treatment, or Extraction (irreversible).",
        drawCue: "left-restore"
      },
      {
        id: "sc-endo-extract",
        labelAr: "2. غير الراجع ← علاج عصب أو قلع",
        badgeEn: "Decisions 2 & 3 · Endo or Extract",
        duration: 8,
        focus: { cx: 0.65, cy: 0.48, scale: 1.2 },
        highlightTargetId: "t2",
        defaultParam: 60,
        seeIq: "بالوسط سن معالج جذرياً بأقماع الكوتا بيركا وعلى اليمين سن مهدم التاج خارجاً من السنخ.",
        whyIq: "بعد عبور نقطة اللاعودة ما يفيد الحشو العادي فلازم ننظف القنوات أو نقلع السن لو كان متهدماً.",
        tipIq: "بالامتحان: للالتهاب غير الراجع خياران لا ثالث لهما وهما علاج الجذور أو قلع السن حسب قابليته للترميم.",
        tipEn: "Once pulpitis is irreversible, choose Endodontic therapy if restorable or Extraction if non-restorable.",
        drawCue: "right-endo"
      }
    ],
    drawOverlay(ctx, _w, _h, t, st, toPx, hlp) {
      const targetPt = st.paramVal <= 38 ? toPx(0.21, 0.38) : st.paramVal <= 72 ? toPx(0.49, 0.52) : toPx(0.79, 0.34);
      const col = st.paramVal <= 38 ? "#2DD4BF" : st.paramVal <= 72 ? "#38BDF8" : "#FB7185";
      hlp.drawFocusAperture(ctx, { x: st.paramVal <= 38 ? 0.21 : st.paramVal <= 72 ? 0.49 : 0.79, y: 0.48 }, 0.2, 0.38);
      hlp.drawShockRings(ctx, targetPt.x, targetPt.y, t, 24, col);
      if (st.labelsVisible !== false) {
        const p = toPx(st.paramVal <= 38 ? 0.21 : st.paramVal <= 72 ? 0.49 : 0.79, 0.08);
        const lbl = st.paramVal <= 38 ? "1. Restore (ترميم)" : st.paramVal <= 72 ? "2. Endodontic (علاج عصب)" : "3. Extract (قلع)";
        hlp.drawCanvasPill(ctx, p.x, p.y, lbl, col);
      }
    }
  },

  // ================= PAGE 2 =================
  "p2-t1": {
    topicId: "p2-t1",
    simId: "p2-anatomy-sim",
    imageUrl: IMG_P2_T1,
    supportsXray: false,
    imageAlt: "Macro upright view of coronal dental pulp showing peripheral odontoblast cell layer, central loose connective tissue, red arteries, blue veins, and fine golden nerve fibers",
    hudTitleAr: "التركيب النسيجي للب الضام المتخصص",
    hudBadgeEn: "Connective Tissue · Odontoblasts · Vessels",
    interactiveParam: {
      labelAr: "نشاط التروية وتغذية أرومات العاج:",
      minLabel: "إمداد بطيء",
      maxLabel: "تروية نشطة",
      defaultVal: 70,
      formatReadout: (v) =>
        v >= 45
          ? { text: `تروية وعائية طبيعية (${Math.round(v)}%) ✓`, tone: "ok" }
          : { text: `هبوط التروية المحيطية (${Math.round(v)}%)`, tone: "info" }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.41, y: 0.85 },
      p1: { x: 0.5, y: 0.38 },
      handleLabel: "اسحب مسار التغذية ⇅"
    },
    targets: [
      {
        id: "t1",
        labelAr: "غرفة اللب والنسيج الضام",
        titleEn: "Specialized Connective Tissue",
        descIq: "نسيج ضام رخو يحتوي على أرومات الليف وألياف الكولاجين والمادة الأساسية والأوعية.",
        syncKeywords: ["connective tissue", "fibroblasts"],
        posPct: { x: 50, y: 44 },
        color: "#FB7185"
      },
      {
        id: "t2",
        labelAr: "محيط أرومات العاج",
        titleEn: "Odontoblast Layer",
        descIq: "صف الخلايا البنية المصطفة على جدار العاج الداخلي والتي ترسل استطالاتها للأنابيب العاجية.",
        syncKeywords: ["odontoblasts", "periphery"],
        posPct: { x: 50, y: 31 },
        color: "#FBBF24"
      },
      {
        id: "t3",
        labelAr: "الأوعية الدموية الشريانية والوريدية",
        titleEn: "Arterioles & Venules",
        descIq: "شبكة دقيقة من الشرايين الحمراء والأوردة الزرقاء تغذي النسيج الضام وتنقل الخلايا الدفاعية.",
        syncKeywords: ["blood vessels", "nerves"],
        posPct: { x: 43, y: 46 },
        color: "#38BDF8"
      },
      {
        id: "t4",
        labelAr: "الألياف العصبية الصاعدة",
        titleEn: "Pulpal Nerve Fibers",
        descIq: "ألياف عصبية ذهبية حسية تتفرع أسفل طبقة أرومات العاج لنقل التنبيه الألمي بسرعة.",
        syncKeywords: ["pulpitis", "inflammation"],
        posPct: { x: 57, y: 48 },
        color: "#2DD4BF"
      }
    ],
    scenarios: [
      {
        id: "sc-ct",
        labelAr: "1. مكونات النسيج الضام اللبي",
        badgeEn: "Pulp Connective Elements",
        duration: 8,
        focus: { cx: 0.5, cy: 0.5, scale: 1 },
        highlightTargetId: "t1",
        defaultParam: 72,
        seeIq: "الحزمة الوعائية العصبية تصعد من القنوات الجذرية وتتفرع داخل غرفة اللب الرخوة.",
        whyIq: "وجود أرومات العاج والأوعية والأعصاب والمادة الهلامية يجعل اللب نسيجاً حياً قادراً على الإحساس والترميم.",
        tipIq: "اللب نسيج ضام رقيق متخصص يحتوي على أرومات العاج والليف والأوعية الدموية واللمفية والأعصاب.",
        tipEn: "Pulp is delicate connective tissue containing odontoblasts, fibroblasts, vessels, lymphatics & nerves.",
        drawCue: "vascular-feed"
      },
      {
        id: "sc-odonto",
        labelAr: "2. صف أرومات العاج المحيطي",
        badgeEn: "Odontoblastic Periphery",
        duration: 8,
        focus: { cx: 0.5, cy: 0.34, scale: 1.25 },
        highlightTargetId: "t2",
        defaultParam: 82,
        seeIq: "الحد الداكن المنظم بين اللب الوردي والعاج الأصفر يمثل صف أرومات العاج.",
        whyIq: "أي تخريش يلامس العاج ينتقل فوراً عبر استطالات أرومات العاج إلى الأعصاب الحسية باللب.",
        tipIq: "ركز على الجدار المحيطي: تصطف خلايا Odontoblasts على طول الحدود بين اللب والعاج.",
        tipEn: "Odontoblasts line the peripheral pulp border next to dentin walls.",
        drawCue: "odonto-rim"
      }
    ],
    drawOverlay(ctx, _w, _h, t, st, toPx, hlp) {
      const speed = 0.4 + st.paramVal / 100;
      hlp.drawFlowTrack(ctx, [toPx(0.39, 0.9), toPx(0.43, 0.55), toPx(0.45, 0.37)], t, "#38BDF8", { speed, pulseCount: 3, showTip: true });
      hlp.drawFlowTrack(ctx, [toPx(0.61, 0.9), toPx(0.57, 0.55), toPx(0.55, 0.37)], t, "#2DD4BF", { speed, pulseCount: 2, showTip: true });
      if (st.scenario.drawCue === "odonto-rim") {
        hlp.drawFixedGuide(ctx, toPx(0.39, 0.3), toPx(0.61, 0.3), st.labelsVisible !== false ? "طبقة Odontoblasts" : "", "#FBBF24", true);
      }
    }
  },

  "p2-t2": {
    topicId: "p2-t2",
    simId: "p2-rigid-box-sim",
    imageUrl: IMG_P2_T2,
    supportsXray: false,
    imageAlt: "Upright mandibular molar anatomical cross-section showing rigid enclosing dentin walls and tiny apical foramina without collateral circulation",
    hudTitleAr: "السببين التشريحيين لاختناق التهاب اللب",
    hudBadgeEn: "Rigid Dentin Box · No Collateral Blood",
    interactiveParam: {
      labelAr: "الضغط داخل الصندوق العاجي الصلب (mmHg):",
      minLabel: "طبيعي 10",
      maxLabel: "انخماص وريدي 60+",
      defaultVal: 78,
      formatReadout: (v) =>
        v <= 35
          ? { text: `ضغط آمن (${Math.round(10 + v * 0.5)} mmHg) ✓`, tone: "ok" }
          : v <= 65
            ? { text: `تورم محصور مرتفع (${Math.round(10 + v * 0.5)} mmHg)`, tone: "info" }
            : { text: `اختناق الأوردة عند الذروة (${Math.round(10 + v * 0.5)} mmHg) ⚠️`, tone: "warn" }
    },
    dragGizmo: {
      kind: "radial",
      center: { x: 0.5, y: 0.42 },
      minR: 0.04,
      maxR: 0.14,
      angleRad: -0.6,
      handleLabel: "اسحب حجم التورم ⇄"
    },
    targets: [
      {
        id: "t1",
        labelAr: "1. جدران العاج غير المرنة",
        titleEn: "Rigid Enclosed Dentin Chamber",
        descIq: "السبب الأول: عكس الجلد المفتوح بالهواء فاللب محصور بعاج صلب يمنع تمدد الوذمة للخارج.",
        syncKeywords: ["rigid", "dentin walls"],
        posPct: { x: 45, y: 36 },
        color: "#FBBF24"
      },
      {
        id: "t2",
        labelAr: "2. غياب التروية الجانبية",
        titleEn: "No Collateral Circulation",
        descIq: "السبب الثاني: التروية طرفية وكل الدم يدخل من ثقب ذروي واحد ضيق ولا توجد طرق بديلة.",
        syncKeywords: ["collateral", "apical foramen"],
        posPct: { x: 46, y: 86 },
        color: "#FB7185"
      },
      {
        id: "t3",
        labelAr: "تجمع السوائل والضغط",
        titleEn: "Unrelieved Edema Pressure",
        descIq: "الوذمة والرشح يرفعان الضغط بسرعة فيضغطان جدران الأوردة الرقيقة ويوقفان التصريف.",
        syncKeywords: ["pressure", "swelling"],
        posPct: { x: 50, y: 42 },
        color: "#38BDF8"
      },
      {
        id: "t4",
        labelAr: "عظم السنخ المحيط",
        titleEn: "Surrounding Alveolar Bone",
        descIq: "الجذور محاطة بعظم قاسي ولثة مما يجعل أي تصريف إضافي خارج الذروة معدوماً.",
        syncKeywords: ["strangulation", "differs"],
        posPct: { x: 40, y: 68 },
        color: "#2DD4BF"
      }
    ],
    scenarios: [
      {
        id: "sc-box",
        labelAr: "1. الصندوق المغلق ومنع التورم",
        badgeEn: "Reason 1 · No Room to Swell",
        duration: 8,
        focus: { cx: 0.5, cy: 0.42, scale: 1.28 },
        highlightTargetId: "t1",
        defaultParam: 80,
        seeIq: "الحلقات النابضة داخل غرفة اللب تصطدم بالجدار العاجي الصلب المحيط ولا تجد منفذاً.",
        whyIq: "بالجلد التورم يفرغ الضغط للخارج بينما بالسن الجدران الصلبة تحول التورم لضغط داخلي قاتل.",
        tipIq: "السبب الأول لاختلاف التهاب اللب: محبوس داخل جدران عاج صلبة غير قابلة للتمدد.",
        tipEn: "Reason 1: Pulp is enclosed in rigid unyielding dentin walls so inflammatory edema cannot expand outward.",
        drawCue: "box-trap"
      },
      {
        id: "sc-collateral",
        labelAr: "2. الثقب الضيق وغياب التروية البديلة",
        badgeEn: "Reason 2 · End-Arterial Supply",
        duration: 8,
        focus: { cx: 0.5, cy: 0.74, scale: 1.32 },
        highlightTargetId: "t2",
        defaultParam: 85,
        seeIq: "التركيز على ثقوب الذروة الضيقة بالأسفل حيث ينضغط جدار الوريد عند ارتفاع الضغط.",
        whyIq: "ماكو أوعية جانبية تعوض الدم المقطوع فأي انسداد ذروي يهدد النسيج كله بنقص التروية.",
        tipIq: "السبب الثاني: انعدام الدورة الدموية الجانبية ومرور كل التروية عبر ثقب ذروي واحد ضيق.",
        tipEn: "Reason 2: Absence of collateral circulation; all vessels enter and exit solely through tiny apical foramina.",
        drawCue: "apical-choke"
      }
    ],
    drawOverlay(ctx, _w, _h, t, st, toPx, hlp) {
      const ch = toPx(0.5, 0.42);
      const ap = toPx(0.46, 0.86);
      hlp.drawShockRings(ctx, ch.x, ch.y, t, 16 + st.paramVal * 0.25, st.paramVal > 60 ? "#FB7185" : "#FBBF24");
      if (st.scenario.drawCue === "apical-choke" || st.paramVal > 65) {
        hlp.drawFocusAperture(ctx, { x: 0.49, y: 0.82 }, 0.16, 0.4);
        hlp.drawFlowTrack(ctx, [ap, toPx(0.46, 0.64), ch], t, "#FB7185", { speed: 0.45, reciprocate: true, pulseCount: 2 });
      }
      if (st.labelsVisible !== false) {
        const pt = st.paramVal > 65 ? toPx(0.5, 0.1) : toPx(0.5, 0.16);
        hlp.drawCanvasPill(ctx, pt.x, pt.y, st.paramVal > 65 ? "انخماص الوريد الذروي ⚠️" : "تجمع السوائل بالصندوق", st.paramVal > 65 ? "#FB7185" : "#FBBF24");
      }
    }
  },

  // ================= PAGE 3 =================
  "p3-t1": {
    topicId: "p3-t1",
    simId: "p3-causes-sim",
    imageUrl: IMG_P3_T1,
    supportsXray: false,
    imageAlt: "Upright molar showing deep brown caries invading dentinal tubules on left, vertical crack line, and uncooled high-speed diamond bur approaching right pulp horn",
    hudTitleAr: "أسباب التهاب اللب: البكتيريا والكسر وأخطاء الطبيب",
    hudBadgeEn: "Caries · Cracks · Uncooled Bur Trauma",
    interactiveParam: {
      labelAr: "عمق اختراق التسوس وحرارة الحفر بدون تبريد:",
      minLabel: "سطحي آمن",
      maxLabel: "اختراق وحرق عميق",
      defaultVal: 72,
      formatReadout: (v) =>
        v <= 35
          ? { text: `تهيج خفيف بالمينا (${Math.round(v)}%) ✓`, tone: "ok" }
          : v <= 70
            ? { text: `غزو الأنابيب العاجية (${Math.round(v)}%)`, tone: "info" }
            : { text: `انكشاف بكتيري وحراري حاد (${Math.round(v)}%) ⚠️`, tone: "warn" }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.3, y: 0.25 },
      p1: { x: 0.42, y: 0.52 },
      handleLabel: "اسحب عمق التسوس ⇅"
    },
    targets: [
      {
        id: "t1",
        labelAr: "التسوس والغزو البكتيري",
        titleEn: "Bacterial Caries (Most Common)",
        descIq: "التسوس البني العميق على اليسار هو السبب رقم واحد لالتهاب اللب عبر سموم البكتيريا.",
        syncKeywords: ["bacterial", "caries"],
        posPct: { x: 30, y: 38 },
        color: "#FBBF24"
      },
      {
        id: "t2",
        labelAr: "الأنابيب العاجية الناقلة",
        titleEn: "Dentinal Tubules Pathway",
        descIq: "البكتيريا والأحماض تنساب عبر الأنابيب العاجية قبل أن يصل النخر لغرفة اللب مباشرة.",
        syncKeywords: ["tubules", "invasion"],
        posPct: { x: 36, y: 45 },
        color: "#38BDF8"
      },
      {
        id: "t3",
        labelAr: "كسر التاج والرضح الميكانيكي",
        titleEn: "Mechanical Trauma & Crack",
        descIq: "الكسور والشقوق والصرير الإطباقي تفتح طريقاً فورياً للمهيجات أو تقطع التروية الذروية.",
        syncKeywords: ["trauma", "mechanical"],
        posPct: { x: 61, y: 36 },
        color: "#2DD4BF"
      },
      {
        id: "t4",
        labelAr: "الحفر الجاف بلا تبريد",
        titleEn: "Iatrogenic Thermal Injury",
        descIq: "استعمال السنبلة عالية السرعة بدون رذاذ ماء كافٍ يحرق أرومات العاج ويسبب التهاباً علاجياً.",
        syncKeywords: ["iatrogenic", "heat"],
        posPct: { x: 65, y: 36 },
        color: "#FB7185"
      }
    ],
    scenarios: [
      {
        id: "sc-caries",
        labelAr: "1. الغزو البكتيري عبر الأنابيب",
        badgeEn: "Etiology 1 · Bacterial Caries",
        duration: 8,
        focus: { cx: 0.36, cy: 0.45, scale: 1.3 },
        highlightTargetId: "t1",
        defaultParam: 75,
        seeIq: "الجهة اليسرى توضح النخر البني وهو ينزل باتجاه غرفة اللب عبر الأنابيب العاجية المفتوحة.",
        whyIq: "البكتيريا ومنتجاتها السامة تسبق النخر نفسه وتثير رد الفعل الالتهابي داخل القرن اللبي.",
        tipIq: "السبب الأشيع على الإطلاق لالتهاب اللب هو البكتيريا الآتية من تسوس الأسنان غير المعالج.",
        tipEn: "Bacterial invasion from dental caries is the single most common cause of pulpitis.",
        drawCue: "caries-stream"
      },
      {
        id: "sc-iatrogenic",
        labelAr: "2. أخطاء الطبيب الحرارية والكسور",
        badgeEn: "Etiology 2 · Thermal & Iatrogenic",
        duration: 8,
        focus: { cx: 0.68, cy: 0.4, scale: 1.3 },
        highlightTargetId: "t4",
        defaultParam: 82,
        seeIq: "السنبلة الألماسية على اليمين تحفر قرب قرن اللب بدون تبريد مائي وبجوارها خط الكسر.",
        whyIq: "الحرارة العالية وتجفيف العاج والمواد الكيماوية بلا مبطن تحرق اللب وتُعد سبباً علاجياً يمكن تفاديه.",
        tipIq: "ركز بالامتحان على الأسباب العلاجية Iatrogenic: الحفر بدون ماء أو ضغط عالٍ أو حشوات عميقة بلا تبطين.",
        tipEn: "Iatrogenic causes: cavity prep without coolant, bur pressure, desiccation & unlined deep restorations.",
        drawCue: "thermal-bur"
      }
    ],
    drawOverlay(ctx, _w, _h, t, st, toPx, hlp) {
      const cStart = toPx(0.3, 0.34);
      const cMid = toPx(0.36, 0.45);
      const cEnd = toPx(0.47, 0.56);
      hlp.drawFlowTrack(ctx, [cStart, cMid, cEnd], t, "#FBBF24", { speed: 0.5 + st.paramVal / 100, pulseCount: 3, showTip: true });
      const burTip = toPx(0.65, 0.36);
      if (st.scenario.drawCue === "thermal-bur" || st.paramVal > 60) {
        hlp.drawShockRings(ctx, burTip.x, burTip.y, t, 26, "#FB7185");
        hlp.drawSprayStream(ctx, burTip, Math.PI * 0.72, 0.55, 42, t, "#F97316");
      }
      if (st.labelsVisible !== false) {
        const pt = st.scenario.drawCue === "thermal-bur" ? toPx(0.7, 0.2) : toPx(0.28, 0.2);
        hlp.drawCanvasPill(ctx, pt.x, pt.y, st.scenario.drawCue === "thermal-bur" ? "حرارة السنبلة بدون ماء ⚠️" : "غزو بكتيري بالأنابيب", "#FB7185");
      }
    }
  },

  "p3-t2": {
    topicId: "p3-t2",
    simId: "p3-barotrauma-sim",
    imageUrl: IMG_P3_T2,
    supportsXray: false,
    imageAlt: "Upright molar with silver amalgam filling showing expanding translucent nitrogen gas bubbles inside pulp chamber and vessels next to an analog barometric pressure dial",
    hudTitleAr: "ألم الضغط الجوي (Barotrauma / Aerodontalgia)",
    hudBadgeEn: "Nitrogen Bubbles · Altitude Pressure",
    interactiveParam: {
      labelAr: "الارتفاع الجوي وهبوط الضغط المحيط (ft):",
      minLabel: "سطح البحر 0ft",
      maxLabel: "طيران عالٍ 30000ft",
      defaultVal: 74,
      formatReadout: (v) =>
        v <= 30
          ? { text: `ضغط أرضي مستقر (${Math.round(v * 300)} ft) ✓`, tone: "ok" }
          : v <= 65
            ? { text: `صعود وتمدد غازات (${Math.round(v * 300)} ft)`, tone: "info" }
            : { text: `فقاعات نيتروجين وألم حاد (${Math.round(v * 300)} ft) ⚠️`, tone: "warn" }
    },
    dragGizmo: {
      kind: "arc",
      center: { x: 0.77, y: 0.63 },
      rx: 0.11,
      ry: 0.19,
      startAngle: Math.PI * 0.85,
      spanAngle: Math.PI * 1.2,
      handleLabel: "اسحب مؤشر الضغط ↻"
    },
    targets: [
      {
        id: "t1",
        labelAr: "فقاعات النيتروجين باللب",
        titleEn: "Nitrogen Bubble Formation",
        descIq: "النظرية الأولى: هبوط الضغط بالارتفاع يحرر فقاعات نيتروجين بالدم والأنسجة تضغط أعصاب اللب.",
        syncKeywords: ["nitrogen", "bubbles"],
        posPct: { x: 50, y: 39 },
        color: "#38BDF8"
      },
      {
        id: "t2",
        labelAr: "الحشوة المسربة والسن المريض",
        titleEn: "Faulty Restoration & Trapped Gas",
        descIq: "النظرية الثانية: الغازات الناتجة عن التهاب أو حشوة معيبة تتمدد بالصعود وتهيج العصب.",
        syncKeywords: ["aerodontalgia", "barotrauma"],
        posPct: { x: 49, y: 18 },
        color: "#FBBF24"
      },
      {
        id: "t3",
        labelAr: "تمدد الفقاعات بالقنوات",
        titleEn: "Radicular Vessel Bubbles",
        descIq: "تضغط الفقاعات المتمددة داخل أوعية القنوات الجذرية المحدودة فتزيد الألم النابض.",
        syncKeywords: ["faulty", "pre-existing"],
        posPct: { x: 55, y: 58 },
        color: "#FB7185"
      },
      {
        id: "t4",
        labelAr: "مقياس الضغط الجوي",
        titleEn: "Ambient Pressure Drop",
        descIq: "هبوط الضغط الجوي المفاجئ أثناء الطيران أو الصعود من الغوص هو المحفز الفيزيائي المباشر.",
        syncKeywords: ["normal", "high altitude"],
        posPct: { x: 76, y: 62 },
        color: "#2DD4BF"
      }
    ],
    scenarios: [
      {
        id: "sc-nitro",
        labelAr: "1. تمدد فقاعات النيتروجين بالارتفاع",
        badgeEn: "Mechanism 1 · Gas Bubbles",
        duration: 8,
        focus: { cx: 0.54, cy: 0.48, scale: 1.15 },
        highlightTargetId: "t1",
        defaultParam: 80,
        seeIq: "داخل غرفة اللب والقنوات تظهر فقاعات النيتروجين الشفافة وهي تتمدد كلما هبط مؤشر الضغط الجوي.",
        whyIq: "داخل الحيز الصلب أي فقاعة غاز تكبر بالحجم تضغط مباشرة على النهايات العصبية وتطلق ألماً مفاجئاً.",
        tipIq: "الباروتروما تُسمى أيضاً Aerodontalgia وتحدث عند الطيارين والغواصين بسبب تمدد فقاعات الغاز.",
        tipEn: "Barotrauma (Aerodontalgia) results from nitrogen bubbles or trapped gas expansion in diseased/restored teeth.",
        drawCue: "gas-expand"
      },
      {
        id: "sc-defect",
        labelAr: "2. كشف التسوس والحشوات المعيبة",
        badgeEn: "Clinical Significance · Hidden Defects",
        duration: 8,
        focus: { cx: 0.5, cy: 0.34, scale: 1.28 },
        highlightTargetId: "t2",
        defaultParam: 70,
        seeIq: "الحشوة المعدنية المسربة في التاج تسهل احتباس الهواء وظهور التهاب كامن عند تغير الارتفاع.",
        whyIq: "الباروتروما تعمل كجرس إنذار يكشف التهاباً كامناً أو حشوة معيبة لم يكن المريض يشعر بها على الأرض.",
        tipIq: "نقطة مهمة: لا يضرب ألم الطيران السن السليم بل يكشف غالباً تسوساً عميقاً أو حشوة مسربة أو التهاباً كامناً.",
        tipEn: "Barotrauma predominantly strikes teeth with pre-existing caries, faulty restorations, or latent pulpitis.",
        drawCue: "crack-alert"
      }
    ],
    drawOverlay(ctx, _w, _h, t, st, toPx, hlp) {
      const ch = toPx(0.5, 0.39);
      if (st.paramVal > 35) {
        hlp.drawShockRings(ctx, ch.x, ch.y, t, 14 + st.paramVal * 0.28, "#38BDF8");
        hlp.drawOrbitPath(ctx, ch.x, ch.y, 18 + st.paramVal * 0.14, 14 + st.paramVal * 0.1, t, { color: "#67E8F9", showCursor: true });
      }
      if (st.scenario.drawCue === "crack-alert") {
        hlp.drawFocusAperture(ctx, { x: 0.5, y: 0.28 }, 0.22, 0.36);
      }
      if (st.labelsVisible !== false) {
        const pt = toPx(0.5, 0.08);
        hlp.drawCanvasPill(ctx, pt.x, pt.y, st.paramVal > 60 ? "تمدد غاز النيتروجين ⚠️" : "ضغط جوي مستقر", st.paramVal > 60 ? "#38BDF8" : "#2DD4BF");
      }
    }
  },

  // ================= PAGE 4 =================
  "p4-t1": {
    topicId: "p4-t1",
    simId: "p4-class-sim",
    imageUrl: IMG_P4_T1,
    supportsXray: false,
    imageAlt: "Upright side-by-side comparison of partial localized coronal hyperemia on left molar versus total pulp infection down canals on right molar",
    hudTitleAr: "التصنيفات السريرية الثلاثة لالتهاب اللب",
    hudBadgeEn: "Acute/Chronic · Partial/Total · Infected/Sterile",
    interactiveParam: {
      labelAr: "امتداد الالتهاب من القرن التاجي إلى كامل الجذور:",
      minLabel: "جزئي موضعي 0%",
      maxLabel: "كلي شامل 100%",
      defaultVal: 35,
      formatReadout: (v) =>
        v <= 45
          ? { text: `جزئي موضعي Partial (${Math.round(v)}%)`, tone: "info" }
          : { text: `كلي شامل Total (${Math.round(v)}%) ⚠️`, tone: "warn" }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.22, y: 0.52 },
      p1: { x: 0.72, y: 0.62 },
      handleLabel: "اسحب امتداد الالتهاب ⇄"
    },
    targets: [
      {
        id: "t1",
        labelAr: "التهاب جزئي موضعي (Partial)",
        titleEn: "Partial Pulpitis (Localized)",
        descIq: "يصيب جزءاً صغيراً فقط من غرفة اللب غالباً تحت منطقة الأذى التاجي مباشرة.",
        syncKeywords: ["partial", "total"],
        posPct: { x: 22, y: 52 },
        color: "#2DD4BF"
      },
      {
        id: "t2",
        labelAr: "التهاب كلي شامل (Total)",
        titleEn: "Total Pulpitis (Entire Pulp)",
        descIq: "يمتد الالتهاب من التاج لينتشر داخل غرفة اللب وكامل القنوات الجذرية.",
        syncKeywords: ["duration", "extent"],
        posPct: { x: 72, y: 56 },
        color: "#FB7185"
      },
      {
        id: "t3",
        labelAr: "معدي ببكتيريا (Infected)",
        titleEn: "Infected Pulpitis",
        descIq: "ترافق الالتهاب بكتيريا داخلة عبر حفرة تسوس مفتوحة عميقة كما في السن الأيمن.",
        syncKeywords: ["infected", "sterile"],
        posPct: { x: 70, y: 22 },
        color: "#FBBF24"
      },
      {
        id: "t4",
        labelAr: "عقيم غير بكتيري (Sterile)",
        titleEn: "Sterile Non-Bacterial Pulpitis",
        descIq: "يحدث بسبب رض ميكانيكي أو حرارة حفر دون وجود بكتيريا داخلة لغرفة اللب.",
        syncKeywords: ["acute", "chronic"],
        posPct: { x: 23, y: 21 },
        color: "#38BDF8"
      }
    ],
    scenarios: [
      {
        id: "sc-partial",
        labelAr: "1. التمييز بين الجزئي والكلي",
        badgeEn: "Extent · Partial vs Total",
        duration: 8,
        focus: { cx: 0.5, cy: 0.5, scale: 1 },
        highlightTargetId: "t1",
        defaultParam: 30,
        seeIq: "قارن بين الاحمرار المحصور بأعلى التاج الأيسر مقابل الالتهاب القرمزي الكامل بالسن الأيمن.",
        whyIq: "معرفة الامتداد تحدد هل يكفي حفظ السن أم نحتاج استئصالاً كاملاً للعصب.",
        tipIq: "تصنيف الشريحة 9 يتألف من 3 أزواج: حاد/مزمن وجزئي/كلي ومعدي/عقيم.",
        tipEn: "Pulpitis classification pairs: Acute vs Chronic, Partial vs Total, and Infected vs Sterile.",
        drawCue: "extent-compare"
      },
      {
        id: "sc-infected",
        labelAr: "2. التصنيف حسب العدوى (معدي مقابل عقيم)",
        badgeEn: "Infection · Infected vs Sterile",
        duration: 8,
        focus: { cx: 0.72, cy: 0.44, scale: 1.25 },
        highlightTargetId: "t3",
        defaultParam: 85,
        seeIq: "تسوس عميق يدخل بكتيريا على اليمين (Infected) مقارنة بتهيج حراري أو ميكانيكي غير ملوث.",
        whyIq: "الالتهاب العقيم فرصته أكبر للشفاء والترميم بمجرد إزالة الرض والحرارة مقارنة بالعدوى البكتيرية.",
        tipIq: "حط بالك: غياب البكتيريا يعطي Sterile pulpitis بينما دخولها بالتسوس يعطي Infected pulpitis.",
        tipEn: "Sterile pulpitis arises from physical/thermal trauma without bacteria; infected involves carious flora.",
        drawCue: "infected-right"
      }
    ],
    drawOverlay(ctx, _w, _h, t, st, toPx, hlp) {
      if (st.paramVal <= 45) {
        const p = toPx(0.22, 0.52);
        hlp.drawShockRings(ctx, p.x, p.y, t, 22, "#2DD4BF");
      } else {
        const cTop = toPx(0.72, 0.48);
        const cBot = toPx(0.76, 0.88);
        hlp.drawFlowTrack(ctx, [cTop, cBot], t, "#FB7185", { speed: 1, pulseCount: 3, showTip: true });
      }
      if (st.labelsVisible !== false) {
        const pt = st.paramVal <= 45 ? toPx(0.22, 0.12) : toPx(0.72, 0.12);
        hlp.drawCanvasPill(ctx, pt.x, pt.y, st.paramVal <= 45 ? "Partial (جزئي)" : "Total & Infected (كلي)", st.paramVal <= 45 ? "#2DD4BF" : "#FB7185");
      }
    }
  },

  "p4-t2": {
    topicId: "p4-t2",
    simId: "p4-threshold-sim",
    imageUrl: IMG_P4_T2,
    supportsXray: false,
    imageAlt: "Single upright molar cross-section showing deep carious invasion triggering inflammatory mediator cascade and venous collapse inside pulp chamber",
    hudTitleAr: "سلسلة الوسائط الكيميائية وعتبة اللاعودة",
    hudBadgeEn: "Histamine · Bradykinin · Tipping Point",
    interactiveParam: {
      labelAr: "تركيز الوسائط الكيميائية وتجاوز عتبة اللاعودة:",
      minLabel: "توسع أولي",
      maxLabel: "انهيار الأوردة",
      defaultVal: 76,
      formatReadout: (v) =>
        v <= 45
          ? { text: `بداية إطلاق الوسائط الكيميائية (${Math.round(v)}%)`, tone: "info" }
          : v <= 72
            ? { text: `تراكم الوذمة على حافة العتبة (${Math.round(v)}%)`, tone: "info" }
            : { text: `تجاوز العتبة: انخماص ونقص أكسجة (${Math.round(v)}%) ⚠️`, tone: "warn" }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.49, y: 0.22 },
      p1: { x: 0.5, y: 0.6 },
      handleLabel: "اسحب شدة الشلال الالتهابي ⇅"
    },
    targets: [
      {
        id: "t1",
        labelAr: "انطلاق الشلال الالتهابي",
        titleEn: "Mediators (Histamine / Bradykinin)",
        descIq: "إطلاق هيستامين وبراديكينين وبروستاغلاندين من الخلايا البدينة يوسع الأوعية ويزيد النفاذية.",
        syncKeywords: ["histamine", "bradykinin"],
        posPct: { x: 49, y: 22 },
        color: "#FBBF24"
      },
      {
        id: "t2",
        labelAr: "نقطة التحول واللاعودة",
        titleEn: "Irreversible Tipping Point",
        descIq: "تجاوز قدرة التصريف يؤدي لانخماص الأوردة ونقص الأكسجة بحيث لا يعود اللب طبيعياً أبداً.",
        syncKeywords: ["tipping point", "reversibility"],
        posPct: { x: 50, y: 42 },
        color: "#FB7185"
      },
      {
        id: "t3",
        labelAr: "انهيار الجريان الدموي باللب",
        titleEn: "Venous Collapse & Hypoxia",
        descIq: "انحباس الدم المؤكسج يخنق الخلايا وسط الغرفة ويجعل الضرر غير راجع.",
        syncKeywords: ["prostaglandins", "mediators"],
        posPct: { x: 48, y: 56 },
        color: "#38BDF8"
      },
      {
        id: "t4",
        labelAr: "امتداد الاختناق نحو الجذور",
        titleEn: "Descending Canal Spread",
        descIq: "بعد تجاوز العتبة ينزل الاحتقان القرمزي والتموت تدريجياً داخل القنوات الجذرية.",
        syncKeywords: ["cascade", "threshold"],
        posPct: { x: 41, y: 78 },
        color: "#2DD4BF"
      }
    ],
    scenarios: [
      {
        id: "sc-cascade",
        labelAr: "1. الوسائط الكيميائية وبداية الوذمة",
        badgeEn: "Cascade · Histamine & Bradykinin",
        duration: 8,
        focus: { cx: 0.5, cy: 0.38, scale: 1.25 },
        highlightTargetId: "t1",
        defaultParam: 42,
        seeIq: "بؤرة التسوس تطلق هيستامين وبراديكينين وبروستاغلاندينات داخل سقف غرفة اللب.",
        whyIq: "لو توقفنا قبل عبور العتبة يمكن تنظيف التسوس وحشو السن ليهدأ الالتهاب ويعود طبيعياً.",
        tipIq: "الوسائط الرئيسية الثلاثة: الهيستامين والبراديكينين والبروستاغلاندينات وهي سبب التوسع والألم.",
        tipEn: "Mediators (histamine, bradykinin, prostaglandins) drive vasodilation, permeability & pain sensitization.",
        drawCue: "mediators-top"
      },
      {
        id: "sc-tipping",
        labelAr: "2. تجاوز عتبة اللاعودة وموت النسيج",
        badgeEn: "Tipping Point · Venous Collapse",
        duration: 8,
        focus: { cx: 0.5, cy: 0.56, scale: 1.15 },
        highlightTargetId: "t2",
        defaultParam: 88,
        seeIq: "الاحتقان القرمزي الكثيف يملا الغرفة ويهبط للقنوات بعد فشل تصريف السوائل.",
        whyIq: "بعد عبور العتبة ينقطع الأكسجين وتنخمص الأوردة فيتحول الالتهاب لدائم غير قابل للشفاء.",
        tipIq: "عتبة اللاعودة تحصل عندما تتغلب الوذمة ونقص الأكسجة على قدرة التصريف والترميم.",
        tipEn: "Irreversibility occurs when venous collapse & hypoxia exceed clearance and repair capacity.",
        drawCue: "collapse-down"
      }
    ],
    drawOverlay(ctx, _w, _h, t, st, toPx, hlp) {
      const top = toPx(0.49, 0.22);
      const mid = toPx(0.5, 0.45);
      const rootL = toPx(0.41, 0.78);
      const rootR = toPx(0.57, 0.78);
      hlp.drawFlowTrack(ctx, [top, mid, rootL], t, "#FB7185", { speed: 0.7 + st.paramVal / 120, pulseCount: 3, showTip: true });
      if (st.paramVal > 50) {
        hlp.drawFlowTrack(ctx, [top, mid, rootR], t, "#FB7185", { speed: 0.7 + st.paramVal / 120, pulseCount: 2, showTip: true });
        hlp.drawShockRings(ctx, mid.x, mid.y, t, 26, "#FB7185");
      }
      if (st.labelsVisible !== false) {
        const pt = toPx(0.5, 0.08);
        hlp.drawCanvasPill(ctx, pt.x, pt.y, st.paramVal <= 50 ? "تحت العتبة (وسائط أولية)" : "تجاوز العتبة (انخماص وريدي) ⚠️", st.paramVal <= 50 ? "#FBBF24" : "#FB7185");
      }
    }
  },

  // ================= PAGE 5 =================
  "p5-t1": {
    topicId: "p5-t1",
    simId: "p5-pressure-sim",
    imageUrl: IMG_P5_T1,
    supportsXray: false,
    imageAlt: "Upright molar cutaway showing bright red localized inflammation strictly in left pulp horn while adjacent blue venules and green-teal lymphatics drain fluid in healthy right pulp",
    hudTitleAr: "النظرة القديمة مقابل الحديثة لضغط اللب",
    hudBadgeEn: "Localized Pressure · Capillary Absorption",
    interactiveParam: {
      labelAr: "كفاءة التصريف الوريدي واللمفي بالمنطقة السليمة:",
      minLabel: "نظرية قديمة (اختناق فوري)",
      maxLabel: "دراسات حديثة (تصريف موضعي)",
      defaultVal: 78,
      formatReadout: (v) =>
        v <= 40
          ? { text: "فرضية قديمة: اختناق كلي فوري ⚠️", tone: "warn" }
          : { text: `دراسة حديثة: امتصاص وحصر موضعي (${Math.round(v)}%) ✓`, tone: "ok" }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.43, y: 0.3 },
      p1: { x: 0.56, y: 0.5 },
      handleLabel: "اسحب اتجاه التصريف ⇄"
    },
    targets: [
      {
        id: "t1",
        labelAr: "بؤرة الضغط الموضعي (القرن الأيسر)",
        titleEn: "Localized Pressure Zone",
        descIq: "الدراسات الحديثة أثبتت أن ارتفاع الضغط ينحصر موضعياً بالقرن الملتهب ولا يعم الغرفة فوراً.",
        syncKeywords: ["recent", "localized"],
        posPct: { x: 43, y: 30 },
        color: "#FB7185"
      },
      {
        id: "t2",
        labelAr: "تصريف اللمفاويات والأوردة",
        titleEn: "Adjacent Healthy Drainage",
        descIq: "الأوردة واللمفاويات بالجزء السليم المجاور تمتص السوائل وتوازن الضغط لمنع الاختناق الكلي.",
        syncKeywords: ["venules", "lymphatics"],
        posPct: { x: 47, y: 46 },
        color: "#2DD4BF"
      },
      {
        id: "t3",
        labelAr: "القرن الأيمن السليم الباقي",
        titleEn: "Preserved Healthy Pulp Zone",
        descIq: "بفضل التصريف الموضعي يبقى الجانب الأيمن والأنسجة الجذرية حية وسليمة.",
        syncKeywords: ["previous", "strangulation"],
        posPct: { x: 55, y: 34 },
        color: "#38BDF8"
      },
      {
        id: "t4",
        labelAr: "المخرج الذروي المفتوح",
        titleEn: "Venous Outflow Exit",
        descIq: "تستمر التروية والمصرف عبر الذروة طالما بقيت الأنسجة المجاورة متوازنة.",
        syncKeywords: ["pressure", "drainage"],
        posPct: { x: 56, y: 82 },
        color: "#FBBF24"
      }
    ],
    scenarios: [
      {
        id: "sc-old",
        labelAr: "1. النظرية القديمة (الاختناق الفوري)",
        badgeEn: "Previous View · Total Strangulation",
        duration: 8,
        focus: { cx: 0.5, cy: 0.45, scale: 1 },
        highlightTargetId: "t3",
        defaultParam: 22,
        seeIq: "الحلقات الحمراء تمثل الافتراض القديم إن أي ضغط تاجي يخنق كامل غرفة اللب والقنوات دفعة واحدة.",
        whyIq: "كانوا يتصورون السن صندوقاً مائياً بسيطاً ينتقل فيه الضغط فوراً لكل نقطة حتى الذروة.",
        tipIq: "الدراسات القديمة زعمت أن ارتفاع الضغط يعني اختناقاً فورياً كاملاً لكل اللب في نفس اللحظة.",
        tipEn: "Previous studies assumed any pressure increase caused instant strangulation of the entire pulp.",
        drawCue: "old-theory"
      },
      {
        id: "sc-recent",
        labelAr: "2. الدراسات الحديثة (الحصر والتصريف)",
        badgeEn: "Recent View · Localized Drainage",
        duration: 8,
        focus: { cx: 0.5, cy: 0.42, scale: 1.24 },
        highlightTargetId: "t2",
        defaultParam: 82,
        seeIq: "الالتهاب الأحمر محصور بالقرن الأيسر بينما الأوعية الزرقاء والخضراء تمتص السوائل بالمنطقة السليمة.",
        whyIq: "الأنسجة السليمة المجاورة تمتص السوائل فينحصر الالتهاب موضعياً ويزحف ببطء شديد.",
        tipIq: "مصيدة امتحان مؤكدة: الدراسات الحديثة تؤكد أن الضغط موضعي وأن الأوردة واللمفاويات المجاورة تمتص السوائل.",
        tipEn: "Recent studies: Pressure stays localized; nearby healthy venules & lymphatics reabsorb excess fluid.",
        drawCue: "modern-drain"
      }
    ],
    drawOverlay(ctx, _w, _h, t, st, toPx, hlp) {
      const hornL = toPx(0.43, 0.3);
      const mid = toPx(0.49, 0.42);
      const hornR = toPx(0.55, 0.34);
      const apex = toPx(0.56, 0.82);
      if (st.paramVal <= 40) {
        hlp.drawShockRings(ctx, toPx(0.5, 0.38).x, toPx(0.5, 0.38).y, t, 42, "#FB7185");
      } else {
        hlp.drawShockRings(ctx, hornL.x, hornL.y, t, 18, "#FB7185");
        hlp.drawFlowTrack(ctx, [hornL, mid, hornR, apex], t, "#2DD4BF", { speed: 0.75, pulseCount: 3, showTip: true });
      }
      if (st.labelsVisible !== false) {
        const pt = toPx(0.5, 0.08);
        hlp.drawCanvasPill(ctx, pt.x, pt.y, st.paramVal <= 40 ? "فرضية قديمة: اختناق كلي" : "حديثة: امتصاص وتصريف موضعي ✓", st.paramVal <= 40 ? "#FB7185" : "#2DD4BF");
      }
    }
  },

  // ================= PAGE 6 =================
  "p6-t1": {
    topicId: "p6-t1",
    simId: "p6-clinical-matrix-sim",
    imageUrl: IMG_P6_T1,
    supportsXray: false,
    imageAlt: "Side-by-side upright molars illustrating cold ice pellet and EPT on reversible pulpitis versus deep inflamed irreversible pulpitis",
    hudTitleAr: "مصفوفة المقارنة: راجع مقابل غير راجع مبكر ومتأخر",
    hudBadgeEn: "Reversible · Early Irreversible · Late",
    interactiveParam: {
      labelAr: "المحفز الحراري (من برودة مثلجة إلى حرارة ساخنة):",
      minLabel: "بارد جداً Cold",
      maxLabel: "حار جداً Heat",
      defaultVal: 18,
      formatReadout: (v) =>
        v <= 35
          ? { text: "برد: ألم قصير بالراجع / يريح المتأخر ❄️", tone: "info" }
          : v <= 65
            ? { text: "وسط: ألم تلقائي بالغير راجع", tone: "info" }
            : { text: "حار: يفجر ألماً شديداً بالمتأخر 🔥", tone: "warn" }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.15, y: 0.39 },
      p1: { x: 0.69, y: 0.2 },
      handleLabel: "اسحب المحفز الحراري ⇄"
    },
    targets: [
      {
        id: "t1",
        labelAr: "الاستجابة للبرودة (راجع)",
        titleEn: "Reversible Cold Response",
        descIq: "ألم حاد قصير لثوانٍ مع البرد يختفي مباشرة بمجرد إزالة قطعة الثلج.",
        syncKeywords: ["reversible", "sharp"],
        posPct: { x: 15, y: 39 },
        color: "#38BDF8"
      },
      {
        id: "t2",
        labelAr: "فحص الكهرباء EPT",
        titleEn: "Electric Pulp Tester (EPT)",
        descIq: "الـ EPT يكون موجباً بالراجع والمبكر وغالباً طبيعي أو أسرع ولهذا لا يفرق بينهما وحده.",
        syncKeywords: ["ept", "percussion"],
        posPct: { x: 24, y: 30 },
        color: "#FBBF24"
      },
      {
        id: "t3",
        labelAr: "الغير راجع المبكر (تلقائي مستمر)",
        titleEn: "Early Irreversible Pulpitis",
        descIq: "ألم نابض تلقائي يدوم لدقائق أو ساعات بعد زوال البارد والقرع غالباً سلبي.",
        syncKeywords: ["early", "spontaneous"],
        posPct: { x: 70, y: 47 },
        color: "#FB7185"
      },
      {
        id: "t4",
        labelAr: "الغير راجع المتأخر (يرتاح بالبرد)",
        titleEn: "Late Irreversible Pulpitis",
        descIq: "يتضاعف الألم بالحرارة الحارة بينما البرد يقبض الغاز والأوعية ويريح المريض.",
        syncKeywords: ["late", "relieved"],
        posPct: { x: 73, y: 76 },
        color: "#2DD4BF"
      }
    ],
    scenarios: [
      {
        id: "sc-cold",
        labelAr: "1. فحص البرودة والراجع مقابل المبكر",
        badgeEn: "Cold & EPT · Reversible vs Early",
        duration: 8,
        focus: { cx: 0.32, cy: 0.42, scale: 1.24 },
        highlightTargetId: "t1",
        defaultParam: 18,
        seeIq: "كرة الثلج ومسبار الكهرباء يختبران التاج الأيسر بوجود التهاب خفيف غير ممتد للذروة.",
        whyIq: "مدة بقاء الألم بعد رفع الثلج هي الفارق الأول: ثوانٍ بالراجع مقابل دقائق بالغير راجع.",
        tipIq: "القرع والحركة سلبيان بالراجع والمبكر معاً والاختلاف الحقيقي في عفوية الألم واستمراريته.",
        tipEn: "Reversible = brief provoked cold pain; Early irreversible = lingering & spontaneous; both have negative percussion.",
        drawCue: "cold-test"
      },
      {
        id: "sc-heat",
        labelAr: "2. التفاعل المعكوس بالمتأخر (يرتاح بالبرد)",
        badgeEn: "Late Stage · Heat Aggravates / Cold Relieves",
        duration: 8,
        focus: { cx: 0.7, cy: 0.5, scale: 1.24 },
        highlightTargetId: "t4",
        defaultParam: 85,
        seeIq: "التهاب قرمزي عميق يمتد للأسفل حيث يشتعل الألم عند ملامسة الطعام أو الشاي الحار.",
        whyIq: "الحرارة تمدد الغازات والسوائل فتضاعف الضغط بينما البرودة تقلصها وتهدئ الألم مؤقتاً.",
        tipIq: "سؤال امتحان مشهور: أي مرحلة يزداد ألمها بالحار وتهدأ بالماء البارد؟ Late irreversible pulpitis.",
        tipEn: "Late irreversible pulpitis: pain worsens markedly with heat and may be relieved by cold water.",
        drawCue: "heat-wave"
      }
    ],
    drawOverlay(ctx, _w, _h, t, st, toPx, hlp) {
      if (st.paramVal <= 40) {
        const ice = toPx(0.15, 0.39);
        const toothL = toPx(0.32, 0.32);
        hlp.drawFlowTrack(ctx, [ice, toothL], t, "#38BDF8", { speed: 0.9, pulseCount: 2, showTip: true });
      } else {
        const rightPulp = toPx(0.7, 0.47);
        hlp.drawShockRings(ctx, rightPulp.x, rightPulp.y, t, 28, "#FB7185");
      }
      if (st.labelsVisible !== false) {
        const pt = st.paramVal <= 40 ? toPx(0.28, 0.14) : toPx(0.7, 0.14);
        hlp.drawCanvasPill(ctx, pt.x, pt.y, st.paramVal <= 40 ? "استجابة برد سريعة ❄️" : "التهاب متأخر يشتعل بالحار 🔥", st.paramVal <= 40 ? "#38BDF8" : "#FB7185");
      }
    }
  },

  // ================= PAGE 7 =================
  "p7-t1": {
    topicId: "p7-t1",
    simId: "p7-histo-sim",
    imageUrl: IMG_P7_T1,
    supportsXray: false,
    imageAlt: "Pure H&E histopathology micrograph of irreversible pulpitis showing dilated congested venules, focal necrotic zones with PMN neutrophils, chronic lymphocytes, and fibrosis",
    hudTitleAr: "المشهد المجهري لالتهاب اللب غير الراجع",
    hudBadgeEn: "Venule Congestion · PMNs · Fibrosis",
    interactiveParam: {
      labelAr: "التركيز المجهري من المركز المنخور إلى المحيط المزمن:",
      minLabel: "المركز (قيح حاد)",
      maxLabel: "المحيط (تليف مزمن)",
      defaultVal: 45,
      formatReadout: (v) =>
        v <= 38
          ? { text: "مركز الآفة: عدلات وقيح ونخر ⚠️", tone: "warn" }
          : v <= 70
            ? { text: "احتقان وريدي ممتلئ بالكريات الحمراء", tone: "info" }
            : { text: "المحيط: لمفاويات وتليف مزمن ✓", tone: "ok" }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.57, y: 0.13 },
      p1: { x: 0.68, y: 0.84 },
      handleLabel: "اسحب الطبقات المجهرية ⇅"
    },
    targets: [
      {
        id: "t1",
        labelAr: "احتقان الأوردة (Venule Congestion)",
        titleEn: "Dilated Congested Venule",
        descIq: "أوعية متوسعة ومحتقنة ومكتظة بكريات الدم الحمراء تظهر بوضوح بأعلى الشريحة المجهرية.",
        syncKeywords: ["venule", "congestion"],
        posPct: { x: 57, y: 13 },
        color: "#FB7185"
      },
      {
        id: "t2",
        labelAr: "بؤرة نخر مع عدلات (PMNs)",
        titleEn: "Focal Necrosis & Neutrophils",
        descIq: "مناطق تموت موضعية متميعة تهاجمها خلايا العدلات الحادة PMNs لبلعمة البكتيريا.",
        syncKeywords: ["necrosis", "pmns"],
        posPct: { x: 44, y: 71 },
        color: "#FBBF24"
      },
      {
        id: "t3",
        labelAr: "الارتشاح المزمن (لمفاويات)",
        titleEn: "Chronic Lymphocytes & Plasma Cells",
        descIq: "حزام من الخلايا وحيدة النواة (لمفاويات وبلازما) يحيط بمنطقة الخراج الحاد.",
        syncKeywords: ["lymphocytes", "chronic"],
        posPct: { x: 37, y: 40 },
        color: "#38BDF8"
      },
      {
        id: "t4",
        labelAr: "التليف المحيطي (Fibrosis)",
        titleEn: "Peripheral Fibrosis Wall",
        descIq: "ألياف كولاجينية كثيفة وأرومات ليفية تحاول عزل البؤرة التالفة عن باقي اللب.",
        syncKeywords: ["fibrosis", "microscopic"],
        posPct: { x: 68, y: 84 },
        color: "#2DD4BF"
      }
    ],
    scenarios: [
      {
        id: "sc-core",
        labelAr: "1. الاحتقان الدموي وبؤرة النخر الحادة",
        badgeEn: "Center · Congestion & PMN Necrosis",
        duration: 8,
        focus: { cx: 0.5, cy: 0.45, scale: 1.25 },
        highlightTargetId: "t1",
        defaultParam: 32,
        seeIq: "الشريحة تظهر الوريد المحتقن بالأحمر وبؤرتين من التموت القيحي المحشود بالعدلات.",
        whyIq: "موت النسيج يبدأ بؤرياً بالمركز بينما يحاول الجسم محاصرة البكتيريا بالعدلات والإنزيمات.",
        tipIq: "تحت المجهر للالتهاب غير الراجع: احتقان وريدي وبؤر نخر مليانة عدلات PMNs.",
        tipEn: "Histology shows prominent venule congestion and focal necrosis packed with acute neutrophils (PMNs).",
        drawCue: "histo-core"
      },
      {
        id: "sc-rim",
        labelAr: "2. الحزام المزمن والتليف المحيطي",
        badgeEn: "Periphery · Lymphocytes & Fibrosis",
        duration: 8,
        focus: { cx: 0.52, cy: 0.6, scale: 1.25 },
        highlightTargetId: "t4",
        defaultParam: 82,
        seeIq: "الأطراف البعيدة عن المركز تضم لمفاويات زرقاء وحزماً ليفية وردية تعزل البؤرة.",
        whyIq: "هذا الخليط بين بؤرة حادة بالمركز ومحيط مزمن متليف يفسر استمرار الحالة لفترة.",
        tipIq: "حزامان متجاوران بالالتهاب غير الراجع: مركز حاد (عدلات ونخر) ومحيط مزمن (لمفاويات وتليف).",
        tipEn: "Peripheral zones exhibit chronic infiltrate (lymphocytes, plasma cells) and surrounding fibrosis.",
        drawCue: "histo-rim"
      }
    ],
    drawOverlay(ctx, _w, _h, t, st, toPx, hlp) {
      if (st.paramVal <= 50) {
        const ven = toPx(0.57, 0.13);
        const nec = toPx(0.44, 0.71);
        hlp.drawShockRings(ctx, ven.x, ven.y, t, 22, "#FB7185");
        hlp.drawShockRings(ctx, nec.x, nec.y, t, 20, "#FBBF24");
      } else {
        const chr = toPx(0.37, 0.4);
        const fib = toPx(0.68, 0.84);
        hlp.drawOrbitPath(ctx, (chr.x + fib.x) * 0.5, (chr.y + fib.y) * 0.5, 50, 62, t, { color: "#2DD4BF", showCursor: true });
      }
      if (st.labelsVisible !== false) {
        const pt = toPx(0.5, 0.08);
        hlp.drawCanvasPill(ctx, pt.x, pt.y, st.paramVal <= 50 ? "مركز حاد: احتقان + PMNs" : "محيط مزمن: لمفاويات + تليف", st.paramVal <= 50 ? "#FB7185" : "#2DD4BF");
      }
    }
  },

  "p7-t2": {
    topicId: "p7-t2",
    simId: "p7-polyp-sim",
    imageUrl: IMG_P7_T2,
    supportsXray: false,
    imageAlt: "Intraoral clinical view of a bright reddish-pink hyperplastic pulp polyp protruding from a wide carious cavity in a young patient's molar",
    hudTitleAr: "سليلة اللب المتضخمة المزمنة (Pulp Polyp)",
    hudBadgeEn: "Young Tooth · Open Cavity · Granulation",
    interactiveParam: {
      labelAr: "عمر المريض وحجم الانكشاف التسوسي:",
      minLabel: "فتحة ضيقة (نخر)",
      maxLabel: "شاب + فتحة واسعة (بولب)",
      defaultVal: 84,
      formatReadout: (v) =>
        v >= 60
          ? { text: `شروط مثالية لنمو البولب (${Math.round(v)}%) ✓`, tone: "ok" }
          : { text: `شروط ناقصة: يميل للنخر (${Math.round(v)}%)`, tone: "info" }
    },
    dragGizmo: {
      kind: "radial",
      center: { x: 0.51, y: 0.47 },
      minR: 0.04,
      maxR: 0.14,
      angleRad: -0.5,
      handleLabel: "اسحب تضخم البولب ⇄"
    },
    targets: [
      {
        id: "t1",
        labelAr: "كتلة لحمية اللب (Pulp Polyp)",
        titleEn: "Hyperplastic Pulp Polyp",
        descIq: "كتلة وردية أو حمراء رخوة تبرز من حفرة التسوس وتنمو خارجاً لوجود مساحة مفتوحة.",
        syncKeywords: ["pulp polyp", "hyperplastic"],
        posPct: { x: 51, y: 47 },
        color: "#FB7185"
      },
      {
        id: "t2",
        labelAr: "انكشاف تسوسي واسع ومفتوح",
        titleEn: "Large Open Carious Exposure",
        descIq: "الشرط الموضعي: حفرة تسوس كبيرة مفتوحة تمنع انحصار الضغط وتسمح بتبارز النسيج.",
        syncKeywords: ["open", "young"],
        posPct: { x: 41, y: 61 },
        color: "#FBBF24"
      },
      {
        id: "t3",
        labelAr: "تمييز المنشأ بالمرآة والمسبار",
        titleEn: "Pedicle Differentiation Test",
        descIq: "نرفع اللحمية بلطف لنتأكد أن عنقها يخرج من غرفة اللب وليس من اللثة المجاورة.",
        syncKeywords: ["gingival", "epithelium"],
        posPct: { x: 69, y: 54 },
        color: "#38BDF8"
      },
      {
        id: "t4",
        labelAr: "الغطاء الظهاري المطبق",
        titleEn: "Epithelialized Surface",
        descIq: "نسيج حبيبي غني بالشعيرات تغطيه طبقة ظهارة حرشفية منقولة من خلايا الفم.",
        syncKeywords: ["granulation", "blood supply"],
        posPct: { x: 54, y: 72 },
        color: "#2DD4BF"
      }
    ],
    scenarios: [
      {
        id: "sc-polyp",
        labelAr: "1. شروط تكوّن لحمية اللب عند الصغار",
        badgeEn: "Preconditions · Young & Wide Exposure",
        duration: 8,
        focus: { cx: 0.5, cy: 0.5, scale: 1.25 },
        highlightTargetId: "t1",
        defaultParam: 85,
        seeIq: "اللحمية الوردية الحمراء تملا كامل الحفرة الواسعة في ضرس شاب ذي تروية دموية غنية.",
        whyIq: "الشاب يملك ذروة مفتوحة وتروية قوية والفتحة الواسعة تمنع الاختناق فينتفخ اللب للخارج.",
        tipIq: "3 شروط أساسية للبولب: مريض شاب + تروية دموية غنية + انكشاف تسوسي واسع.",
        tipEn: "Pulp polyp needs: young patient, rich pulpal blood supply, and a large open carious cavity.",
        drawCue: "polyp-center"
      },
      {
        id: "sc-diff",
        labelAr: "2. التغطية الظهارية والتفريق عن اللثة",
        badgeEn: "Differentiation · Pulp vs Gingival Polyp",
        duration: 8,
        focus: { cx: 0.54, cy: 0.52, scale: 1.22 },
        highlightTargetId: "t3",
        defaultParam: 75,
        seeIq: "نستخدم المرآة والمسبار لتتبع قاعدة اللحمية ومعرفة هل جذرها من الغرفة أم من حافة اللثة.",
        whyIq: "اللحمية الناضجة تتغطى بظهارة حرشفية من الفم فتصير مقاومة للمضغ وغير مؤلمة تقريباً.",
        tipIq: "مجهرياً: نسيج حبيبي مغطى بـ Stratified squamous epithelium وسريرياً نفرقه عن Gingival polyp بتتبع العنق.",
        tipEn: "Covered by stratified squamous epithelium; trace its pedicle gently to distinguish from gingival polyp.",
        drawCue: "probe-check"
      }
    ],
    drawOverlay(ctx, _w, _h, t, st, toPx, hlp) {
      const polyp = toPx(0.51, 0.47);
      hlp.drawFocusAperture(ctx, { x: 0.5, y: 0.49 }, 0.22, 0.36);
      hlp.drawShockRings(ctx, polyp.x, polyp.y, t, 14 + st.paramVal * 0.22, "#FB7185");
      if (st.scenario.drawCue === "probe-check") {
        hlp.drawFixedGuide(ctx, toPx(0.69, 0.54), polyp, st.labelsVisible !== false ? "فحص منشأ العنق" : "", "#38BDF8", true);
      }
      if (st.labelsVisible !== false) {
        const pt = toPx(0.5, 0.1);
        hlp.drawCanvasPill(ctx, pt.x, pt.y, "Pulp Polyp (لحمية اللب)", "#FB7185");
      }
    }
  },

  // ================= PAGE 8 =================
  "p8-t1": {
    topicId: "p8-t1",
    simId: "p8-acute-chronic-sim",
    imageUrl: IMG_P8_T1,
    supportsXray: false,
    imageAlt: "Upright molar cross-section showing deep occlusal caries opening into a localized creamy yellow pus microabscess pocket surrounded by thick chronic fibrous wall",
    hudTitleAr: "تطور الالتهاب الحاد إلى خراج أو التهاب مزمن",
    hudBadgeEn: "Acute Abscess · Chronic Mononuclear Cells",
    interactiveParam: {
      labelAr: "التحول من المرحلة الحادة (عدلات) إلى المزمنة (لمفاويات):",
      minLabel: "حاد (خراج قيحي)",
      maxLabel: "مزمن (تليف وجدار)",
      defaultVal: 25,
      formatReadout: (v) =>
        v <= 45
          ? { text: `التهاب حاد / خراج لب (${Math.round(v)}%) ⚠️`, tone: "warn" }
          : { text: `التهاب مزمن وتليف (${Math.round(v)}%)`, tone: "info" }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.5, y: 0.42 },
      p1: { x: 0.5, y: 0.68 },
      handleLabel: "اسحب الطور الزمني ⇅"
    },
    targets: [
      {
        id: "t1",
        labelAr: "خراج اللب القيحي (Pulp Abscess)",
        titleEn: "Neutrophils & Pus Microabscess",
        descIq: "الالتهاب الحاد يجذب العدلات التي تذيب النسيج بالإنزيمات فتكون بؤرة قيح صفراء محصورة.",
        syncKeywords: ["acute", "abscess"],
        posPct: { x: 50, y: 42 },
        color: "#FBBF24"
      },
      {
        id: "t2",
        labelAr: "التسوس المفتوح والتصريف",
        titleEn: "Occlusal Drainage Opening",
        descIq: "وجود فتحة تسوس مفتوحة يسمح أحياناً بتصريف الضغط فيتحول الالتهاب لطور مزمن هادئ.",
        syncKeywords: ["neutrophils", "pus"],
        posPct: { x: 50, y: 22 },
        color: "#38BDF8"
      },
      {
        id: "t3",
        labelAr: "الجدار الالتهابي المزمن",
        titleEn: "Chronic Lymphocytic Wall",
        descIq: "تحيط بالخراج خلايا اللمفاويات والبلازما والبلعميات الكبيرة مع تليف محاولاً عزل العدوى.",
        syncKeywords: ["chronic", "lymphocytes"],
        posPct: { x: 44, y: 42 },
        color: "#FB7185"
      },
      {
        id: "t4",
        labelAr: "الألياف المزمنة بالقنوات",
        titleEn: "Chronic Fibrotic Root Strands",
        descIq: "في الالتهاب المزمن الطويل يزداد تكاثر الأرومات الليفية وألياف الكولاجين داخل القنوات.",
        syncKeywords: ["macrophages", "mild"],
        posPct: { x: 56, y: 66 },
        color: "#2DD4BF"
      }
    ],
    scenarios: [
      {
        id: "sc-acute",
        labelAr: "1. الالتهاب الحاد وتشكّل خراج اللب",
        badgeEn: "Acute Phase · Pulp Abscess",
        duration: 8,
        focus: { cx: 0.5, cy: 0.4, scale: 1.28 },
        highlightTargetId: "t1",
        defaultParam: 22,
        seeIq: "البؤرة الصفراء الكريمية بوسط الغرفة تمثل الخراج القيحي الناتج عن تجمع العدلات.",
        whyIq: "العدلات تطلق إنزيمات حالة تذيب الخلايا الميتة والبكتيريا فتصنع الخراج الصغير.",
        tipIq: "الالتهاب الحاد يتدرج من احتقان بسيط إلى تجمع عدلات وتميع موضعي يسمى خراج اللب.",
        tipEn: "Acute pulpitis shows vasodilatation and intense neutrophil chemotaxis leading to a pus-filled pulp abscess.",
        drawCue: "acute-abscess"
      },
      {
        id: "sc-chronic",
        labelAr: "2. الالتهاب المزمن الهادئ سريرياً",
        badgeEn: "Chronic Phase · Silent Progression",
        duration: 8,
        focus: { cx: 0.5, cy: 0.55, scale: 1.22 },
        highlightTargetId: "t3",
        defaultParam: 78,
        seeIq: "الجدار البنفسجي الليفي يطوق البؤرة بينما القنوات بالأسفل تظهر خيوطاً ليفية مزمنة.",
        whyIq: "وجود تصريف مفتوح بالتسوس أو ضعف البكتيريا يجعل الالتهاب مزمناً بلا ألم حاد صارخ.",
        tipIq: "خلايا الالتهاب المزمن: Lymphocytes و Plasma cells و Macrophages وتكون غالباً بألم خفيف أو صامت.",
        tipEn: "Chronic pulpitis: mononuclear infiltrate (lymphocytes, macrophages, plasma cells) with mild or absent pain.",
        drawCue: "chronic-infiltrate"
      }
    ],
    drawOverlay(ctx, _w, _h, t, st, toPx, hlp) {
      const ab = toPx(0.5, 0.42);
      const wall = toPx(0.44, 0.42);
      const root = toPx(0.56, 0.66);
      if (st.paramVal <= 45) {
        hlp.drawShockRings(ctx, ab.x, ab.y, t, 24, "#FBBF24");
      } else {
        hlp.drawFlowTrack(ctx, [ab, wall, root], t, "#2DD4BF", { speed: 0.7, pulseCount: 2, showTip: true });
      }
      if (st.labelsVisible !== false) {
        const pt = toPx(0.5, 0.08);
        hlp.drawCanvasPill(ctx, pt.x, pt.y, st.paramVal <= 45 ? "التهاب حاد + خراج قيحي" : "التهاب مزمن + تليف", st.paramVal <= 45 ? "#FBBF24" : "#2DD4BF");
      }
    }
  },

  "p8-t2": {
    topicId: "p8-t2",
    simId: "p8-necrosis-sim",
    imageUrl: IMG_P8_T2,
    supportsXray: true,
    xrayNoteEn: "Periapical Radiolucency & Necrotic Canal Extension",
    xrayNoteIq: "عند تفعيل الأشعة تلاحظ سواداً واضحاً Radiolucency حول ذروة الجذرين نتيجة امتداد سموم التموت من القنوات الداكنة إلى العظم السنخي وتآكل الصفيحة القاسية.",
    imageAlt: "Upright sectioned necrotic molar showing dark stained coronal dentin, black necrotic pulp chamber and canals, and two periapical bone lesions at root apices",
    hudTitleAr: "تموت اللب (النخر التخثري والتميعي والآفة الذروية)",
    hudBadgeEn: "Coagulative vs Liquefactive · Periapical Lesion",
    interactiveParam: {
      labelAr: "امتداد التموت من التاج إلى الذروة العظمية:",
      minLabel: "بداية تموت تاجي",
      maxLabel: "امتداد ذروي كامل",
      defaultVal: 82,
      formatReadout: (v) =>
        v <= 40
          ? { text: `تموت تاجي جزئي (${Math.round(v)}%)`, tone: "info" }
          : { text: `تموت كامل وآفة ذروية (${Math.round(v)}%) ⚠️`, tone: "warn" }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.51, y: 0.37 },
      p1: { x: 0.42, y: 0.81 },
      handleLabel: "اسحب امتداد التموت ⇅"
    },
    targets: [
      {
        id: "t1",
        labelAr: "تلون التاج المتموت (Discoloration)",
        titleEn: "Necrotic Crown Discoloration",
        descIq: "تحلل كريات الدم الحمراء يحرر الحديد داخل الأنابيب العاجية فيتلون التاج بالرمادي أو الداكن.",
        syncKeywords: ["necrosis", "discoloration"],
        posPct: { x: 47, y: 24 },
        color: "#38BDF8"
      },
      {
        id: "t2",
        labelAr: "غرفة اللب المتموتة الداكنة",
        titleEn: "Necrotic Darkened Pulp Chamber",
        descIq: "نسيج ميت متحلل كلياً إما بالتخثر الإقفاري Coagulative أو التميع القيحي Liquefactive.",
        syncKeywords: ["liquefactive", "ischemia"],
        posPct: { x: 51, y: 37 },
        color: "#FB7185"
      },
      {
        id: "t3",
        labelAr: "امتداد التموت بالقنوات",
        titleEn: "Necrotic Root Canals",
        descIq: "يمتد التموت بطول القنوات فيفقد السن أي استجابة إيجابية لفحوصات الكهرباء والبرودة.",
        syncKeywords: ["percussion", "negative"],
        posPct: { x: 45, y: 58 },
        color: "#2DD4BF"
      },
      {
        id: "t4",
        labelAr: "الآفة الذروية حول الجذر",
        titleEn: "Periapical Bone Lesion",
        descIq: "وصول البكتيريا ونواتج التموت عبر الذروة يذيب العظم ويظهر كشفيفة داكنة بالأشعة.",
        syncKeywords: ["periapical", "coagulative"],
        posPct: { x: 42, y: 81 },
        color: "#FBBF24"
      }
    ],
    scenarios: [
      {
        id: "sc-types",
        labelAr: "1. النخر التخثري والتميعي وتلون التاج",
        badgeEn: "Coagulative vs Liquefactive",
        duration: 8,
        focus: { cx: 0.5, cy: 0.48, scale: 1.08 },
        highlightTargetId: "t2",
        defaultParam: 75,
        seeIq: "غرفة اللب والقنوات السوداء المتموتة مع تصبغ العاج المحيط باللون البني الرمادي.",
        whyIq: "التموت التخثري ينتج عن انقطاع الدم بالضربات بينما التميعي ينتج عن أنزيمات البكتيريا والقيح.",
        tipIq: "نوعا تموت اللب: Coagulative (نقص تروية/ضربة) و Liquefactive (بكتيريا وقيح) مع تغير لون السن وسلبية الـ EPT.",
        tipEn: "Pulp necrosis types: Coagulative (ischemia) & Liquefactive (infection/pus); tooth discolors & fails EPT.",
        drawCue: "necrosis-flow"
      },
      {
        id: "sc-xray-lesion",
        labelAr: "2. الآفة الذروية على الأشعة (X-Ray)",
        badgeEn: "Radiograph · Apical Extension",
        duration: 8,
        focus: { cx: 0.5, cy: 0.72, scale: 1.28 },
        highlightTargetId: "t4",
        defaultParam: 90,
        xraySuggested: true,
        seeIq: "بنمط الأشعة تظهر البؤرتان حول ذروتي الجذرين بلون داكن واضح نتيجة تآكل العظم السنخي.",
        whyIq: "السن الميت غالباً ما يختفي وجعه التلقائي لكن التهاب الذروة يكشفه فحص القرع وصورة الأشعة.",
        tipIq: "عند فحص التموت بالأشعة: ابحث عن Radiolucency حول الذروة مع فحص قرع إيجابي وEPT سلبي.",
        tipEn: "Apical extension of necrosis produces a periapical radiolucency on X-ray and tenderness to percussion.",
        drawCue: "apical-radiolucency"
      }
    ],
    drawOverlay(ctx, _w, _h, t, st, toPx, hlp) {
      const ch = toPx(0.51, 0.37);
      const aL = toPx(0.42, 0.81);
      const aR = toPx(0.57, 0.84);
      hlp.drawFlowTrack(ctx, [ch, toPx(0.45, 0.58), aL], t, "#FB7185", { speed: 0.6 + st.paramVal / 150, pulseCount: 2, showTip: true });
      if (st.paramVal > 50) {
        hlp.drawShockRings(ctx, aL.x, aL.y, t, 24, "#FBBF24");
        hlp.drawShockRings(ctx, aR.x, aR.y, t, 24, "#FBBF24");
      }
      if (st.labelsVisible !== false) {
        const pt = toPx(0.5, 0.08);
        hlp.drawCanvasPill(ctx, pt.x, pt.y, st.xrayMode ? "شفيفة ذروية بالأشعة ⚠️" : "EPT سلبي + تموت كامل", "#FBBF24");
      }
    }
  },

  // ================= PAGE 9 =================
  "p9-t1": {
    topicId: "p9-t1",
    simId: "p9-protocol-sim",
    imageUrl: IMG_P9_T1,
    supportsXray: true,
    xrayNoteEn: "Step 6 Radiographs Reveal Caries Depth & Apical Status",
    xrayNoteIq: "الخطوة السادسة في البروتوكول هي الأشعة السينية وتوضح عمق التسوس وقربه من قرون اللب ووجود أي آفة ذروية أو تكلسات داخل القنوات.",
    imageAlt: "Diagnostic clinical setup showing mirror percussion on crown, cervical EPT probe, and deep apical assessment for the 7-step pulpalgia protocol",
    hudTitleAr: "البروتوكول التشخيصي لآلام اللب (7 خطوات سريرية)",
    hudBadgeEn: "History → Percussion/EPT → X-Ray → Test Cavity",
    interactiveParam: {
      labelAr: "تسلسل خطوات البروتوكول من 1 إلى 7:",
      minLabel: "1. التاريخ والفحص",
      maxLabel: "7. حفرة الاختبار",
      defaultVal: 55,
      formatReadout: (v) => {
        const step = Math.max(1, Math.min(7, Math.round(1 + (v / 100) * 6)));
        const names = [
          "1. التاريخ المرضي",
          "2. الفحص البصري",
          "3. القرع والجس والحركة",
          "4. الفحص الحراري",
          "5. الكهربائي EPT",
          "6. الأشعة السينية",
          "7. حفرة الاختبار"
        ];
        return { text: names[step - 1], tone: step === 7 ? "warn" : step >= 5 ? "info" : "ok" };
      }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.38, y: 0.28 },
      p1: { x: 0.6, y: 0.85 },
      handleLabel: "اسحب خطوات الفحص ⇅"
    },
    targets: [
      {
        id: "t1",
        labelAr: "القرع السريري بالمرآة (خطوة 3)",
        titleEn: "Step 3 · Percussion & Mobility",
        descIq: "الطرق اللطيف بمقبض المرآة على التاج يكشف التهاب رباط اللثة حول الذروة.",
        syncKeywords: ["percussion", "palpation"],
        posPct: { x: 38, y: 28 },
        color: "#2DD4BF"
      },
      {
        id: "t2",
        labelAr: "فحص الكهرباء والحرارة (خطوة 4–5)",
        titleEn: "Steps 4 & 5 · Thermal & EPT",
        descIq: "نضع المسبار الكهربائي على المينا السليمة مع عزل اللعاب لتقييم استجابة الأعصاب.",
        syncKeywords: ["thermal", "electric"],
        posPct: { x: 60, y: 39 },
        color: "#38BDF8"
      },
      {
        id: "t3",
        labelAr: "الفحص الشعاعي (خطوة 6)",
        titleEn: "Step 6 · Diagnostic Radiograph",
        descIq: "تؤكد الأشعة عمق النخر وحالة الصفيحة القاسية ووجود شفيفة ذروية.",
        syncKeywords: ["radiograph", "history"],
        posPct: { x: 42, y: 86 },
        color: "#FBBF24"
      },
      {
        id: "t4",
        labelAr: "الملاذ الأخير: Test Cavity (خطوة 7)",
        titleEn: "Step 7 · Test Cavity",
        descIq: "حفر حذر بدون بنج إذا فشلت كل الفحوص السابقة لحسم هل السن حي أم ميت.",
        syncKeywords: ["test cavity", "protocol"],
        posPct: { x: 52, y: 38 },
        color: "#FB7185"
      }
    ],
    scenarios: [
      {
        id: "sc-steps",
        labelAr: "1. فحص القرع والحرارة والكهرباء (3–5)",
        badgeEn: "Steps 1–5 · Clinical & Vitality",
        duration: 8,
        focus: { cx: 0.5, cy: 0.42, scale: 1.24 },
        highlightTargetId: "t2",
        defaultParam: 60,
        seeIq: "المرآة تقرع التاج من اليسار ومسبار الـ EPT يلامس العنق السليم لتقييم حيوية اللب.",
        whyIq: "ما نعتمد على اختبار واحد أبداً لأن كل اختبار يكمل الثاني ويمنع الأخطاء الكاذبة.",
        tipIq: "رتب الخطوات: التاريخ ثم البصر ثم القرع/الجس/الحركة ثم الحراري ثم الـ EPT ثم الأشعة وأخيراً Test cavity.",
        tipEn: "7 Steps: History, Visual exam, Percussion/Palpation/Mobility, Thermal, EPT, Radiograph & Test cavity.",
        drawCue: "diag-steps"
      },
      {
        id: "sc-last",
        labelAr: "2. الأشعة (6) وحفرة الاختبار (7)",
        badgeEn: "Steps 6 & 7 · X-Ray & Test Cavity",
        duration: 8,
        focus: { cx: 0.5, cy: 0.65, scale: 1.22 },
        highlightTargetId: "t3",
        defaultParam: 88,
        xraySuggested: true,
        seeIq: "الأشعة تكشف العمق والذروة بينما تبقى حفرة الاختبار بدون بنج هي الحكم النهائي عند الغموض.",
        whyIq: "أحياناً التاج المغطى بتلبيسة كاملة يمنع فحص الكهرباء والثلج فنحتاج الأشعة أو الحفرة التجريبية.",
        tipIq: "سؤال امتحان متكرر: متى نلجأ لـ Test cavity؟ كآخر خطوة بدون تخدير عندما تفشل كل الاختبارات الأخرى.",
        tipEn: "Test cavity without anesthesia is the final decisive step when all other vitality tests remain inconclusive.",
        drawCue: "xray-step"
      }
    ],
    drawOverlay(ctx, _w, _h, t, st, toPx, hlp) {
      const step = Math.max(1, Math.min(7, Math.round(1 + (st.paramVal / 100) * 6)));
      const focusPt =
        step <= 3 ? toPx(0.38, 0.28) : step <= 5 ? toPx(0.6, 0.39) : step === 6 ? toPx(0.42, 0.86) : toPx(0.52, 0.38);
      hlp.drawShockRings(ctx, focusPt.x, focusPt.y, t, 24, step === 7 ? "#FB7185" : "#38BDF8");
      if (st.labelsVisible !== false) {
        hlp.drawCanvasPill(ctx, focusPt.x, Math.max(38, focusPt.y - 26), `الخطوة ${step} من 7`, "#2DD4BF");
      }
    }
  },

  "p9-t2": {
    topicId: "p9-t2",
    simId: "p9-referral-sim",
    imageUrl: IMG_P9_T2,
    supportsXray: false,
    imageAlt: "Sagittal anatomical cutaway of upper and lower posterior jaws showing maxillary sinus above upper molar roots and glowing vertical neural referral pathway to opposing lower molar on same side",
    hudTitleAr: "أخطار التشخيص الخاطئ وقواعد الألم المحوّل",
    hudBadgeEn: "Never Crosses Midline · Sinus Mimic",
    interactiveParam: {
      labelAr: "اتجاه انتقال الألم المحوّل (عمودياً بنفس الجهة):",
      minLabel: "سن مصدر علوي",
      maxLabel: "ألم محوّل سفلي (نفس الجهة)",
      defaultVal: 74,
      formatReadout: (v) =>
        v <= 40
          ? { text: "بؤرة الألم الأصلية بالرحى العلوية", tone: "ok" }
          : { text: "ألم محوّل عمودياً بنفس الجهة ⚠️", tone: "warn" }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.49, y: 0.44 },
      p1: { x: 0.51, y: 0.7 },
      handleLabel: "اسحب مسار الألم المحوّل ⇅"
    },
    targets: [
      {
        id: "t1",
        labelAr: "السن المسبب العلوي المصاب",
        titleEn: "True Culprit Upper Molar",
        descIq: "تسوس عميق في الرحى العلوية يثير العصب لكن المريض قد يشعر بالوجع في الأسنان السفلية.",
        syncKeywords: ["referred", "midline"],
        posPct: { x: 49, y: 44 },
        color: "#FB7185"
      },
      {
        id: "t2",
        labelAr: "الرحى السفلية المستقبِلة للألم",
        titleEn: "Ipsilateral Referred Lower Molar",
        descIq: "الألم اللبي ينتقل عمودياً لنفس الجهة أو للأذن دون أن يعبر خط المنتصف Midline إطلاقاً.",
        syncKeywords: ["ipsilateral", "vertical"],
        posPct: { x: 51, y: 70 },
        color: "#38BDF8"
      },
      {
        id: "t3",
        labelAr: "التهاب الجيب الفكي العلوي",
        titleEn: "Maxillary Sinusitis Mimic",
        descIq: "تجويف الجيب الفكي ملاصق لجذور الأرحاء العلوية فالتهابه يقلد وجع الأسنان ويزيد بالانحناء.",
        syncKeywords: ["sinusitis", "misdiagnosis"],
        posPct: { x: 48, y: 12 },
        color: "#2DD4BF"
      },
      {
        id: "t4",
        labelAr: "المسار العصبي لنفس الجانب",
        titleEn: "Ipsilateral Trigeminal Branch",
        descIq: "ترابط الأفرع الحسية للعصب الخامس بنفس النصف من الوجه يفسر تحويل الألم دون عبور الوسط.",
        syncKeywords: ["cross", "differential"],
        posPct: { x: 52, y: 62 },
        color: "#FBBF24"
      }
    ],
    scenarios: [
      {
        id: "sc-midline",
        labelAr: "1. الانتقال العمودي وقاعدة خط المنتصف",
        badgeEn: "Referral Rule · Never Crosses Midline",
        duration: 8,
        focus: { cx: 0.52, cy: 0.58, scale: 1.15 },
        highlightTargetId: "t2",
        defaultParam: 80,
        seeIq: "المسار العصبي الذهبي ينزل عمودياً من الرحى العلوية المتسوسة نحو الرحى السفلية السليمة بنفس الجانب.",
        whyIq: "لو المريض يأشر لسن سليم لا تحفره أبداً قبل ما تفحص السن المقابل عمودياً بنفس الجهة.",
        tipIq: "أهم قاعدة امتحان بالألم المحول: ينتقل بين الفكين بنفس الجهة ولا يعبر خط المنتصف Midline أبداً.",
        tipEn: "Referred pulp pain may jump between upper and lower jaws on the same side but NEVER crosses the midline.",
        drawCue: "referral-arc"
      },
      {
        id: "sc-mimic",
        labelAr: "2. التشخيص التفريقي (الجيب الفكي والألم اللثوي)",
        badgeEn: "Differential · Sinusitis & Neuralgia",
        duration: 8,
        focus: { cx: 0.48, cy: 0.3, scale: 1.25 },
        highlightTargetId: "t3",
        defaultParam: 55,
        seeIq: "الجيب الفكي العلوي الوردي يستقر فوق جذور الضرس العلوي مباشرة بفاصل عظمي رقيق.",
        whyIq: "المعالجة دون تحديد السبب الدقيق تسبب أخطاء طبية كحفر أو قلع سن سليم تماماً.",
        tipIq: "التشخيص التفريقي مهم لتفادي علاج سن سليم عند وجود التهاب جيب فكي أو خراج لثوي أو ألم عصبي.",
        tipEn: "Rule out maxillary sinusitis, periodontal abscess, TMJ pain & trigeminal neuralgia before drilling.",
        drawCue: "sinus-alert"
      }
    ],
    drawOverlay(ctx, _w, _h, t, st, toPx, hlp) {
      const upper = toPx(0.49, 0.44);
      const lower = toPx(0.51, 0.7);
      const sinus = toPx(0.48, 0.14);
      if (st.scenario.drawCue === "sinus-alert") {
        hlp.drawShockRings(ctx, sinus.x, sinus.y, t, 28, "#2DD4BF");
      } else if (st.paramVal > 35) {
        hlp.drawFlowTrack(ctx, [upper, toPx(0.52, 0.57), lower], t, "#FBBF24", { speed: 0.9, pulseCount: 3, showTip: true });
      }
      if (st.labelsVisible !== false) {
        const pt = st.scenario.drawCue === "sinus-alert" ? toPx(0.48, 0.25) : toPx(0.7, 0.56);
        hlp.drawCanvasPill(ctx, pt.x, pt.y, st.scenario.drawCue === "sinus-alert" ? "جيب فكي فوق الجذور" : "ألم محوّل عمودياً (نفس الجهة)", "#FBBF24");
      }
    }
  },

  // ================= PAGE 10 =================
  "p10-t1": {
    topicId: "p10-t1",
    simId: "p10-stones-sim",
    imageUrl: IMG_P10_T1,
    supportsXray: true,
    xrayNoteEn: "Radiopaque Pulp Stones & Linear Calcifications",
    xrayNoteIq: "عند تشغيل نمط الأشعة السينية تظهر حصوة اللب داخل الغرفة التاجية كبقعة بيضاء ظليلة واضحة Radiopaque وقد تخفي مداخل القنوات الجذرية.",
    imageAlt: "Occlusal endodontic access cavity under blue rubber dam revealing a large pearly yellow pulp stone blocking root canal orifices",
    hudTitleAr: "تكلسات وحصوات اللب (Denticles) ومشاكل علاج الجذور",
    hudBadgeEn: "True/False · Free/Attached/Embedded",
    interactiveParam: {
      labelAr: "حجم حصوة اللب وإعاقتها لمدخل القناة:",
      minLabel: "صغيرة حرة",
      maxLabel: "كبيرة تسد القناة",
      defaultVal: 74,
      formatReadout: (v) =>
        v <= 38
          ? { text: `حصوة حرة صغيرة (${Math.round(v)}%)`, tone: "info" }
          : { text: `انسداد المدخل وخطر ثقب الجذر (${Math.round(v)}%) ⚠️`, tone: "warn" }
    },
    dragGizmo: {
      kind: "radial",
      center: { x: 0.48, y: 0.53 },
      minR: 0.03,
      maxR: 0.12,
      angleRad: -0.45,
      handleLabel: "اسحب حجم الحصوة ⇄"
    },
    targets: [
      {
        id: "t1",
        labelAr: "حصوة اللب التاجية (Pulp Stone)",
        titleEn: "Coronal Pulp Stone (Denticle)",
        descIq: "كتلة كلسية صفراء لؤلؤية داخل غرفة اللب تصعب رؤية القنوات وتصد المبارد.",
        syncKeywords: ["pulp stones", "denticles"],
        posPct: { x: 48, y: 53 },
        color: "#FBBF24"
      },
      {
        id: "t2",
        labelAr: "مدخل القناة المسدود (Orifice)",
        titleEn: "Blocked Canal Orifice",
        descIq: "وجود الحصوة فوق أرضية الغرفة يغلق مدخل القناة ويرفع خطر انحراف الحفر وثقب السن.",
        syncKeywords: ["orifices", "perforation"],
        posPct: { x: 55, y: 48 },
        color: "#FB7185"
      },
      {
        id: "t3",
        labelAr: "تصنيف الالتصاق (حرة/ملتصقة/مطمورة)",
        titleEn: "Free, Attached & Embedded",
        descIq: "تقسم حسب علاقتها بالعاج المحيط وحسب وجود أنابيب عاجية إلى حقيقية وكاذبة.",
        syncKeywords: ["true", "false"],
        posPct: { x: 39, y: 48 },
        color: "#38BDF8"
      },
      {
        id: "t4",
        labelAr: "عزل الحاجز المطاطي أثناء الوصول",
        titleEn: "Endodontic Access Field",
        descIq: "استكشاف الغرفة تحت العزل والمكبر ضروري لإزالة الحصوة بأمان دون ثقب الأرضية.",
        syncKeywords: ["diffuse", "dystrophic"],
        posPct: { x: 50, y: 16 },
        color: "#2DD4BF"
      }
    ],
    scenarios: [
      {
        id: "sc-stone",
        labelAr: "1. حصوة اللب السريرية وانسداد القنوات",
        badgeEn: "Clinical · Blocked Orifices",
        duration: 8,
        focus: { cx: 0.5, cy: 0.5, scale: 1.2 },
        highlightTargetId: "t1",
        defaultParam: 76,
        seeIq: "الحصوة اللؤلؤية تبرز وسط غرفة اللب المفتوحة تحت الحاجز المطاطي وتغطي مداخل القنوات.",
        whyIq: "الحصوات غالباً لا تسبب ألماً بحد ذاتها لكنها تعقد فتح القناة وقد تقود لثقب الجذر أثناء إزالتها.",
        tipIq: "بالامتحان: الحصوات تصنف لحقيقية وكاذبة وحرة/ملتصقة/مطمورة وخطرها الرئيسي إعاقة علاج الجذور.",
        tipEn: "Pulp stones are True/False and Free/Attached/Embedded; clinically they block orifices & risk perforation.",
        drawCue: "stone-focus"
      },
      {
        id: "sc-xray-stones",
        labelAr: "2. مظهر الحصوات بالأشعة وخطر الثقب",
        badgeEn: "Radiograph · Radiopaque Calcifications",
        duration: 8,
        focus: { cx: 0.5, cy: 0.5, scale: 1.15 },
        highlightTargetId: "t2",
        defaultParam: 85,
        xraySuggested: true,
        seeIq: "في وضع الأشعة السينية تلمع الحصوة الكلسية داخل الغرفة بلون أبيض ساطع يحجب مداخل القنوات.",
        whyIq: "رؤية الحصوة مسبقاً بالأشعة ينبه الطبيب لتوخي الحذر بالمثقاب والمبارد قبل حصول ثقب الجذر.",
        tipIq: "نوعا التكلسات باللب: Pulp stones محددة و Diffuse dystrophic منتشرة خطياً داخل القنوات.",
        tipEn: "Two calcification forms: discrete pulp stones (coronal) and diffuse linear calcifications (radicular).",
        drawCue: "diffuse-xray"
      }
    ],
    drawOverlay(ctx, _w, _h, t, st, toPx, hlp) {
      const stone = toPx(0.48, 0.53);
      const orif = toPx(0.55, 0.48);
      hlp.drawShockRings(ctx, stone.x, stone.y, t, 14 + st.paramVal * 0.22, "#FBBF24");
      if (st.paramVal > 50) {
        hlp.drawFixedGuide(ctx, stone, orif, st.labelsVisible !== false ? "إعاقة المدخل ⚠️" : "", "#FB7185", true);
      }
      if (st.labelsVisible !== false) {
        const pt = toPx(0.5, 0.28);
        hlp.drawCanvasPill(ctx, pt.x, pt.y, st.xrayMode ? "تكلس ظليل Radiopaque" : "Pulp Stone بالوصول اللبي", "#FBBF24");
      }
    }
  },

  "p10-t2": {
    topicId: "p10-t2",
    simId: "p10-aging-sim",
    imageUrl: IMG_P10_T2,
    supportsXray: true,
    xrayNoteEn: "Narrowed Pulp Chamber & Calcified Canals in Aged Teeth",
    xrayNoteIq: "بالأشعة السينية للمقارنة بين السن الشاب (يسار) والمسن (يمين) يظهر انكماش حاد في مساحة غرفة اللب والقنوات بفعل سماكة العاج الثانوي المتواصلة طول العمر.",
    imageAlt: "Side-by-side upright comparison: left young molar with wide vascular pulp chamber versus right aged molar with thick secondary dentin and narrowed calcified root canals",
    hudTitleAr: "تغيرات الشيخوخة باللب (من الشباب إلى الكبر)",
    hudBadgeEn: "Young → Adult · Secondary Dentin ↑ · Vessels ↓",
    interactiveParam: {
      labelAr: "تقدم العمر وسماكة العاج الثانوي (سنة):",
      minLabel: "شاب 20 سنة",
      maxLabel: "مسن 75 سنة",
      defaultVal: 80,
      formatReadout: (v) => {
        const age = Math.round(20 + (v / 100) * 55);
        return age <= 40
          ? { text: `عمر ${age} سنة: غرفة واسعة وشفاء قوي ✓`, tone: "ok" }
          : age <= 60
            ? { text: `عمر ${age} سنة: تضيق متوسط باللب`, tone: "info" }
            : { text: `عمر ${age} سنة: تليف وانكماش وضعف شفاء ⚠️`, tone: "warn" };
      }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.25, y: 0.38 },
      p1: { x: 0.76, y: 0.44 },
      handleLabel: "اسحب المقارنة العمرية ⇄"
    },
    targets: [
      {
        id: "t1",
        labelAr: "لب السن الشاب (غرفة واسعة وتروية غنية)",
        titleEn: "Young Vital Pulp (Baseline)",
        descIq: "السن على اليسار: غرفة واسعة خلايا حية كثيرة وأوعية دموية غنية واستجابة شفاء عالية.",
        syncKeywords: ["age-related", "volume"],
        posPct: { x: 25, y: 36 },
        color: "#2DD4BF"
      },
      {
        id: "t2",
        labelAr: "سمك العاج الثانوي المستمر",
        titleEn: "Continuous Secondary Dentin",
        descIq: "السن المسن على اليمين: يستمر ترسب العاج الثانوي طول الحياة فيزحف ويصغر حجم الغرفة جذرياً.",
        syncKeywords: ["secondary dentin", "reduces"],
        posPct: { x: 74, y: 28 },
        color: "#FBBF24"
      },
      {
        id: "t3",
        labelAr: "تضيق الغرفة وتكلس القنوات",
        titleEn: "Reduced Pulp Volume & Fibrosis",
        descIq: "تنكمش الغرفة وتتحول القنوات لخيوط ضيقة مع زيادة ألياف الكولاجين والحبيبات الكلسية.",
        syncKeywords: ["vascularity", "collagen"],
        posPct: { x: 76, y: 44 },
        color: "#FB7185"
      },
      {
        id: "t4",
        labelAr: "ضعف التروية والالتئام بالجذور",
        titleEn: "Decreased Vascularity & Healing",
        descIq: "نقص الدم والخلايا يضعف قدرة السن المسن على مقاومة الأذى والترميم مقارنة بالشاب.",
        syncKeywords: ["impair", "healing"],
        posPct: { x: 69, y: 68 },
        color: "#38BDF8"
      }
    ],
    scenarios: [
      {
        id: "sc-shrink",
        labelAr: "1. زحف العاج الثانوي وتضيق الغرفة",
        badgeEn: "Aging 1 · Young vs Elderly Shrinkage",
        duration: 8,
        focus: { cx: 0.5, cy: 0.48, scale: 1 },
        highlightTargetId: "t2",
        defaultParam: 82,
        seeIq: "قارن مباشرة بين الغرفة الواسعة الحمراء باليسار والغرفة المتضيقة المتليفة باليمين.",
        whyIq: "بسبب التقدم بالعمر شغلتين يزيدون (العاج الثانوي والكولاجين) وشغلتين يقلون (الدم والخلايا).",
        tipIq: "تغيرات الشيخوخة باللب: استمرار العاج الثانوي يقلص الحجم + نقصان الأوعية والخلايا + زيادة الكولاجين.",
        tipEn: "Age changes: Continuous secondary dentin reduces volume; vascularity & cellularity drop; collagen rises.",
        drawCue: "aging-shrink"
      },
      {
        id: "sc-xray-age",
        labelAr: "2. ضعف الشفاء ومظهر الشيخوخة بالأشعة",
        badgeEn: "Aging 2 · Impaired Healing & X-Ray",
        duration: 8,
        focus: { cx: 0.74, cy: 0.52, scale: 1.25 },
        highlightTargetId: "t4",
        defaultParam: 90,
        xraySuggested: true,
        seeIq: "في وضع الأشعة تظهر الغرفة الضيقة والقنوات الخيطية المتكلسة بوضوح في السن المسن.",
        whyIq: "نقص الدم والخلايا يضعف قدرة اللب على الشفاء والالتئام إذا تعرض لتسوس أو تحضير عميق.",
        tipIq: "سؤال ختام المحاضرة: كل تغيرات العمر تضعف استجابة النسيج للأذى وتقلل قدرته على الشفاء.",
        tipEn: "Clinical summary: Age-related fibrosis and reduced vascularity impair pulp response to injury & healing.",
        drawCue: "aging-xray"
      }
    ],
    drawOverlay(ctx, _w, _h, t, st, toPx, hlp) {
      const youngCh = toPx(0.25, 0.36);
      const agedWall = toPx(0.74, 0.28);
      const agedCh = toPx(0.76, 0.44);
      hlp.drawFlowTrack(ctx, [youngCh, agedCh], t, "#FBBF24", { speed: 0.5 + st.paramVal / 150, pulseCount: 2, showTip: true });
      if (st.paramVal > 50) {
        hlp.drawFocusAperture(ctx, { x: 0.75, y: 0.5 }, 0.22, 0.34);
        hlp.drawFixedGuide(ctx, agedWall, agedCh, st.labelsVisible !== false ? "زحف العاج الثانوي" : "", "#FB7185", true);
      }
      if (st.labelsVisible !== false) {
        const pt = toPx(0.75, 0.1);
        hlp.drawCanvasPill(ctx, pt.x, pt.y, st.xrayMode ? "تضيق قنوات بالأشعة" : "العاج الثانوي يقلص الغرفة", "#FBBF24");
      }
    }
  }
};

export { TOPIC_STUDIOS };
