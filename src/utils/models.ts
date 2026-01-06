export const MODELS = {
    TOTAL_SPEND: {
        weights: [
            0.7208,    // Lag_1M
            -0.1041,   // Lag_2M
            -0.0750,   // Lag_3M
            -0.0113,   // Lag_6M
            -0.0080,   // Lag_12M
            0.2791,    // MA6
            0.8947,    // Growth
            0.3448     // Trend
        ],
        bias: 0.0475
    },
    FREQUENCY: {
        weights: [
            0.5869,    // Lag_1M
            -0.1462,   // Lag_2M
            -0.0865,   // Lag_3M
            0.0008,    // Lag_6M
            -0.0004,   // Lag_12M
            0.3990,    // MA6
            0.8568,    // Growth
            0.5836     // Trend
        ],
        bias: 0.1106
    },
    ENTERTAINMENT: {
        weights: [
            0.8536,    // Lag_1M
            -0.0488,   // Lag_2M
            -0.0377,   // Lag_3M
            -0.0059,   // Lag_6M
            -0.0067,   // Lag_12M
            0.1459,    // MA6
            0.9404,    // Growth
            0.1873     // Trend
        ],
        bias: 0.0119
    },
    FOOD: {
        weights: [
            0.7334,    // Lag_1M
            -0.1004,   // Lag_2M
            -0.0753,   // Lag_3M
            -0.0111,   // Lag_6M
            -0.0078,   // Lag_12M
            0.2698,    // MA6
            0.8992,    // Growth
            0.3444     // Trend
        ],
        bias: 0.0425
    },
    SHOPPING: {
        weights: [
            0.8064,    // Lag_1M
            -0.0657,   // Lag_2M
            -0.0510,   // Lag_3M
            -0.0115,   // Lag_6M
            -0.0103,   // Lag_12M
            0.1838,    // MA6
            0.9201,    // Growth
            0.2165     // Trend
        ],
        bias: 0.0217
    }
} as const;

export type ModelKey = keyof typeof MODELS;