import { createServer, Model, Response } from "miragejs";

const sampleDiaries = [
  {
    id: "1",
    title: "Morning clarity",
    subtitle: "A fresh start with gratitude",
    content: "<p>Today I woke up grateful for the small moments. I chose to take a long walk, journal my plan, and keep my energy steady.</p>",
    category: "Wellness",
    tags: ["gratitude", "health"],
    favorite: true,
    mood: "✨",
    createdAt: "2026-06-07T08:45:00.000Z",
    updatedAt: "2026-06-07T08:45:00.000Z",
  },
  {
    id: "2",
    title: "Chapter on design",
    subtitle: "UI ideas for a premium app",
    content: "<p>The interface should feel soft, modern, and friendly. Glass cards, calm gradients, and clear action states will keep the diary experience premium.</p>",
    category: "Work",
    tags: ["design", "productivity"],
    favorite: false,
    mood: "💡",
    createdAt: "2026-06-08T10:12:00.000Z",
    updatedAt: "2026-06-08T10:12:00.000Z",
  },
  {
    id: "3",
    title: "Evening reflection",
    subtitle: "Looking back with compassion",
    content: "<p>I rewound the day and noticed how calm progress feels when I keep moving steadily toward my goals.</p>",
    category: "Mindset",
    tags: ["reflection", "growth"],
    favorite: false,
    mood: "🌙",
    createdAt: "2026-06-08T20:30:00.000Z",
    updatedAt: "2026-06-08T20:30:00.000Z",
  },
];

export function makeServer({ environment = "development" } = {}) {
  return createServer({
    environment,
    models: {
      user: Model,
      diary: Model,
    },

    seeds(server) {
      server.create("user", {
        id: "user-1",
        name: "Aisha",
        email: "aisha@diaryflow.app",
        password: "Diary123!",
      });

      sampleDiaries.forEach((item) => server.create("diary", item));
    },

    routes() {
      this.namespace = "api";
      this.timing = 700;

      this.post("/auth/login", (schema, request) => {
        const attrs = JSON.parse(request.requestBody);
        const user = schema.users.findBy({ email: attrs.email });

        if (!user || user.password !== attrs.password) {
          return new Response(401, {}, { error: "Email or password is invalid." });
        }

        return {
          token: "diaryflow-token-2026",
          user: { id: user.id, name: user.name, email: user.email },
        };
      });

      this.post("/auth/signup", (schema, request) => {
        const attrs = JSON.parse(request.requestBody);
        const existing = schema.users.findBy({ email: attrs.email });

        if (existing) {
          return new Response(409, {}, { error: "Email already exists." });
        }

        const user = schema.users.create({
          id: `user-${Date.now()}`,
          name: attrs.name,
          email: attrs.email,
          password: attrs.password,
        });

        return {
          token: "diaryflow-token-2026",
          user: { id: user.id, name: user.name, email: user.email },
        };
      });

      this.get("/diaries", (schema, request) => {
        const auth = request.requestHeaders.Authorization;
        if (!auth?.includes("diaryflow-token")) {
          return new Response(401, {}, { error: "Not authorized." });
        }
        return schema.diaries.all().models;
      });

      this.post("/diaries", (schema, request) => {
        const auth = request.requestHeaders.Authorization;
        if (!auth?.includes("diaryflow-token")) {
          return new Response(401, {}, { error: "Not authorized." });
        }

        const attrs = JSON.parse(request.requestBody);
        const now = new Date().toISOString();
        const diary = schema.diaries.create({
          id: `${Date.now()}`,
          ...attrs,
          createdAt: now,
          updatedAt: now,
        });

        return diary.attrs;
      });

      this.put("/diaries/:id", (schema, request) => {
        const auth = request.requestHeaders.Authorization;
        if (!auth?.includes("diaryflow-token")) {
          return new Response(401, {}, { error: "Not authorized." });
        }

        const id = request.params.id;
        const attrs = JSON.parse(request.requestBody);
        const diary = schema.diaries.find(id);

        if (!diary) {
          return new Response(404, {}, { error: "Diary entry not found." });
        }

        diary.update({ ...attrs, updatedAt: new Date().toISOString() });
        return diary.attrs;
      });

      this.patch("/diaries/:id/favorite", (schema, request) => {
        const auth = request.requestHeaders.Authorization;
        if (!auth?.includes("diaryflow-token")) {
          return new Response(401, {}, { error: "Not authorized." });
        }

        const id = request.params.id;
        const attrs = JSON.parse(request.requestBody);
        const diary = schema.diaries.find(id);

        if (!diary) {
          return new Response(404, {}, { error: "Diary entry not found." });
        }

        diary.update({ favorite: attrs.favorite, updatedAt: new Date().toISOString() });
        return diary.attrs;
      });

      this.delete("/diaries/:id", (schema, request) => {
        const auth = request.requestHeaders.Authorization;
        if (!auth?.includes("diaryflow-token")) {
          return new Response(401, {}, { error: "Not authorized." });
        }

        const id = request.params.id;
        const diary = schema.diaries.find(id);

        if (!diary) {
          return new Response(404, {}, { error: "Diary entry not found." });
        }

        diary.destroy();
        return new Response(204);
      });
    },
  });
}
