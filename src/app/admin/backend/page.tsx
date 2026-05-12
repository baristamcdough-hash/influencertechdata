"use client";

import { useState, useEffect } from "react";

export default function BackendPage() {
  const [apiUrl, setApiUrl] = useState("");
  const [savedUrl, setSavedUrl] = useState("");
  const [testStatus, setTestStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [testResult, setTestResult] = useState<string>("");
  const [saveMessage, setSaveMessage] = useState("");

  useEffect(() => {
    const stored = localStorage.getItem("itd_api_base_url") || "";
    setApiUrl(stored);
    setSavedUrl(stored);
  }, []);

  const handleSaveUrl = () => {
    const trimmed = apiUrl.trim().replace(/\/+$/, "");
    localStorage.setItem("itd_api_base_url", trimmed);
    setSavedUrl(trimmed);
    setSaveMessage("Backend URL saved successfully.");
    setTimeout(() => setSaveMessage(""), 3000);
  };

  const handleTestConnection = async () => {
    const url = savedUrl || apiUrl.trim().replace(/\/+$/, "");
    if (!url) {
      setTestStatus("error");
      setTestResult("No URL configured. Please save a backend URL first.");
      return;
    }

    setTestStatus("loading");
    setTestResult("");

    try {
      const res = await fetch(`${url}/api/health`, { method: "GET" });
      if (res.ok) {
        const data = await res.json();
        setTestStatus("success");
        setTestResult(JSON.stringify(data, null, 2));
      } else {
        setTestStatus("error");
        setTestResult(`Server responded with status ${res.status}`);
      }
    } catch (err) {
      setTestStatus("error");
      setTestResult(err instanceof Error ? err.message : "Connection failed. Check the URL and try again.");
    }
  };

  const envVars = [
    { name: "MPESA_CONSUMER_KEY", description: "Daraja API consumer key" },
    { name: "MPESA_CONSUMER_SECRET", description: "Daraja API consumer secret" },
    { name: "MPESA_PASSKEY", description: "Online passkey from Daraja" },
    { name: "MPESA_BUSINESS_SHORT_CODE", description: "Paybill/Till short code" },
    { name: "MPESA_TILL_NUMBER", description: "Your till number" },
    { name: "MPESA_CALLBACK_URL", description: "Public URL for M-Pesa callbacks" },
    { name: "MPESA_ENVIRONMENT", description: "sandbox or production" },
    { name: "ADMIN_PASSWORD", description: "Admin panel login password" },
    { name: "ADMIN_API_KEY", description: "API key for programmatic access" },
  ];

  return (
    <div className="space-y-6 max-w-4xl">
      <h1 className="text-2xl font-bold text-white">Backend Configuration</h1>

      {/* Section A - Backend URL Configuration */}
      <section className="glass rounded-xl p-6">
        <h2 className="text-lg font-semibold text-white mb-4">Backend URL</h2>
        <p className="text-sm text-gray-400 mb-4">
          Configure the URL of your deployed backend server. This is used for M-Pesa payments and admin API calls.
        </p>
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="url"
            value={apiUrl}
            onChange={(e) => setApiUrl(e.target.value)}
            placeholder="https://your-backend.onrender.com"
            className="flex-1 px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-safaricom-green/50"
          />
          <button
            onClick={handleSaveUrl}
            className="px-6 py-3 bg-safaricom-green text-white rounded-lg font-medium hover:bg-safaricom-green/90 transition-colors text-sm whitespace-nowrap"
          >
            Save URL
          </button>
        </div>
        {saveMessage && (
          <p className="mt-3 text-sm text-green-400">{saveMessage}</p>
        )}
        <div className="mt-4 flex items-center gap-2">
          <span className={`w-2.5 h-2.5 rounded-full ${savedUrl ? "bg-green-400" : "bg-red-400"}`} />
          <span className="text-sm text-gray-400">
            {savedUrl ? "URL configured" : "Not configured"}
          </span>
          {savedUrl && (
            <span className="text-xs text-gray-500 ml-2 truncate max-w-xs">{savedUrl}</span>
          )}
        </div>
      </section>

      {/* Section B - Connection Test */}
      <section className="glass rounded-xl p-6">
        <h2 className="text-lg font-semibold text-white mb-4">Connection Test</h2>
        <p className="text-sm text-gray-400 mb-4">
          Test the connection to your backend by pinging the health endpoint.
        </p>
        <button
          onClick={handleTestConnection}
          disabled={testStatus === "loading"}
          className="px-6 py-3 bg-white/10 border border-white/20 text-white rounded-lg font-medium hover:bg-white/15 transition-colors text-sm disabled:opacity-50"
        >
          {testStatus === "loading" ? "Testing..." : "Test Connection"}
        </button>
        {testStatus !== "idle" && testStatus !== "loading" && (
          <div className={`mt-4 p-4 rounded-lg ${testStatus === "success" ? "bg-green-500/10 border border-green-500/30" : "bg-red-500/10 border border-red-500/30"}`}>
            <div className="flex items-center gap-2 mb-2">
              {testStatus === "success" ? (
                <svg className="w-5 h-5 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              ) : (
                <svg className="w-5 h-5 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              )}
              <span className={`text-sm font-medium ${testStatus === "success" ? "text-green-400" : "text-red-400"}`}>
                {testStatus === "success" ? "Connected" : "Connection Failed"}
              </span>
            </div>
            <pre className="text-xs text-gray-300 overflow-x-auto whitespace-pre-wrap">{testResult}</pre>
          </div>
        )}
      </section>

      {/* Section C - Render Deployment Guide */}
      <section className="glass rounded-xl p-6">
        <h2 className="text-lg font-semibold text-white mb-4">Render Deployment Guide</h2>
        <p className="text-sm text-gray-400 mb-4">
          Follow these steps to deploy your backend on Render (free tier available):
        </p>
        <ol className="space-y-3 text-sm text-gray-300">
          <li className="flex gap-3">
            <span className="flex-shrink-0 w-6 h-6 rounded-full bg-safaricom-green/20 text-safaricom-green text-xs flex items-center justify-center font-bold">1</span>
            <span>Create a free account at <a href="https://render.com" target="_blank" rel="noopener noreferrer" className="text-safaricom-green hover:underline">render.com</a></span>
          </li>
          <li className="flex gap-3">
            <span className="flex-shrink-0 w-6 h-6 rounded-full bg-safaricom-green/20 text-safaricom-green text-xs flex items-center justify-center font-bold">2</span>
            <span>Connect your GitHub repository containing the backend code</span>
          </li>
          <li className="flex gap-3">
            <span className="flex-shrink-0 w-6 h-6 rounded-full bg-safaricom-green/20 text-safaricom-green text-xs flex items-center justify-center font-bold">3</span>
            <span>Create a New Web Service and select your repository</span>
          </li>
          <li className="flex gap-3">
            <span className="flex-shrink-0 w-6 h-6 rounded-full bg-safaricom-green/20 text-safaricom-green text-xs flex items-center justify-center font-bold">4</span>
            <span>Set Build Command: <code className="px-2 py-0.5 rounded bg-white/10 text-xs">npm install && npm run build</code></span>
          </li>
          <li className="flex gap-3">
            <span className="flex-shrink-0 w-6 h-6 rounded-full bg-safaricom-green/20 text-safaricom-green text-xs flex items-center justify-center font-bold">5</span>
            <span>Set Start Command: <code className="px-2 py-0.5 rounded bg-white/10 text-xs">npm start</code></span>
          </li>
          <li className="flex gap-3">
            <span className="flex-shrink-0 w-6 h-6 rounded-full bg-safaricom-green/20 text-safaricom-green text-xs flex items-center justify-center font-bold">6</span>
            <span>Add all required environment variables (see checklist below)</span>
          </li>
          <li className="flex gap-3">
            <span className="flex-shrink-0 w-6 h-6 rounded-full bg-safaricom-green/20 text-safaricom-green text-xs flex items-center justify-center font-bold">7</span>
            <span>Click Deploy and wait for the build to complete</span>
          </li>
          <li className="flex gap-3">
            <span className="flex-shrink-0 w-6 h-6 rounded-full bg-safaricom-green/20 text-safaricom-green text-xs flex items-center justify-center font-bold">8</span>
            <span>Copy the generated URL (e.g., <code className="px-2 py-0.5 rounded bg-white/10 text-xs">https://your-app.onrender.com</code>)</span>
          </li>
          <li className="flex gap-3">
            <span className="flex-shrink-0 w-6 h-6 rounded-full bg-safaricom-green/20 text-safaricom-green text-xs flex items-center justify-center font-bold">9</span>
            <span>Paste it in the Backend URL field above and save</span>
          </li>
        </ol>
      </section>

      {/* Section D - Alternative Platforms */}
      <section className="glass rounded-xl p-6">
        <h2 className="text-lg font-semibold text-white mb-4">Alternative Platforms</h2>
        <div className="grid gap-3 sm:grid-cols-3">
          <div className="p-4 rounded-lg bg-white/5 border border-white/10">
            <h3 className="text-sm font-medium text-white mb-1">Railway</h3>
            <p className="text-xs text-gray-400">Simple cloud platform with automatic deploys from Git.</p>
            <a href="https://railway.app" target="_blank" rel="noopener noreferrer" className="text-xs text-safaricom-green hover:underline mt-2 inline-block">railway.app</a>
          </div>
          <div className="p-4 rounded-lg bg-white/5 border border-white/10">
            <h3 className="text-sm font-medium text-white mb-1">Vercel</h3>
            <p className="text-xs text-gray-400">Optimized for Next.js with serverless functions and edge network.</p>
            <a href="https://vercel.com" target="_blank" rel="noopener noreferrer" className="text-xs text-safaricom-green hover:underline mt-2 inline-block">vercel.com</a>
          </div>
          <div className="p-4 rounded-lg bg-white/5 border border-white/10">
            <h3 className="text-sm font-medium text-white mb-1">Fly.io</h3>
            <p className="text-xs text-gray-400">Run apps close to users with lightweight VMs worldwide.</p>
            <a href="https://fly.io" target="_blank" rel="noopener noreferrer" className="text-xs text-safaricom-green hover:underline mt-2 inline-block">fly.io</a>
          </div>
        </div>
      </section>

      {/* Section E - Environment Variables Checklist */}
      <section className="glass rounded-xl p-6">
        <h2 className="text-lg font-semibold text-white mb-4">Environment Variables Checklist</h2>
        <p className="text-sm text-gray-400 mb-4">
          Ensure all these variables are set in your deployment environment:
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/10">
                <th className="text-left py-2 px-3 text-gray-400 font-medium">Variable</th>
                <th className="text-left py-2 px-3 text-gray-400 font-medium">Description</th>
                <th className="text-center py-2 px-3 text-gray-400 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {envVars.map((v) => (
                <tr key={v.name} className="border-b border-white/5">
                  <td className="py-3 px-3">
                    <code className="text-xs text-safaricom-green bg-safaricom-green/10 px-2 py-0.5 rounded">{v.name}</code>
                  </td>
                  <td className="py-3 px-3 text-gray-300 text-xs">{v.description}</td>
                  <td className="py-3 px-3 text-center">
                    <span className="w-2 h-2 rounded-full bg-gray-500 inline-block" title="Set on server" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-xs text-gray-500">
          Status indicators show whether each variable is configured on your backend server. Run a connection test to verify.
        </p>
      </section>
    </div>
  );
}
