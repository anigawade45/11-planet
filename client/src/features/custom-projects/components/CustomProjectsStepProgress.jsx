const CustomProjectsStepProgress = ({ step, onStepClick }) => {
  const stepLabels = ['Lead', 'Partner', 'Project'];
  return (
    <div className="flex items-center justify-between mb-10 max-w-md mx-auto relative" role="tablist" aria-label="Form step progress">
      <div className="absolute left-5 right-5 top-[20px] -translate-y-1/2 h-0.5 z-0" aria-hidden="true">
        <div className="w-full h-full bg-border relative">
          <div className="absolute left-0 top-0 h-full bg-primary transition-all duration-500" style={{ width: `${((step - 1) / 2) * 100}%` }} />
        </div>
      </div>
      {[1, 2, 3].map((num) => {
        const active = step >= num;
        const current = step === num;
        return (
          <div key={num} className="flex flex-col items-center relative z-10">
            <button type="button" role="tab" aria-selected={current} aria-label={`Step ${num}: ${stepLabels[num - 1]}`} onClick={() => onStepClick(num)}
              className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm border-2 transition-all duration-500 ${current ? 'bg-primary border-primary text-primary-foreground shadow-lg shadow-primary/20 scale-110' : active ? 'bg-primary/20 border-primary text-primary' : 'bg-background border-border text-muted-foreground'}`}>
              {num}
            </button>
            <span className={`text-[10px] uppercase font-bold tracking-wider mt-2 transition-colors duration-500 ${active ? 'text-primary' : 'text-muted-foreground'}`}>{stepLabels[num - 1]}</span>
          </div>
        );
      })}
    </div>
  );
};

export default CustomProjectsStepProgress;
