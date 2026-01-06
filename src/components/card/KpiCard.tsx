import {ReactNode} from "react";
import {
    KPI_CARD_BASE,
    KPI_CARD_VARIANT,
    KPI_CARD_BODY_SIZE,
    KPI_LABEL_SIZE,
    KPI_VALUE_SIZE,
    KPI_ICON_BASE,
    KPI_ICON_SIZE,
    KPI_ICON_COLOR,
    KpiSize,
    KpiVariant,
} from "./kpiCard.styles";

export interface KpiCardProps {
    label: string;
    value: ReactNode;
    description?: ReactNode;
    icon?: ReactNode;
    color?: "primary" | "success" | "info" | "warning" | "danger";
    size?: KpiSize;
    variant?: KpiVariant;
    bootClass?: string
}

export function KpiCard({
                            label,
                            value,
                            description,
                            icon,
                            color = "primary",
                            size = "md",
                            variant = "default",
                            bootClass = "",
                        }: KpiCardProps) {
    return (
        <div
            className={`${KPI_CARD_BASE} ${KPI_CARD_VARIANT[variant]} ${bootClass}`}
        >
            <div className={KPI_CARD_BODY_SIZE[size]}>
                {/* Header */}
                <div className="d-flex align-items-center justify-content-between mb-3">
                    <h6 className={KPI_LABEL_SIZE[size]}>{label}</h6>

                    {icon && (
                        <div
                            className={`${KPI_ICON_BASE} ${KPI_ICON_SIZE[size]} ${KPI_ICON_COLOR[color]}`}
                        >
                            {icon}
                        </div>
                    )}
                </div>

                {/* Value */}
                <div className={KPI_VALUE_SIZE[size]}>{value}</div>

                {/* Description */}
                {description && (
                    <small className="text-muted">{description}</small>
                )}
            </div>
        </div>
    );
}
