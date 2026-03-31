import { useState, useRef, useEffect } from "react";
import { useAuth } from "@/hooks/use-auth";
import { cn } from "@/lib/utils";

interface EditableTextProps {
  value: string;
  onSave: (newValue: string) => void;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  className?: string;
  multiline?: boolean;
}

export function EditableText({
  value,
  onSave,
  as: Tag = "span",
  className,
  multiline = false,
}: EditableTextProps) {
  const { editMode, isAdmin } = useAuth();
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(value);
  const ref = useRef<HTMLTextAreaElement | HTMLInputElement>(null);

  useEffect(() => {
    setDraft(value);
  }, [value]);

  useEffect(() => {
    if (editing && ref.current) {
      ref.current.focus();
      ref.current.select();
    }
  }, [editing]);

  if (!editMode || !isAdmin) {
    return <Tag className={className}>{value}</Tag>;
  }

  if (editing) {
    const sharedClasses =
      "w-full bg-primary/5 border border-primary/30 rounded px-2 py-1 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40";

    const handleSave = () => {
      setEditing(false);
      if (draft !== value) onSave(draft);
    };

    if (multiline) {
      return (
        <textarea
          ref={ref as React.RefObject<HTMLTextAreaElement>}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onBlur={handleSave}
          onKeyDown={(e) => {
            if (e.key === "Escape") { setDraft(value); setEditing(false); }
          }}
          rows={3}
          className={cn(sharedClasses, "resize-y text-sm", className)}
        />
      );
    }

    return (
      <input
        ref={ref as React.RefObject<HTMLInputElement>}
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        onBlur={handleSave}
        onKeyDown={(e) => {
          if (e.key === "Enter") handleSave();
          if (e.key === "Escape") { setDraft(value); setEditing(false); }
        }}
        className={cn(sharedClasses, "text-sm", className)}
      />
    );
  }

  return (
    <Tag
      className={cn(
        className,
        "cursor-pointer relative hover:outline hover:outline-2 hover:outline-primary/40 hover:outline-offset-2 rounded transition-all"
      )}
      onClick={() => setEditing(true)}
      title="Clique para editar"
    >
      {value}
    </Tag>
  );
}
