import { useState } from "react";
import Loader from "./Loader";
import Card from "./UI/Card";

export default function ResumeParser() {
  const [loading, setLoading] = useState(false);
  const [parsed, setParsed] = useState("");

  async function handleFile(e) {
    const file = e.target.files[0];
    if (!file) return;

    setLoading(true);

    const text = await window.parseResume(file);
    setParsed(text);

    setLoading(false);
  }

  return (
    <section className="py-20 px-6 bg-slate-50">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold mb-6">AI Resume Parser 2.0</h2>

        <Card>
          <input type="file" accept=".pdf,.doc,.docx" onChange={handleFile} />

          {loading && <Loader />}

          {parsed && (
            <textarea
              className="w-full mt-4 p-4 border rounded-lg"
              rows={10}
              value={parsed}
              readOnly
            />
          )}
        </Card>
      </div>
    </section>
  );
}
