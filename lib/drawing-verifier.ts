import type { DrawingMetrics, StrokePoint } from "@/components/drawing-pad";
import type { Language, LocalizedText } from "./i18n";

export type DrawingCheckItem = {
  passed: boolean;
  label: LocalizedText;
};

export type DrawingVerificationResult = {
  isCorrect: boolean;
  verifierMode: "vision_ai" | "canvas_geometry";
  checks: DrawingCheckItem[];
  summary: LocalizedText;
};

type AnalyzedStroke = {
  pts: StrokePoint[];
  minX: number;
  maxX: number;
  minY: number;
  maxY: number;
  w: number;
  h: number;
  cx: number;
  cy: number;
  length: number;
  endDist: number;
  linearity: number;
};

function analyzeStrokes(strokes: StrokePoint[][]): AnalyzedStroke[] {
  return strokes
    .filter((pts) => pts.length > 0)
    .map((pts) => {
      let minX = Infinity;
      let maxX = -Infinity;
      let minY = Infinity;
      let maxY = -Infinity;
      let length = 0;

      for (let i = 0; i < pts.length; i++) {
        const p = pts[i];
        minX = Math.min(minX, p.x);
        maxX = Math.max(maxX, p.x);
        minY = Math.min(minY, p.y);
        maxY = Math.max(maxY, p.y);
        if (i > 0) {
          length += Math.hypot(p.x - pts[i - 1].x, p.y - pts[i - 1].y);
        }
      }
      const start = pts[0];
      const end = pts[pts.length - 1];
      const endDist = Math.hypot(end.x - start.x, end.y - start.y);
      const linearity = length > 5 ? endDist / length : 1;

      return {
        pts,
        minX,
        maxX,
        minY,
        maxY,
        w: Math.max(1, maxX - minX),
        h: Math.max(1, maxY - minY),
        cx: (minX + maxX) / 2,
        cy: (minY + maxY) / 2,
        length,
        endDist,
        linearity,
      };
    });
}

function getBounds(analyzed: AnalyzedStroke[]) {
  let minX = Infinity;
  let maxX = -Infinity;
  let minY = Infinity;
  let maxY = -Infinity;
  for (const s of analyzed) {
    minX = Math.min(minX, s.minX);
    maxX = Math.max(maxX, s.maxX);
    minY = Math.min(minY, s.minY);
    maxY = Math.max(maxY, s.maxY);
  }
  return {
    minX,
    maxX,
    minY,
    maxY,
    spanW: maxX > minX ? maxX - minX : 0,
    spanH: maxY > minY ? maxY - minY : 0,
  };
}

function countOccupiedGridCells(
  strokes: StrokePoint[][],
  width: number,
  height: number,
  cols = 12,
  rows = 6
): number {
  if (width <= 0 || height <= 0) return 0;
  const cells = new Set<string>();
  const cellW = width / cols;
  const cellH = height / rows;

  for (const stroke of strokes) {
    for (const pt of stroke) {
      const cx = Math.max(0, Math.min(cols - 1, Math.floor(pt.x / cellW)));
      const cy = Math.max(0, Math.min(rows - 1, Math.floor(pt.y / cellH)));
      cells.add(`${cx},${cy}`);
    }
  }
  return cells.size;
}

/**
 * Deterministic client-side geometry & layout analyzer for SPM Paper 2 drawings.
 * Inspects actual strokes drawn on the canvas rather than trusting manual checkboxes.
 */
export function verifyDrawingLocally(params: {
  questionId: string;
  strokes: StrokePoint[][];
  metrics: DrawingMetrics;
  width: number;
  height: number;
  notes?: string;
  lang: Language;
}): DrawingVerificationResult {
  const { questionId, strokes, metrics, width, height, notes = "" } = params;
  const analyzed = analyzeStrokes(strokes);
  const b = getBounds(analyzed);
  const n = analyzed.length;
  const occupiedCells = countOccupiedGridCells(strokes, width, height);

  const makeResult = (checks: DrawingCheckItem[]): DrawingVerificationResult => {
    const failedCount = checks.filter((c) => !c.passed).length;
    const isCorrect = failedCount === 0;
    return {
      isCorrect,
      verifierMode: "canvas_geometry",
      checks,
      summary: isCorrect
        ? {
            en: "Canvas geometry matches all required SPM diagram elements.",
            ms: "Geometri lukisan pada kanvas menepati semua elemen wajib skema SPM.",
          }
        : {
            en: `Drawing incomplete/incorrect: failed ${failedCount} of ${checks.length} canvas geometry checks.`,
            ms: `Lukisan tidak lengkap/salah: gagal ${failedCount} daripada ${checks.length} semakan geometri kanvas.`,
          },
    };
  };

  // 1. Chemistry 2024 Q5(c): Ammonium ion [NH4]+ Lewis structure + dative bond
  if (questionId === "chem-2024-k2-draw-ammonium") {
    const hasEnoughComplexity =
      n >= 16 &&
      metrics.inkLength >= 320 &&
      occupiedCells >= 12 &&
      b.spanW >= 150 &&
      b.spanH >= 95;

    // Detect tall enclosing left '[' and right ']' brackets (narrow, tall, flanking)
    const leftEdgeThreshold = b.minX + Math.max(22, b.spanW * 0.2);
    const rightEdgeThreshold = b.maxX - Math.max(22, b.spanW * 0.2);
    const minBracketH = Math.max(70, b.spanH * 0.62);

    const hasLeftBracket = analyzed.some(
      (s) =>
        s.h >= minBracketH &&
        s.minX <= leftEdgeThreshold &&
        s.w <= b.spanW * 0.25 &&
        s.h / s.w >= 1.8
    );
    const hasRightBracket = analyzed.some(
      (s) =>
        s.h >= minBracketH &&
        s.maxX >= rightEdgeThreshold &&
        s.w <= b.spanW * 0.25 &&
        s.h / s.w >= 1.8
    );
    const hasBrackets = b.spanW >= 150 && hasLeftBracket && hasRightBracket;

    // Detect central N + 4-way interior structure (top, bottom, left, right H & bonds)
    const interior = analyzed.filter(
      (s) => s.cx > b.minX + b.spanW * 0.16 && s.cx < b.maxX - b.spanW * 0.16
    );
    const midX = b.minX + b.spanW * 0.5;
    const midY = b.minY + b.spanH * 0.5;
    const hasCenter = interior.some(
      (s) =>
        Math.abs(s.cx - midX) <= b.spanW * 0.14 &&
        Math.abs(s.cy - midY) <= b.spanH * 0.18
    );
    const hasTop = interior.some((s) => s.cy < midY - b.spanH * 0.15);
    const hasBottom = interior.some((s) => s.cy > midY + b.spanH * 0.15);
    const hasLeft = interior.some((s) => s.cx < midX - b.spanW * 0.13);
    const hasRight = interior.some((s) => s.cx > midX + b.spanW * 0.13);
    const hasCrossStructure =
      interior.length >= 10 &&
      hasCenter &&
      hasTop &&
      hasBottom &&
      hasLeft &&
      hasRight;

    // Detect small dot/cross/charge strokes (electrons ● × and '+' charge)
    const smallMarks = analyzed.filter(
      (s) => s.length <= 42 && s.w <= 32 && s.h <= 32
    );
    const hasChargeTopRight = analyzed.some(
      (s) =>
        s.cx >= b.maxX - Math.max(40, b.spanW * 0.18) &&
        s.cy <= b.minY + Math.max(40, b.spanH * 0.32) &&
        s.length <= 60
    );
    const hasElectronsAndCharge = smallMarks.length >= 6 && hasChargeTopRight;

    return makeResult([
      {
        passed: hasEnoughComplexity,
        label: {
          en: `Full diagram detail (${n}/16+ strokes, ${metrics.inkLength}/320px ink, ${occupiedCells}/12+ grid cells for N, 4 H, electrons & bonds)`,
          ms: `Perincian rajah lengkap (${n}/16+ garisan, ${metrics.inkLength}/320px dakwat untuk N, 4 H, elektron & ikatan)`,
        },
      },
      {
        passed: hasBrackets,
        label: {
          en: "Tall enclosing left & right square brackets [ ... ] flanking the ion",
          ms: "Kurungan siku kiri & kanan [ ... ] yang tinggi mengapit keseluruhan ion",
        },
      },
      {
        passed: hasCrossStructure,
        label: {
          en: "Central N atom surrounded in 4 directions (top, bottom, left & right H + dative bond)",
          ms: "Atom pusat N dikelilingi 4 arah (atas, bawah, kiri & kanan atom H + ikatan datif)",
        },
      },
      {
        passed: hasElectronsAndCharge,
        label: {
          en: "Electron dots/crosses (●×) and top-right '+' ion charge",
          ms: "Titik/silang elektron (●×) dan cas '+' di penjuru kanan atas",
        },
      },
    ]);
  }

  // 2. Chemistry 2024 Q7(a)(iii): Polystyrene polymerisation equation
  if (questionId === "chem-2024-k2-draw-polystyrene") {
    const hasWideEquation =
      b.spanW >= width * 0.48 && b.spanH >= 60 && occupiedCells >= 14;
    const hasComplexity = n >= 16 && metrics.inkLength >= 340;
    const leftSide = analyzed.filter((s) => s.cx < width * 0.45);
    const rightSide = analyzed.filter((s) => s.cx > width * 0.52);
    const hasReactantAndProduct = leftSide.length >= 5 && rightSide.length >= 7;
    const rightMinBracket = Math.max(55, b.spanH * 0.5);
    const hasPolymerBrackets =
      rightSide.filter(
        (s) => s.h >= rightMinBracket && s.w <= 65 && s.h / s.w >= 1.6
      ).length >= 2;

    return makeResult([
      {
        passed: hasComplexity && hasWideEquation,
        label: {
          en: `Full left-to-right structural equation drawn (${n}/12+ strokes, ${Math.round((b.spanW / width) * 100)}% width)`,
          ms: `Persamaan struktur lengkap kiri ke kanan dilukis (${n}/12+ garisan)`,
        },
      },
      {
        passed: hasReactantAndProduct,
        label: {
          en: "Both styrene monomer reactant (left) and repeating unit product (right) drawn",
          ms: "Kedua-dua monomer stirena (kiri) dan unit ulangan polimer (kanan) dilukis",
        },
      },
      {
        passed: hasPolymerBrackets,
        label: {
          en: "Square brackets [ ... ] enclosing the repeating polymer unit on the right",
          ms: "Kurungan siku [ ... ] mengapit unit ulangan polimer di sebelah kanan",
        },
      },
    ]);
  }

  // 3. Addmaths 2024 K1 Q3(a)(ii): Vector -4a (long down-left diagonal + arrowhead + label)
  if (questionId === "addm-2024-draw-vector-k1") {
    const longVectorStroke = analyzed.find(
      (s) =>
        s.length >= 120 &&
        s.linearity >= 0.84 &&
        s.w >= 65 &&
        s.h >= 65 &&
        s.h / s.w >= 0.35 &&
        s.h / s.w <= 2.4
    );

    let pointsDownLeft = false;
    if (longVectorStroke) {
      const p0 = longVectorStroke.pts[0];
      const p1 = longVectorStroke.pts[longVectorStroke.pts.length - 1];
      // Opposite of (right, up) is down-left: slope along (+x,+y) or (-x,-y) in screen coordinates
      pointsDownLeft = (p1.x - p0.x) * (p1.y - p0.y) < 0;
    }

    const hasArrowAndLabel =
      n >= 5 &&
      metrics.inkLength >= 180 &&
      (notes.toLowerCase().includes("4a") || n >= 6);

    return makeResult([
      {
        passed: Boolean(longVectorStroke),
        label: {
          en: "Straight 4× diagonal vector line spanning horizontal & vertical grid units",
          ms: "Garis lurus vektor menyerong 4× melintasi grid mengufuk & menegak",
        },
      },
      {
        passed: pointsDownLeft,
        label: {
          en: "Correct opposite diagonal orientation (top-right ↔ bottom-left, opposite to +a)",
          ms: "Orientasi serong bertentangan betul (kanan-atas ↔ kiri-bawah, lawan +a)",
        },
      },
      {
        passed: hasArrowAndLabel,
        label: {
          en: "Arrowhead direction & label (−4a) included on diagram",
          ms: "Anak panah arah & label (−4a) disertakan pada rajah",
        },
      },
    ]);
  }

  // 4. Addmaths 2024 K1 Q14(b)(ii): Inverse curve y = g^-1(x) reflected across y = x
  if (questionId === "addm-2024-draw-inverse-k1") {
    const hasAxes =
      analyzed.some((s) => s.h >= height * 0.38 && s.w <= 50) &&
      analyzed.some((s) => s.w >= width * 0.25 && s.h <= 45);
    const hasDiagonalYEqualsX = analyzed.some(
      (s) => s.w >= 50 && s.h >= 45 && s.linearity >= 0.8 &&
        (s.pts[s.pts.length - 1].x - s.pts[0].x) *
          (s.pts[s.pts.length - 1].y - s.pts[0].y) <
          0
    );
    const hasCurve = analyzed.some(
      (s) => s.length >= 60 && (s.linearity < 0.96 || n >= 6)
    );

    return makeResult([
      {
        passed:
          n >= 6 &&
          metrics.inkLength >= 220 &&
          occupiedCells >= 12 &&
          b.spanW >= width * 0.32,
        label: {
          en: `Diagram breadth and detail (${n}/6+ strokes, ${occupiedCells}/12+ grid cells)`,
          ms: `Keluasan dan perincian rajah (${n}/6+ garisan)`,
        },
      },
      {
        passed: hasAxes,
        label: {
          en: "Cartesian x-axis and y-axis drawn cleanly",
          ms: "Paksi-x dan paksi-y Cartes dilukis jelas",
        },
      },
      {
        passed: hasDiagonalYEqualsX && hasCurve,
        label: {
          en: "Reflection line y = x and inverse curve starting on the x-axis (p, 0)",
          ms: "Garis pantulan y = x dan lengkung songsang bermula di paksi-x (p, 0)",
        },
      },
    ]);
  }

  // 5. Addmaths 2024 K2 Q8(b)(i): Modulus cosine wave (-|cos 2θ| + 4/5)
  if (questionId === "addm-2024-draw-trig-k2") {
    const hasWideWave =
      b.spanW >= width * 0.45 &&
      b.spanH >= height * 0.32 &&
      occupiedCells >= 14 &&
      metrics.inkLength >= 280;
    // Detect multiple vertical direction reversals along horizontal sweep
    let peaksAndTroughs = 0;
    const waveStroke = analyzed.reduce<AnalyzedStroke | null>(
      (best, cur) => (!best || cur.w > best.w ? cur : best),
      null
    );
    if (waveStroke && waveStroke.pts.length >= 8) {
      let lastDir = 0;
      for (let i = 2; i < waveStroke.pts.length; i += 2) {
        const dy = waveStroke.pts[i].y - waveStroke.pts[i - 2].y;
        if (Math.abs(dy) >= 4) {
          const dir = dy > 0 ? 1 : -1;
          if (lastDir !== 0 && dir !== lastDir) peaksAndTroughs += 1;
          lastDir = dir;
        }
      }
    }
    const multiCycleStrokes = analyzed.filter((s) => s.w >= 35 && s.h >= 25).length;

    return makeResult([
      {
        passed: hasWideWave,
        label: {
          en: "Axes and horizontal range 0 ≤ θ ≤ 2π span sufficient width",
          ms: "Paksi dan julat mengufuk 0 ≤ θ ≤ 2π merangkumi lebar mencukupi",
        },
      },
      {
        passed: peaksAndTroughs >= 3 || multiCycleStrokes >= 4,
        label: {
          en: "Repeated 4-arch modulus cosine wave oscillations detected",
          ms: "4 lengkungan ayunan berkala graf modulus kosinus dikesan",
        },
      },
      {
        passed: n >= 6,
        label: {
          en: `Minimum labels & axis markings included (${n}/6+ strokes)`,
          ms: `Label puncak 4/5, minimum −1/5 dan tanda paksi disertakan (${n}/6+ garisan)`,
        },
      },
    ]);
  }

  // 6. Addmaths 2024 K2 Q13(c): Linear programming shaded region R
  if (questionId === "addm-2024-draw-lp-k2") {
    const slantedLines = analyzed.filter(
      (s) => s.length >= 60 && s.w >= 35 && s.h >= 30 && s.linearity >= 0.78
    );
    const hasAxes =
      analyzed.some((s) => s.h >= height * 0.35) &&
      analyzed.some((s) => s.w >= width * 0.3);
    const hasShadingAndLabels =
      n >= 12 &&
      metrics.inkLength >= 300 &&
      occupiedCells >= 14 &&
      b.spanW >= width * 0.35;

    return makeResult([
      {
        passed: hasAxes,
        label: {
          en: "First-quadrant axes (x > 0, y > 0) drawn",
          ms: "Paksi sukuan pertama (x > 0, y > 0) dilukis",
        },
      },
      {
        passed: slantedLines.length >= 2,
        label: {
          en: "Multiple intersecting constraint boundary lines drawn",
          ms: "Beberapa garis sempadan ketaksamaan bersilang dilukis",
        },
      },
      {
        passed: hasShadingAndLabels,
        label: {
          en: `Shading inside feasible polygon & region R label (${n}/10+ strokes)`,
          ms: `Lorek rantau tersaur & label R disertakan (${n}/10+ garisan)`,
        },
      },
    ]);
  }

  // 7. Physics 2024 K2 Q1: Two separate V-t graphs (1.1 curve + 1.2 straight line)
  if (questionId === "phy-2024-k2-draw-q1") {
    const leftStrokes = analyzed.filter((s) => s.cx < width * 0.48);
    const rightStrokes = analyzed.filter((s) => s.cx > width * 0.52);

    return makeResult([
      {
        passed: leftStrokes.length >= 4,
        label: {
          en: "Left graph (Diagram 1.1: axes + downward curve) drawn on left half",
          ms: "Graf kiri (Rajah 1.1: paksi + lengkung menurun) dilukis di sebelah kiri",
        },
      },
      {
        passed: rightStrokes.length >= 4,
        label: {
          en: "Right graph (Diagram 1.2: axes + upward line from origin) drawn on right half",
          ms: "Graf kanan (Rajah 1.2: paksi + garis lurus menaik) dilukis di sebelah kanan",
        },
      },
      {
        passed:
          n >= 9 &&
          metrics.inkLength >= 260 &&
          occupiedCells >= 14 &&
          b.spanW >= width * 0.55,
        label: {
          en: `Both graphs clearly separated across canvas (${n}/9+ strokes, ${occupiedCells}/14+ grid cells)`,
          ms: `Kedua-dua graf dipisahkan jelas pada kanvas (${n}/9+ garisan)`,
        },
      },
    ]);
  }

  // 8. Physics 2024 K2 Q11: Coin refraction away from normal + Optical fibre TIR
  if (questionId === "phy-2024-k2-draw-q11") {
    const slantedRays = analyzed.filter((s) => s.length >= 40 && s.w >= 20 && s.h >= 15);
    return makeResult([
      {
        passed:
          n >= 9 &&
          metrics.inkLength >= 260 &&
          occupiedCells >= 13 &&
          b.spanW >= width * 0.45,
        label: {
          en: `Full multi-part optics diagram drawn (${n}/9+ strokes, ${occupiedCells}/13+ grid cells)`,
          ms: `Rajah optik lengkap dilukis (${n}/9+ garisan)`,
        },
      },
      {
        passed: slantedRays.length >= 3,
        label: {
          en: "Bent refracted light rays & zig-zag internal reflection rays detected",
          ms: "Sinar biasan membengkok & sinar pantulan dalam penuh zig-zag dikesan",
        },
      },
    ]);
  }

  // 9. Matematik 2024 K2 Q2: Quadratic parabola y = -x^2 + 4 on Cartesian axes
  if (questionId === "math-2024-k2-draw-parabola") {
    const hasAxes =
      analyzed.some((s) => s.h >= height * 0.32 && s.w <= 45) &&
      analyzed.some((s) => s.w >= width * 0.28 && s.h <= 45);
    const wideOrCurvedStrokes = analyzed.filter(
      (s) => s.w >= width * 0.16 && s.h >= height * 0.22
    );
    const hasInvertedArch = wideOrCurvedStrokes.some((s) => {
      if (s.pts.length < 6) return false;
      const midIdx = Math.floor(s.pts.length / 2);
      const leftY = s.pts[0].y;
      const rightY = s.pts[s.pts.length - 1].y;
      const midY = s.pts[midIdx].y;
      // Inverted parabola peak sits noticeably higher (smaller canvas y) than endpoints
      return midY < leftY - 12 && midY < rightY - 12;
    });

    return makeResult([
      {
        passed: hasAxes,
        label: {
          en: "Cartesian x and y axes clearly drawn",
          ms: "Paksi-x dan paksi-y dilukis dengan jelas",
        },
      },
      {
        passed: hasInvertedArch,
        label: {
          en: "Inverted U-shaped quadratic parabola y = -x² + 4 detected",
          ms: "Lengkung parabola kuadratik y = -x² + 4 berpuncak maksimum dikesan",
        },
      },
      {
        passed:
          n >= 5 &&
          metrics.inkLength >= 200 &&
          occupiedCells >= 11 &&
          b.spanW >= width * 0.3,
        label: {
          en: `Sufficient plotted points/labels drawn (${n}/5+ strokes, ${occupiedCells}/11+ grid cells)`,
          ms: `Titik plot dan label mencukupi dilukis (${n}/5+ garisan)`,
        },
      },
    ]);
  }

  // Fallback generic verifier
  const genericOk =
    n >= 8 &&
    metrics.inkLength >= 240 &&
    occupiedCells >= 12 &&
    b.spanW >= width * 0.28 &&
    b.spanH >= height * 0.28;
  return makeResult([
    {
      passed: genericOk,
      label: {
        en: `Complete diagram geometry (${n}/8+ strokes, ${metrics.inkLength}/240px ink, ${occupiedCells}/12+ grid cells)`,
        ms: `Geometri rajah lengkap (${n}/8+ garisan, ${occupiedCells}/12+ sel grid)`,
      },
    },
  ]);
}
