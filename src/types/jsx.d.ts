/**
 * The animation engine selects elements by the custom attributes the original
 * design used (`stagger-scroll`, `tag-slide`, `trail-image`...). React passes
 * unknown lowercase attributes straight to the DOM; these declarations let TSX
 * accept them.
 */
import type {} from "react";

declare module "react" {
  interface HTMLAttributes<T> {
    "stagger-page"?: "letter" | "word" | "line";
    "stagger-scroll"?: "letter" | "word" | "line";
    "tag-slide"?: "up" | "down";
    "loading-overlay"?: "true";
    "trail-image"?: "component" | "list";
    "trail-image-threshold"?: string;
    "trail-image-opacity-from"?: string;
    "trail-image-opacity-to"?: string;
    "trail-image-scale-from"?: string;
    "trail-image-scale-to"?: string;
    "trail-image-main-duration"?: string;
    "trail-image-main-ease"?: string;
    "trail-image-fade-out-duration"?: string;
    "trail-image-fade-out-delay"?: string;
    "trail-image-fade-out-ease"?: string;
    "trail-image-reset-index"?: string;
    "trail-image-reset-index-delay"?: string;
  }
}
