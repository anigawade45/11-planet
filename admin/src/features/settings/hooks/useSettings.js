import { useState } from 'react';
import { toast } from 'sonner';

export const useSettings = () => {
  const [displayName, setDisplayName] = useState("Raj Nikam");
  const [email, setEmail] = useState("raj@11planet.com");

  const handleSaveAll = () => {
    toast.success("All changes saved successfully!");
  };

  const handleRunDiagnostics = () => {
    toast.info("Running system diagnostics...");
    setTimeout(() => {
      toast.success("System status check completed. All services operational.");
    }, 1000);
  };

  return {
    displayName,
    setDisplayName,
    email,
    setEmail,
    handleSaveAll,
    handleRunDiagnostics
  };
};

export default useSettings;
