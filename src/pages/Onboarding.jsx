import React, { useState } from 'react';
import { quantumResumeParser } from '../utils/resumeParser.js';


const educationOptions = [
  'High School',
  'Undergraduate',
  'Associate',
  'Bootcamp',
  'Trade School',
  'Self‑taught',
  'Graduate / Masters',
  'PhD',
];

const skillOptions = ['C#', 'JavaScript', 'React', 'HTML', 'CSS', 'Python', 'SQL', 'Customer Service'];

export default function Onboarding() {
  const [step, setStep] = useState(1);
  const [profile, setProfile] = useState({
    name: '',
    headline: '',
    educationLevel: '',
    skills: [],
    workEnv: 'Hybrid',
    culture: 'Collaborative',
  });
  const [resumeFile, setResumeFile] = useState(null);

  function next() {
    setStep((s) => Math.min(s + 1, 4));
  }

  function back() {
    setStep((s) => Math.max(s - 1, 1));
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setProfile((p) => ({ ...p, [name]: value }));
  }

  function handleSkillToggle(skill) {
    setProfile((p) => {
      const exists = p.skills.includes(skill);
      return {
        ...p,
        skills: exists ? p.skills.filter((s) => s !== skill) : [...p.skills, skill],
      };
    });
  }

 function handleResumeUpload(e) {
  const file = e.target.files[0];
  setResumeFile(file || null);

  if (!file) return;

  const reader = new FileReader();
  reader.onload = (event) => {
    const text = event.target.result;
    const parsed = quantumResumeParser(text);

    setProfile((p) => ({
      ...p,
      headline: p.headline || 'AI‑parsed: Software / AI Intern',
      skills: parsed.skills.length ? parsed.skills : p.skills,
      educationLevel: parsed.education || p.educationLevel,
    }));
  };

  reader.readAsText(file);
}

  return (
    <div className="grid gap-8 md:grid-cols-[2fr,1.4fr]">
      <section className="space-y-6">
        <h1 className="text-2xl font-semibold tracking-tight">Create your profile</h1>
        <p className="text-sm text-slate-300">
          Fixed onboarding: full education options, editable AI parsing, and a clear Smart Card preview.
        </p>

        <div className="flex items-center gap-2 text-xs text-slate-400">
          <span className={step >= 1 ? 'text-indigo-400' : ''}>1. Basics</span>
          <span>›</span>
          <span className={step >= 2 ? 'text-indigo-400' : ''}>2. Education</span>
          <span>›</span>
          <span className={step >= 3 ? 'text-indigo-400' : ''}>3. Skills & Resume</span>
          <span>›</span>
          <span className={step >= 4 ? 'text-indigo-400' : ''}>4. Work Style</span>
        </div>

        {step === 1 && (
          <div className="space-y-4 rounded-xl border border-slate-800 bg-slate-900/60 p-4">
            <h2 className="text-sm font-semibold">Basic info</h2>
            <div className="space-y-2 text-sm">
              <label className="block">
                Name
                <input
                  name="name"
                  value={profile.name}
                  onChange={handleChange}
                  className="mt-1 w-full rounded-md border border-slate-700 bg-slate-950 px-3 py-2 text-sm"
                  placeholder="Adeel Shah"
                />
              </label>
              <label className="block">
                Headline
                <input
                  name="headline"
                  value={profile.headline}
                  onChange={handleChange}
                  className="mt-1 w-full rounded-md border border-slate-700 bg-slate-950 px-3 py-2 text-sm"
                  placeholder="AI‑focused CS undergrad looking for SWE / ML roles"
                />
              </label>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4 rounded-xl border border-slate-800 bg-slate-900/60 p-4">
            <h2 className="text-sm font-semibold">Education</h2>
            <p className="text-xs text-slate-400">
              Unlike the current site, this includes undergrad and non‑traditional paths.
            </p>
            <select
              name="educationLevel"
              value={profile.educationLevel}
              onChange={handleChange}
              className="mt-2 w-full rounded-md border border-slate-700 bg-slate-950 px-3 py-2 text-sm"
            >
              <option value="">Select education level</option>
              {educationOptions.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-4 rounded-xl border border-slate-800 bg-slate-900/60 p-4">
            <h2 className="text-sm font-semibold">Skills & Resume</h2>
            <p className="text-xs text-slate-400">
              Upload your resume, then correct anything the AI gets wrong.
            </p>
            <div className="space-y-3 text-sm">
              <label className="block">
                Resume upload
                <input
                  type="file"
                  accept=".pdf,.doc,.docx"
                  onChange={handleResumeUpload}
                  className="mt-1 w-full text-xs text-slate-300"
                />
              </label>
              {resumeFile && (
                <p className="text-xs text-emerald-400">
                  Loaded <span className="font-medium">{resumeFile.name}</span> — fields are editable.
                </p>
              )}
              <div>
                <p className="mb-1 text-xs text-slate-300">Select your skills</p>
                <div className="flex flex-wrap gap-2">
                  {skillOptions.map((skill) => {
                    const active = profile.skills.includes(skill);
                    return (
                      <button
                        key={skill}
                        type="button"
                        onClick={() => handleSkillToggle(skill)}
                        className={`rounded-full border px-3 py-1 text-xs ${
                          active
                            ? 'border-indigo-400 bg-indigo-500/20 text-indigo-200'
                            : 'border-slate-700 bg-slate-950 text-slate-200'
                        }`}
                      >
                        {skill}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="space-y-4 rounded-xl border border-slate-800 bg-slate-900/60 p-4">
            <h2 className="text-sm font-semibold">Work style & culture</h2>
            <div className="grid gap-3 text-sm md:grid-cols-2">
              <label className="block">
                Preferred work environment
                <select
                  name="workEnv"
                  value={profile.workEnv}
                  onChange={handleChange}
                  className="mt-1 w-full rounded-md border border-slate-700 bg-slate-950 px-3 py-2 text-sm"
                >
                  <option>Onsite</option>
                  <option>Hybrid</option>
                  <option>Remote</option>
                </select>
              </label>
              <label className="block">
                Culture preference
                <select
                  name="culture"
                  value={profile.culture}
                  onChange={handleChange}
                  className="mt-1 w-full rounded-md border border-slate-700 bg-slate-950 px-3 py-2 text-sm"
                >
                  <option>Collaborative</option>
                  <option>Independent</option>
                  <option>Fast‑paced</option>
                  <option>Structured</option>
                </select>
              </label>
            </div>
          </div>
        )}

        <div className="flex justify-between pt-2 text-sm">
          <button
            type="button"
            onClick={back}
            disabled={step === 1}
            className="rounded-md border border-slate-700 px-3 py-1 text-slate-300 disabled:opacity-40"
          >
            Back
          </button>
          <button
            type="button"
            onClick={next}
            className="rounded-md bg-indigo-500 px-4 py-1 font-medium text-slate-50 hover:bg-indigo-400"
          >
            {step === 4 ? 'Finish' : 'Next'}
          </button>
        </div>
      </section>

      <aside className="space-y-4">
        <SmartCardPreview profile={profile} />
      </aside>
    </div>
  );
}
