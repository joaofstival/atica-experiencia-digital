/**
 * A gota-cedilha: elemento gráfico da marca (dono: S1). Herda a cor por `fill`.
 */
export function Drop({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 20 28" aria-hidden="true" focusable="false">
      <path d="M11 0C12 8 19 12.5 19 19a9 9 0 0 1-18 0C1 12.500 9.500 8 11 0Z" />
    </svg>
  );
}
