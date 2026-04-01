"use client";

import React from "react";
import { Badge, Card, CardHeader, CardContent } from "@aes/ui";

/**
 * Props for the StatusBadge component.
 */
interface StatusBadgeProps {
  /**
   * The status of the shoutout.
   */
  status: "pending" | "approved" | "rejected";

  /**
   * Optional className for additional styling.
   */
  className?: string;
}

/**
 * StatusBadge component to display the status of a shoutout.
 * 
 * @param {StatusBadgeProps} props - The props for the component.
 * @returns A Badge component displaying the status.
 */
const StatusBadge: React.FC<StatusBadgeProps> = ({ status, className }) => {
  let statusColor: string;

  switch (status) {
    case "approved":
      statusColor = "green";
      break;
    case "rejected":
      statusColor = "red";
      break;
    case "pending":
    default:
      statusColor = "yellow";
      break;
  }

  return (
    <Card className={className}>
      <CardHeader>
        <Badge color={statusColor}>{status}</Badge>
      </CardHeader>
      <CardContent>
        <p>Status: {status}</p>
      </CardContent>
    </Card>
  );
};

export default StatusBadge;
