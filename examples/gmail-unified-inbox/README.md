# Boîte de réception Gmail unifiée (3 comptes)

Workflow n8n qui interroge **trois boîtes Gmail** (par ex. 2 pro + 1 perso) en
parallèle et renvoie une **liste fusionnée triée par date**, du message le plus
récent au plus ancien. Chaque message est étiqueté avec le compte d'origine
(`account`), ce qui donne à Claude une vue d'ensemble en un seul appel.

## Architecture

```
                         ┌─ Gmail Pro 1 ─ Tag "pro-1" ─┐
GET /webhook/            │                              │
unified-inbox ─ Webhook ─┼─ Gmail Pro 2 ─ Tag "pro-2" ─┼─ Fusion + tri ─ Respond
                         │                              │   (par date)
                         └─ Gmail Perso ─ Tag "perso" ──┘
```

- **Webhook** : point d'entrée. Accepte `q` (recherche) et `limit` (par compte).
- **3 nœuds Gmail** : opération *Get Many messages*, une credential OAuth2 par boîte.
- **Nœuds Tag** : ajoutent le champ `account` sans supprimer les autres champs.
- **Fusion + tri** : concatène les 3 flux et trie par `internalDate` décroissant.
- **Respond to Webhook** : renvoie la liste JSON complète.

## Installation

1. Dans n8n : **Workflows → Import from File** → `workflow.json`.
2. Crée **3 credentials Gmail OAuth2**, une par boîte, puis associe-les aux
   trois nœuds Gmail (`Gmail — Pro 1`, `Gmail — Pro 2`, `Gmail — Perso`).
   Voir la [doc Gmail OAuth2 de n8n](https://docs.n8n.io/integrations/builtin/credentials/google/oauth-single-service/).
3. Ajuste au besoin les libellés `account` dans les nœuds *Tag* (par ex.
   mets les vraies adresses).
4. **Active** le workflow.

## Utilisation

```
GET /webhook/unified-inbox?q=is:unread&limit=25
```

| Paramètre | Rôle | Défaut |
|-----------|------|--------|
| `q` | Requête au format recherche Gmail (`is:unread`, `from:...`, `newer_than:2d`, …) | `newer_than:7d` |
| `limit` | Nombre de messages **par compte** | `25` |

Exemple de réponse (extrait) :

```json
[
  { "account": "pro-1", "Subject": "Devis Q3", "From": "client@x.com", "internalDate": "1719936000000", "snippet": "..." },
  { "account": "perso", "Subject": "Réservation", "From": "hotel@y.com", "internalDate": "1719849600000", "snippet": "..." }
]
```

## Brancher Claude dessus

Deux options :

- **Via le connecteur n8n / un appel HTTP** : Claude appelle l'URL du webhook et
  reçoit les trois boîtes fusionnées.
- **Comme outil (Tool)** : le nœud Gmail expose `usableAsTool`, mais ce workflow
  webhook reste le plus simple pour une vue unifiée à la demande.

## Étendre à N boîtes

Duplique un triplet *Gmail → Tag*, branche le Gmail sur le **Webhook** et le
Tag sur **Fusion + tri**. Aucune autre modification n'est nécessaire.
