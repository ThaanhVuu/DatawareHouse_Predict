// components/kpi/kpiCard.styles.ts

export type KpiSize = "sm" | "md" | "lg";
export type KpiVariant = "default" | "outlined" | "flat";
export type KpiColor = "primary" | "success" | "info" | "warning" | "danger";
/* ===== Base ===== */

export const KPI_CARD_BASE =
    "h-100 rounded-3 shadow";

/* ===== Variant ===== */

export const KPI_CARD_VARIANT: Record<KpiVariant, string> = {
    default: "card border-0 shadow-sm",
    outlined: "card border shadow-none",
    flat: "card border-0 shadow-none bg-light",
};

/* ===== Body padding theo size ===== */

export const KPI_CARD_BODY_SIZE: Record<KpiSize, string> = {
    sm: "card-body p-3",
    md: "card-body p-4",
    lg: "card-body p-5",
};

/* ===== Typography theo size ===== */

export const KPI_LABEL_SIZE: Record<KpiSize, string> = {
    sm: "text-muted text-uppercase fw-semibold small",
    md: "text-muted text-uppercase fw-semibold",
    lg: "text-muted text-uppercase fw-semibold fs-6",
};

export const KPI_VALUE_SIZE: Record<KpiSize, string> = {
    sm: "fw-bold fs-6 mb-1",
    md: "fw-bold fs-5 mb-1",
    lg: "fw-bold fs-4 mb-2",
};

/* ===== Icon ===== */

export const KPI_ICON_BASE =
    "d-flex align-items-center justify-content-center rounded-3";

export const KPI_ICON_SIZE: Record<KpiSize, string> = {
    sm: "p-2",
    md: "p-2",
    lg: "p-3",
};

export const KPI_ICON_COLOR: Record<KpiColor, string> = {
    primary: "bg-primary bg-opacity-10 text-primary",
    success: "bg-success bg-opacity-10 text-success",
    info: "bg-info bg-opacity-10 text-info",
    warning: "bg-warning bg-opacity-10 text-warning",
    danger: "bg-danger bg-opacity-10 text-danger",
};
