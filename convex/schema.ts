import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  shoutouts: defineTable({
    orgId: v.string(),
    createdBy: v.string(),
    recipientId: v.string(),
    message: v.string(),
    createdAt: v.number(),
    updatedAt: v.number(),
  })
    .index("by_org", ["orgId"])
    .index("by_recipient", ["recipientId"]),

  shoutout_analytics: defineTable({
    orgId: v.string(),
    createdBy: v.string(),
    totalShoutouts: v.number(),
    engagementLevel: v.number(),
    createdAt: v.number(),
    updatedAt: v.number(),
  })
    .index("by_org", ["orgId"]),

  audit_logs: defineTable({
    action: v.string(),
    userId: v.string(),
    orgId: v.string(),
    resourceType: v.string(),
    resourceId: v.string(),
    details: v.optional(v.string()),
    createdAt: v.number(),
  })
    .index("by_org", ["orgId"])
    .index("by_user", ["userId"]),
});
