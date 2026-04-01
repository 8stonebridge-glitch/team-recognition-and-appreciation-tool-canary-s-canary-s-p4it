"use client";

import React from "react";
import { Badge } from "@aes/ui";

/**
 * Props for the StatusBadge component.
 */
interface StatusBadgeProps {
  /**
   * The status to display within the badge.
   */
  status: string;
}

/**
 * StatusBadge component to display the status of a shoutout.
 * Utilizes the Badge component from @aes/ui for consistent styling.
 *
 * @param {StatusBadgeProps} props - The props for the component.
 * @returns The rendered StatusBadge component.
 */
const StatusBadge: React.FC<StatusBadgeProps> = ({ status }) => {
  return <Badge>{status}</Badge>;
};

export default StatusBadge;
