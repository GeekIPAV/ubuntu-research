import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter,
} from "@/components/ui/dialog";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";
import { Plus, Pencil, Trash2, Upload, X, Image } from "lucide-react";
import type { Tables, TablesInsert, TablesUpdate } from "@/integrations/supabase/types";

type LibraryItem = Tables<"library">;

const CATEGORIES = [
  { value: "alu_publication", label: "Publicação ALU" },
  { value: "external_study", label: "Estudo Externo" },
];

const TYPES = [
  { value: "book", label: "Livro" },
  { value: "article", label: "Artigo" },
  { value: "thesis", label: "Tese" },
  { value: "report", label: "Relatório" },
  { value: "chapter", label: "Capítulo" },
  { value: "manual", label: "Manual" },
];

const LANGUAGES = [
  { value: "pt", label: "Português" },
  { value: "en", label: "Inglês" },
  { value: "es", label: "Espanhol" },
  { value: "fr", label: "Francês" },
];

const emptyForm = {
  title: "",
  authors: [] as string[],
  description_pt: "",
  description_en: "",
  year: new Date().getFullYear(),
  category: "alu_publication",
  type: "book",
  publisher: "",
  isbn: "",
  cover_image_url: "",
  external_url: "",
  language: "pt",
  tags: [] as string[],
  sort_order: 0,
};

export default function AdminLibraryTable() {
  const queryClient = useQueryClient();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [authorsInput, setAuthorsInput] = useState("");
  const [tagsInput, setTagsInput] = useState("");
  const [uploading, setUploading] = useState(false);
  const [coverPreview, setCoverPreview] = useState<string | null>(null);

  const { data: items = [], isLoading } = useQuery({
    queryKey: ["admin-library"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("library")
        .select("*")
        .order("sort_order", { ascending: true });
      if (error) throw error;
      return data as LibraryItem[];
    },
  });

  const upsertMutation = useMutation({
    mutationFn: async (item: TablesInsert<"library"> | (TablesUpdate<"library"> & { id: string })) => {
      if (editingId) {
        const { error } = await supabase.from("library").update(item).eq("id", editingId);
        if (error) throw error;
      } else {
        const { error } = await supabase.from("library").insert(item as TablesInsert<"library">);
        if (error) throw error;
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-library"] });
      toast.success(editingId ? "Publicação atualizada" : "Publicação criada");
      closeDialog();
    },
    onError: (e: Error) => toast.error(e.message),
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("library").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-library"] });
      toast.success("Publicação eliminada");
    },
    onError: (e: Error) => toast.error(e.message),
  });

  const closeDialog = () => {
    setDialogOpen(false);
    setEditingId(null);
    setForm(emptyForm);
    setAuthorsInput("");
    setTagsInput("");
    setCoverPreview(null);
  };

  const openCreate = () => {
    setForm(emptyForm);
    setAuthorsInput("");
    setTagsInput("");
    setCoverPreview(null);
    setEditingId(null);
    setDialogOpen(true);
  };

  const openEdit = (item: LibraryItem) => {
    setForm({
      title: item.title,
      authors: item.authors,
      description_pt: item.description_pt,
      description_en: item.description_en,
      year: item.year,
      category: item.category,
      type: item.type,
      publisher: item.publisher,
      isbn: item.isbn || "",
      cover_image_url: item.cover_image_url || "",
      external_url: item.external_url || "",
      language: item.language,
      tags: item.tags,
      sort_order: item.sort_order,
    });
    setAuthorsInput(item.authors.join(", "));
    setTagsInput(item.tags.join(", "));
    setCoverPreview(item.cover_image_url || null);
    setEditingId(item.id);
    setDialogOpen(true);
  };

  const handleCoverUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const ext = file.name.split(".").pop();
      const path = `${crypto.randomUUID()}.${ext}`;
      const { error: uploadError } = await supabase.storage
        .from("library-covers")
        .upload(path, file, { upsert: true });
      if (uploadError) throw uploadError;
      const { data } = supabase.storage.from("library-covers").getPublicUrl(path);
      setForm((f) => ({ ...f, cover_image_url: data.publicUrl }));
      setCoverPreview(data.publicUrl);
      toast.success("Capa carregada");
    } catch (err: any) {
      toast.error(err.message || "Erro ao carregar capa");
    } finally {
      setUploading(false);
    }
  };

  const removeCover = () => {
    setForm((f) => ({ ...f, cover_image_url: "" }));
    setCoverPreview(null);
  };

  const handleSubmit = () => {
    if (!form.title.trim()) {
      toast.error("O título é obrigatório");
      return;
    }
    const authors = authorsInput.split(",").map((a) => a.trim()).filter(Boolean);
    const tags = tagsInput.split(",").map((t) => t.trim()).filter(Boolean);
    upsertMutation.mutate({
      ...form,
      authors,
      tags,
      isbn: form.isbn || null,
      cover_image_url: form.cover_image_url || null,
      external_url: form.external_url || null,
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Biblioteca</h1>
        <Button onClick={openCreate}>
          <Plus className="mr-2 h-4 w-4" /> Nova Publicação
        </Button>
      </div>

      {isLoading ? (
        <p className="text-muted-foreground">A carregar…</p>
      ) : (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Capa</TableHead>
              <TableHead>Título</TableHead>
              <TableHead>Autores</TableHead>
              <TableHead>Categoria</TableHead>
              <TableHead>Tipo</TableHead>
              <TableHead>Ano</TableHead>
              <TableHead className="text-right">Ações</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {items.map((item) => (
              <TableRow key={item.id}>
                <TableCell>
                  {item.cover_image_url ? (
                    <img
                      src={item.cover_image_url}
                      alt={item.title}
                      className="h-12 w-9 rounded object-cover"
                    />
                  ) : (
                    <div className="flex h-12 w-9 items-center justify-center rounded bg-muted">
                      <Image className="h-4 w-4 text-muted-foreground" />
                    </div>
                  )}
                </TableCell>
                <TableCell className="font-medium max-w-[200px] truncate">{item.title}</TableCell>
                <TableCell className="max-w-[150px] truncate">{item.authors.join(", ")}</TableCell>
                <TableCell>{CATEGORIES.find((c) => c.value === item.category)?.label}</TableCell>
                <TableCell>{TYPES.find((t) => t.value === item.type)?.label}</TableCell>
                <TableCell>{item.year}</TableCell>
                <TableCell className="text-right space-x-1">
                  <Button variant="ghost" size="icon" onClick={() => openEdit(item)}>
                    <Pencil className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="text-destructive"
                    onClick={() => {
                      if (confirm("Eliminar esta publicação?")) deleteMutation.mutate(item.id);
                    }}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
            {items.length === 0 && (
              <TableRow>
                <TableCell colSpan={7} className="text-center text-muted-foreground py-8">
                  Nenhuma publicação encontrada.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      )}

      <Dialog open={dialogOpen} onOpenChange={(o) => !o && closeDialog()}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{editingId ? "Editar Publicação" : "Nova Publicação"}</DialogTitle>
          </DialogHeader>

          <div className="grid gap-4 py-2">
            {/* Cover upload */}
            <div className="space-y-2">
              <Label>Capa</Label>
              <div className="flex items-start gap-4">
                {coverPreview ? (
                  <div className="relative">
                    <img src={coverPreview} alt="Capa" className="h-28 w-20 rounded-md object-cover border" />
                    <button
                      type="button"
                      onClick={removeCover}
                      className="absolute -top-2 -right-2 rounded-full bg-destructive p-1 text-destructive-foreground"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </div>
                ) : (
                  <div className="flex h-28 w-20 items-center justify-center rounded-md border-2 border-dashed border-muted-foreground/30">
                    <Image className="h-6 w-6 text-muted-foreground/50" />
                  </div>
                )}
                <div>
                  <label className="cursor-pointer">
                    <Button variant="outline" size="sm" asChild disabled={uploading}>
                      <span>
                        <Upload className="mr-2 h-4 w-4" />
                        {uploading ? "A carregar…" : "Carregar capa"}
                      </span>
                    </Button>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={handleCoverUpload}
                    />
                  </label>
                  <p className="mt-1 text-xs text-muted-foreground">JPG, PNG ou WebP. Max 5MB.</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-2 space-y-2">
                <Label>Título *</Label>
                <Input value={form.title} onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))} />
              </div>
              <div className="col-span-2 space-y-2">
                <Label>Autores (separados por vírgula)</Label>
                <Input value={authorsInput} onChange={(e) => setAuthorsInput(e.target.value)} placeholder="João Silva, Maria Santos" />
              </div>
              <div className="space-y-2">
                <Label>Categoria</Label>
                <Select value={form.category} onValueChange={(v) => setForm((f) => ({ ...f, category: v }))}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {CATEGORIES.map((c) => <SelectItem key={c.value} value={c.value}>{c.label}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Tipo</Label>
                <Select value={form.type} onValueChange={(v) => setForm((f) => ({ ...f, type: v }))}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {TYPES.map((t) => <SelectItem key={t.value} value={t.value}>{t.label}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Ano</Label>
                <Input type="number" value={form.year} onChange={(e) => setForm((f) => ({ ...f, year: Number(e.target.value) }))} />
              </div>
              <div className="space-y-2">
                <Label>Idioma</Label>
                <Select value={form.language} onValueChange={(v) => setForm((f) => ({ ...f, language: v }))}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {LANGUAGES.map((l) => <SelectItem key={l.value} value={l.value}>{l.label}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Editora / Instituição</Label>
                <Input value={form.publisher} onChange={(e) => setForm((f) => ({ ...f, publisher: e.target.value }))} />
              </div>
              <div className="space-y-2">
                <Label>ISBN</Label>
                <Input value={form.isbn} onChange={(e) => setForm((f) => ({ ...f, isbn: e.target.value }))} />
              </div>
              <div className="col-span-2 space-y-2">
                <Label>URL de acesso externo</Label>
                <Input value={form.external_url} onChange={(e) => setForm((f) => ({ ...f, external_url: e.target.value }))} placeholder="https://..." />
              </div>
              <div className="col-span-2 space-y-2">
                <Label>Descrição (PT)</Label>
                <Textarea rows={3} value={form.description_pt} onChange={(e) => setForm((f) => ({ ...f, description_pt: e.target.value }))} />
              </div>
              <div className="col-span-2 space-y-2">
                <Label>Descrição (EN)</Label>
                <Textarea rows={3} value={form.description_en} onChange={(e) => setForm((f) => ({ ...f, description_en: e.target.value }))} />
              </div>
              <div className="col-span-2 space-y-2">
                <Label>Tags (separadas por vírgula)</Label>
                <Input value={tagsInput} onChange={(e) => setTagsInput(e.target.value)} placeholder="educação, pesquisa, desenvolvimento" />
              </div>
              <div className="space-y-2">
                <Label>Ordem</Label>
                <Input type="number" value={form.sort_order} onChange={(e) => setForm((f) => ({ ...f, sort_order: Number(e.target.value) }))} />
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={closeDialog}>Cancelar</Button>
            <Button onClick={handleSubmit} disabled={upsertMutation.isPending}>
              {editingId ? "Guardar" : "Criar"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
