/** "8 de dezembro de 2026" a partir de "2026-12-08" (sem depender do fuso do servidor). */
export function dataPorExtenso(iso: string) {
  return new Intl.DateTimeFormat("pt-BR", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(
    new Date(`${iso}T12:00:00Z`),
  );
}
