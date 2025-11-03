import { query, mutation } from "./_generated/server";
import { v } from "convex/values";

export const list = query({
  args: {},
  handler: async (ctx) => {
    const todos = await ctx.db
      .query("todos")
      .withIndex("by_order", q => q)
      .collect();
    return todos;
  }
});

export const create = mutation({
  args: { text: v.string() },
  handler: async (ctx, args) => {
    const count = await ctx.db.query("todos").count();
    const id = await ctx.db.insert("todos", {
      text: args.text,
      completed: false,
      order: count
    });
    return id;
  }
});

export const editText = mutation({
  args: { todoId: v.id("todos"), newText: v.string() },
  handler: async (ctx, args) => {
    await ctx.db.patch(args.todoId, { text: args.newText });
  }
});

export const toggle = mutation({
  args: { todoId: v.id("todos") },
  handler: async (ctx, args) => {
    const doc = await ctx.db.get(args.todoId);
    if (!doc) return;
    await ctx.db.patch(args.todoId, { completed: !doc.completed });
  }
});

export const remove = mutation({
  args: { todoId: v.id("todos") },
  handler: async (ctx, args) => {
    await ctx.db.delete(args.todoId);
  }
});

export const clearCompleted = mutation({
  args: {},
  handler: async (ctx) => {
    const completed = await ctx.db
      .query("todos")
      .withIndex("by_order", q => q)
      .filter(q => q.eq("completed", true))
      .collect();
    for (const t of completed) await ctx.db.delete(t._id);
  }
});

export const reorder = mutation({
  args: { ids: v.array(v.id("todos")) },
  handler: async (ctx, args) => {
    for (let i = 0; i < args.ids.length; i++) {
      await ctx.db.patch(args.ids[i], { order: i });
    }
  }
});
