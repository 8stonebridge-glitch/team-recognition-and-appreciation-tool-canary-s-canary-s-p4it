import { mutation } from "../_generated/server";
import { v } from "convex/values";


export const create = mutation({
  args: {
    orgId: v.string(),
    createdBy: v.string(),
  },
  returns: v.id("manage_shoutouts"),
  handler: async (ctx: any, args: any) => {
    const now = Date.now();
    return await ctx.db.insert("manage_shoutouts", {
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
    shoutoutId: v.id("manage_shoutouts"),
    status: v.string(),
  },
  returns: v.null(),
  handler: async (ctx: any, args: any) => {
    const { orgId, shoutoutId, status } = args;
    const shoutout = await ctx.db.get("manage_shoutouts", shoutoutId);
    if (!shoutout || shoutout.orgId !== orgId) {
      throw new Error("Unauthorized or shoutout not found");
    }
    await ctx.db.patch("manage_shoutouts", shoutoutId, {
      status,
      updatedAt: Date.now(),
    });
    return null;
  },
});
