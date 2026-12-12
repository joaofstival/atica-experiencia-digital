/**
 * Slot @modal (dono: S3). Sem modal ativo, não renderiza nada.
 * S3 cria a interceptação app/@modal/(.)cardapio/[slug]/page.tsx para abrir o detail
 * do produto em painel sobre a página atual (ver parallel-routes.md e intercepting-routes.md
 * em node_modules/next/dist/docs/app/api-reference/file-conventions/).
 */
export default function ModalDefault() {
  return null;
}
