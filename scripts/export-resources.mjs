// Copies the course resources from Firestore into data/resources.json, for servers that can't
// reach Firebase. Run: node --env-file=.env.local scripts/export-resources.mjs
import { writeFileSync } from "node:fs";
import { initializeApp, cert } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";

initializeApp({ credential: cert(JSON.parse(process.env.GOOGLE_CREDENTIALS_JSON)) });
const courses = {};
let n = 0;
for (const course of (await getFirestore().collection("courses").get()).docs) {
  const exams = {};
  for (const exam of (await course.ref.collection("exams").get()).docs) {
    exams[exam.id] = exam.data();
    n++;
  }
  courses[course.id] = { exams };
}
writeFileSync("data/resources.json", JSON.stringify({ courses }, null, 2) + "\n");
console.log(`${Object.keys(courses).length} courses, ${n} resources -> data/resources.json`);
process.exit(0);
