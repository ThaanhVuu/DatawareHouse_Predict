"use client";

import {
    ResponsiveContainer,
    Treemap,
    Tooltip,
} from "recharts";

/**
 * Data chuẩn từ API
 */
export interface MapTreeItem {
    value: string;
    number: number;
}

/**
 * Treemap node tương thích Recharts
 * (Recharts KHÔNG export type chính thức)
 */
interface TreemapNode {
    name: string;
    value: number;
    children?: TreemapNode[];
    [key: string]: unknown;
}

interface ReusableMapTreeProps {
    data: MapTreeItem[];
    height?: number;
    valueFormatter?: (value: number) => string;
}

interface MapTreeTooltipProps {
    active?: boolean;
    payload?: readonly unknown[];
    formatter: (value: number) => string;
}

/**
 * Type guard
 */
function isTreemapNode(node: unknown): node is TreemapNode {
    return (
        typeof node === "object" &&
        node !== null &&
        "name" in node &&
        "value" in node &&
        typeof (node as { value: unknown }).value === "number"
    );
}

/**
 * Tooltip custom
 */
function MapTreeTooltip({
                            active,
                            payload,
                            formatter,
                        }: MapTreeTooltipProps) {
    if (!active || !payload || payload.length === 0) return null;

    const first = payload[0];
    if (
        typeof first !== "object" ||
        first === null ||
        !("payload" in first)
    ) {
        return null;
    }

    const node = (first as { payload: unknown }).payload;

    if (!isTreemapNode(node)) return null;

    return (
        <div
            style={{
                background: "#fff",
                padding: "8px 12px",
                borderRadius: 6,
                boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
            }}
        >
            <div style={{ fontWeight: 600, marginBottom: 4 }}>
                {node.name}
            </div>
            <div>{formatter(node.value)}</div>
        </div>
    );
}

/**
 * Reusable Treemap
 */
export function ReusableMapTree({
                                    data,
                                    height = 400,
                                    valueFormatter = (value: number) =>
                                        value.toLocaleString("vi-VN", {
                                            style: "currency",
                                            currency: "VND",
                                            maximumFractionDigits: 0,
                                        }),
                                }: ReusableMapTreeProps) {
    const treemapData: readonly TreemapNode[] = data.map(item => ({
        name: item.value,
        value: item.number,
    }));

    if (treemapData.length === 0) {
        return (
            <div
                style={{
                    height,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#999",
                }}
            >
                No data
            </div>
        );
    }

    return (
        <ResponsiveContainer width="100%" height={height}>
            <Treemap
                data={treemapData}
                dataKey="value"
                nameKey="name"
                aspectRatio={4 / 3}
                stroke="#ffffff"
            >
                <Tooltip
                    content={(props) => (
                        <MapTreeTooltip
                            active={props.active}
                            payload={props.payload}
                            formatter={valueFormatter}
                        />
                    )}
                />
            </Treemap>
        </ResponsiveContainer>
    );
}
