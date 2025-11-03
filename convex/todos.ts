import { query, mutation } from "./_generated/server";
import type { DatabaseReader, DatabaseWriter } from "./_generated/server";
import type { Id } from "./_generated/dataModel";
import { v } from "convex/values";

type Db = DatabaseReader | DatabaseWriter;

async function getExtremeOrder(
  db: Db,
  direction: "min" | "max",
  excludeId?: Id<"todos">
) {
  const todos = await db
    .query("todos")
    .withIndex("by_order", q => q)
    .collect();
  let target: number | null = null;

  for (const todo of todos) {
    if (excludeId && todo._id === excludeId) continue;
    const orderValue =
      typeof todo.order === "number" ? todo.order : 0;

    if (target === null) {
      target = orderValue;
      continue;
    }

    target =
      direction === "min"
        ? Math.min(target, orderValue)
        : Math.max(target, orderValue);
  }

  return target;
}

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
    const minOrder = await getExtremeOrder(ctx.db, "min");
    const id = await ctx.db.insert("todos", {
      text: args.text,
      completed: false,
      order: minOrder === null ? 0 : minOrder - 1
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
    const completing = !doc.completed;

    if (completing) {
      const maxOrder = await getExtremeOrder(ctx.db, "max", args.todoId);
      await ctx.db.patch(args.todoId, {
        completed: true,
        order: maxOrder === null ? 0 : maxOrder + 1
      });
    } else {
      const minOrder = await getExtremeOrder(ctx.db, "min", args.todoId);
      await ctx.db.patch(args.todoId, {
        completed: false,
        order: minOrder === null ? 0 : minOrder - 1
      });
    }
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
