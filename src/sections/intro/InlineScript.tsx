"use client";
/**
 * Script que roda antes da hidratação (guia "preventing flash before hydration" do Next).
 * No cliente vira text/plain para o React não reclamar de <script> no render.
 */
export function InlineScript({ html }: { html: string }) {
  return (
    <script
      type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
