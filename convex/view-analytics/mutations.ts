import { mutation } from "../_generated/server";
import { v } from "convex/values";


export const create = mutation({
  args: {
    orgId: v.string(),
    createdBy: v.string(),
  },
  returns: v.id("view_analytics"),
  handler: async (ctx: any, args: any) => {
    const now = Date.now();
    return await ctx.db.insert("view_analytics", {
      orgId: args.orgId,
      createdBy: args.createdBy,
      createdAt: now,
      updatedAt: now,
    });
  },
});

export const updateStatus = mutation({
  args: {
    orgId: v.string(),
    analyticsId: v.id("view_analytics"),
    status: v.string(),
  },
  returns: v.null(),
  handler: async (ctx: any, args: any) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) throw new Error("Unauthenticated");

    const analytics = await ctx.db.get("view_analytics", args.analyticsId);
    if (!analytics || analytics.orgId !== args.orgId) {
      throw new Error("Unauthorized or not found");
    }

    await ctx.db.patch("view_analytics", args.analyticsId, {
      status: args.status,
      updatedAt: Date.now(),
    });
  },
});
