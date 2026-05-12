import { useState, useEffect } from "react";
import { useAuth } from "@/hooks/use-auth";
import { useI18n } from "@/hooks/use-i18n";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { User, Save, Camera, Shield, Building, MapPin, Calendar, Hash, Phone, Home } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { motion } from "framer-motion";
import { PageHead } from "@/components/PageHead";

const roleLabelMap: Record<string, { pt: string; en: string }> = {
  admin: { pt: "Administrador", en: "Administrator" },
  gestor: { pt: "Gestor", en: "Manager" },
  formador: { pt: "Formador", en: "Trainer" },
  participante: { pt: "Participante", en: "Participant" },
};

export default function ProfilePage() {
  const { session, role } = useAuth();
  const { tx } = useI18n();
  const [fullName, setFullName] = useState("");
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null);
  const [organization, setOrganization] = useState("");
  const [birthDate, setBirthDate] = useState("");
  const [country, setCountry] = useState("");
  const [city, setCity] = useState("");
  const [nif, setNif] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [postalCode, setPostalCode] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    if (!session?.user) return;
    supabase
      .from("profiles")
      .select("full_name, avatar_url, organization, birth_date, country, city, nif, phone, address, postal_code")
      .eq("id", session.user.id)
      .single()
      .then(({ data }) => {
        if (data) {
          setFullName(data.full_name || "");
          setAvatarUrl(data.avatar_url);
          setOrganization((data as any).organization || "");
          setBirthDate((data as any).birth_date || "");
          setCountry((data as any).country || "");
          setCity((data as any).city || "");
          setNif((data as any).nif || "");
          setPhone((data as any).phone || "");
          setAddress((data as any).address || "");
          setPostalCode((data as any).postal_code || "");
        }
        setLoading(false);
      });
  }, [session]);

  const handleSave = async () => {
    if (!session?.user) return;
    setSaving(true);
    const { error } = await supabase
      .from("profiles")
      .update({
        full_name: fullName,
        avatar_url: avatarUrl,
        organization,
        birth_date: birthDate || null,
        country,
        city,
        nif,
        phone,
        address,
        postal_code: postalCode,
      } as any)
      .eq("id", session.user.id);
    setSaving(false);
    if (error) {
      toast({ title: tx("Erro ao guardar", "Error saving"), variant: "destructive" });
    } else {
      toast({ title: tx("Perfil atualizado", "Profile updated") });
    }
  };

  const handleAvatarUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !session?.user) return;
    setUploading(true);

    const fileExt = file.name.split(".").pop();
    const filePath = `${session.user.id}/avatar.${fileExt}`;

    const { error: uploadError } = await supabase.storage
      .from("course-resources")
      .upload(filePath, file, { upsert: true });

    if (uploadError) {
      toast({ title: tx("Erro no upload", "Upload error"), variant: "destructive" });
      setUploading(false);
      return;
    }

    const { data: urlData } = supabase.storage
      .from("course-resources")
      .getPublicUrl(filePath);

    setAvatarUrl(urlData.publicUrl);
    setUploading(false);
  };

  if (!session) return null;

  const roleLabel = role ? tx(roleLabelMap[role]?.pt ?? role, roleLabelMap[role]?.en ?? role) : "";
  const initials = fullName
    ? fullName.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase()
    : session.user.email?.slice(0, 2).toUpperCase() ?? "U";

  return (
    <>
      <PageHead
        title={tx("Perfil", "Profile")}
        description={tx("Editar o teu perfil", "Edit your profile")}
      />
      <div className="max-w-2xl mx-auto px-4 py-10">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <User className="w-5 h-5" />
                {tx("O meu Perfil", "My Profile")}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Avatar */}
              <div className="flex items-center gap-4">
                <div className="relative group">
                  <Avatar className="w-20 h-20">
                    <AvatarImage src={avatarUrl ?? undefined} />
                    <AvatarFallback className="text-lg bg-primary/10 text-primary">
                      {initials}
                    </AvatarFallback>
                  </Avatar>
                  <label className="absolute inset-0 flex items-center justify-center bg-black/40 rounded-full opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                    <Camera className="w-5 h-5 text-white" />
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={handleAvatarUpload}
                      disabled={uploading}
                    />
                  </label>
                </div>
                <div>
                  <p className="text-sm font-medium">{session.user.email}</p>
                  <div className="flex items-center gap-1.5 mt-1">
                    <Shield className="w-3 h-3 text-primary" />
                    <span className="text-xs uppercase tracking-wider text-primary font-semibold">
                      {roleLabel}
                    </span>
                  </div>
                </div>
              </div>

              {/* Name */}
              <div className="space-y-2">
                <Label htmlFor="fullName">{tx("Nome completo", "Full name")}</Label>
                <Input
                  id="fullName"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder={tx("O teu nome", "Your name")}
                  disabled={loading}
                />
              </div>

              {/* Organization */}
              <div className="space-y-2">
                <Label htmlFor="organization" className="flex items-center gap-1.5">
                  <Building className="w-3.5 h-3.5" />
                  {tx("Organização", "Organization")}
                </Label>
                <Input
                  id="organization"
                  value={organization}
                  onChange={(e) => setOrganization(e.target.value)}
                  placeholder={tx("Nome da organização", "Organization name")}
                  disabled={loading}
                />
              </div>

              {/* Birth date */}
              <div className="space-y-2">
                <Label htmlFor="birthDate" className="flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5" />
                  {tx("Data de nascimento", "Date of birth")}
                </Label>
                <Input
                  id="birthDate"
                  type="date"
                  value={birthDate}
                  onChange={(e) => setBirthDate(e.target.value)}
                  disabled={loading}
                />
              </div>

              {/* Country & City */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="country" className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5" />
                    {tx("País", "Country")}
                  </Label>
                  <Input
                    id="country"
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    placeholder={tx("Ex: Portugal", "E.g. Portugal")}
                    disabled={loading}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="city">{tx("Cidade", "City")}</Label>
                  <Input
                    id="city"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder={tx("Ex: Lisboa", "E.g. Lisbon")}
                    disabled={loading}
                  />
                </div>
              </div>

              {/* NIF & Phone */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="nif" className="flex items-center gap-1.5">
                    <Hash className="w-3.5 h-3.5" />
                    {tx("NIF", "Tax ID")}
                  </Label>
                  <Input
                    id="nif"
                    value={nif}
                    onChange={(e) => setNif(e.target.value)}
                    placeholder="123456789"
                    disabled={loading}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone" className="flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5" />
                    {tx("Telefone", "Phone")}
                  </Label>
                  <Input
                    id="phone"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+351 ..."
                    disabled={loading}
                  />
                </div>
              </div>

              {/* Address & Postal code */}
              <div className="space-y-2">
                <Label htmlFor="address" className="flex items-center gap-1.5">
                  <Home className="w-3.5 h-3.5" />
                  {tx("Morada", "Address")}
                </Label>
                <Input
                  id="address"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder={tx("Rua, número, andar", "Street, number, floor")}
                  disabled={loading}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="postal_code">{tx("Código postal", "Postal code")}</Label>
                <Input
                  id="postal_code"
                  value={postalCode}
                  onChange={(e) => setPostalCode(e.target.value)}
                  placeholder="0000-000"
                  disabled={loading}
                />
              </div>

              {/* Email (read-only) */}
              <div className="space-y-2">
                <Label>{tx("Email", "Email")}</Label>
                <Input value={session.user.email ?? ""} disabled className="opacity-60" />
              </div>

              <Button onClick={handleSave} disabled={saving || loading} className="w-full">
                <Save className="w-4 h-4 mr-2" />
                {saving ? tx("A guardar...", "Saving...") : tx("Guardar alterações", "Save changes")}
              </Button>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </>
  );
}
