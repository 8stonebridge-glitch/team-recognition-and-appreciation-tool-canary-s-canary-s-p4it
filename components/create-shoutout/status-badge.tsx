"use client";

import React from "react";
import { Badge, Card, CardHeader, CardContent } from "@aes/ui";

/**
 * Props for the StatusBadge component.
 */
interface StatusBadgeProps {
  /**
   * The status to display on the badge.
   */
  status: "pending" | "approved" | "rejected";
}

/**
 * StatusBadge component for displaying the status of a shoutout.
 * 
 * @param {StatusBadgeProps} props - The props for the component.
 * @returns The StatusBadge component.
 */
const StatusBadge: React.FC<StatusBadgeProps> = ({ status }) => {
  /**
   * Determines the color of the badge based on the status.
   * 
   * @param {string} status - The status of the shoutout.
   * @returns The color for the badge.
   */
  const getBadgeColor = (status: string) => {
    switch (status) {
      case "approved":
        return "green";
      case "rejected":
        return "red";
      default:
        return "gray";
    }
  };

  return (
    <Card>
      <CardHeader>
        <Badge color={getBadgeColor(status)}>{status}</Badge>
      </CardHeader>
      <CardContent>
        {/* Additional content can be added here if needed */}
      </CardContent>
    </Card>
  );
};

export default StatusBadge;
