import { query, mutation } from "./_generated/server";
import { v } from "convex/values";

export const list = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query("guestbook").order("desc").take(25);
  },
});

export const sign = mutation({
  args: { name: v.string(), message: v.string() },
  handler: async (ctx, { name, message }) => {
    const cleanName = name.trim().slice(0, 40);
    const cleanMessage = message.trim().slice(0, 280);
    if (!cleanName || !cleanMessage) {
      throw new Error("Both name and message are required.");
    }
    await ctx.db.insert("guestbook", {
      name: cleanName,
      message: cleanMessage,
    });
  },
});
