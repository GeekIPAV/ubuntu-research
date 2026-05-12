import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Check, Loader2, UserPlus } from "lucide-react";
import { toast } from "sonner";
import { useI18n } from "@/hooks/use-i18n";
import { useProfile } from "@/hooks/use-profile";
import { useEnroll, useIsEnrolled } from "@/hooks/use-enrollments";
import { ProfileIncompleteDialog } from "./ProfileIncompleteDialog";

interface Props {
  programId: string;
  entityId?: string | null;
  className?: string;
}

export function EnrollButton({ programId, entityId, className }: Props) {
  const { tx } = useI18n();
  const { isComplete, missingFields, isLoading: profileLoading } = useProfile();
  const enrolled = useIsEnrolled(programId);
  const enroll = useEnroll();
  const [guardOpen, setGuardOpen] = useState(false);

  const handleClick = () => {
    if (enroll.isPending || enrolled) return;
    if (!isComplete) {
      setGuardOpen(true);
      return;
    }
    enroll.mutate(
      { programId, entityId },
      {
        onSuccess: () =>
          toast.success(tx("Inscrição confirmada", "Enrollment confirmed"), {
            description: tx(
              "Vais receber mais detalhes em breve.",
              "You'll receive more details soon.",
            ),
          }),
        onError: (e: any) => {
          if (e?.code === "23505") {
            toast.info(tx("Já estás inscrito neste programa", "Already enrolled"));
          } else {
            toast.error(tx("Erro na inscrição", "Enrollment failed"));
          }
        },
      },
    );
  };

  if (enrolled) {
    return (
      <Button disabled variant="secondary" className={className}>
        <Check className="w-4 h-4" />
        {tx("Já Inscrito", "Already Enrolled")}
      </Button>
    );
  }

  return (
    <>
      <Button
        onClick={handleClick}
        disabled={enroll.isPending || profileLoading}
        className={className}
      >
        {enroll.isPending ? (
          <Loader2 className="w-4 h-4 animate-spin" />
        ) : (
          <UserPlus className="w-4 h-4" />
        )}
        {enroll.isPending
          ? tx("A inscrever...", "Enrolling...")
          : tx("Inscrever-me", "Enroll me")}
      </Button>
      <ProfileIncompleteDialog
        open={guardOpen}
        onOpenChange={setGuardOpen}
        missingFields={missingFields}
      />
    </>
  );
}
