import React, { useState } from 'react';
import { X } from 'lucide-react';
import { toast } from 'sonner';

export default function TagInput({ tags = [], setTags, placeholder }) {
  const [input, setInput] = useState('');

  const addTag = (val) => {
    const trimmed = val.trim();
    if (!trimmed) return;
    
    // Split by comma if present
    const newTags = trimmed.split(',').map(t => t.trim()).filter(t => t !== '' && !tags.includes(t));
    if (newTags.length > 0) {
      setTags([...tags, ...newTags]);
      setInput('');
    } else if (tags.includes(trimmed)) {
      toast.error("Tag already exists");
      setInput('');
    } else {
      setInput('');
    }
  };

  const handleKey = (e) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      addTag(input);
    }
  };

  const handleBlur = () => {
    addTag(input);
  };

  return (
    <div className='flex flex-wrap gap-2 border border-input rounded-xl p-3 bg-background focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2 transition-all min-h-[50px]'>
      {tags.map((t, i) => (
        <span key={i} className='chip'>
          {t}
          <button type="button" onClick={() => setTags(tags.filter((_, j) => j !== i))}>
            <X className="w-3 h-3" />
          </button>
        </span>
      ))}
      <input
        className="flex-1 min-w-[120px] bg-transparent outline-none text-slate-900 dark:text-slate-50 text-sm placeholder:text-muted-foreground"
        value={input}
        onChange={e => setInput(e.target.value)}
        onKeyDown={handleKey}
        onBlur={handleBlur}
        placeholder={tags.length === 0 ? placeholder : "Add more..."}
      />
    </div>
  );
}
