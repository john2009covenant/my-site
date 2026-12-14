import { v } from 'convex/values'
import { mutation, query } from './_generated/server'

export const list = query({
  args: {},
  handler: async (ctx) => {
    const notes = await ctx.db.query('notes').withIndex('by_createdAt').order('desc').take(50)
    return notes
  },
})

export const add = mutation({
  args: {
    author: v.string(),
    body: v.string(),
  },
  handler: async (ctx, args) => {
    const cleanAuthor = args.author.trim().slice(0, 50) || 'Anonymous'
    const cleanBody = args.body.trim().slice(0, 280)
    if (!cleanBody) {
      throw new Error('Note body cannot be empty.')
    }

    return await ctx.db.insert('notes', {
      author: cleanAuthor,
      body: cleanBody,
      createdAt: Date.now(),
    })
  },
})
