const pptxgen = require("pptxgenjs");
const path = __dirname + "/";

const GRAPHITE = "15181C";
const STEEL = "232830";
const CYAN = "5FD3F3";
const AMBER = "E8A33D";
const OFFWHITE = "ECEFF2";
const DIM = "9FE8FA";
const PAPER = "F7F5EF";
const INK = "1A2B3C";
const MUTEDINK = "5B6670";

const FONT_TITLE = "Cambria";
const FONT_BODY = "Calibri";
const FONT_MONO = "Courier New";

function hairline(opts) {
  return { x: opts.x, y: opts.y, w: opts.w, h: 0, line: { color: opts.color || MUTEDINK, width: opts.width || 0.75 } };
}

const pres = new pptxgen();
pres.defineLayout({ name: "LAYOUT_WIDE", width: 13.333, height: 7.5 });
pres.layout = "LAYOUT_WIDE";

// ============================================================
// SLIDE A — Section divider, "engineering blueprint" style
// ============================================================
{
  const s = pres.addSlide();
  s.background = { path: path + "bg_blueprint_dark.png" };

  // drawing tag (top-left, like a dwg header)
  s.addText("DWG NO. GAS-EDU-01   ·   REV A   ·   SHEET 1 OF 5", {
    x: 0.6, y: 0.45, w: 6.0, h: 0.3, isTextBox: true,
    fontFace: FONT_MONO, fontSize: 10.5, color: CYAN, charSpacing: 1,
  });

  s.addText("PART 01", {
    x: 0.6, y: 0.85, w: 3, h: 0.35, isTextBox: true,
    fontFace: FONT_BODY, bold: true, fontSize: 13, color: CYAN, charSpacing: 2,
  });

  s.addText("Gas 소재 정의 및 분류", {
    x: 0.6, y: 1.15, w: 6.2, h: 0.9, isTextBox: true,
    fontFace: FONT_TITLE, bold: true, fontSize: 38, color: OFFWHITE,
  });

  // drafting datum hairline under title
  s.addShape(pres.ShapeType.line, hairline({ x: 0.62, y: 2.08, w: 2.0, color: CYAN, width: 1.25 }));

  s.addText("AI 반도체의 심장을 채우는, 보이지 않는 엔지니어링", {
    x: 0.6, y: 2.22, w: 6.2, h: 0.4, isTextBox: true,
    fontFace: FONT_BODY, italic: true, fontSize: 15, color: CYAN,
  });

  s.addText(
    "모든 AI 칩은 수백 단계의 가스 공정을 거쳐야 완성됩니다.\n그 공정의 안전과 품질을 설계하고 지키는 사람이, 바로 Gas 엔지니어입니다.",
    {
      x: 0.6, y: 2.75, w: 5.9, h: 0.75, isTextBox: true,
      fontFace: FONT_BODY, fontSize: 12.5, color: "C7CDD3", lineSpacingMultiple: 1.25,
    }
  );

  // spec-index style table of contents
  const topics = [
    ["§1.1", "가스란 무엇인가 — 분자의 자유도"],
    ["§1.2", "Gas vs Vapor, 압축가스 vs 액화가스"],
    ["§1.3", "PV=nRT와 반데르발스 방정식"],
    ["§1.4", "가스의 분류 — 6가지 기준"],
  ];
  let ty = 3.75;
  topics.forEach(([tag, label]) => {
    s.addText(tag, {
      x: 0.6, y: ty, w: 0.7, h: 0.4, isTextBox: true,
      fontFace: FONT_MONO, bold: true, fontSize: 13, color: AMBER,
    });
    s.addText(label, {
      x: 1.35, y: ty, w: 5.2, h: 0.4, isTextBox: true,
      fontFace: FONT_BODY, fontSize: 14.5, color: OFFWHITE,
    });
    s.addShape(pres.ShapeType.line, hairline({ x: 0.6, y: ty + 0.46, w: 5.95, color: "3A4652", width: 0.75 }));
    ty += 0.62;
  });

  s.addText("반도체 Gas 소재 교육과정", {
    x: 0.6, y: 6.95, w: 4, h: 0.3, isTextBox: true,
    fontFace: FONT_MONO, fontSize: 9, color: "6B7680",
  });

  // schematic illustration, right side
  s.addImage({ path: path + "schematic_chamber.png", x: 7.15, y: 0.75, w: 5.6, h: 5.6 });

  // title block (bottom-right engineering drawing stamp)
  const tb = { x: 8.55, y: 6.2, w: 4.2, h: 1.1 };
  s.addShape(pres.ShapeType.rect, { x: tb.x, y: tb.y, w: tb.w, h: tb.h, fill: { color: STEEL }, line: { color: CYAN, width: 1 } });
  s.addShape(pres.ShapeType.line, hairline({ x: tb.x, y: tb.y + 0.46, w: tb.w, color: CYAN, width: 0.75 }));
  s.addShape(pres.ShapeType.line, { x: tb.x + tb.w * 0.34, y: tb.y + 0.46, w: 0, h: tb.h - 0.46, line: { color: CYAN, width: 0.75 } });
  s.addShape(pres.ShapeType.line, { x: tb.x + tb.w * 0.67, y: tb.y + 0.46, w: 0, h: tb.h - 0.46, line: { color: CYAN, width: 0.75 } });
  s.addText("TITLE   GAS 소재 정의 및 분류 모식도", {
    x: tb.x + 0.1, y: tb.y + 0.04, w: tb.w - 0.2, h: 0.4, isTextBox: true, valign: "middle",
    fontFace: FONT_MONO, fontSize: 9.5, color: OFFWHITE,
  });
  s.addText("DWG NO.\nGE-01", { x: tb.x + 0.08, y: tb.y + 0.5, w: tb.w * 0.34 - 0.1, h: tb.h - 0.54, isTextBox: true,
    fontFace: FONT_MONO, fontSize: 8.5, color: DIM, lineSpacingMultiple: 1.15 });
  s.addText("SCALE\nN.T.S.", { x: tb.x + tb.w * 0.34 + 0.08, y: tb.y + 0.5, w: tb.w * 0.33 - 0.1, h: tb.h - 0.54, isTextBox: true,
    fontFace: FONT_MONO, fontSize: 8.5, color: DIM, lineSpacingMultiple: 1.15 });
  s.addText("REV\nA", { x: tb.x + tb.w * 0.67 + 0.08, y: tb.y + 0.5, w: tb.w * 0.33 - 0.16, h: tb.h - 0.54, isTextBox: true,
    fontFace: FONT_MONO, fontSize: 8.5, color: DIM, lineSpacingMultiple: 1.15 });
}

// ============================================================
// SLIDE B — Comparison, "datasheet" style
// ============================================================
{
  const s = pres.addSlide();
  s.background = { path: path + "bg_blueprint_light.png" };

  s.addText("PART 01 · DATASHEET", {
    x: 0.6, y: 0.42, w: 4, h: 0.3, isTextBox: true,
    fontFace: FONT_MONO, fontSize: 11, color: MUTEDINK, charSpacing: 1,
  });
  s.addText("DOC GE-01.2", {
    x: 9.9, y: 0.42, w: 2.85, h: 0.3, isTextBox: true, align: "right",
    fontFace: FONT_MONO, fontSize: 11, color: MUTEDINK,
  });

  s.addText([
    { text: "Gas", options: { color: INK, bold: true } },
    { text: " vs ", options: { color: MUTEDINK } },
    { text: "Vapor", options: { color: INK, bold: true } },
    { text: " — 같은 '기체'가 아니다", options: { color: INK } },
  ], {
    x: 0.6, y: 0.75, w: 12.1, h: 0.65, isTextBox: true,
    fontFace: FONT_TITLE, fontSize: 30,
  });
  s.addShape(pres.ShapeType.line, hairline({ x: 0.62, y: 1.48, w: 2.0, color: INK, width: 1.25 }));

  function specPlate(x, label, glyph, color, rows) {
    const w = 5.75, y = 1.85, h = 4.55;
    s.addShape(pres.ShapeType.rect, { x, y, w, h, fill: { color: "FFFFFF" }, line: { color, width: 1.25 } });
    // header
    s.addImage({ path: path + glyph, x: x + 0.25, y: y + 0.22, w: 0.55, h: 0.55 });
    s.addText(label, {
      x: x + 0.95, y: y + 0.22, w: w - 1.1, h: 0.55, isTextBox: true, valign: "middle",
      fontFace: FONT_MONO, bold: true, fontSize: 17, color,
    });
    s.addShape(pres.ShapeType.line, hairline({ x: x + 0.25, y: y + 0.92, w: w - 0.5, color, width: 1 }));

    let ry = y + 1.15;
    rows.forEach(([k, v], i) => {
      s.addText(k, {
        x: x + 0.25, y: ry, w: 1.5, h: 0.75, isTextBox: true,
        fontFace: FONT_MONO, bold: true, fontSize: 11, color: MUTEDINK, lineSpacingMultiple: 1.15,
      });
      s.addText(v, {
        x: x + 1.85, y: ry, w: w - 2.1, h: 0.75, isTextBox: true,
        fontFace: FONT_BODY, fontSize: 13.5, color: INK, lineSpacingMultiple: 1.15,
      });
      if (i < rows.length - 1) {
        s.addShape(pres.ShapeType.line, hairline({ x: x + 0.25, y: ry + 0.78, w: w - 0.5, color: "D8D4C8", width: 0.5 }));
      }
      ry += 0.84;
    });
  }

  specPlate(0.6, "SPEC. A — GAS", "glyph_gas.png", INK, [
    ["DEFINITION", "상온·상압에서 원래부터 기체인 물질"],
    ["EXAMPLES", "질소(N2), 산소(O2), 수소(H2), 아르곤(Ar)"],
    ["PHASE RULE", "임계온도 < 상온  →  압축가스"],
    ["FIELD OPS", "압력계 = 잔량계로 관리"],
  ]);
  specPlate(6.95, "SPEC. B — VAPOR", "glyph_vapor.png", "0E6E8C", [
    ["DEFINITION", "원래 액체(고체)인데, 일부가 증발해 기체가 된 것"],
    ["EXAMPLES", "이산화탄소(CO2), 암모니아(NH3), 염소(Cl2)"],
    ["PHASE RULE", "임계온도 > 상온  →  액화가스"],
    ["FIELD OPS", "무게(중량법)로 관리"],
  ]);

  // bottom note plate
  const ny = 6.55, nh = 0.72;
  s.addShape(pres.ShapeType.rect, { x: 0.6, y: ny, w: 12.1, h: nh, fill: { color: GRAPHITE }, line: { color: AMBER, width: 1.25 } });
  s.addShape(pres.ShapeType.rect, { x: 0.6, y: ny, w: 0.9, h: nh, fill: { color: AMBER }, line: { type: "none" } });
  s.addText("NOTE", {
    x: 0.6, y: ny, w: 0.9, h: nh, isTextBox: true, align: "center", valign: "middle",
    fontFace: FONT_MONO, bold: true, fontSize: 13, color: GRAPHITE,
  });
  s.addText("실무 판단 기준  —  상온이 임계온도보다 낮으면 액화가스(Vapor 계열) · 높으면 압축가스(Gas 계열)", {
    x: 1.75, y: ny, w: 10.7, h: nh, isTextBox: true, valign: "middle",
    fontFace: FONT_BODY, fontSize: 14, color: OFFWHITE,
  });
}

pres.writeFile({ fileName: path + "sample_slides_v2.pptx" }).then(() => console.log("v2 done"));
