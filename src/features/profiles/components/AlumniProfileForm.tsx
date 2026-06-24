"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { api } from "@/lib/trpc/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { toast } from "sonner";

export function AlumniProfileForm() {
  const router = useRouter();
  const { data: existingTags } = api.profiles.getAllTags.useQuery();
  const [displayName, setDisplayName] = useState("");
  const [company, setCompany] = useState("");
  const [jobTitle, setJobTitle] = useState("");
  const [graduationYear, setGraduationYear] = useState(new Date().getFullYear());
  const [bio, setBio] = useState("");
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [newTag, setNewTag] = useState("");

  const createProfile = api.profiles.createAlumniProfile.useMutation({
    onSuccess: () => {
      toast.success("Profile saved");
      router.push("/alumni/dashboard");
      router.refresh();
    },
    onError: (err) => toast.error(err.message),
  });

  function toggleTag(name: string) {
    setSelectedTags((prev) =>
      prev.includes(name) ? prev.filter((t) => t !== name) : [...prev, name],
    );
  }

  function addNewTag() {
    const trimmed = newTag.trim().toLowerCase();
    if (!trimmed || selectedTags.includes(trimmed)) return;
    setSelectedTags((prev) => [...prev, trimmed]);
    setNewTag("");
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (selectedTags.length === 0) {
      toast.error("Select at least one profession tag");
      return;
    }
    createProfile.mutate({
      displayName,
      company,
      jobTitle,
      graduationYear,
      bio: bio || undefined,
      tagNames: selectedTags,
    });
  }

  return (
    <Card className="max-w-lg mx-auto">
      <CardHeader>
        <CardTitle>Alumni profile</CardTitle>
        <CardDescription>
          Your name and tags are visible when you answer questions.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="displayName">Display name</Label>
            <Input id="displayName" value={displayName} onChange={(e) => setDisplayName(e.target.value)} required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="company">Company</Label>
            <Input id="company" value={company} onChange={(e) => setCompany(e.target.value)} required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="jobTitle">Job title</Label>
            <Input id="jobTitle" value={jobTitle} onChange={(e) => setJobTitle(e.target.value)} required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="gradYear">Graduation year</Label>
            <Input id="gradYear" type="number" value={graduationYear} onChange={(e) => setGraduationYear(Number(e.target.value))} required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="bio">Bio (optional)</Label>
            <Textarea id="bio" value={bio} onChange={(e) => setBio(e.target.value)} rows={3} />
          </div>
          <div className="space-y-2">
            <Label>Profession tags</Label>
            <div className="flex flex-wrap gap-2">
              {existingTags?.map((tag) => (
                <Badge
                  key={tag.id}
                  variant={selectedTags.includes(tag.name) ? "default" : "outline"}
                  className="cursor-pointer"
                  onClick={() => toggleTag(tag.name)}
                >
                  {tag.name}
                </Badge>
              ))}
            </div>
            <div className="flex gap-2 mt-2">
              <Input placeholder="Add new tag" value={newTag} onChange={(e) => setNewTag(e.target.value)} onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addNewTag())} />
              <Button type="button" variant="secondary" onClick={addNewTag}>Add</Button>
            </div>
            {selectedTags.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-2">
                {selectedTags.map((t) => (
                  <Badge key={t} variant="secondary" className="cursor-pointer" onClick={() => toggleTag(t)}>{t} ×</Badge>
                ))}
              </div>
            )}
          </div>
          <Button type="submit" disabled={createProfile.isPending}>Save profile</Button>
        </form>
      </CardContent>
    </Card>
  );
}
