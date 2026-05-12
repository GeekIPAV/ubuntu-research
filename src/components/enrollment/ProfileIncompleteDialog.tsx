import { Link } from "react-router-dom";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/hooks/use-i18n";
import { AlertCircle, ArrowRight } from "lucide-react";

const FIELD_LABELS: Record<string, { pt: string; en: string }> = {
  full_name: { pt: "Nome completo", en: "Full name" },
  nif: { pt: "NIF", en: "Tax ID" },
  phone: { pt: "Telefone", en: "Phone" },
  address: { pt: "Morada", en: "Address" },
  postal_code: { pt: "Código postal", en: "Postal code" },
  country: { pt: "País", en: "Country" },
  city: { pt: "Cidade", en: "City" },
};

interface Props {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  missingFields: string[];
}

export function ProfileIncompleteDialog({ open, onOpenChange, missingFields }: Props) {
  const { tx } = useI18n();
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <AlertCircle className="w-5 h-5 text-primary" />
            {tx("Completa o teu Passaporte", "Complete your Passport")}
          </DialogTitle>
          <DialogDescription>
            {tx(
              "Antes de te inscreveres, precisamos que confirmes alguns dados do teu perfil.",
              "Before enrolling, we need you to confirm a few profile fields.",
            )}
          </DialogDescription>
        </DialogHeader>
        <ul className="space-y-1.5 text-sm">
          {missingFields.map((f) => (
            <li key={f} className="flex items-center gap-2 text-muted-foreground">
              <span className="w-1.5 h-1.5 rounded-full bg-primary" />
              {tx(FIELD_LABELS[f]?.pt ?? f, FIELD_LABELS[f]?.en ?? f)}
            </li>
          ))}
        </ul>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            {tx("Mais tarde", "Later")}
          </Button>
          <Button asChild>
            <Link to="/perfil">
              {tx("Completar perfil", "Complete profile")}
              <ArrowRight className="w-4 h-4 ml-1" />
            </Link>
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
