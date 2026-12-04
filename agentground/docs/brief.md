# Agentground — cadrage et reprise

> **20 octobre 2026 — direction remplacée par [plan-v2.md](plan-v2.md)** : Claude Code comme chemin guidé, indépendance vis-à-vis du fournisseur (Codex, OpenCode) comme bénéfice démontré, exemples d'agents métier, prompts Claude puis Claude Code, captures. Ce document reste l'historique.

État au **17 octobre 2026**. Sauvegarde demandée avant reprise ultérieure. Ce document rassemble l’intention utilisateur, les corrections et l’état livré ; il ne constitue pas une validation finale du design.

## Objectif

Permettre à quelqu’un qui ne développe pas et utilise aujourd’hui **Claude Cowork ou ChatGPT** d’accéder à la puissance d’un **agent exécuté dans un dépôt Git**. L’IA doit réaliser le maximum de la configuration ; le visiteur donne ses instructions et effectue ses connexions.

- Ajouter des outils, CLI et API au-delà des intégrations disponibles dans son environnement actuel.
- Conserver et faire évoluer instructions, connaissances, skills, scripts et automatisations.
- Pouvoir utiliser un autre moteur ou fournisseur, avec les adaptations nécessaires.
- Partager les améliorations par Git : même `main`, clones séparés, sans PR dans ce workspace de connaissance.
- Comprendre suffisamment le fonctionnement pour mettre l’agent en place et le faire évoluer.

Le modèle à reproduire vient des agents construits avec un repository et un moteur existant. Les références internes ont servi à vérifier cette architecture ; aucun contenu métier, package privé, accès ou configuration interne n’est publié.

## Corrections utilisateur à conserver

- Le site doit expliquer **le passage de chat/Cowork vers un agent dans Git** dès l’entrée.
- Comparer réellement les trois configurations : agent de chat, Cowork, agent dans un repo. Les usages possibles ne remplacent pas cette comparaison.
- Écarter le positionnement métier, le discours marketing et les slogans de startup.
- Ne pas inventer de besoins : voyages, maison, apprentissage de l’italien et autres démonstrations personnelles ont été explicitement rejetés.
- Ne pas inventer une application à développer : la précédente pile « app / modèle / outils / repo » était trompeuse.
- Design demandé : beau, léger, rassurant, accessible aux non-développeurs ; grandes parties lisibles et infographies qui expliquent réellement les relations.
- Démarrage direct : **un prompt à donner à Claude Cowork**. Pas de questionnaire préalable sur l’OS ou le fournisseur, pas de libellé abstrait « copy setup prompt » sans explication.
- Les dernières corrections priment sur les formulations approximatives du premier enregistrement. Ne pas présenter Cowork comme dépourvu d’agent, de shell, de mémoire ou de planification.

## Architecture retenue

| Élément | Rôle |
| --- | --- |
| Claude Code, Codex ou OpenCode | Logiciel existant, appelé moteur ou harness, lancé dans le dossier de travail |
| Modèle / fournisseur | Raisonnement sollicité par le moteur ; options selon le logiciel choisi |
| Repo Git | Instructions, connaissances, skills, scripts, résultats et historique choisi |
| Outils | Commandes, CLI, API, navigateur compatible ; exécutés avec les accès disponibles |
| GitHub privé | Copie distante et partage des fichiers ; Git synchronise les changements |
| Ordinateur ou serveur | Environnement qui héberge l’exécution et les dépendances |
| Scheduler facultatif | Déclenche réellement le moteur ou un script, avec logs et résultats |

Un **skill** décrit une procédure ; un **script** exécute des opérations réutilisables. Le moteur peut écrire les deux à partir d’une demande ordinaire. Leur chargement et leur exécution doivent être vérifiés.

Git ne fait pas tourner l’agent et ne transfère pas automatiquement les conversations, outils installés, credentials ou processus. Les instructions guident le comportement ; les permissions techniques contrôlent les accès. Certains plugins suivent déjà un compte entre produits : vérifier la disponibilité réelle, sans affirmer que toutes les connexions sont à refaire.

Le partage suit : inspection → synchronisation → modification → revue → commit sélectif → intégration des changements distants → push vérifié. Préserver le travail concurrent, traiter les conflits, ne jamais force-push `main` ni contourner les règles existantes.

## Parcours du site

| Page | Contenu actuel |
| --- | --- |
| `/` | « From Cowork to a Git-based agent. », comparaison illustrée, schéma du fonctionnement, accès au prompt |
| `/how-it-works/` | Comparaison sur six axes, carte moteur/repo/outils, explorateur de fichiers |
| `/build/` | Un bouton « Copy the prompt », texte complet replié, résultats attendus et aide pour un départ depuis chat |
| `/go-further/` | Ajouter des outils, sauvegarder connaissances/skills/scripts, planifier, partager par Git |
| `/handbook/` | Détails, collaboration sur `main`, connexions, permissions, alternatives et sources |

Les six axes du comparatif : lieu d’exécution ; ajout d’outils ; instructions/procédures ; changement de moteur/modèle ; partage d’améliorations ; exécution automatique. Les capacités des produits se chevauchent : expliquer le contrôle du setup sans inventer une exclusivité technique.

Direction actuelle : papier/encre/violet, DM Sans, traits fins, grands titres, schémas HTML/SVG. La pile de couches et le parcours de voyage ont été supprimés. Les diagrammes montrent les relations ; l’explorateur distingue instructions, connaissances, skills, scripts et résultats.

## Contrat du prompt de démarrage

Source unique : [`src/data/cowork-setup.ts`](../src/data/cowork-setup.ts).

- Détecter l’OS, le shell et l’environnement réel ; distinguer sandbox Cowork et ordinateur cible.
- Privilégier Claude Code si adapté et accessible ; réutiliser un moteur installé ou proposer une seule alternative justifiée.
- Préparer le dossier, Git/`gh`, le repo GitHub privé et les instructions. Le visiteur effectue les sign-ins ; aucun secret en chat ou dans Git.
- Fournir un passage de relais concret si Cowork ne peut pas agir sur la machine. Un dossier créé dans Cowork seul ne remplit pas l’objectif.
- Vérifier dans le moteur cible : répertoire, commande réelle, script exécuté, skill découvert et invoqué, commit sur le remote privé, reprise dans une session neuve.
- Utiliser le besoin donné par le visiteur. Sinon terminer les contrôles neutres et demander ce qu’il veut faire ; ne pas inventer une démonstration.
- Planifier uniquement sur demande, avec vrai scheduler, machine disponible, identité, timezone, logs et possibilité d’arrêt. Distinguer test manuel, job enregistré et exécution planifiée observée.

Mac et Windows restent dans le périmètre ; l’agent adapte les instructions à l’environnement détecté. Aucun scénario complet d’installation chez un visiteur n’a encore été validé par cette session.

## État sauvegardé

- Dépôt public : [eltonio450/rondo](https://github.com/eltonio450/rondo) (`agentground/`).
- Site : [agentground.netlify.app](https://agentground.netlify.app).
- Astro check/build réussis ; **44 tests Playwright** réussis, desktop/mobile, largeur 320 px, clavier, copie/fallback, navigation et liens. Revue visuelle effectuée. Les cinq pages déployées correspondent au build validé.
- Ces tests portent sur le site et ses interactions, **pas sur l’installation réelle produite par le prompt**. Aucune mesure comparative de performance des agents.
- Stack : Astro 7 + TypeScript, hébergement statique Netlify via CLI. Un push Git ne redéploie pas automatiquement. Aucun tracking ni compte utilisateur sur le site.
- Anglais uniquement pour l’instant ; français envisagé ensuite. Aucun domaine acheté. Nom actuel Agentground ; recherches de domaines datées dans [design.md](design.md).

## Reprendre sans repartir de zéro

1. Relire ce cadrage et examiner la version déployée. Ne pas interpréter la demande de sauvegarde comme une approbation éditoriale ou visuelle définitive.
2. Vérifier avec l’utilisateur si le passage Cowork → moteur dans Git et ses avantages sont enfin immédiatement compréhensibles. Éviter toute nouvelle invention d’usages ou de produit.
3. Tester le prompt de bout en bout dans des environnements Mac/Windows autorisés : passage de relais, accès au moteur, auth, découverte des skills, scripts, Git et reprise. Documenter les limites observées et les étapes nécessitant réellement l’humain.
4. Ajouter des captures ou supports visuels uniquement s’ils éclairent ces étapes réelles. Vidéo, captures guidées et version française ne sont pas livrées ; ne pas les présenter comme acquises.
5. Toute reprise technique suit les consignes du repo : modifications ciblées sur `main`, sources officielles pour les produits, check/build/tests adaptés, publication CLI après vérification.

## Où modifier

- [`src/pages/`](../src/pages/) : structure et textes ; [`Layout.astro`](../src/layouts/Layout.astro) et [`global.css`](../src/styles/global.css) : système visuel.
- [`AgentHomes.astro`](../src/components/AgentHomes.astro) : comparaison ; [`RepoAgentMap.astro`](../src/components/RepoAgentMap.astro) : architecture ; [`RepoExplorer.astro`](../src/components/RepoExplorer.astro) : fichiers ; [`SyncDiagram.astro`](../src/components/SyncDiagram.astro) : synchronisation.
- [`cowork-setup.ts`](../src/data/cowork-setup.ts) : prompt initial ; [`setup.ts`](../src/data/setup.ts) : extensions ; [`references.ts`](../src/data/references.ts) : alternatives et références officielles.
- [`architecture.md`](architecture.md), [`research.md`](research.md), [`design.md`](design.md) : décisions détaillées et sources. Alternatives examinées : Claude Code, Codex, OpenCode, OpenClaw, Hermes ; Zed comme interface possible.
- [`README.md`](../README.md) : commandes de développement/déploiement ; [`journeys.spec.ts`](../tests/journeys.spec.ts) : vérifications du site.
