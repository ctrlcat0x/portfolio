"use client";

import { type ComponentProps, ViewTransition } from "react";
import type {} from "react/canary";

export function PortfolioTransition(
  props: ComponentProps<typeof ViewTransition>,
) {
  return <ViewTransition default="none" {...props} />;
}
