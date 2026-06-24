import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Terminal, Send, Key, Info, Upload, Trash2, FileText } from 'lucide-react';
import { useAuth } from '@clerk/clerk-react';
import api from '@/lib/api';
import CLIENT_ENDPOINTS_DATA from '../data/endpointsData';
import EndpointList from '../components/EndpointList';
import ResponseViewer from '../components/ResponseViewer';

/**
 * Client API Sandbox — Swagger-like interactive playground for all client-facing endpoints.
 * Only available in development mode.
 */
const ApiSandbox = () => {
  const { isSignedIn } = useAuth();

  const [selectedEndpoint, setSelectedEndpoint] = useState(CLIENT_ENDPOINTS_DATA[0].endpoints[0]);
  const [pathParams, setPathParams] = useState({});
  const [requestBody, setRequestBody] = useState('');
  const [selectedFile, setSelectedFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [responseState, setResponseState] = useState({
    status: null,
    statusText: '',
    response: null,
    headers: null,
  });

  useEffect(() => {
    document.title = '11-Planet | Client API Sandbox';
  }, []);

  useEffect(() => {
    setResponseState({ status: null, statusText: '', response: null, headers: null });
    setSelectedFile(null);

    // Extract route params like :id
    const paramMatches = selectedEndpoint.path.match(/:[a-zA-Z0-9]+/g);
    if (paramMatches) {
      const paramsObj = {};
      paramMatches.forEach((m) => { paramsObj[m.replace(':', '')] = ''; });
      setPathParams(paramsObj);
    } else {
      setPathParams({});
    }

    setRequestBody(
      selectedEndpoint.bodyTemplate
        ? JSON.stringify(selectedEndpoint.bodyTemplate, null, 2)
        : ''
    );
  }, [selectedEndpoint]);

  const handleExecute = async () => {
    setLoading(true);
    setResponseState({ status: null, statusText: '', response: null, headers: null });

    // Resolve path params
    let resolvedPath = selectedEndpoint.path;
    Object.keys(pathParams).forEach((key) => {
      resolvedPath = resolvedPath.replace(`:${key}`, pathParams[key] || `:${key}`);
    });

    let parsedBody = null;
    if (requestBody.trim()) {
      try {
        parsedBody = JSON.parse(requestBody);
      } catch {
        setResponseState({
          status: 400,
          statusText: 'Bad Request',
          response: { error: 'Invalid JSON body. Check your syntax.' },
          headers: null,
        });
        setLoading(false);
        return;
      }
    }

    if (selectedEndpoint.requiresFileUpload && selectedEndpoint.fileRequired && !selectedFile) {
      setResponseState({
        status: 400,
        statusText: 'Bad Request',
        response: { error: `File upload is required for this request. Please select a file for key '${selectedEndpoint.fileField}'.` },
        headers: null,
      });
      setLoading(false);
      return;
    }

    let requestData;
    const headers = {};

    if (selectedEndpoint.requiresFileUpload) {
      const formData = new FormData();
      if (parsedBody) {
        Object.entries(parsedBody).forEach(([key, value]) => {
          if (typeof value === 'object' && value !== null) {
            formData.append(key, JSON.stringify(value));
          } else {
            formData.append(key, value);
          }
        });
      }
      if (selectedFile) {
        formData.append(selectedEndpoint.fileField, selectedFile);
      }
      requestData = formData;
      headers['Content-Type'] = 'multipart/form-data';
    } else {
      requestData = parsedBody;
    }

    try {
      const res = await api({
        method: selectedEndpoint.method,
        url: resolvedPath,
        data: requestData,
        headers,
      });
      setResponseState({
        status: res.status,
        statusText: res.statusText,
        response: res.data,
        headers: res.headers,
      });
    } catch (error) {
      if (error.response) {
        setResponseState({
          status: error.response.status,
          statusText: error.response.statusText,
          response: error.response.data,
          headers: error.response.headers,
        });
      } else {
        setResponseState({
          status: 0,
          statusText: 'Network Error',
          response: { error: error.message || 'Could not reach the server.' },
          headers: null,
        });
      }
    } finally {
      setLoading(false);
    }
  };

  const METHOD_COLORS = {
    GET:    'bg-emerald-500/10 text-emerald-500 border-emerald-500/20',
    POST:   'bg-sky-500/10 text-sky-500 border-sky-500/20',
    PATCH:  'bg-amber-500/10 text-amber-500 border-amber-500/20',
    DELETE: 'bg-rose-500/10 text-rose-500 border-rose-500/20',
  };

  return (
    <motion.main
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="min-h-screen bg-background px-4 py-8 md:px-10 lg:px-16"
      id="client-sandbox-main"
    >
      {/* ── Header ──────────────────────────────────────────── */}
      <header className="mb-8" id="sandbox-header">
        <div className="flex items-center gap-3 mb-1">
          <div className="p-2.5 rounded-xl bg-primary/10 border border-primary/20">
            <Terminal className="w-6 h-6 text-primary" />
          </div>
          <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight text-foreground">
            Client API Sandbox
          </h1>
        </div>
        <p className="text-sm text-muted-foreground mt-1 pl-1">
          Interactive testing playground for all public &amp; authenticated client-facing API endpoints.
        </p>
        <div className="mt-3 flex items-center gap-2 text-xs text-muted-foreground bg-muted/30 border border-border/40 rounded-xl px-4 py-2.5 w-fit">
          <Info className="w-3.5 h-3.5 shrink-0" />
          <span>File upload endpoints are fully supported in-browser. Select an endpoint requiring files and attach a document directly.</span>
        </div>
      </header>

      {/* ── Main Grid ───────────────────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* Left — Endpoint Directory */}
        <div className="lg:col-span-1">
          <div className="rounded-2xl border border-border/50 bg-card p-5 shadow-sm">
            <h3 className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-4">
              API Endpoints
            </h3>
            <EndpointList
              endpoints={CLIENT_ENDPOINTS_DATA}
              selectedEndpoint={selectedEndpoint}
              onSelectEndpoint={setSelectedEndpoint}
            />
          </div>
        </div>

        {/* Right — Request Builder + Response */}
        <div className="lg:col-span-2 space-y-5">

          {/* Request Builder */}
          <div className="rounded-2xl border border-border/50 bg-card p-6 md:p-8 space-y-5 shadow-sm" id="sandbox-request-builder">

            {/* Endpoint info bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/50 pb-4">
              <div className="flex items-center gap-3">
                <span className={`px-2.5 py-1 text-[10px] font-black rounded-lg border uppercase tracking-wider ${METHOD_COLORS[selectedEndpoint.method] || ''}`}>
                  {selectedEndpoint.method}
                </span>
                <code className="text-xs font-bold text-foreground bg-muted/30 px-3 py-1.5 rounded-xl border border-border/50">
                  /api{selectedEndpoint.path}
                </code>
              </div>
              <span className="text-xs font-bold text-muted-foreground uppercase tracking-widest">
                {selectedEndpoint.name}
              </span>
            </div>

            <p className="text-xs text-muted-foreground leading-relaxed">{selectedEndpoint.description}</p>

            {/* Auth notice */}
            {selectedEndpoint.requiresAuth && (
              <div className="flex items-start gap-3 p-4 rounded-xl bg-amber-500/5 border border-amber-500/15 text-xs">
                <Key className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-amber-500">Authorization Required — </span>
                  {isSignedIn ? (
                    <span className="text-emerald-500 font-semibold">✓ Clerk session active. Bearer token will be auto-attached.</span>
                  ) : (
                    <span className="text-rose-500 font-semibold">No active Clerk session. Sign in first or this call will return 401.</span>
                  )}
                </div>
              </div>
            )}

            {/* Path parameters */}
            {Object.keys(pathParams).length > 0 && (
              <div className="space-y-3">
                <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest block">Route Parameters</span>
                <div className="grid gap-4 sm:grid-cols-2">
                  {Object.keys(pathParams).map((paramName) => (
                    <div key={paramName} className="space-y-1">
                      <label className="text-[10px] font-bold text-foreground ml-1">
                        :{paramName} <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="text"
                        value={pathParams[paramName]}
                        onChange={(e) => setPathParams({ ...pathParams, [paramName]: e.target.value })}
                        placeholder="Enter MongoDB ObjectID"
                        className="w-full h-10 rounded-xl bg-muted/20 border border-border/50 focus:border-primary/50 focus:outline-none px-3 text-xs text-foreground"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* File Upload Section */}
            {selectedEndpoint.requiresFileUpload && (
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest flex items-center gap-1.5">
                    File Upload
                    {selectedEndpoint.fileRequired ? (
                      <span className="px-1.5 py-0.5 rounded bg-rose-500/10 text-rose-500 text-[8px] font-extrabold uppercase tracking-wide border border-rose-500/20">Required</span>
                    ) : (
                      <span className="px-1.5 py-0.5 rounded bg-muted text-muted-foreground text-[8px] font-extrabold uppercase tracking-wide border border-border">Optional</span>
                    )}
                  </span>
                  <span className="text-[9px] text-muted-foreground">
                    Parameter name: <code className="bg-muted px-1.5 py-0.5 rounded font-mono text-[9px]">{selectedEndpoint.fileField}</code>
                  </span>
                </div>
                
                {selectedFile ? (
                  <div className="flex flex-col items-center justify-center border border-border rounded-2xl p-6 bg-muted/10 text-center space-y-2">
                    <div className="p-3 bg-primary/10 rounded-full border border-primary/20 text-primary">
                      <FileText className="w-6 h-6" />
                    </div>
                    <div className="space-y-0.5">
                      <p className="text-xs font-bold text-foreground max-w-[260px] truncate">{selectedFile.name}</p>
                      <p className="text-[10px] text-muted-foreground">{(selectedFile.size / 1024 / 1024).toFixed(2)} MB</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedFile(null)}
                      className="flex items-center gap-1.5 px-3 py-1.5 mt-2 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-500 text-[10px] font-bold hover:bg-rose-500 hover:text-white transition-all cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      Remove File
                    </button>
                  </div>
                ) : (
                  <div className="relative group/upload flex flex-col items-center justify-center border border-dashed border-border hover:border-primary/50 transition-all rounded-2xl p-6 bg-muted/5 hover:bg-muted/10">
                    <input
                      type="file"
                      accept=".pdf,.doc,.docx"
                      onChange={(e) => setSelectedFile(e.target.files[0] || null)}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                    />
                    <div className="flex flex-col items-center text-center space-y-2 pointer-events-none">
                      <div className="p-3 bg-muted border border-border/60 rounded-full text-muted-foreground group-hover/upload:text-primary group-hover/upload:bg-primary/10 group-hover/upload:border-primary/20 transition-all">
                        <Upload className="w-6 h-6" />
                      </div>
                      <div className="space-y-0.5">
                        <p className="text-xs font-bold text-foreground">Click to upload or drag &amp; drop</p>
                        <p className="text-[10px] text-muted-foreground">Accepts PDF, DOC, DOCX up to 5MB</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* JSON body editor */}
            {selectedEndpoint.bodyTemplate && (
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Request Body (JSON)</span>
                  <span className="text-[9px] text-muted-foreground">Valid JSON only</span>
                </div>
                <textarea
                  className="flex min-h-[180px] w-full rounded-2xl border border-border bg-slate-950/70 text-emerald-400 font-mono text-xs px-4 py-3 focus:outline-none focus:ring-1 focus:ring-primary shadow-inner select-text resize-y"
                  value={requestBody}
                  onChange={(e) => setRequestBody(e.target.value)}
                  spellCheck={false}
                />
              </div>
            )}

            {/* Execute button */}
            <button
              onClick={handleExecute}
              disabled={loading}
              id="sandbox-execute-btn"
              className="w-full h-12 flex items-center justify-center gap-2 bg-primary hover:bg-primary/90 disabled:opacity-60 text-primary-foreground font-black uppercase tracking-widest text-xs rounded-xl shadow-lg shadow-primary/20 transition-all"
            >
              <Send className="w-4 h-4" />
              {loading ? 'Executing...' : 'Execute Request'}
            </button>
          </div>

          {/* Response Viewer */}
          <div className="rounded-2xl border border-border/50 bg-card p-6 md:p-8 shadow-sm">
            <ResponseViewer
              status={responseState.status}
              statusText={responseState.statusText}
              response={responseState.response}
              headers={responseState.headers}
            />
          </div>

        </div>
      </div>
    </motion.main>
  );
};

export default ApiSandbox;
