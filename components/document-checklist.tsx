"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { FlatCard } from "@/components/flat-card";
import {
  acknowledgeLabel,
  aiDisclaimer,
  aiHints,
  attentionTitle,
  backToHomeLabel,
  contractDocument,
  selectedFlat,
} from "@/lib/document-details";

export function DocumentChecklist() {
  const [acknowledged, setAcknowledged] = useState(false);

  return (
    <div className="flex-1 px-screen pb-8 pt-5">
      <FlatCard flat={selectedFlat} eager />

      <section className="mt-5" aria-labelledby="contract-title">
        <div className="rounded-card border border-muted/50 bg-surface p-card">
          <div className="flex gap-3">
            <Image
              src={contractDocument.preview}
              alt={contractDocument.previewAlt}
              width={72}
              height={102}
              className="h-auto shrink-0 rounded-photo border border-muted/30 object-cover"
            />
            <div className="min-w-0 py-1">
              <h2 id="contract-title" className="text-price font-bold leading-tight text-text">
                {contractDocument.title}
              </h2>
              <p className="mt-2 text-card leading-snug text-muted-2">
                {contractDocument.meta}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mt-7" aria-labelledby="attention-title">
        <h2 id="attention-title" className="text-section font-bold text-text">
          {attentionTitle}
        </h2>

        <div className="mt-4 flex flex-col gap-3">
          {aiHints.map((hint) => (
            <article
              key={hint.id}
              className="rounded-card border border-muted/50 bg-surface p-4"
            >
              <p className="text-subtitle font-bold leading-snug text-text">
                {hint.clause}
              </p>
              <p className="mt-2 text-card leading-snug text-muted-2">
                {hint.advice}
              </p>
            </article>
          ))}
        </div>

        <p className="mt-3 text-card leading-snug text-muted">
          {aiDisclaimer}
        </p>
      </section>

      <label className="mt-6 flex cursor-pointer items-start gap-3">
        <input
          type="checkbox"
          checked={acknowledged}
          onChange={(event) => setAcknowledged(event.target.checked)}
          className="mt-0.5 h-5 w-5 shrink-0 accent-primary"
        />
        <span className="text-subtitle leading-snug text-text">
          {acknowledgeLabel}
        </span>
      </label>

      <Link
        href="/"
        className="mt-6 flex w-full items-center justify-center rounded-card bg-accent px-4 py-3 text-subtitle font-bold text-text"
      >
        {backToHomeLabel}
      </Link>
    </div>
  );
}
