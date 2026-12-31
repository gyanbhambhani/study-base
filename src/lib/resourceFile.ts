import { readFileSync } from "node:fs";
import type { Firestore } from "firebase-admin/firestore";

// Course resources from a JSON file, for servers that can't reach Firestore.
// Answers the two reads the app makes: collection("courses").get() and, on
// each course, ref.collection("exams").get(). The file is written by
// scripts/export-resources.mjs: {"courses": {"CS_61B": {"exams": {"id": {...}}}}}

type Row = Record<string, unknown>;
type Rows = Record<string, Row>;

const rowsIn = (parent: Row): ((name: string) => unknown) => (name) => ({
  get: async () => {
    const rows = (parent[name] || {}) as Rows;
    return {
      size: Object.keys(rows).length,
      docs: Object.entries(rows).map(([id, row]) => ({
        id,
        data: () => row,
        ref: { collection: rowsIn(row) },
      })),
    };
  },
});

export function openResourceFile(path: string): Firestore {
  const root = JSON.parse(readFileSync(path, "utf8")) as Row;
  return { collection: rowsIn(root) } as unknown as Firestore;
}
