"use client";

import React from "react";
import { Badge, Card, CardContent, CardHeader } from "@aes/ui";

interface StatusBadgeProps {
  status: "active" | "inactive" | "pending";
  title: string;
  description: string;
}

/**
 * StatusBadge component for displaying the status of analytics.
 * 
 * @param {StatusBadgeProps} props - The props for the component.
 * @param {"active" | "inactive" | "pending"} props.status - The current status of the analytics.
 * @param {string} props.title - The title of the analytics section.
 * @param {string} props.description - A brief description of the analytics.
 * @returns A card component displaying the analytics status.
 */
const StatusBadge: React.FC<StatusBadgeProps> = ({ status, title, description }) => {
  return (
    <Card>
      <CardHeader>
        <h2>{title}</h2>
      </CardHeader>
      <CardContent>
        <Badge>{status}</Badge>
        <p>{description}</p>
      </CardContent>
    </Card>
  );
};

export default StatusBadge;
