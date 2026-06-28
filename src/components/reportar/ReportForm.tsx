"use client";

import { useState } from "react";
import { Upload, X, ImagePlus } from "lucide-react";
import type { Category } from "@/lib/types";
import Input from "@/components/ui/Input";
import Textarea from "@/components/ui/Textarea";
import Select from "@/components/ui/Select";
import Button from "@/components/ui/Button";
import Alert from "@/components/ui/Alert";
import { dict } from "@/lib/i18n/config";

const categoryOptions: { value: Category; label: string }[] = [
  { value: "adult", label: dict.category.adult },
  { value: "elder", label: dict.category.elder },
  { value: "minor", label: dict.category.minor },
  { value: "pet", label: dict.category.pet },
];

/** Section heading with a divider rule. */
function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <div className="space-y-2">
      <h2 className="text-sm font-semibold tracking-wide text-accent-2 uppercase">
        {children}
      </h2>
      <hr className="border-line" />
    </div>
  );
}

export default function ReportForm() {
  const [category, setCategory] = useState<Category>("adult");
  const [file, setFile] = useState<{ url: string; isVideo: boolean } | null>(
    null,
  );
  const [submitted, setSubmitted] = useState(false);

  const isMinor = category === "minor";

  function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const selected = e.target.files?.[0];
    if (!selected) return;
    if (file) URL.revokeObjectURL(file.url);
    setFile({
      url: URL.createObjectURL(selected),
      isVideo: selected.type.startsWith("video/"),
    });
  }

  function removeFile() {
    if (file) URL.revokeObjectURL(file.url);
    setFile(null);
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    // No real submission — this is a mocked flow.
    setSubmitted(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  if (submitted) {
    return (
      <div className="space-y-4">
        <Alert variant="success" title={dict.report.successTitle}>
          {dict.report.successMessage}
        </Alert>
        <Button href="/" variant="secondary">
          {dict.common.backHome}
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* What to report */}
      <fieldset className="space-y-4">
        <SectionTitle>{dict.report.sectionWhat}</SectionTitle>
        <Select
          label={dict.report.categoryLabel}
          options={categoryOptions}
          value={category}
          onChange={(e) => setCategory(e.target.value as Category)}
        />
        {isMinor && <Alert variant="warning">{dict.report.minorNotice}</Alert>}
      </fieldset>

      {/* Multimedia */}
      <fieldset className="space-y-4">
        <SectionTitle>{dict.report.sectionMedia}</SectionTitle>
        {file ? (
          <div className="relative overflow-hidden rounded-[var(--radius-control)] border border-line bg-surface-2">
            {file.isVideo ? (
              <video src={file.url} controls className="max-h-72 w-full" />
            ) : (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={file.url}
                alt="preview"
                className="max-h-72 w-full object-contain"
              />
            )}
            <button
              type="button"
              onClick={removeFile}
              className="absolute top-2 right-2 flex items-center gap-1 rounded-full bg-black/70 px-2.5 py-1 text-xs text-white hover:bg-black"
            >
              <X className="size-3.5" />
              {dict.report.removeFile}
            </button>
          </div>
        ) : (
          <label className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-[var(--radius-control)] border border-dashed border-line bg-surface-2 px-4 py-10 text-center hover:border-accent/60">
            <ImagePlus className="size-8 text-muted" aria-hidden />
            <span className="flex items-center gap-2 text-sm font-medium text-fg">
              <Upload className="size-4" />
              {dict.report.uploadButton}
            </span>
            <span className="text-xs text-muted">{dict.report.uploadHint}</span>
            <input
              type="file"
              accept="image/*,video/*"
              onChange={handleFile}
              className="sr-only"
            />
          </label>
        )}
      </fieldset>

      {/* Basic info */}
      <fieldset className="space-y-4">
        <SectionTitle>{dict.report.sectionBasic}</SectionTitle>
        <Input
          label={isMinor ? dict.report.nameLabelMinor : dict.report.nameLabel}
          placeholder={
            isMinor
              ? dict.report.namePlaceholderMinor
              : dict.report.namePlaceholder
          }
        />
        <Input
          label={dict.report.ageLabel}
          placeholder={dict.report.agePlaceholder}
        />
        <Input
          label={dict.report.locationLabel}
          placeholder={dict.report.locationPlaceholder}
        />
        <Input
          label={`${dict.report.idLabel} (${dict.common.optional})`}
          placeholder={dict.report.idPlaceholder}
        />
        <Textarea
          label={dict.report.physicalLabel}
          placeholder={dict.report.physicalPlaceholder}
        />
        <Textarea
          label={dict.report.marksLabel}
          placeholder={dict.report.marksPlaceholder}
        />
      </fieldset>

      {/* Reporter */}
      <fieldset className="space-y-4">
        <SectionTitle>{dict.report.sectionReporter}</SectionTitle>
        <Input
          required
          label={dict.report.reporterNameLabel}
          placeholder={dict.report.reporterNamePlaceholder}
        />
        <Input
          required
          type="tel"
          label={dict.report.reporterContactLabel}
          placeholder={dict.report.reporterContactPlaceholder}
        />
        <Input
          label={dict.report.reporterRelationLabel}
          placeholder={dict.report.reporterRelationPlaceholder}
        />
        <label className="flex items-start gap-3 text-sm text-muted">
          <input
            type="checkbox"
            required
            className="mt-1 size-4 shrink-0 accent-[var(--color-accent)]"
          />
          <span>{dict.report.consent}</span>
        </label>
      </fieldset>

      <Button type="submit" size="lg" fullWidth>
        {dict.report.submit}
      </Button>
    </form>
  );
}
