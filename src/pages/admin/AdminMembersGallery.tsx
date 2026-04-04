import { useState, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useAuth, AppRole } from "@/hooks/use-auth";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, Users, Building, MapPin, Filter } from "lucide-react";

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
  const [search, setSearch] = useState("");
  const [filterOrg, setFilterOrg] = useState("all");
  const [filterCity, setFilterCity] = useState("all");
  const [filterRole, setFilterRole] = useState("all");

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

  // Group by organization
  const grouped = useMemo(() => {
    const map = new Map<string, MemberRow[]>();
    for (const m of filtered) {
      const key = m.organization || "Sem organização";
      if (!map.has(key)) map.set(key, []);
      map.get(key)!.push(m);
    }
    return Array.from(map.entries()).sort(([a], [b]) => a.localeCompare(b));
  }, [filtered]);

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center gap-3">
        <Users className="h-6 w-6 text-primary" />
        <h1 className="text-2xl font-semibold">Galeria de Membros</h1>
        <Badge variant="outline" className="ml-auto">
          {filtered.length} / {members.length} membros
        </Badge>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 items-end">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Pesquisar nome, email ou organização..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
        <div className="min-w-[160px]">
          <label className="text-xs text-muted-foreground flex items-center gap-1 mb-1">
            <Building className="h-3 w-3" /> Organização
          </label>
          <Select value={filterOrg} onValueChange={setFilterOrg}>
            <SelectTrigger className="h-9 text-xs">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todas</SelectItem>
              {organizations.map((o) => (
                <SelectItem key={o} value={o}>{o}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="min-w-[140px]">
          <label className="text-xs text-muted-foreground flex items-center gap-1 mb-1">
            <MapPin className="h-3 w-3" /> Cidade
          </label>
          <Select value={filterCity} onValueChange={setFilterCity}>
            <SelectTrigger className="h-9 text-xs">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todas</SelectItem>
              {cities.map((c) => (
                <SelectItem key={c} value={c}>{c}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="min-w-[140px]">
          <label className="text-xs text-muted-foreground flex items-center gap-1 mb-1">
            <Filter className="h-3 w-3" /> Papel
          </label>
          <Select value={filterRole} onValueChange={setFilterRole}>
            <SelectTrigger className="h-9 text-xs">
              <SelectValue />
            </SelectTrigger>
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
                  <div
                    key={member.id}
                    className="rounded-lg border border-border bg-card p-4 flex flex-col items-center text-center gap-3 hover:shadow-md transition-shadow"
                  >
                    <Avatar className="h-16 w-16">
                      <AvatarImage src={member.avatar_url ?? undefined} />
                      <AvatarFallback className="text-lg bg-primary/10 text-primary">
                        {(member.full_name || member.email || "?").charAt(0).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    <div className="space-y-1">
                      <p className="font-medium text-sm leading-tight">
                        {member.full_name || "Sem nome"}
                      </p>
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
      )}
    </div>
  );
}
