# Agentground v2 — plan du site

20 octobre 2026. Remplace la direction du [cadrage du 17 octobre](brief.md) pour le positionnement, le parcours et les prompts. Le système visuel et la stack restent.

## Clarté du guide et animations — 21 octobre 2026

- Revue du facilitateur : guide pas assez simple. Prompts longs acceptés s’ils sont détaillés et structurés (étapes numérotées, 350 mots max).
- **Parcours : 4 étapes, ~45 min** — brief (chat), création locale (Claude Code), sauvegarde GitHub, vraie tâche + test en nouvelle session. Puis **Go further** optionnel : A source, B planification, C partage, D autre outil. Ancres `#step-1…4`, `#connect`, `#schedule`, `#share`, `#other-tool`, `#go-further`.
- **Règles Git écrites une fois** dans la section « Saving changes » d’`AGENTS.md` (ajoutée par le prompt de sauvegarde) ; les prompts suivants y renvoient.
- Un seul vocabulaire (Claude Code, agent folder, skill, GitHub), une seule interface décrite ; variantes dans « If you’re stuck ». Un seul encadré sécurité.
- Notes de test et provenance des captures déplacées dans la FAQ (`#tested`). EngineSwap déplacé dans `/how-it-works/#change-tools`. Capture `create-pasted` (ancien prompt) remplacée par un recadrage de la barre du composer.
- **Accueil animé** : démo « dis-le une fois, il s’en souvient » (fichier sauvegardé, nouvelle session qui le relit), 4 cartes d’étapes depuis `guide.ts`, apparitions au défilement, fils animés, survols. Sans JS ou avec mouvement réduit : tout est statique et visible.
- **Publié en production le 21 octobre 2026 après validation du facilitateur** : [production](https://agentground.netlify.app/guide/), déploiement `<production-deploy>` (préversion promue telle quelle), source `<release-source>`. 11 fichiers de production identiques à la préversion ; `/go-further/` → `/guide/#go-further` ; ancienne capture `create-pasted.webp` en 404.
- Essais 21 octobre (sous-agents Claude Code, brief fictif, sans Git) : prompt de création ×2 puis corrigé ; rappel en nouvelle session réussi, fichiers cités. Sauvegarde GitHub, première tâche et options non rejouées. [Détails](research.md#prompt-sanity-runs--21-october-2026), FAQ `#tested`.

## Audit et captures — 20 octobre 2026

- Contenu revérifié aux sources officielles ; corrections ciblées : Git Windows, métadonnées des skills, synchronisation, abonnements et tâches planifiées.
- Interface réelle Claude 2.42304.2 : **Code** dans la barre latérale, **This computer** pour le local ; **Routines → New routine → Local** pour planifier. Anciens libellés conservés comme variantes.
- **11 captures réelles intégrées**, recadrées sans données personnelles : brief, navigation Code, dossier de confiance, prompt collé, demande de permission, connexion et dépôt GitHub via Aside, arborescence Finder, skill, formulaire de routine, historique GitHub. [Preuves et limites](research.md#native-screenshot-capture--20-october-2026).
- **Guide sans emplacements vides** : dépôt/historique capturés après connexion manuelle dans Aside ; consentement remplacé par les points à vérifier ; autre moteur illustré par une reprise réelle en CLI Codex. Nouvelle session : contexte/préférences retrouvés, skill découverte, lecture seule. Google, interface du second moteur et parcours révisé complet restent non testés. Aucune routine persistante créée.
- **Publié après autorisation du facilitateur** : production anonymisée (`/guide/`), source `<release-commit>`. Photo/pseudo masqués sur les deux vues GitHub ; neuf autres captures contrôlées. Astro check/build et 4 tests de captures réussis après anonymisation (suite complète précédente : 48). 9 routes et 11 images identiques au build. Ancien déploiement exposant l’identité supprimé, anciennes URLs en HTTP 404.

## Direction actuelle — mémoire durable (20 octobre 2026)

Retour du facilitateur : trop d’automatisation ; priorité à la mémoire long terme, l’organisation des connaissances et des processus, la maîtrise de son dépôt GitHub. Correction suivante : l’entrée doit d’abord répondre à « J’utilise Claude, comment avoir mon propre agent ? ». La mémoire et l’indépendance expliquent ensuite ce que ce passage apporte.

- Accueil : **“From Claude to your own agent.”** Question d’entrée explicite, puis parcours Claude chat → Claude Code → première tâche réelle. Connaissances, processus, mémoire et indépendance sont les bénéfices ; automatisation secondaire.
- Nouvelle page `/how-it-works/` : fichiers locaux, GitHub privé dans son compte, modèle distant, cycle lecture → travail → revue → sauvegarde/synchronisation → reprise.
- Guide et prompts alignés ; exemples centrés sur connaissances et procédures ; FAQ sur propriété, stockage et limites. Les fichiers restent portables ; les accès et outils se revérifient.
- `/llms.txt` + alias identique `/llm.txt`, découverte dans le HTML et le footer. Carte sociale et métadonnées alignées.
- Les tests historiques ci-dessous ne valident pas les nouveaux prompts de bout en bout. La version mémoire est publiée en production le 20 octobre 2026, après validation explicite du facilitateur.

Livraison précédente : [production](https://agentground.netlify.app), préversion immuable vérifiée (`<previous-preview>`). Début recentré sur « From Claude to your own agent », parcours de mise en place remonté avant la mémoire, introductions guide/fonctionnement et carte sociale alignées. Astro check/build réussis ; 46 tests Playwright réussis, 2 parcours clavier mobiles exclus. Les 9 routes de production vérifiées correspondent au build local.

Version mémoire précédente : publication initiale approuvée (`<initial-preview>`). Le chapitre « What being in control means » et les explications de propriété restent en place.

Référence technique actuelle : [architecture.md](architecture.md). Les sections suivantes conservent les étapes précédentes du projet ; leurs formulations « real AI agent », « automate for real » et « un agent = un dossier » sont remplacées par cette direction.

## 0. Avancement initial — historique du 20 octobre 2026

- **Accueil refait après retour du facilitateur** (voir §2) : aperçu de validation (`<earlier-preview>`). Production inchangée.
- **Livré en prévisualisation** (pas en production) : premier aperçu du 20 octobre (`<first-preview>`) ; 4 pages `/`, `/guide/`, `/examples/`, `/faq/`, redirections v1, composants Step, Prompt, Shot, Checklist. Prompts : source unique `src/data/prompts.ts` (l'annexe A n'est plus à jour).
- **Faits produit** vérifiés et sourcés : [research.md](research.md#v2-fact-check--20-october-2026). Écarts avec ce plan :
  - `/examples/` au lieu de `/exemples/` (site en anglais).
  - Claude Code lit `AGENTS.md` nativement ; `CLAUDE.md` garde une ligne `@AGENTS.md`. Il ne lit pas `.agents/` : skills dans `skills/`, liées depuis `.claude/skills` et `.agents/skills`.
  - Modes d'autorisation renommés (Manual, Accept edits, Plan, Auto, Bypass).
  - Cowork : tâches planifiées dans le cloud depuis le 6 octobre, fusion avec Chat depuis le 16 septembre. Le local passe par Claude Code.
  - Formulaire de tâche planifiée : cloud par défaut, local via **Advanced settings** → **Only on this computer**.
  - Git for Windows plus requis.
  - Codex = mode de l'app ChatGPT, inclus en Free et Go avec limites. OpenCode v2 lit seulement `AGENTS.md` ; un abonnement Claude n'y est pas utilisable.
  - GitHub : pas de bouton « restaurer » sur le site ; retour arrière en demandant à l'agent.
- **Test réel** des prompts, étapes 1 à 8, dans un dossier d'entreprise fictive : [journal](research.md#v2-test-run--20-october-2026). Chaque étape du guide affiche ce qui est testé ou non.
- **Captures** : aucune réelle (app de bureau non pilotable sans données perso, navigateur non connecté à un compte GitHub de test, pas de compte Google de test). Les 13 emplacements affichent « Screenshot coming ». Sorties texte réelles montrées à la place (note, skill, arborescence).
- **Reste** : captures §8 sur machine et comptes vierges ; test utilisateur ([protocole](user-test.md)) ; tests Windows ; validation du facilitateur avant `--prod`.

## 1. Pourquoi refaire

- Message abstrait : « Git-based agent », « engine », « harness ». Pas les mots d'un utilisateur de Claude.
- Trois moteurs mis à égalité dès l'entrée (Claude Code, Codex, OpenCode) : aucun chemin concret. Il faut un chemin guidé (Claude Code), puis l'indépendance vis-à-vis du fournisseur comme bénéfice démontré.
- Aucun résultat concret visible : pas d'exemple d'agent métier, pas de « voilà ce que vous aurez ».
- Un seul prompt de ~1 500 mots, caché derrière un bouton, illisible pour un humain.
- Zéro capture d'écran : impossible de savoir où cliquer.
- Comparatif sur six axes et précautions juridiques dans le texte : verbeux, marketing par l'esquive.

## 2. Positionnement

**Correction du facilitateur, 20 octobre (prime sur la suite de cette section)** : le premier aperçu ne parlait pas à quelqu'un qui ne connaît que Claude, et la colonne de droite (note brute en Markdown) était obscure.

- Message : **« A real AI agent. Beyond Claude. »** + **« Automate your tasks. For real. »** Pas « votre agent Claude », pas « même Claude ».
- Niveau : quelqu'un qui ne connaît que le chat Claude. Aucun terme technique (dossier, repo, skill, AGENTS.md, moteur) sur l'accueil ; ils arrivent dans le guide, expliqués.
- Visuel du haut : ce que l'agent a fait seul ce matin (boîte mail triée, tableau à jour, fiches de rendez-vous, rapport envoyé), pas une sortie technique.
- Accueil : comparatif chat Claude / vrai agent IA en 5 lignes, tâches qu'on délègue, 3 étapes, « trois pièces dont une à vous », FAQ courte. Schéma moteur/dossier et explorateur de fichiers déplacés en bas du guide (« Under the hood »).
- Reste à appliquer au même niveau : pages guide, exemples et FAQ.

- **Cible** : salarié non-développeur (ops, sales, finance, manager) qui utilise déjà Claude ou Cowork au travail.
- **Promesse** : votre propre agent Claude, qui fait vraiment une partie de votre travail. Sans coder. Environ une heure.
- **Message central** : même Claude, autre environnement. Dans Claude Code, l'agent vit dans un dossier à vous : il garde ce qu'il apprend, utilise tous vos outils, tourne tout seul, se partage avec l'équipe.
- **Second message, aussi fort** : l'agent n'appartient à aucun fournisseur. Le même dossier s'ouvre dans Claude Code, Codex (OpenAI) ou OpenCode (open source, tous modèles). Changer d'outil ne fait perdre ni instructions, ni procédures, ni scripts.
- **Modèle mental** à répéter partout : *un agent = un dossier*. Claude Code, Codex ou OpenCode = le moteur, interchangeable ; le dossier = ce qu'il sait et sait faire, à vous ; GitHub = sauvegarde, historique, partage.
- **Référence** : les agents métier en production type Agent Manager (un dépôt par agent, procédures écrites, outils en ligne de commande, routines planifiées). Rien de confidentiel publié.
- **Chemin guidé** : Claude Code de bout en bout (le public vient de Claude/Cowork). Codex et OpenCode : étape dédiée pour ouvrir le même agent, pas un deuxième guide complet.
- **Hors périmètre** : développement d'application, cas d'usage personnels.

## 3. Arborescence

4 pages, au lieu de 5 pages abstraites.

| Page | Rôle | Remplace |
| --- | --- | --- |
| `/` Accueil | Pourquoi, comment, ce que vous aurez, accès au guide | `/`, `/how-it-works/` |
| `/guide/` | Les 8 étapes, prompts, captures | `/build/`, `/go-further/` |
| `/examples/` | 4 agents métier, anatomie et progression | nouveau |
| `/faq/` | Coût, sécurité, Cowork, Codex/OpenCode, Windows, blocages | `/handbook/` |

Redirections Netlify depuis les anciennes URL.

## 4. Accueil — sections

1. **Hero**
   - Titre (pistes) : « Votre propre agent Claude, qui fait vraiment votre travail. » / « De Claude à Claude Code : votre agent à vous. »
   - Sous-titre : « Même Claude. Mais il garde ce qu'il apprend, utilise tous vos outils et tourne tout seul. Sans coder, en une heure. »
   - Bouton principal « Commencer le guide », secondaire « Voir un agent métier ».
   - Visuel : vraie capture de Claude Code avec un dossier agent ouvert et le résultat d'une routine du matin.
2. **Ce que vous aurez dans une heure** — 4 cartes
   - Un dossier « mon-agent » sauvegardé sur GitHub.
   - Des instructions qu'il relit à chaque session.
   - Une vraie tâche transformée en procédure réutilisable (« skill »).
   - En option : cette tâche qui tourne seule chaque matin.
3. **Avant / après sur une même tâche** (ex. rapport hebdo)
   - Avant, dans Claude : recoller le prompt, recharger le fichier, recorriger les mêmes erreurs, chaque lundi.
   - Après : « fais le rapport hebdo » — ou rien, il tourne lundi 8 h et poste le résultat.
4. **Pourquoi c'est mieux** — 6 raisons, une phrase chacune
   - **Il retient** : instructions et connaissances dans des fichiers qu'il relit et met à jour.
   - **Il apprend vos procédures** : chaque correction devient permanente dans un skill.
   - **Il utilise n'importe quel outil** : CLI, API, scripts qu'il écrit lui-même, au-delà des connecteurs disponibles.
   - **Il tourne seul** : tâches planifiées, sur votre ordinateur ou dans le cloud.
   - **Tout est versionné et partageable** : historique, retour arrière, même agent pour un collègue.
   - **Il ne vous enferme pas** : le même dossier fonctionne avec Codex ou OpenCode. Nouveau modèle, prix, panne ou politique d'entreprise : on change de moteur, l'agent reste.
   - Encadré honnête, une ligne : « Cowork fait déjà beaucoup. La différence : votre agent vit dans des fichiers à vous, qu'il améliore lui-même. »
5. **Comment ça marche** — un schéma
   - Vous → moteur (Claude Code, avec Codex et OpenCode en alternatives grisées, interchangeables) → le dossier (AGENTS.md, knowledge, skills, scripts) → vos outils (mail, Drive, CRM…) ; GitHub relié au dossier.
   - Le schéma doit faire comprendre que le dossier reste fixe et que le moteur se remplace.
   - Trois phrases sous le schéma. Explorateur de fichiers réutilisé, rempli avec un exemple métier.
6. **Pourquoi GitHub** — encadré
   - « Le Google Drive de votre agent, avec l'historique de chaque changement. »
   - Sert à : sauvegarder, revenir à la version d'hier, faire tourner l'agent dans le cloud, partager. Gratuit, privé.
7. **Les 8 étapes** — frise cliquable vers `/guide/`, avec durée et lieu (Claude, Claude Code, navigateur).
8. **Exemples** — 3 cartes vers `/examples/`.
9. **FAQ courte** — 4 questions, lien vers `/faq/`.
10. **Appel final** — « Commencer le guide ».

## 5. Guide — 8 étapes

Gabarit identique pour chaque étape : objectif en une ligne, durée, où (Claude / Claude Code / navigateur), prompt avec bouton Copier, capture(s) annotée(s), « Ce que vous devez voir » (cases à cocher), « Si ça bloque » (repliable). Brouillons des prompts : [annexe A](#annexe-a--brouillons-des-prompts).

| # | Étape | Où | Durée | Résultat visible |
| --- | --- | --- | --- | --- |
| 0 | Prérequis | — | 5 min | Abonnement Claude incluant Claude Code, compte GitHub, app Claude Desktop |
| 1 | Écrire le brief de l'agent | Claude chat ou Cowork | 5 min | Un bloc « Brief agent » à copier |
| 2 | Ouvrir Claude Code sur un dossier | App Claude Desktop, onglet Code | 5 min | Claude Code ouvert sur `mon-agent` |
| 3 | Créer l'agent | Claude Code + navigateur (connexion GitHub) | 15 min | Fichiers créés, dépôt GitHub privé, lien |
| 4 | Connecter un outil | Claude Code + navigateur (consentement) | 10 min | Test de lecture réussi, skill d'usage de l'outil |
| 5 | Première vraie tâche → skill | Claude Code | 15 min | Résultat réel + skill invocable par une phrase |
| 6 | L'automatiser | Claude Code | 10 min | Routine enregistrée, un essai réussi, moyen de la mettre en pause |
| 7 | Le partager | Claude Code + GitHub | 5 min | Collègue invité, README d'installation |
| 8 | L'ouvrir dans Codex ou OpenCode | Codex ou OpenCode | 10 min | Même agent : instructions lues, skill retrouvé et exécuté, commit poussé |

Points à expliquer dans le guide :

- **Étape 1** : pourquoi passer par Claude d'abord — il connaît déjà votre travail (mémoire, projets) ; on récupère ce contexte au lieu de repartir de zéro. Facultatif si vous n'avez pas d'historique.
- **Étape 2** : les utilisateurs de Cowork ont déjà l'app ; l'onglet Code est à côté. Pas de terminal. Mac et Windows (prérequis Git éventuel à documenter).
- **Étape 3** : les demandes d'autorisation de Claude Code (« Allow ») — quoi accepter, quoi refuser. La connexion GitHub se fait dans le navigateur ; on ne colle jamais de mot de passe dans le chat.
- **Étape 5** : la boucle qui fait la différence — faire, corriger, enregistrer. « Chaque fois que je te corrige, mets à jour le skill. »
- **Étape 6** : deux façons de planifier, en deux lignes — sur votre ordinateur (simple, ordinateur allumé) ou dans le cloud (ordinateur éteint, nécessite GitHub). Montrer d'abord la plus simple.
- **Étape 7** : séparer le personnel (préférences, accès) du commun (procédures, scripts). Un collègue peut utiliser un autre moteur que vous.
- **Étape 8** : pourquoi c'est possible — une seule source d'instructions (`AGENTS.md`, lu par Codex et OpenCode ; `CLAUDE.md` se contente d'y renvoyer) et un seul dossier de skills, exposé à chaque outil à l'endroit où il le cherche. Ce qui ne suit pas : historique de conversation, connexions aux outils (à refaire), tâches planifiées (à recréer). Abonnement : Codex avec un compte ChatGPT ; OpenCode avec le fournisseur de modèle de votre choix.
- **Dès l'étape 3** : le prompt de création pose cette structure commune, pour que l'étape 8 ne demande aucun rangement.
- **Après le guide** : « Et ensuite ? » — une nouvelle tâche par semaine ; relire ses skills ; ajouter un outil quand une tâche le demande.

## 6. Exemples — agents métier

4 fiches, même gabarit : ce qu'il fait, déclencheur, outils, skills, arborescence, routine, progression jour 1 → semaine 1 → mois 1.

| Agent | Fait quoi | Déclencheur | Outils |
| --- | --- | --- | --- |
| Boîte mail ops | Trie la boîte partagée, prépare les réponses, crée les tâches | Toutes les heures | Mail, gestionnaire de tâches |
| Préparation client | Fiche avant chaque rendez-vous : historique, mails, points ouverts | Chaque matin | Agenda, CRM, mail |
| Clôture mensuelle | Collecte factures et reçus, rapproche, liste les manquants | Le 1er du mois | Mail, Drive, outil de dépenses |
| Rapport hebdo | KPI depuis tableur ou BI, commentaire, envoi | Lundi 8 h | Sheets/BI, Slack ou mail |

- Au moins une fiche montre le même agent utilisé par deux personnes avec deux moteurs différents.

- Montrer un vrai `SKILL.md` court (objectif, entrées, étapes, contrôles, sortie, escalade), inspiré du format « recette » d'Agent Manager.
- Montrer une vraie arborescence de dépôt agent, anonymisée.

## 7. FAQ

- Combien ça coûte ? Quels abonnements incluent Claude Code ?
- Je ne sais pas coder, c'est vraiment pour moi ?
- Mes données sont-elles en sécurité ? Autorisations, validation avant action, secrets hors de GitHub, dépôt privé.
- Quelle différence avec Cowork ? Faut-il arrêter Cowork ?
- Mon entreprise l'autorise-t-elle ? Quoi demander à l'IT.
- Et si l'agent se trompe ? Validation humaine, historique, retour arrière.
- Ça tourne quand mon ordinateur est éteint ?
- Mac, Windows ?
- Je préfère ChatGPT : puis-je utiliser Codex ? Oui, dès le départ ou plus tard (étape 8).
- Pourquoi commencer par Claude Code alors ? Le public vient de Claude ; le dossier reste le même ensuite.
- Puis-je mélanger, ou changer de modèle selon la tâche ? Oui, OpenCode permet de choisir le modèle ; limites à documenter.
- Je suis bloqué : prompt de déblocage (annexe A).

## 8. Captures d'écran à produire

Prises pendant un vrai parcours sur compte et machine vierges, Mac d'abord, Windows ensuite. Annotées (numéros, flèches), en clair, sans donnée réelle.

1. Claude chat : prompt 1 et brief produit.
2. App Claude Desktop : onglets Chat / Cowork / Code, flèche sur Code.
3. Choix ou création du dossier `mon-agent`.
4. Prompt 2 collé dans Claude Code.
5. Demande d'autorisation, avec la réponse recommandée.
6. Connexion GitHub dans le navigateur.
7. Dépôt GitHub privé créé, avec ses fichiers.
8. Arborescence du dossier.
9. Écran de consentement d'un outil (ex. Google).
10. Skill créé, puis invoqué par une phrase.
11. Routine enregistrée et résultat d'une exécution.
12. Historique GitHub : retour à une version précédente.
13. Le même dossier ouvert dans Codex, puis dans OpenCode, avec un skill retrouvé.

Option phase 2 : courte vidéo ou GIF par étape.

## 9. Règles de rédaction et de design

- Mots d'un utilisateur de Claude : « dossier », « procédure », « tâche planifiée ». Tout terme technique expliqué à sa première apparition.
- Une idée par phrase ; chiffres concrets (durée, coût) ; pas de slogan.
- Chaque affirmation produit : capture ou doc officielle Anthropic/GitHub vérifiée et datée.
- Prompts courts, lisibles par un humain en 30 secondes. Claude Code fait le reste.
- Design : garder papier/encre/violet, DM Sans. Nouveaux composants : Étape, Prompt (lieu, copier, « ce qui va se passer »), Capture annotée (zoom), Check-list.

## 10. Existant : garder, refaire, supprimer

- **Garder** : stack Astro + Netlify, tokens visuels, layout, bouton copier, tests Playwright (à adapter), explorateur de fichiers.
- **Refaire** : textes de toutes les pages, schéma unique « comment ça marche », données de l'explorateur.
- **Reprendre** : les recherches sur Codex et OpenCode de [research.md](research.md), comme base de l'étape 8.
- **Supprimer** : comparatif six axes, page handbook, prompt Cowork de 1 500 mots, multi-moteurs présenté avant tout chemin concret, schéma de synchronisation Git détaillé.

## 11. Réalisation

1. ✅ Trancher les décisions ouvertes (§12).
2. ✅ Vérifier les faits produit dans les docs officielles : onglet Code de l'app, abonnements, tâches planifiées locales et cloud, prérequis Mac/Windows ; pour chaque moteur, fichier d'instructions lu et emplacement des skills.
3. ✅ partiel — Écrire les prompts, puis les tester de bout en bout sur machine vierge, y compris le passage dans Codex et OpenCode. Noter chaque blocage, corriger. Testés sur un Mac déjà équipé, pas sur machine vierge (voir §0).
4. ⏳ Capturer les écrans pendant ce test (§8). Aucune capture réelle à ce jour.
5. ✅ Réécrire le site : accueil, guide, exemples, FAQ, redirections.
6. ⏳ Tester avec 2 non-développeurs, sans aide ([protocole](user-test.md)).
7. ✅ Contrôles du dépôt (check, build, Playwright, mobile 320 px), puis déploiement Netlify de prévisualisation. Production après validation du facilitateur.

**Critère de succès** : un non-développeur arrive seul à l'étape 5 (première tâche en skill) en moins d'une heure.

## 12. Décisions — défauts retenus

Provisoires : le facilitateur peut les changer à tout moment.

- Langue : anglais d'abord (site existant), prompts compris ; français ensuite.
- Entreprise / Agent Manager : anonyme. Aucune donnée d'entreprise sur le site public.
- Nom : Agentground, adresse `agentground.netlify.app` inchangée.
- Automatisation montrée en premier : tâche planifiée locale ; routine cloud en second.
- Mise en production : après validation du facilitateur sur un déploiement de prévisualisation.

## Annexe A — brouillons des prompts

À traduire si le site reste en anglais. À valider par le test de bout en bout.

**Prompt 1 — dans Claude (chat ou Cowork) — « Le brief de mon agent »**

```text
Je vais créer mon propre agent de travail avec Claude Code.
À partir de ce que tu sais de moi et de mon travail (mémoire, projets, nos conversations), rédige le brief de cet agent :
1. Mon rôle, mon entreprise, mon équipe, ce dont je suis responsable.
2. Mes tâches récurrentes les plus chronophages : fréquence, outils, ce qui est pénible.
3. Les outils et sources de données que j'utilise (mail, Drive, CRM, tableurs…).
4. Mes règles : ton, langue, ce qui doit passer par ma validation.
5. Les 3 tâches à automatiser en premier, et pourquoi.
Pose-moi au plus 5 questions s'il manque l'essentiel.
Rends un seul bloc Markdown intitulé « Brief agent ». Aucun mot de passe ni chiffre confidentiel.
```

**Prompt 2 — dans Claude Code — « Crée mon agent »**

```text
Tu vas devenir mon agent de travail. Ce dossier est ta maison : tout ce que tu dois retenir est écrit dans des fichiers ici.
Voici mon brief : [coller le brief]

1. Crée la structure :
   - AGENTS.md : qui je suis, comment travailler avec moi, et ces règles : me demander avant d'envoyer, supprimer, payer ou partager ; chaque fois que je te corrige, mettre à jour le fichier concerné.
   - CLAUDE.md : renvoie simplement vers AGENTS.md, pour que Claude Code, Codex et OpenCode lisent les mêmes instructions.
   - knowledge/ : les faits utiles sur mon travail.
   - skills/ : un dossier par procédure réutilisable, en une seule copie, rendu visible par Claude Code (et plus tard par Codex et OpenCode) à l'endroit où chacun le cherche.
   - scripts/ : les petits programmes que tu écriras.
2. Initialise Git et crée un dépôt GitHub privé « mon-agent » avec la CLI GitHub (gh). Installe ce qui manque. Guide-moi pour la connexion : je la fais moi-même, ne me demande jamais de mot de passe ni de token.
3. Fais un premier commit, pousse-le, donne-moi le lien GitHub.
4. Résume en 3 lignes ce qui est en place, puis propose la première tâche de mon brief.
Je ne suis pas développeur : explique chaque étape en une phrase simple, et ne me demande que ce que tu ne peux pas faire toi-même.
```

**Prompt 3 — « Connecte un outil »**

```text
Connecte-toi à [mail / Google Drive / mon CRM…].
Choisis la méthode la plus fiable (connecteur officiel, CLI ou API), installe ce qu'il faut, et laisse-moi faire la connexion.
Prouve que ça marche avec une lecture sans risque (ex. mes 5 derniers mails).
Écris dans un skill comment utiliser cet outil. Les secrets ne vont jamais dans Git.
```

**Prompt 4 — « Première vraie tâche → skill »**

```text
Faisons [la tâche] sur un cas réel : [décrire le cas].
Quand le résultat est bon, transforme ce qu'on a fait en skill, pour que la prochaine fois je dise juste « [phrase déclencheur] ».
Si des étapes sont répétitives, écris un script.
Puis fais un commit et pousse.
```

**Prompt 5 — « Automatise-le »**

```text
Lance le skill [nom] automatiquement [chaque jour ouvré à 8 h].
Explique-moi en 2 lignes la différence entre une tâche planifiée sur mon ordinateur et une routine dans le cloud, puis configure la plus adaptée.
Fais un essai maintenant, montre-moi le résultat, et dis-moi comment la mettre en pause.
```

**Prompt 6 — « Partage-le »**

```text
Mon collègue [nom, compte GitHub] veut le même agent.
Sépare ce qui est personnel (mes préférences, mes accès) de ce qui est commun (procédures, scripts).
Invite-le sur le dépôt GitHub et écris dans le README comment l'installer en 3 étapes.
```

**Prompt 8a — dans Claude Code — « Prépare mon agent pour un autre moteur »**

```text
Je veux pouvoir utiliser cet agent aussi avec [Codex / OpenCode].
Vérifie dans sa documentation officielle quel fichier d'instructions il lit et où il cherche les skills.
Garde une seule source (AGENTS.md et skills/) et ajoute seulement le minimum pour qu'il les trouve.
Liste ce qui ne suivra pas (connexions aux outils, tâches planifiées) et comment le refaire. Commit et pousse.
```

**Prompt 8b — dans Codex ou OpenCode, sur le même dossier — « Retrouve-toi »**

```text
Tu es mon agent : lis les instructions de ce dossier.
Résume en 3 lignes qui je suis et ce que tu sais faire, liste les skills que tu trouves, puis exécute [nom du skill] sur un cas sans risque.
Si quelque chose manque ou ne marche pas ici, corrige-le sans casser l'usage avec Claude Code, puis commit et pousse.
```

**Prompt de déblocage**

```text
Je suis bloqué à l'étape [N] du guide Agentground. Voici ce que je vois : [capture ou message d'erreur].
Explique-moi simplement ce qui se passe, et fais ce que tu peux pour débloquer.
```
