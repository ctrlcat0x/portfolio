"use client";

import { type ComponentProps, ViewTransition } from "react";
import type {} from "react/canary";

export function PortfolioTransition(
  props: ComponentProps<typeof ViewTransition>,
) {
  const skipCareer = (value: typeof props.enter) =>
    typeof value === "string"
      ? { "portfolio-career": "none", default: value }
      : value;

  return (
    <ViewTransition
      default="none"
      {...props}
      enter={skipCareer(props.enter)}
      exit={skipCareer(props.exit)}
      share={skipCareer(props.share)}
    />
  );
}
