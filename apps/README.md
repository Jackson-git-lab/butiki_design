# Applications

Ces applications seront créées une fois les maquettes validées. Elles importeront toutes `@butiki/ui`.

| Dossier | Rôle | Pile (cahier des charges, B.3) |
|---|---|---|
| `apps/landing` | Site public de Butiki : présentation, offres, FAQ | Next.js (rendu statique, pour le référencement), probablement dans le même projet que la vitrine |
| `apps/vitrine` | Boutiques des commerçants, côté acheteur, en PWA | React 19 + Next.js, rendu côté serveur et génération statique incrémentale |
| `apps/backoffice` | Espace commerçant : boutique, catalogue, commandes, paiements | React + Vite (application monopage), TanStack Query, React Hook Form, PWA |
| `apps/admin` | Administration et support de la plateforme | React + Vite, accessible seulement par le VPN WireGuard |

Le back-end (Spring Boot 3, Java 21) est dans un autre dépôt.
