import { useState, useMemo } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useAuth, AppRole } from "@/hooks/use-auth";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from "@/components/ui/pagination";
import { Search, Users, Building, MapPin, Filter, Pencil, Calendar, Mail, Save } from "lucide-react";
import { toast } from "sonner";

interface MemberRow {
  id: string;
  email: string;
  created_at: string;
  role: AppRole;
  full_name: string;
  avatar_url: string | null;
  organization: string;
  city: string;
  country: string;
}

const ROLES: AppRole[] = ["admin", "gestor", "formador", "participante"];
const PAGE_SIZE = 20;

const roleBadgeColor: Record<AppRole, string> = {
  admin: "bg-red-500/20 text-red-400 border-red-500/30",
  gestor: "bg-amber-500/20 text-amber-400 border-amber-500/30",
  formador: "bg-blue-500/20 text-blue-400 border-blue-500/30",
  participante: "bg-muted text-muted-foreground border-border",
};

const roleLabel: Record<AppRole, string> = {
  admin: "Administrador",
  gestor: "Gestor",
  formador: "Formador",
  participante: "Participante",
};

export default function AdminMembersGallery() {
  const { session } = useAuth();
  const queryClient = useQueryClient();
  const [search, setSearch] = useState("");
  const [filterOrg, setFilterOrg] = useState("all");
  const [filterCity, setFilterCity] = useState("all");
  const [filterRole, setFilterRole] = useState("all");
  const [page, setPage] = useState(1);

  const [editOpen, setEditOpen] = useState(false);
  const [editMember, setEditMember] = useState<MemberRow | null>(null);
  const [editForm, setEditForm] = useState({
    full_name: "",
    organization: "",
    city: "",
    country: "",
    birth_date: "",
    role: "participante" as AppRole,
  });

  const { data: members = [], isLoading } = useQuery<MemberRow[]>({
    queryKey: ["admin-members"],
    queryFn: async () => {
      const { data: { session: s } } = await supabase.auth.getSession();
      const res = await supabase.functions.invoke("list-users", {
        headers: { Authorization: `Bearer ${s?.access_token}` },
      });
      if (res.error) throw res.error;
      return res.data as MemberRow[];
    },
    enabled: !!session,
  });

  const updateMutation = useMutation({
    mutationFn: async (payload: typeof editForm & { user_id: string }) => {
      const { data: { session: s } } = await supabase.auth.getSession();
      const res = await supabase.functions.invoke("update-user-profile", {
        headers: { Authorization: `Bearer ${s?.access_token}` },
        body: payload,
      });
      if (res.error) throw res.error;
      if (res.data?.error) throw new Error(res.data.error);
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-members"] });
      queryClient.invalidateQueries({ queryKey: ["admin-users"] });
      toast.success("Perfil atualizado com sucesso");
      setEditOpen(false);
    },
    onError: (err: Error) => {
      toast.error("Erro ao atualizar perfil: " + err.message);
    },
  });

  const openEdit = (member: MemberRow) => {
    setEditMember(member);
    setEditForm({
      full_name: member.full_name || "",
      organization: member.organization || "",
      city: member.city || "",
      country: member.country || "",
      birth_date: "",
      role: member.role,
    });
    setEditOpen(true);
  };

  const handleSave = () => {
    if (!editMember) return;
    updateMutation.mutate({ user_id: editMember.id, ...editForm });
  };

  const organizations = useMemo(() => {
    const set = new Set(members.map((m) => m.organization).filter(Boolean));
    return Array.from(set).sort();
  }, [members]);

  const cities = useMemo(() => {
    const set = new Set(members.map((m) => m.city).filter(Boolean));
    return Array.from(set).sort();
  }, [members]);

  const filtered = useMemo(() => {
    return members.filter((m) => {
      const matchesSearch =
        !search ||
        m.full_name?.toLowerCase().includes(search.toLowerCase()) ||
        m.email?.toLowerCase().includes(search.toLowerCase()) ||
        m.organization?.toLowerCase().includes(search.toLowerCase());
      const matchesOrg = filterOrg === "all" || m.organization === filterOrg;
      const matchesCity = filterCity === "all" || m.city === filterCity;
      const matchesRole = filterRole === "all" || m.role === filterRole;
      return matchesSearch && matchesOrg && matchesCity && matchesRole;
    });
  }, [members, search, filterOrg, filterCity, filterRole]);

  // Reset page on filter change
  const resetPage = () => setPage(1);
  const setSearchAndReset = (v: string) => { setSearch(v); resetPage(); };
  const setFilterOrgAndReset = (v: string) => { setFilterOrg(v); resetPage(); };
  const setFilterCityAndReset = (v: string) => { setFilterCity(v); resetPage(); };
  const setFilterRoleAndReset = (v: string) => { setFilterRole(v); resetPage(); };

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));

  const grouped = useMemo(() => {
    const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
    const map = new Map<string, MemberRow[]>();
    for (const m of paginated) {
      const key = m.organization || "Sem organização";
      if (!map.has(key)) map.set(key, []);
      map.get(key)!.push(m);
    }
    return Array.from(map.entries()).sort(([a], [b]) => a.localeCompare(b));
  }, [filtered, page]);

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center gap-3">
        <Users className="h-6 w-6 text-primary" />
        <h1 className="text-2xl font-semibold">Galeria de Membros</h1>
        <Badge variant="outline" className="ml-auto">
          {filtered.length} / {members.length} membros
        </Badge>
      </div>

      <div className="flex flex-wrap gap-3 items-end">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Pesquisar nome, email ou organização..." value={search} onChange={(e) => setSearchAndReset(e.target.value)} className="pl-9" />
        </div>
        <div className="min-w-[160px]">
          <label className="text-xs text-muted-foreground flex items-center gap-1 mb-1"><Building className="h-3 w-3" /> Organização</label>
          <Select value={filterOrg} onValueChange={setFilterOrgAndReset}>
            <SelectTrigger className="h-9 text-xs"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todas</SelectItem>
              {organizations.map((o) => <SelectItem key={o} value={o}>{o}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>
        <div className="min-w-[140px]">
          <label className="text-xs text-muted-foreground flex items-center gap-1 mb-1"><MapPin className="h-3 w-3" /> Cidade</label>
          <Select value={filterCity} onValueChange={setFilterCityAndReset}>
            <SelectTrigger className="h-9 text-xs"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todas</SelectItem>
              {cities.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>
        <div className="min-w-[140px]">
          <label className="text-xs text-muted-foreground flex items-center gap-1 mb-1"><Filter className="h-3 w-3" /> Papel</label>
          <Select value={filterRole} onValueChange={setFilterRoleAndReset}>
            <SelectTrigger className="h-9 text-xs"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todos</SelectItem>
              <SelectItem value="admin">Administrador</SelectItem>
              <SelectItem value="gestor">Gestor</SelectItem>
              <SelectItem value="formador">Formador</SelectItem>
              <SelectItem value="participante">Participante</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {isLoading ? (
        <div className="text-muted-foreground text-sm py-8 text-center">A carregar membros...</div>
      ) : grouped.length === 0 ? (
        <div className="text-muted-foreground text-sm py-8 text-center">Nenhum membro encontrado</div>
      ) : (
        <>
          <div className="space-y-8">
            {grouped.map(([org, orgMembers]) => (
              <div key={org}>
                <div className="flex items-center gap-2 mb-4">
                  <Building className="h-4 w-4 text-primary" />
                  <h2 className="text-lg font-semibold">{org}</h2>
                  <Badge variant="outline" className="text-xs">{orgMembers.length}</Badge>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                  {orgMembers.map((member) => (
                    <div key={member.id} onClick={() => openEdit(member)} className="rounded-lg border border-border bg-card p-4 flex flex-col items-center text-center gap-3 hover:shadow-md hover:border-primary/40 transition-all cursor-pointer group relative">
                      <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <Pencil className="h-3.5 w-3.5 text-muted-foreground" />
                      </div>
                      <Avatar className="h-16 w-16">
                        <AvatarImage src={member.avatar_url ?? undefined} />
                        <AvatarFallback className="text-lg bg-primary/10 text-primary">
                          {(member.full_name || member.email || "?").charAt(0).toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                      <div className="space-y-1">
                        <p className="font-medium text-sm leading-tight">{member.full_name || "Sem nome"}</p>
                        <p className="text-xs text-muted-foreground">{member.organization || "—"}</p>
                        {(member.city || member.country) && (
                          <p className="text-xs text-muted-foreground flex items-center justify-center gap-1">
                            <MapPin className="h-3 w-3" />
                            {[member.city, member.country].filter(Boolean).join(", ")}
                          </p>
                        )}
                      </div>
                      <Badge variant="outline" className={`text-xs ${roleBadgeColor[member.role]}`}>
                        {roleLabel[member.role]}
                      </Badge>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {totalPages > 1 && (
            <Pagination>
              <PaginationContent>
                <PaginationItem>
                  <PaginationPrevious href="#" onClick={(e) => { e.preventDefault(); setPage(p => Math.max(1, p - 1)); }} />
                </PaginationItem>
                {Array.from({ length: totalPages }, (_, i) => i + 1)
                  .filter(p => p === 1 || p === totalPages || Math.abs(p - page) <= 2)
                  .map((p, idx, arr) => (
                    <PaginationItem key={p}>
                      {idx > 0 && arr[idx - 1] !== p - 1 && <span className="px-2 text-muted-foreground">…</span>}
                      <PaginationLink href="#" isActive={p === page} onClick={(e) => { e.preventDefault(); setPage(p); }}>{p}</PaginationLink>
                    </PaginationItem>
                  ))}
                <PaginationItem>
                  <PaginationNext href="#" onClick={(e) => { e.preventDefault(); setPage(p => Math.min(totalPages, p + 1)); }} />
                </PaginationItem>
              </PaginationContent>
            </Pagination>
          )}
        </>
      )}

      <Dialog open={editOpen} onOpenChange={setEditOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2"><Pencil className="h-4 w-4" /> Editar Membro</DialogTitle>
          </DialogHeader>
          {editMember && (
            <div className="space-y-4">
              <div className="flex items-center gap-3 pb-3 border-b border-border">
                <Avatar className="h-12 w-12">
                  <AvatarImage src={editMember.avatar_url ?? undefined} />
                  <AvatarFallback className="bg-primary/10 text-primary">{(editMember.full_name || editMember.email || "?").charAt(0).toUpperCase()}</AvatarFallback>
                </Avatar>
                <div>
                  <p className="text-xs text-muted-foreground flex items-center gap-1"><Mail className="h-3 w-3" />{editMember.email}</p>
                  <p className="text-xs text-muted-foreground flex items-center gap-1 mt-0.5"><Calendar className="h-3 w-3" />Registado em {new Date(editMember.created_at).toLocaleDateString("pt-PT")}</p>
                </div>
              </div>
              <div className="space-y-3">
                <div><Label className="text-xs">Nome Completo</Label><Input value={editForm.full_name} onChange={(e) => setEditForm((f) => ({ ...f, full_name: e.target.value }))} /></div>
                <div><Label className="text-xs">Organização</Label><Input value={editForm.organization} onChange={(e) => setEditForm((f) => ({ ...f, organization: e.target.value }))} /></div>
                <div className="grid grid-cols-2 gap-3">
                  <div><Label className="text-xs">Cidade</Label><Input value={editForm.city} onChange={(e) => setEditForm((f) => ({ ...f, city: e.target.value }))} /></div>
                  <div><Label className="text-xs">País</Label><Input value={editForm.country} onChange={(e) => setEditForm((f) => ({ ...f, country: e.target.value }))} /></div>
                </div>
                <div><Label className="text-xs">Data de Nascimento</Label><Input type="date" value={editForm.birth_date} onChange={(e) => setEditForm((f) => ({ ...f, birth_date: e.target.value }))} /></div>
                <div>
                  <Label className="text-xs">Papel</Label>
                  <Select value={editForm.role} onValueChange={(v) => setEditForm((f) => ({ ...f, role: v as AppRole }))}>
                    <SelectTrigger className="h-9"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      {ROLES.map((r) => (
                        <SelectItem key={r} value={r}>
                          <Badge variant="outline" className={`${roleBadgeColor[r]} text-xs`}>{roleLabel[r]}</Badge>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <Button onClick={handleSave} disabled={updateMutation.isPending} className="w-full">
                <Save className="h-4 w-4 mr-2" />
                {updateMutation.isPending ? "A guardar..." : "Guardar Alterações"}
              </Button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
