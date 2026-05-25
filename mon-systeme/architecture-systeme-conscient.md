# Architecture de Système Conscient — Anne

> Objectif de vie du système : **créer de l'abondance financière, sans surcharge cognitive, avec un maximum de liberté.**
>
> Mission du système : te garder dans la seule zone qui compte pour toi — **la création et la réflexion stratégique** — et faire porter tout le reste par des agents et des automatisations.

---

## 0. Le principe (reconstruit — à corriger ensemble)

Un « système conscient » n'est pas une pile d'outils. C'est un **organisme** qui :

1. **Connaît son propre état** (ton énergie, tes priorités du moment) et se régule pour ne jamais te mettre en surcharge.
2. **Protège son cerveau** (toi). Ton attention est la ressource rare. Tout ce qui peut être fait sans toi *doit* être fait sans toi.
3. **N'oublie rien à ta place** : une seule mémoire, un seul point de capture. Ta tête n'a plus à « retenir ».
4. **Se rapporte à toi — tu ne lui cours pas après.** Le système te pousse l'info au bon moment (digest), tu n'ouvres pas 11 apps pour « checker ».
5. **Évolue lentement et survit longtemps.** On n'ajoute une brique que quand une douleur se répète. Jamais d'usine à gaz.

Les 5 lois anti-burnout qui en découlent :

| Loi | Traduction concrète |
|---|---|
| **Une seule boîte d'entrée** | Tout (email, idée, message, tâche) arrive à *un* endroit. Zéro RAM mentale. |
| **Énergie > temps** | On protège des blocs de création/stratégie. Le reste est groupé (batch) ou délégué. |
| **Délégation par défaut** | Question réflexe sur toute tâche : *« est-ce que ça a besoin de MOI ? »* Si non → agent ou n8n. |
| **Le système rapporte** | Un brief le matin, un conseil le vendredi. Le reste tourne en silence. |
| **La règle des 3** | On n'automatise une chose qu'après qu'elle t'ait coûté **3 fois**. On évite de complexifier pour rien. |

---

## 1. Où va TON énergie (et nulle part ailleurs)

```
   ╔══════════════════════════════════════════════╗
   ║                    TOI                         ║
   ║   ▸ Création (le plaisir)                      ║
   ║   ▸ Réflexion stratégique (les décisions)      ║
   ╚══════════════════════════════════════════════╝
           ▲ tu décides              │ tu délègues
           │ (briefs, validations)   ▼ (tout le reste)
```

Si une tâche n'est **ni** de la création **ni** une vraie décision stratégique → elle ne devrait pas toucher ton cerveau. Elle doit être absorbée par une des couches ci-dessous.

---

## 2. Les deux cerveaux d'orchestration (le cœur du système)

C'est l'idée la plus importante. Tu as **deux** moteurs d'orchestration complémentaires, et savoir lequel utiliser quand = la moitié du gain.

| | **Claude (+ MCP)** | **n8n** |
|---|---|---|
| Rôle | Le **cortex à la demande** : raisonne, écrit, décide, agit dans tes outils quand tu lui parles | Le **système nerveux autonome** : tourne 24/7, sans toi, sur des règles |
| Quand | Tâche qui demande du *jugement* (« rédige », « analyse », « organise-moi ça ») | Tâche *répétitive et déterministe* (« à chaque fois que X → fais Y ») |
| Déclencheur | Toi, en conversation | Un événement (nouveau lead, heure du jour, nouveau message…) |
| Outils connectés | Notion, ClickUp, Gmail, Calendar, Gamma, Canva, Blotato, Drive… (déjà branchés en MCP) | Notion, ClickUp, GHL, Blotato, Perplexity, YouTube, Anthropic… (nodes natifs ou HTTP) |
| Métaphore | Ton bras droit qui pense | Tes réflexes |

**Règle simple :** si tu dois *réfléchir* → Claude. Si ça arrive *tout le temps de la même façon* → n8n. Et souvent les deux coopèrent (n8n déclenche, Claude réfléchit dans le flux).

---

## 3. L'architecture en couches (l'organisme)

```
                    ┌─────────────────────────────────────────────┐
                    │            TOI — le Cortex                   │
                    │     Création  ·  Réflexion stratégique       │
                    └──────────────────┬──────────────────────────┘
                       intentions ↓        ↑ briefs / validations
        ┌─────────────────────────┼─────────────────────────────┐
        │                         │                             │
        ▼                         ▼                             ▼
 ┌──────────────┐      ┌────────────────────────┐      ┌──────────────────┐
 │  PERCEPTION  │      │     ORCHESTRATION       │      │     MÉMOIRE       │
 │  (entrées)   │      │  (le système nerveux)   │      │  (le 2e cerveau)  │
 │              │ ───▶ │  ┌──────────────────┐   │ ◀──▶ │ Obsidian = privé  │
 │ Perplexity   │      │  │  Claude (+ MCP)  │   │      │   (réflexion)     │
 │ NotebookLM   │      │  └──────────────────┘   │      │ Notion = vivant   │
 │ YouTube      │      │  ┌──────────────────┐   │      │   (dashboards)    │
 │              │      │  │       n8n        │   │      │ ClickUp = exécutif│
 └──────────────┘      │  └──────────────────┘   │      │   (tâches)        │
                       └───────────┬─────────────┘      └──────────────────┘
          ┌────────────────────────┼────────────────────────┐
          ▼                        ▼                        ▼
   ┌──────────────┐        ┌────────────────┐        ┌──────────────────┐
   │   AGENTS     │        │   EXPRESSION   │        │    MOTEUR €       │
   │ (les mains)  │        │   (la voix)    │        │  (métabolisme)    │
   │              │        │                │        │                  │
   │ Claude Code  │        │ Gamma (decks)  │        │ GHL : CRM, funnels│
   │ Agent Hermes │        │ Canva (visuel) │        │ emails, SMS,      │
   │ Open Human   │        │ Blotato ──▶    │        │ rdv, paiements    │
   │              │        │ réseaux sociaux│        │ → REVENU          │
   └──────────────┘        └────────────────┘        └──────────────────┘
```

### Rôle de chaque outil de ton équipe

| Couche | Outil | Rôle dans l'organisme |
|---|---|---|
| **Cortex** | *Toi* | Créer, décider. Point final. |
| **Orchestration** | **Claude (Cowork/Code)** | Cerveau à la demande : rédige, analyse, code, agit via MCP |
| | **n8n** | Système nerveux autonome : connecte tout, tourne 24/7 |
| **Mémoire** | **Obsidian** | Cerveau **privé** : réflexion, notes brutes, second cerveau local (markdown, t'appartient) |
| | **Notion** | Base **vivante & partageable** : dashboards, wikis, ce que les autres voient |
| | **ClickUp** | Cerveau **exécutif** : tâches, projets, ce qui doit *avancer* |
| **Perception** | **Perplexity** | Recherche / réponses sourcées à la demande |
| | **NotebookLM** | Synthèse à partir de TES documents (analyse de fond) |
| | **YouTube** | Veille IA & tutos → *capturée* par le système, plus de doom-scroll |
| **Agents** | **Claude Code** | Exécution technique (n8n, scripts, intégrations) |
| | **Agent Hermes** | *Hypothèse : agent de communication / relation (messages, outreach)* — **à confirmer** |
| | **Open Human** | *Hypothèse : ta présence/clone digital (avatar, voix, vidéo)* — **à confirmer** |
| **Expression** | **Gamma** | Présentations, pages, docs générés |
| | **Canva** | Visuels, branding |
| | **Blotato** | Distribution multi-réseaux (publie partout depuis 1 source) |
| **Moteur €** | **GHL (GoHighLevel)** | Là où l'attention devient argent : CRM, tunnels, emails/SMS, rdv |

> ⚠️ Deux hypothèses à valider : **Agent Hermes** et **Open Human**. Dis-moi ce qu'ils font exactement et je réajuste leur place (ce sont les deux seules inconnues de la carte).

---

## 4. Comment les outils se parlent (n8n au centre)

n8n possède des connexions natives ou simples (HTTP/webhook) avec quasiment toute ton équipe. Voici les « nerfs » concrets :

```
  Perplexity ─(HTTP)─┐
  YouTube ───(node)──┤
                     ├──▶  n8n  ──▶ Claude/Anthropic (node) ──▶ décide/rédige
  GHL ──(webhook)────┤            │
  Formulaires/Email ─┘            ├──▶ Notion (node)    : écrit dashboards
                                  ├──▶ ClickUp (node)   : crée tâches
                                  ├──▶ Blotato (API)    : programme posts
                                  ├──▶ Gamma / Canva (API) : génère visuels
                                  └──▶ Email/Slack/Tel  : te pousse le brief
```

- **Connexions faciles (nodes natifs)** : Notion, ClickUp, YouTube, Anthropic (Claude), Gmail, Google Calendar/Drive.
- **Connexions par API/HTTP (simples)** : GHL (webhooks entrants + API sortante), Blotato, Gamma, Canva, Perplexity.
- **Connexion semi-manuelle** : NotebookLM (pas d'API publique solide) → reste un outil que *tu* (ou Claude) alimentes ponctuellement. Obsidian → via un dossier synchronisé/Git où n8n peut déposer des notes `.md`.

---

## 5. Mise en place progressive (simple → vivant)

On ne construit **pas** tout. On allume une couche à la fois. Chaque phase fonctionne seule.

### Phase 0 — Le socle (semaine 1) · *zéro automatisation*
- Trancher le rôle de chaque mémoire : **Obsidian = privé/réflexion**, **Notion = vivant/partageable**, **ClickUp = tâches**. (Le flou ici est la 1ère source de surcharge.)
- Créer **une seule boîte d'entrée** (une base Notion « 📥 Inbox » ou un canal unique).
- Écrire tes 2 zones (création / stratégie) sur une page. C'est ta boussole.

### Phase 1 — Le système nerveux minimal (semaines 2–3)
- Installer/héberger **n8n** (ce dépôt) ou utiliser n8n Cloud.
- Brancher **3 flux seulement** (voir §6 : Inbox→triage, Digest matinal, Capture d'idées).

### Phase 2 — La voix (mois 1–2)
- Pipeline de contenu : *idée → Claude rédige → Gamma/Canva visuel → Blotato programme → tu valides en 1 clic.*

### Phase 3 — Le moteur € (mois 2–3)
- GHL : tunnel → nurturing email/SMS → prise de rdv → relance, le tout automatique.
- n8n fait le pont **GHL ↔ Notion/ClickUp** (un nouveau lead crée une tâche/une carte, un rdv pris t'apparaît dans le digest).

### Phase 4 — La couche agentique (mois 3+)
- Les agents (Hermes, Open Human, Claude) agissent avec autonomie **sous garde-fous**.
- Claude + MCP devient ton **« chef de cabinet »** : tu lui dis l'intention, il agit à travers Notion/ClickUp/GHL/Calendar.
- Rapport hebdo auto : le système te dit ce qu'il a fait et ce qui demande *ta* décision.

---

## 6. Premières automatisations concrètes (par où commencer)

Les 3 premières (Phase 1) suffisent déjà à enlever 80 % de la charge mentale quotidienne :

**① Boîte d'entrée unique → triage (n8n + Claude)**
Email / formulaires / DMs arrivent dans la base Notion « Inbox ». Claude classe chaque item : *action / info / délégable*, puis route → ClickUp (tâche) ou archive Notion. → *Tu ne tries plus rien.*

**② Le brief matinal (n8n + Claude) — la pièce maîtresse anti-surcharge**
Chaque matin, n8n rassemble : agenda du jour (Calendar), top 3 tâches (ClickUp), nouveaux leads/rdv (GHL), 1 idée en attente. Claude condense en **un brief court** poussé par email/Notion. → *Tu te réveilles dans la clarté, pas dans 11 apps.*

**③ Capture d'idées sans friction (n8n + Obsidian/Notion)**
Tu balances une idée (vocal/texte) → Claude la structure → rangée dans ton second cerveau. → *Plus rien ne se perd, ta tête se vide.*

Puis (Phases 2–3) :

**④ Pipeline de contenu** : 1 idée → post rédigé (Claude) + visuel (Gamma/Canva) → file Blotato → validation 1 clic.
**⑤ Veille IA automatisée** : Perplexity + YouTube/RSS → synthèse hebdo (Claude) → Obsidian. → *Fini le doom-scroll « pour rester à jour ».*
**⑥ Pont GHL** : nouveau lead → nurturing GHL + carte ClickUp + ligne au digest.

> Si tu veux, je te génère **le workflow n8n n°2 (brief matinal)** en JSON importable comme point de départ.

---

## 7. Le rythme conscient (la boucle anti-burnout)

Le système ne sert à rien sans un rythme qui te protège. C'est ici que « conscient » prend son sens : le système *et toi* avez une routine de régulation.

**Chaque jour**
- ☀️ Lire le brief matinal (5 min) → choisir LE focus du jour.
- 🎯 1 à 2 blocs profonds *protégés* (création/stratégie). Notifications coupées.
- 🤖 Le reste tourne en silence ; tu ne « checkes » pas les outils hors fenêtres dédiées (le système te pousse l'info).

**Chaque semaine (30 min) — « le conseil de direction avec ton système »**
- Lire le rapport hebdo : ce que le système a fait, ce qui demande TA décision.
- Décider, réorienter, ajuster une automatisation. C'est *la* boucle consciente.

**Garde-fous d'énergie**
- Un nombre max de blocs profonds/jour (ex. 2–3).
- Une vraie journée de déconnexion totale (le système, lui, continue).
- Signal de surcharge → on *retire* une responsabilité du cortex, on ne pousse pas plus fort.

---

## 8. La règle d'évolution (pour que ça vive 10 ans)

- **La règle des 3** : on automatise une tâche seulement après qu'elle t'ait coûté 3 fois.
- **Un node à la fois** : jamais de refonte. On ajoute une brique, on observe, on garde si ça allège.
- **Toute automatisation doit RETIRER une décision**, pas ajouter un dashboard de plus à surveiller.
- **Test de survie** : si un outil disparaît demain, le système doit pouvoir le remplacer sans s'effondrer (n8n + Claude rendent les outils interchangeables).

---

### Prochaine étape proposée
1. Tu confirmes/corriges les rôles de **Hermes** et **Open Human**.
2. Tu valides le découpage mémoire (Obsidian/Notion/ClickUp).
3. Je te construis le **workflow n8n « brief matinal »** prêt à importer.
