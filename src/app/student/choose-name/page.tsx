"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { api } from "@/lib/trpc/client";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

export default function ChooseNamePage() {
  const router = useRouter();
  const { data: options, isLoading, refetch, isFetching } =
    api.anonymousNames.generateOptions.useQuery();
  const [selected, setSelected] = useState<string | null>(null);

  const confirm = api.anonymousNames.confirmName.useMutation({
    onSuccess: () => {
      toast.success("Anonymous name confirmed");
      router.push("/student/dashboard");
      router.refresh();
    },
    onError: (err) => toast.error(err.message),
  });

  function handleConfirm() {
    if (!selected) {
      toast.error("Pick a name first");
      return;
    }
    confirm.mutate({ name: selected });
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-muted/30">
      <Card className="w-full max-w-lg">
        <CardHeader>
          <CardTitle>Choose your anonymous name</CardTitle>
          <CardDescription>
            This is how you appear on the public board. Pick one or generate new
            options.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {isLoading ? (
            <p className="text-sm text-muted-foreground">Loading names…</p>
          ) : (
            <div className="grid gap-2">
              {options?.map((name) => (
                <button
                  key={name}
                  type="button"
                  onClick={() => setSelected(name)}
                  className={cn(
                    "rounded-lg border px-4 py-3 text-left text-sm font-medium transition-colors hover:bg-accent",
                    selected === name && "border-primary bg-accent",
                  )}
                >
                  {name}
                </button>
              ))}
            </div>
          )}
          <div className="flex flex-wrap gap-2">
            <Button
              type="button"
              variant="secondary"
              onClick={() => refetch()}
              disabled={isFetching}
            >
              {isFetching ? "Generating…" : "Generate new names"}
            </Button>
            <Button
              type="button"
              onClick={handleConfirm}
              disabled={!selected || confirm.isPending}
            >
              {confirm.isPending ? "Confirming…" : "Confirm name"}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
