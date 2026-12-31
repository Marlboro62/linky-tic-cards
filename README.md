<p>
  ☕ <strong>Si ces cartes vous sont utiles, vous pouvez soutenir le projet :</strong>
</p>

<div style="white-space: nowrap; line-height: 0;">
  <a href="https://www.buymeacoffee.com/Marlboro62" target="_blank" rel="noopener noreferrer"
     style="display: inline-block; text-decoration: none; vertical-align: middle;"><img
    src="https://img.buymeacoffee.com/button-api/?text=Offrir%20un%20caf%C3%A9&emoji=%E2%98%95&slug=Marlboro62&button_colour=FF5F5F&font_colour=ffffff&font_family=Cookie&outline_colour=000000&coffee_colour=FFDD00"
    alt="Offrir un café sur Buy Me a Coffee" height="45" style="display: block; border: 0;"></a>&nbsp;&nbsp;<a
    href="https://ko-fi.com/M4M2QL45X" target="_blank" rel="noopener noreferrer"
    style="display: inline-block; text-decoration: none; vertical-align: middle;"><img
    src="https://storage.ko-fi.com/cdn/kofi6.png?v=6" alt="Soutenir le projet sur Ko-fi" height="45"
    style="display: block; border: 0;"></a>
</div>

# Cartes Linky TIC

[![Release](https://img.shields.io/github/v/release/Marlboro62/linky-tic-cards)](https://github.com/Marlboro62/linky-tic-cards/releases)
[![HACS Custom](https://img.shields.io/badge/HACS-Custom-41BDF5.svg)](https://hacs.xyz/)
[![Licence](https://img.shields.io/github/license/Marlboro62/linky-tic-cards)](LICENSE)
[![Home Assistant 2024.10+](https://img.shields.io/badge/Home%20Assistant-2024.10%2B-41BDF5.svg)](https://www.home-assistant.io/)
[![CI](https://img.shields.io/github/actions/workflow/status/Marlboro62/linky-tic-cards/release.yml?branch=main&label=CI)](https://github.com/Marlboro62/linky-tic-cards/actions/workflows/release.yml)

Cartes du tableau de bord Home Assistant pour l'add-on **[Linky TIC](https://github.com/Marlboro62/linky-tic-addon)** : votre consommation et votre production, lues directement sur le compteur Linky (ZLinky). Une seule ressource, deux cartes indépendantes :

| Carte | Contenu |
|---|---|
| `custom:linky-tic-journee-card` | **Ma journée** : consommation depuis minuit et coût, ruban heure par heure (comparé à hier), tarif et prix du kWh en cours, puissance instantanée, HC / HP, couleurs Tempo du jour et du lendemain et jours restants, mois, mensualité, pic de puissance |
| `custom:linky-tic-solaire-card` | **Tirelire solaire** : rachat EDF OA de l'année de contrat (bocal comparé à l'an dernier), production injectée, autoconsommation, amortissement de l'installation, calendrier des 365 derniers jours |

La carte **Ma journée** s'adapte à l'option du compteur, lue par l'add-on : **Tempo** (couleurs, six séries), **heures creuses** (HC et HP) ou **base** (une seule série, sans répartition).

| Ma journée | Tirelire solaire |
| --- | --- |
| <img src="https://raw.githubusercontent.com/Marlboro62/linky-tic-cards/main/images/journee.png" alt="Ma journée" width="300"> | <img src="https://raw.githubusercontent.com/Marlboro62/linky-tic-cards/main/images/solaire.png" alt="Tirelire solaire" width="300"> |

*Aperçus réalisés avec la démo et des valeurs fictives.*

## Prérequis

- L'add-on **Linky TIC 0.9.2 ou plus récent**, avec :
  - l'**export MQTT** et la case **Découverte Home Assistant** cochée (onglet Exports) : les entités `sensor.linky_tic_…` sont créées toutes seules ;
  - les **statistiques Énergie** activées (option `publier_statistiques`, par défaut) : le ruban horaire lit `linky_tic:conso_…`.
- Pour la tirelire : un compteur qui publie l'**index d'injection** (EAIT, vente du surplus), relié dans l'add-on, et le **contrat de rachat** saisi dans l'onglet ☀️ Production de Linky TIC.

## Installation

1. Dans le **Marketplace** de Home Assistant (HACS avant la 2026.11), cherchez **Cartes Linky TIC** et installez-les.
2. Rechargez la page (Ctrl + F5).

Si les cartes n'apparaissent pas encore dans la recherche : menu **⋮** → **Dépôts personnalisés**, adresse `https://github.com/Marlboro62/linky-tic-cards`, type **Tableau de bord**.

## Utilisation

Les deux cartes se règlent dans l'éditeur visuel ; en YAML :

```yaml
type: custom:linky-tic-journee-card
titre: Ma journée
# option: TEMPO | HC | BASE      (par défaut : lue sur le compteur)
# theme: linky | ha              (vert sombre de Linky TIC, ou thème de Home Assistant)
```

```yaml
type: custom:linky-tic-solaire-card
titre: Tirelire solaire
production_entity: sensor.onduleur_energie_totale   # facultatif : autoconsommation
puissance_entity: sensor.onduleur_puissance         # facultatif : production en direct
cout_installation: 6500                             # facultatif : amortissement
mise_en_service: "2024-05-10"
```

| Option | Carte | Par défaut | Rôle |
|---|---|---|---|
| `titre` | les deux | « Ma journée » / « Tirelire solaire » | Titre de la carte |
| `option` | journée | lue sur le compteur | Forcer `TEMPO`, `HC` ou `BASE` |
| `theme` | les deux | `linky` | `linky` (vert sombre) ou `ha` (couleurs du thème) |
| `prefixe` | les deux | `sensor.linky_tic_` | Préfixe des entités, si vous les avez renommées |
| `production_entity` | tirelire | — | Énergie produite par l'onduleur (kWh, total croissant) : autoconsommation et sa valeur |
| `puissance_entity` | tirelire | — | Puissance produite en direct (W) ; sinon, la puissance injectée est déduite de l'index |
| `cout_installation` | tirelire | — | Coût de l'installation, pour l'amortissement |
| `mise_en_service` | tirelire | — | Date de mise en service de l'installation |

Un clic sur une valeur ouvre l'entité correspondante.

### Calculs

- **Ruban horaire** : statistiques horaires publiées par Linky TIC (une par couleur et tarif) ; les traits pointillés sont la consommation de la veille à la même heure.
- **Comparaison à hier** : énergie des heures écoulées aujourd'hui, comparée aux mêmes heures d'hier.
- **Bocal** : énergie injectée sur l'année de contrat, rapportée à toute l'année précédente ; le trait pointillé marque l'an dernier à la même date. Sans une année complète de statistiques, le bocal suit simplement l'avancement de l'année.
- **Autoconsommation** : production de l'onduleur moins énergie injectée, valorisée au prix moyen payé cette année (coût ÷ consommation).
- **Amortissement** (estimé) : depuis la mise en service, énergie injectée au tarif de rachat actuel, plus autoconsommation au prix moyen.

## Licence

AGPL-3.0 ([LICENSE](LICENSE)).
