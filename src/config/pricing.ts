import type { MaterialId } from "./materials";

/**
 * ============================================================================
 *  SAMPLE PRICING — used by the cost estimator (/cost-estimator)
 * ============================================================================
 *  These numbers are EDITABLE SAMPLES for planning ranges only. They are not
 *  Benchmark Roofing's actual prices. Update them with your real installed
 *  costs. A "square" is 100 square feet of roof surface.
 * ============================================================================
 */
export const pricing = {
  isSample: true,

  /** Installed price per square, including standard tear-off of one layer. */
  perSquare: {
    /** Starting price only (per Josh). Low and high are the same until a top price is set. */
    architectural: { low: 380, high: 380 },
    designer: { low: 700, high: 1000 },
    "exposed-metal": { low: 650, high: 920 },
    "standing-seam": { low: 1100, high: 1600 },
  } satisfies Record<MaterialId, { low: number; high: number }>,

  /** Roof pitch multipliers (roof surface area vs. flat footprint) and steep-slope labor. */
  pitch: {
    low: { label: "Low (walkable, up to 4/12)", areaFactor: 1.06, laborPerSquare: 0 },
    medium: { label: "Medium (5/12 – 7/12)", areaFactor: 1.15, laborPerSquare: 0 },
    steep: { label: "Steep (8/12 – 10/12)", areaFactor: 1.27, laborPerSquare: 60 },
    verySteep: { label: "Very steep (11/12 and up)", areaFactor: 1.42, laborPerSquare: 120 },
  },

  /** Hips, valleys, dormers and penetrations add waste and labor. */
  complexity: {
    simple: { label: "Simple (gable, few cuts)", factor: 1.0 },
    moderate: { label: "Moderate (some hips or valleys)", factor: 1.08 },
    complex: { label: "Complex (many valleys, dormers)", factor: 1.18 },
  },

  /** Roof plane overhang beyond the house footprint. */
  overhangFactor: 1.1,

  /** Removing each extra layer of old shingles, per square. */
  extraLayerPerSquare: 55,

  /** Typical decking replacement allowance (sheets of plywood/OSB). */
  deckingSheetPrice: 85,

  extras: {
    gutterPerFoot: { label: "Seamless gutters (per linear foot)", low: 9, high: 14 },
    skylight: { label: "Skylight reflash / replace (each)", low: 450, high: 1100 },
    chimney: { label: "Chimney flashing (each)", low: 450, high: 900 },
  },

  /** Minimum job size so tiny inputs don't show unrealistic numbers. */
  minimumJob: 2500,
};

export type PitchKey = keyof typeof pricing.pitch;
export type ComplexityKey = keyof typeof pricing.complexity;
