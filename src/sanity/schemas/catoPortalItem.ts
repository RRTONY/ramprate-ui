import { defineField, defineType } from "sanity";

export default defineType({
  name: "catoPortalItem",
  title: "Cato Portal Item",
  type: "document",
  fields: [
    defineField({
      name: "kind",
      title: "Kind",
      type: "string",
      options: { list: ["response", "entry", "meeting", "change"] },
    }),
    defineField({ name: "key", title: "Key", type: "string" }),
    defineField({ name: "thread", title: "Thread", type: "string" }),
    defineField({ name: "label", title: "Label", type: "string" }),
    defineField({ name: "value", title: "Value", type: "text" }),
    defineField({ name: "prev", title: "Previous value", type: "text" }),
    defineField({ name: "author", title: "Author", type: "string" }),
    defineField({ name: "at", title: "At", type: "datetime" }),
    defineField({ name: "editedBy", title: "Edited by", type: "string" }),
    defineField({ name: "editedAt", title: "Edited at", type: "datetime" }),
    defineField({ name: "archived", title: "Archived", type: "boolean" }),
  ],
  preview: { select: { title: "key", subtitle: "author" } },
});
