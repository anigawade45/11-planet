import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Terminal, Send, Key, Info } from 'lucide-react';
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

    try {
      const res = await api({ method: selectedEndpoint.method, url: resolvedPath, data: parsedBody });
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
          <span>Endpoints requiring file uploads (research, custom projects) must be tested via Postman — browsers can't send multipart forms here.</span>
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
