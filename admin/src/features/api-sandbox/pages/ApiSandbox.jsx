import React, { useState, useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Terminal, Send, ShieldAlert, Key } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import adminApi from '@/lib/adminApi';
import authService from '@/services/authService';
import ENDPOINTS_DATA from '../data/endpointsData';
import EndpointList from '../components/EndpointList';
import ResponseViewer from '../components/ResponseViewer';

/**
 * Swagger-like Interactive API testing playground and sandbox page
 */
export const ApiSandbox = () => {
  // Route security guard: restrict to development mode only
  if (!import.meta.env.DEV) {
    return <Navigate to="/" replace />;
  }

  const [selectedEndpoint, setSelectedEndpoint] = useState(ENDPOINTS_DATA[0].endpoints[0]);
  const [pathParams, setPathParams] = useState({});
  const [requestBody, setRequestBody] = useState('');
  const [loading, setLoading] = useState(false);
  const [responseState, setResponseState] = useState({
    status: null,
    statusText: '',
    response: null,
    headers: null
  });

  // Track document tab titles
  useEffect(() => {
    document.title = "11-Planet | API Sandbox & Swagger testing";
  }, []);

  // Update parameters and bodies on endpoint change
  useEffect(() => {
    setResponseState({ status: null, statusText: '', response: null, headers: null });
    
    // Extract parameters (e.g. :id)
    const paramMatches = selectedEndpoint.path.match(/:[a-zA-Z0-9]+/g);
    if (paramMatches) {
      const paramsObj = {};
      paramMatches.forEach(m => {
        const paramName = m.replace(':', '');
        paramsObj[paramName] = '';
      });
      setPathParams(paramsObj);
    } else {
      setPathParams({});
    }

    // Load request body template
    if (selectedEndpoint.bodyTemplate) {
      setRequestBody(JSON.stringify(selectedEndpoint.bodyTemplate, null, 2));
    } else {
      setRequestBody('');
    }
  }, [selectedEndpoint]);

  // Execute request
  const handleExecute = async () => {
    setLoading(true);
    setResponseState({ status: null, statusText: '', response: null, headers: null });
    
    let resolvedPath = selectedEndpoint.path;
    Object.keys(pathParams).forEach(key => {
      resolvedPath = resolvedPath.replace(`:${key}`, pathParams[key] || `:${key}`);
    });

    let parsedBody = null;
    if (requestBody.trim()) {
      try {
        parsedBody = JSON.parse(requestBody);
      } catch (err) {
        setResponseState({
          status: 400,
          statusText: 'Bad Request',
          response: { error: 'Invalid JSON body syntax configuration.' },
          headers: null
        });
        setLoading(false);
        return;
      }
    }

    try {
      const config = {
        method: selectedEndpoint.method,
        url: resolvedPath,
        data: parsedBody
      };

      const res = await adminApi(config);
      setResponseState({
        status: res.status,
        statusText: res.statusText,
        response: res.data,
        headers: res.headers
      });
    } catch (error) {
      if (error.response) {
        setResponseState({
          status: error.response.status,
          statusText: error.response.statusText,
          response: error.response.data,
          headers: error.response.headers
        });
      } else {
        setResponseState({
          status: 500,
          statusText: 'Internal Error',
          response: { error: error.message || 'Network connectivity issues.' },
          headers: null
        });
      }
    } finally {
      setLoading(false);
    }
  };

  const getMethodBadgeClass = (method) => {
    switch (method) {
      case 'GET': return 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20';
      case 'POST': return 'bg-sky-500/10 text-sky-500 border-sky-500/20';
      case 'PATCH': return 'bg-amber-500/10 text-amber-500 border-amber-500/20';
      case 'DELETE': return 'bg-rose-500/10 text-rose-500 border-rose-500/20';
      default: return 'bg-slate-500/10 text-slate-500 border-slate-500/20';
    }
  };

  const token = authService.getToken();

  return (
    <motion.main
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-6 pb-20 api-sandbox-page"
      id="admin-sandbox-main"
    >
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4" id="sandbox-header">
        <div>
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-gradient-white uppercase flex items-center gap-3">
            <Terminal className="w-8 h-8 text-primary" /> API Testing Playground
          </h1>
          <p className="text-muted-foreground italic mt-1">
            Test backend routes, inspect payloads, and diagnose server responses in a localized sandbox workspace.
          </p>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Side: Endpoint Directory */}
        <div className="lg:col-span-1 space-y-6">
          <div className="unified-card p-6">
            <h3 className="text-sm font-black uppercase tracking-widest mb-4">Endpoints list</h3>
            <EndpointList
              endpoints={ENDPOINTS_DATA}
              selectedEndpoint={selectedEndpoint}
              onSelectEndpoint={setSelectedEndpoint}
            />
          </div>
        </div>

        {/* Right Side: Command Console & Response Panels */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Active Endpoint Panel */}
          <div className="unified-card p-6 md:p-8 space-y-6" id="sandbox-request-builder">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border/50 pb-4">
              <div className="flex items-center gap-3">
                <Badge variant="outline" className={`px-2.5 py-1 text-xs font-black rounded-lg border uppercase tracking-wider ${getMethodBadgeClass(selectedEndpoint.method)}`}>
                  {selectedEndpoint.method}
                </Badge>
                <code className="text-xs font-bold text-foreground bg-muted/30 px-3 py-1.5 rounded-xl border border-border/50">
                  {selectedEndpoint.path}
                </code>
              </div>
              <h2 className="text-sm font-bold text-slate-800 dark:text-slate-200 uppercase tracking-widest">
                {selectedEndpoint.name}
              </h2>
            </div>

            <p className="text-xs text-muted-foreground leading-relaxed">
              {selectedEndpoint.description}
            </p>

            {/* Auth Information */}
            {selectedEndpoint.requiresAuth && (
              <div className="flex items-center gap-3 p-4 rounded-xl bg-amber-500/5 border border-amber-500/10 text-xs text-amber-500">
                <Key className="w-4 h-4 shrink-0" />
                <div className="min-w-0 w-full">
                  <span className="font-bold">Authorization Required:</span> Bearer token will be automatically set using active admin credentials.
                  {token ? (
                    <code className="block mt-1 truncate bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20 text-[10px] select-text">
                      adminToken: {token}
                    </code>
                  ) : (
                    <span className="block mt-1 text-rose-500 font-bold">No active session found. Test calls will return 401 Unauthorized.</span>
                  )}
                </div>
              </div>
            )}

            {/* Parameters Inputs */}
            {Object.keys(pathParams).length > 0 && (
              <div className="space-y-3">
                <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest block">Route Parameters</span>
                <div className="grid gap-4 sm:grid-cols-2">
                  {Object.keys(pathParams).map((paramName) => (
                    <div key={paramName} className="space-y-1">
                      <label className="text-[10px] font-bold text-foreground ml-1">:{paramName} <span className="text-rose-500">*</span></label>
                      <Input
                        value={pathParams[paramName]}
                        onChange={e => setPathParams({ ...pathParams, [paramName]: e.target.value })}
                        placeholder={`Enter value (e.g. ObjectID)`}
                        className="h-11 rounded-xl bg-muted/20 border-border/50 focus:border-primary/50 text-slate-900 dark:text-slate-50"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* JSON Request Body Editor */}
            {selectedEndpoint.bodyTemplate && (
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Request JSON Body</span>
                  <span className="text-[9px] text-muted-foreground font-semibold">Valid JSON formatted text only</span>
                </div>
                <textarea
                  className="flex min-h-[180px] w-full rounded-2xl border border-border bg-slate-950/70 text-emerald-400 font-mono text-xs px-4 py-3 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary shadow-inner select-text"
                  value={requestBody}
                  onChange={e => setRequestBody(e.target.value)}
                />
              </div>
            )}

            {/* Execute Request Trigger */}
            <Button
              onClick={handleExecute}
              disabled={loading}
              className="w-full h-12 bg-primary hover:bg-primary/95 text-primary-foreground font-black uppercase tracking-widest text-xs rounded-xl shadow-lg shadow-primary/20 gap-2"
            >
              <Send className="w-4.5 h-4.5" />
              {loading ? 'Executing request...' : 'Execute API Request'}
            </Button>

          </div>

          {/* Response Viewer Panel */}
          <div className="unified-card p-6 md:p-8">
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
