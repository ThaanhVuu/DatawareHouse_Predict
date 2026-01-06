import "server-only";

import { LinearModel } from "@/types/LinearModel";
import { ModelKey, MODELS } from "@/utils/models";
import { PredictionOutput } from "@/types/PredictionOutput";
import { LinearModelInput } from "@/types/InputModelPredictTotalSpend";
import { OUTPUT_SCALER } from "@/utils/PredictOutputScaler";

import { getFeatureFromTable } from "@/libs/spending/spending.repo";
import { FEATURE_TABLES } from "@/utils/mapper/FEATURE_TABLES";

/* =========================
   TYPES
========================= */

export type ModelFeatureMap = Record<ModelKey, LinearModelInput>;

/* =========================
   FEATURE ORDER (CỐ ĐỊNH)
========================= */
// [Lag_1M, Lag_2M, Lag_3M, Lag_6M, Lag_12M, MA6, Growth, Trend]
export const FEATURE_ORDER: (keyof LinearModelInput)[] = [
    "lag1M",
    "lag2M",
    "lag3M",
    "lag6M",
    "lag12M",
    "ma6",
    "growth",
    "trend",
];

/* =========================
   HELPERS
========================= */

function toFeatureVector(input: LinearModelInput): number[] {
    return FEATURE_ORDER.map((key) => input[key]);
}

/* =========================
   LOAD FEATURES (5 MODELS)
========================= */
/**
 * KHÔNG ĐỔI TÊN HÀM
 */
export async function getAllModelFeatures(accountKey: number, month: number, year: number): Promise<Record<ModelKey, LinearModelInput>> {

    const result = {} as Record<ModelKey, LinearModelInput>;

    for (const key of Object.keys(MODELS) as ModelKey[]) {
        result[key] = await getFeatureFromTable(FEATURE_TABLES[key], accountKey, month, year);
    }

    return result;
}

/* =========================
   PREDICT 1 MODEL
========================= */
function predictOne(model: LinearModel, input: LinearModelInput): number {

    const x = toFeatureVector(input);

    if (x.length !== model.weights.length) {
        throw new Error("Feature length mismatch with model weights");
    }

    let y = model.bias;

    for (let i = 0; i < model.weights.length; i++) {
        y += model.weights[i] * x[i];
    }

    return y;
}

/* =========================
   INVERSE SCALER
========================= */
function inverseOutput(modelKey: ModelKey, scaledValue: number): number {

    const scaler = OUTPUT_SCALER[modelKey];

    if (!scaler) {
        throw new Error(`No scaler config for model ${modelKey}`);
    }

    const { min, max } = scaler;
    return scaledValue * (max - min) + min;
}

/* =========================
   PREDICT ALL 5 MODELS
========================= */
/**
 * KHÔNG ĐỔI TÊN HÀM
 */
export function predict(features: ModelFeatureMap): PredictionOutput {

    const result = {} as PredictionOutput;

    for (const key of Object.keys(MODELS) as ModelKey[]) {
        const scaled = predictOne(
            MODELS[key],
            features[key]
        );

        result[key] = inverseOutput(key, scaled);
    }

    return result;
}
