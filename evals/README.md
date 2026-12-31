# Evals

`promptfooconfig.yaml` has 16 questions for the StudyBase tutor. Ghost's agents wrote it to test Ghost's evals step. Replace it with questions real students ask.

Run it against the app with [promptfoo](https://promptfoo.dev), from this folder:

```
STUDYBASE_URL=http://localhost:3000 npx promptfoo@latest eval
```

It asks `POST /api/chat`, like the chat page does. No question needs the Firebase course database, so it also works on a server without one.

Most answers are checked by exact words or numbers. The `llm-rubric` ones need a judge model, which promptfoo takes from your own API key. Three questions ask for something the app can't know. The right answer is to say so.
