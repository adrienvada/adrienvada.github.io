/**
 * ============================================================
 *  UNIVERS DES SPECTACLES — plein écran depuis le CV
 * ============================================================
 *  Au clic sur une ligne du CV, au lieu du simple tiroir de dates,
 *  on ouvre une page plein écran qui prend la palette du spectacle :
 *  le titre s'écrit, le synopsis s'inscrit, puis le montage se déroule
 *  et se termine sur les prochaines dates.
 *
 *  AJOUTER / MODIFIER UN UNIVERS
 *  -----------------------------
 *  La clé de chaque entrée doit être EXACTEMENT la valeur de
 *  `data-cv-show` sur le <li class="cv-item"> correspondant dans
 *  index.html — même appariement que pour les dates, sans rapprochement
 *  approximatif. Un spectacle sans entrée ici garde l'ancien tiroir.
 *
 *  CHAMPS
 *  ------
 *  palette   les couleurs du spectacle, injectées en variables --u-*
 *            sur le seul panneau (le reste du site n'est pas repeint).
 *  synopsis  s'inscrit mot à mot sous le titre. 2 à 4 phrases.
 *  genre     tragédie, comédie, fiction d'anticipation… Il rejoint
 *            l'année et le badge sur la ligne qui coiffe le titre :
 *            « 2027 · FICTION D'ANTICIPATION · EN CRÉATION ». Deux ou
 *            trois mots — c'est une ligne, pas une définition.
 *  cast      la distribution, en générique de fin. Le nom d'Adrien y figure
 *            comme les autres, en dernier, et rien ne l'en distingue :
 *            c'est un générique, pas une affiche.
 *  castNote  précision sous la distribution : « * en alternance »…
 *  prix      le palmarès, au générique juste avant la distribution. Une
 *            entrée par ligne ; le point médian sépare la distinction de
 *            l'endroit où elle a été remise :
 *              'Prix du jury · Jeju International Film Festival, 2024'
 *            La distinction prend l'accent, le reste le gris. Sans point
 *            médian, toute la ligne prend l'accent.
 *  credit    photographe, affiché au pied du panneau.
 *  kind      'film' pour un court métrage : un film n'est pas « à
 *            l'affiche », n'a pas de tournée, et son pied de page renvoie à
 *            sa fiche au lieu des dates. Absent = spectacle.
 *  affiche   true pour ouvrir la page sur l'affiche du film, entière et
 *            agrandissable, avant le montage. Le fichier est
 *            ressources/images/univers/<slug>/affiche.jpg — déposer
 *            l'original « affiche.jpg » dans le dossier source, le script
 *            des photos le prépare avec le reste.
 *  role      remplace le rôle lu sur la ligne du CV, quand celle-ci n'en
 *            porte pas (les courts métrages) ou en dit autre chose.
 *  heroCta   *(films)* remplace le libellé « Le film » du bouton d'accroche.
 *            À poser quand le film n'est pas accessible en entier sur cette
 *            page — seulement en bande-annonce, par exemple — pour ne pas
 *            promettre plus que ce qu'on peut montrer.
 *  autresTitres  les autres écritures exactes du titre, quand le spectacle
 *            a été annoncé sous un autre nom : ['À la barre']. Les
 *            archives de dates.js qui l'écrivent ainsi mènent alors à sa
 *            page. Une écriture exacte, pas un rapprochement : « À la
 *            barre » ne vaut pas « À la barre ! ».
 *  sequence  LE MONTAGE. Un élément = un temps du défilé, dans l'ordre.
 *            `sequence: []` est un état légitime : un spectacle qui n'est
 *            pas encore créé n'a pas d'images à montrer.
 *
 *  LES SIX EMPLACEMENTS DE TEXTE
 *  -----------------------------
 *    { chapter: 'I', chapterTitle: 'Le palais' }
 *        intertitre : un chiffre et deux mots, qui donnent au défilé une
 *        structure d'actes.
 *    { q: 'une phrase', by: 'qui la dit' }
 *        carton plein écran, en Cinzel. `\n` = fin de vers. Dans un
 *        alexandrin, ` | ` marque la CÉSURE — 'Que le jour recommence |
 *        et que le jour finisse' : la lumière qui écrit le vers s'y arrête
 *        un instant. La barre ne s'affiche jamais telle quelle.
 *    { text: 'un paragraphe…' }
 *        prose posée, plus longue : note d'intention, mot de mise en scène.
 *    { p: [12], over: 'texte', overBy: '…', overAt: 'gauche' }
 *        INCRUSTATION sur la photo. `overAt` : gauche | centre | droite |
 *        bas. Sur un groupe (p: [23, 16]), elle traverse la composition
 *        entière d'un bord à l'autre.
 *    { p: [12, 7], aside: 'texte' }
 *        note en marge d'un groupe, sous les vignettes.
 *    { p: [12], c: ['légende'] }
 *        légende de photo, discrète, en petites capitales.
 *
 *  UNE VIDÉO
 *  ---------
 *    { video: 'dQw4w9WgXcQ', c: ['Teaser du spectacle'] }
 *    { video: 'https://vimeo.com/799006724', jaquette: 'teaser.jpg' }
 *        Un extrait YouTube OU Vimeo sur toute la largeur, en 16/9. On
 *        accepte l'identifiant seul ou l'adresse entière — ce qu'on a sous
 *        la main en copiant. `c` donne la légende, comme pour une photo.
 *        Une valeur non reconnue est signalée dans la console et le bloc
 *        est ignoré — jamais de lecteur monté sur une adresse douteuse.
 *        RIEN N'EST DEMANDÉ À L'HÉBERGEUR AVANT LE CLIC : on ne montre que
 *        la jaquette. YouTube en fournit une ; Vimeo non — une vidéo Vimeo
 *        demande donc `jaquette`, un fichier du dossier de l'univers
 *        (déposer « teaser.jpg » dans le dossier source, le script le
 *        prépare comme l'affiche). Le lecteur — un mégaoctet de scripts et
 *        ses traceurs — n'est fabriqué qu'au moment où l'on veut voir.
 *  LE CADRAGE D'UNE PHOTO
 *  ----------------------
 *    { p: [9, 5, 6], cadre: { 9: 'haut', 5: '38% 22%' } }
 *        Les cadres du défilé recadrent en `object-fit: cover` : sans
 *        mention, c'est le centre du fichier qui survit, pas le sujet.
 *        `cadre` désigne le point à garder — par NUMÉRO de photo, jamais
 *        par rang dans le tableau. Une photo non mentionnée ne bouge pas.
 *        Le réglage appartient au temps du montage : la même photo peut
 *        être cadrée autrement plus loin.
 *        Mots : haut, bas, gauche, droite, centre, et les quatre coins
 *        (« haut gauche »…). Ou deux pourcentages, horizontal puis
 *        vertical, pour viser juste. Une valeur non reconnue est signalée
 *        dans la console et la photo reste centrée.
 *        L'agrandissement au clic montre toujours la photo entière.
 *
 *  Tous s'écrivent À LA LUMIÈRE, ligne par ligne, pendant qu'on les lit
 *  (voir ecrireALaLumiere dans le moteur, plus bas).
 *
 *  LA MISE EN SCÈNE DU DÉFILEMENT
 *  ------------------------------
 *    lumiere: 'foudre'
 *        LA SIGNATURE LUMINEUSE de l'univers : la façon dont la première
 *        photo s'allume, après l'ouverture, le titre et le premier carton.
 *        foudre | neon | guirlande | torche | crue | projecteur. Sans
 *        mention : crue pour un spectacle, projecteur pour un film. Dans
 *        une salle claire — un fond de palette clair —, la photo se révèle
 *        dans le papier au lieu de sortir de la pénombre, et le premier
 *        carton s'efface au lieu de finir dans le noir.
 *    ouverture: [5, 21, 20, 7]
 *        Les photos du travelling qui ouvre la page : elles arrivent du
 *        fond du plateau, et le titre avec elles, jusqu'à la face ; le
 *        reste du haut de la page s'écrit ensuite sur la scène. Sans
 *        mention, quatre photos réparties dans le montage — jamais la
 *        première, qui s'allume après le titre. Avec une ouverture, le
 *        premier carton de chapitre tient l'écran entier.
 *    { p: [9], poursuite: { etapes: [ [[20, 48], [83, 48]], [[51, 60]] ] } }
 *        LA POURSUITE, sur une photo de groupe : le plateau reste dans la
 *        pénombre, une poursuite (deux au plus) va d'un point à l'autre au
 *        fil du défilement, puis plein feux. Chaque étape éclaire un ou
 *        deux points, en pourcentage de la photo (horizontal, vertical).
 *        `ratio` si la photo n'est pas en 3:2. La photo est alors montrée
 *        entière — les pourcentages visent juste.
 *
 *  LES PHOTOS
 *  ----------
 *  1 photo = plein cadre, 2 = duo, 3 = trio, 4 = quatuor. Les NUMÉROS sont
 *  ceux des fichiers de `ressources/spectacles/<spectacle>/` — le même
 *  langage que les planches-contact.
 *
 *  CE FICHIER EST LA SEULE SOURCE des numéros de photos :
 *  `build/prepare-univers-photos.py` vient les lire ici. Changer un montage
 *  se fait donc ici seulement, puis on relance :
 *      python3 build/prepare-univers-photos.py
 *  qui copie les originaux allégés dans `ressources/images/univers/<slug>/`.
 *
 *  DROITS SUR LES TEXTES
 *  ---------------------
 *  Les textes marqués « REMPLISSAGE » sont de la prose neutre écrite pour
 *  tenir la place — ce ne sont PAS des répliques des pièces. Les seules
 *  vraies citations sont celles du domaine public (Racine, Corneille,
 *  Shakespeare). Reproduire le texte d'une pièce contemporaine —
 *  Fulguré.e.s, Audiences, À la barre — demande l'accord de l'auteur.
 * ============================================================
 */

const SHOW_UNIVERSES = {

    // ── L'ORDRE ──────────────────────────────────────────────────────
    //  De la plus récente à la plus ancienne, comme le répertoire
    //  (/spectacles/) et comme se lit un CV. À année égale, l'ordre est
    //  celui qu'on a choisi — le tri ne le bouscule pas.
    //  Le générateur des pages spectacle trie de son côté : cet ordre-ci
    //  est un confort de lecture, rien ne s'appuie dessus.
    //
    //  DEUX CONVENTIONS, qui valent pour n'importe quelle entrée et qui
    //  avaient jusqu'ici leur propre section — l'ordre chronologique les
    //  a dispersées :
    //
    //   · `sequence: []` n'est pas un oubli. Un spectacle qui n'existe
    //     pas encore n'a pas d'images à montrer : un titre, ce qu'on en
    //     sait, et le pied de page. C'est l'état juste.
    //
    //   · `kind: 'film'` change le vocabulaire : un film n'est pas « à
    //     l'affiche », n'a pas de tournée, et son pied de page ne renvoie
    //     pas aux dates. Le montage viendra quand il y aura des images —
    //     ou un extrait, avec un bloc { video: … }.

    'Cassandres': {
        slug: 'cassandres',
        // Le bleu des biscuits Nutri-Planc, celui de la cuve où l'usine
        // plonge les corps : un bleu marine d'abattoir et de salle blanche,
        // sur un noir d'encre. Rien de chaleureux : un plateau de faïence
        // froide, de bâches et d'inox, éclairé au néon (voir la
        // scénographie du dossier). L'accent est le marine lui-même ;
        // `accentInk`, son éclaircie, porte le texte sur le fond sombre.
        palette: {
            bg: '#050913', surface: '#0c1426', text: '#e4e9f2', muted: '#8a95ab',
            accent: '#1f3a73', accentInk: '#7f9fe0', onAccent: '#ffffff',
            line: 'rgba(228,233,242,0.14)', glow: 'rgba(46,84,170,0.38)'
        },
        // Sur le CV, l'accent marine disparaîtrait dans le fond sombre de
        // l'univers : le filet prend le bleu éclairci du Nutri-Planc.
        cvAccent: '#4d74c9',
        genre: 'Fiction d’anticipation',
        // Les tubes d'une salle de soins ou d'une chaîne de découpe, qui
        // s'allument en hésitant.
        lumiere: 'neon',
        // La photo qui paraît dans les lettres du titre : le plateau vide.
        lettre: 5,
        synopsis: ['Sous couvert d’une enquête policière, Cassandre(s) imagine le quotidien de la génération 2000 arrivée au terme de son espérance de vie : la forme est au service du divertissement quand le fond est l’objet de la diversion. Pour que l’anticipation ne soit pas reçue comme de la science-fiction, le spectacle s’ouvre sur une chronologie de notre développement agro-industriel, de 1850 à 2077 — un générique qui fait basculer la fiction du côté du probable.'],
        // Les photos sont celles des répétitions de la lecture (dossier de
        // production 2026) ; les répliques viennent du texte d'Angelo
        // Jossec (version de la lecture d'octobre 2026) et sont courtes à
        // dessein : elles n'éventent pas l'enquête. Leur publication relève
        // de l'accord de l'auteur (voir « Droits sur les textes » plus haut).
        sequence: [
            {
                chapter: '2077',
                chapterTitle: 'Grand-Paris · 27 millions d’habitants · Espérance de vie : 51,2 ans'
            },
            {
                p: [4], cadre: { 4: '50% 60%' }
            },
            {
                p: [5]
            },
            {
                q: ['« Il fait chaud. Mais on s’en accommode', 'avec cette docilité morne qu’on observe', 'souvent chez les animaux d’élevage. »'],
                by: 'Narrateur, partie 2 — Paris, août 2077, trente-huit degrés'
            },
            {
                p: [2], cadre: { 2: '30% 30%' },
                c: ['Partie 1 : de 1841 à 2077, l’histoire de ce que nous mangeons, jouée sur le proscenium.']
            },
            {
                q: ['« Tout ce qui est dit ici', 'n’est pas du domaine de la fiction. »'],
                by: 'Premier carton, partie 1'
            },
            {
                q: ['« Les “progrès agricoles” du XXᵉ siècle n’auront consisté', 'qu’à doubler les rendements des cultures', 'pour en bazarder le tiers. »'],
                by: 'Rémi, partie 1'
            },
            {
                p: [3], cadre: { 3: '45% 40%' }
            },
            {
                q: ['« La fin ou la faim ? » — « Les deux. »'],
                by: 'Charline et Rémi, prologue'
            },
            {
                p: [1], cadre: { 1: '50% 45%' },
                c: ['L’équipe de la lecture, en répétition.']
            },
            {
                q: ['« Dans les abattoirs, ils mettent de la musique douce', 'pour attendrir les chairs. »'],
                by: 'Lauren, prologue'
            },
        ]
    },

    "L’imaginaire forcé": {
        slug: 'imaginaireforce',
        affiche: true,
        title: 'L’Imaginaire forcé',
        subtitle: 'd’après Le Mariage forcé, de Molière',
        // La bougie et les tréteaux : l'or chaud d'une salle du XVIIe,
        // le rouge de la farce, le brun d'un plateau de bois.
        palette: {
            bg: '#160f0a', surface: '#241811', text: '#f6ead8', muted: '#b79b7d',
            accent: '#d4823c', accentInk: '#e39a58', onAccent: '#160f0a',
            line: 'rgba(212,130,60,0.20)', glow: 'rgba(212,130,60,0.30)'
        },
        cast: ['Angelo Jossec', 'Manon Rivier', 'Adrien Vada'],
        castNote: 'Création lumières : Adrián Noguera · Recréation 2026 (création 2012), avec le soutien de l’Espace Culturel Philippe Torreton de Saint-Pierre-lès-Elbeuf.',
        genre: 'Comédie',
        // La bougie et les tréteaux : la flamme ambrée avant le plateau.
        lumiere: 'torche',
        synopsis: ['Quand la censure académique leur impose Le Mariage forcé à la place du Malade imaginaire, des comédiens font déraper la lecture jusqu’à transformer la classe en un chantier théâtral et musical jubilatoire.'],
        sequence: [
            {
                chapter: '1h',
                chapterTitle: 'Forme hybride — création 2012, recréation 2026'
            },
            {
                p: [1], cadre: { 1: '50% 30%' },
                c: ['Sganarelle, dans Le Mariage forcé (1664) — une pièce courte contenant toute la virtuosité de Molière.']
            },
            {
                q: ['« Il s’agit moins d’un spectacle que d’un prétexte', 'pour discuter Molière, sa langue', 'et le théâtre du XVIIᵉ siècle. »'],
                by: 'Compagnie Crescite'
            },
            {
                p: [2], cadre: { 2: '50% 45%' },
                c: ['La brièveté de la pièce laisse la place à de nombreux lazzi — ces arrêts de jeu et parenthèses sur Molière, sa vie, son œuvre et son époque.']
            },
            {
                text: 'Une forme hybride où la pièce choisie vaut tout autant que la découverte de l’homme qu’était Molière, du théâtre de son époque et de ses conditions de travail — sans cesse interrompue par de brèves recontextualisations historiques et sociales pour donner les clefs d’une langue vieille de plusieurs siècles.'
            },
        ]
    },

    'À la barre, peine perdue ?': {
        slug: 'alabarre',
        // Le titre court des archives de dates.js (saison 2024 - 2025).
        autresTitres: ['À la barre'],
        palette: {
            bg: '#08080b', surface: '#131620', text: '#ececef', muted: '#9899a4',
            accent: '#c8102e', accentInk: '#e2455c', onAccent: '#ffffff',
            line: 'rgba(236,236,239,0.14)', glow: 'rgba(31,58,147,0.40)'
        },
        cast: ['Marion Casabianca', 'Anne Cosmao', 'Rémi Dessenoix', 'Valérie Diome',
            'Adrien Vada'],
        castNote: 'Jeu et mise en scène collective.',
        credit: 'Arnaud Bertereau',
        genre: 'Théâtre documentaire',
        // Les tubes d'une salle d'audience, qui s'allument en hésitant.
        lumiere: 'neon',
        synopsis: ['Inspirés d’affaires réelles, des extraits de procès révèlent la complexité d’une justice en souffrance face à l’ampleur des violences conjugales.'],
        sequence: [
            {
                chapter: '1h05',
                chapterTitle: 'Tout public dès 15 ans'
            },
            {
                p: [19], cadre: { 19: '45% 25%' },
                c: ['Créé en 2024 au palais de justice de Rouen.']
            },
            {
                q: ['« La violence est au plus proche des personnes de leurs relations,', 'au quotidien, au travail, dans la sphère familiale, la plus intime »'],
                by: 'Marion, III - L’institution judiciaire au défi du réel'
            },
            {
                p: [20, 8, 5, 9], cadre: { 20: '35% 35%', 8: '15% 18%', 5: '32% 35%', 9: '25% 40%' }, c: ['Avocate de la partie civile, IV - Le quotidien du sexisme', 'Prévenu, IV - Le quotidien du sexisme', '', ''],
                aside: ['Comment, dans ces conditions,', 'réussir à “rendre justice” ?']
            },
            {
                q: ['« Monsieur, avez-vous quelque chose à ajouter ? »'],
                by: 'Présidente, VI - Dans le couple '
            },
            {
                p: [4, 13, 14, 12], cadre: { 4: '18% 25%', 13: '58% 35%', 14: '45% 30%', 12: '52% 25%' }, c: ['', '', ''],
                aside: ['Le spectacle, sobre, peut se jouer en tribunal comme en salle municipale ou établissement scolaire : la salle d’audience est recrée.']
            },
            {
                q: ['« Peine perdue, alors ? » — « Non, au contraire : on travaille, on continue. »'],
                by: 'Rémi, Anne, X - Conclusion'
            },
            {
                p: [6], cadre: { 6: '52% 25%' }, c: [''],
                over: ['« La justice est imparfaite parce qu’elle est humaine… »'],
                overAt: 'bas'
            },
            {
                text: '« … Elle répond pourtant à l’une des vocations les plus hautes de notre humanité : briser la loi du plus fort. Pour cela, elle doit savoir écouter — et il faut lui en donner le temps. »  '
            },
            {
                p: [25, 26], cadre: { 25: '85% 55%', 26: '50% 50%' }, c: ['', '', ''],
            },
        ]
    },

    'Audiences': {
        slug: 'audiences',
        // Salle de classe plutôt que salle d'audience : Audiences se joue au
        // collège, et c'est d'abord un outil de transmission. D'où le fond
        // clair — papier, lumière de salle, lisibilité — et le bleu d'encre
        // scolaire en accent. Le noir des robes n'a pas disparu : il est
        // passé dans le texte et les filets, et il est déjà partout dans les
        // photos. La palette de À la barre, elle, reste noire et rouge :
        // même sujet, mais pas le même geste.
        palette: {
            bg: '#edeff1', surface: '#ffffff', text: '#14171c', muted: '#59606b',
            accent: '#4573c4', accentInk: '#2e5799', onAccent: '#ffffff',
            line: 'rgba(20,23,28,0.15)', glow: 'rgba(69,115,196,0.20)'
        },
        // Sur le CV, l'accent ne peut pas servir tel quel : il est sombre
        // pour porter du texte blanc sur le fond clair de l'univers, et il
        // paraîtrait alors plus nocturne que Fulguré.e.s — l'inverse de ce
        // que disent les deux spectacles. Le filet prend donc un bleu de
        // craie : l'école, le tableau, la clarté.
        cvAccent: '#8fbfe8',
        cast: ['Steeve Brunet', 'Marine Chambrier', 'Adrien Vada'],
        genre: 'Spectacle de prévention',
        // Les néons d'une salle de classe.
        lumiere: 'neon',
        synopsis: ['Un spectacle de prévention, joué au collège.',
            'Violences sexistes et sexuelles, stéréotypes, consentement, à travers le prisme de la justice.'],
        sequence: [
            {
                chapter: '40 min',
                chapterTitle: 'Puis 30 minutes de débat, niveaux 4ᵉ et 3ᵉ'
            },
            {
                p: [8], cadre: { 8: '45% 55%' },
                c: ['Créé en résidence-jumelage au collège Boieldieu, à Rouen, avec tout le niveau de 4ᵉ.']
            },
            {
                q: ['« Victime. Irréparable. Accusé. Avocat.',
                    'Émotion. Juge. Défendre. Sursis.',
                    'Acquitté. Procédure. Peine. Vérité. »'],
                by: 'Les mots de la justice, par les élèves du collège Boieldieu'
            },
            {
                p: [6, 5], cadre: { 6: '42% 20%', 5: '48% 18%' }, c: ['', ''],
                aside: ['Le fonctionnement des tribunaux à travers des affaires de violences en ligne, de harcèlement scolaire, et de rapport général au consentement.']
            },
            {
                p: [4], cadre: { 4: '62% 20%' },
                c: ['Très léger dans son installation, le spectacle se joue à une comédienne et deux comédiens, au sein des établissements scolaires comme dans les théâtres.']
            },
            {
                p: [1, 2, 3], cadre: { 1: '48% 30%', 2: '35% 40%', 3: '60% 40%' }, c: ['', '', ''],
                aside: ['Après la représentation, un échange permet d’effectuer un travail de sensibilisation.']
            },
            {
                q: ['« Pourquoi suis-je violent ? »'],
                by: 'La question posée au débat'
            },
            {
                text: 'C’est un outil de prévention autant qu’un spectacle : ce qui se joue devant les élèves prépare ce qui se dira après.'
            },
        ]
    },

    "Cléophène, d’après Rodogune": {
        slug: 'cleophene',
        // Le CV écrit le titre entier ; en Cinzel 5rem il tiendrait sur
        // trois lignes. Le titre se réduit donc au nom, le reste passe
        // en sous-titre.
        title: 'Cléophène',
        subtitle: 'd’après Rodogune, de Corneille',
        // Chaleur désertique : or, brun sombre, une lumière basse.
        palette: {
            bg: '#150c05', surface: '#241608', text: '#f5e8d2', muted: '#b59878',
            accent: '#d9a24a', accentInk: '#e6b767', onAccent: '#150c05',
            line: 'rgba(217,162,74,0.20)', glow: 'rgba(217,162,74,0.32)'
        },
        cast: ['Angelo Jossec', 'Manon Rivier', 'Lauren Toulin', 'Johann Abiola',
            'Adrien Vada'],
        credit: 'Arnaud Bertereau',
        genre: 'Tragédie',
        // Une flamme qu'on approche : l'ambre d'abord, puis le plateau.
        lumiere: 'torche',
        synopsis: ['Royaume de Pyrie, 124 av. J-C.',
            'Lorsqu’un roi meurt et qu’il est père de jumeaux, lequel des deux est l’aîné et doit prendre sa place ? La reine veuve Cléophène, dépositaire du pouvoir, doit céder sa couronne, et elle seule connaît le secret de son successeur…'],
        sequence: [
            {
                chapter: '1h30',
                chapterTitle: 'Un drame familial de l’amour et de la haine'
            },
            {
                q: ['« Rodogune ? Shakespeare n’a rien écrit de plus beau. »'],
                by: 'Stendhal, 16 juillet 1804'
            },
            {
                p: [5], cadre: { 5: '15% 25%' },
                c: ['Les Crescite poursuivent le travail de l’alexandrin entrepris sur Bérénice. Dans Cléophène, les personnages sont sanguinaires, vils, assoiffés de pouvoir.'],
            },
            {
                q: ['« Je vois dans le hasard | tous les biens que j’espère,', 'Mais ne puis être heureux | sans le malheur d’un frère. »'],
                by: 'Antiochus, Acte I'
            },
            {
                p: [9], cadre: { 9: '50% 35%' },
                poursuite: { etapes: [[[20, 48], [83, 48]], [[51, 60]]] },
                c: ['La figure des jumeaux : une incarnation à deux têtes du dilemme cornélien.'],
            },
            {
                p: [20, 15, 17], cadre: { 20: '42% 30%', 15: '48% 15%', 17: '46% 22%' }, c: ['', ''],
                aside: ['La princesse Rodogune, fille du roi ennemi, est tenue captive. Les deux princes héritiers l’aiment, contre la loi de leur mère.']
            },
            {
                q: ['« Je puis, comme je veux, | tourner le droit d’aînesse,', 'Et donne à ton rival | ton sceptre et ta maîtresse. »'],
                by: 'Cléophène, Acte IV'
            },
            {
                p: [21], cadre: { 21: '38% 32%' },
                c: ['La mise en scène, volontairement spectaculaire, dépayse le spectateur dans un univers où sons et lumières soutiennent l’immersion dans un drame antique épique.'],

            },
            {
                p: [10, 13], cadre: { 10: '50% 65%', 13: '42% 45%' }, c: ['', ''],
                aside: ['Corneille excelle lorsqu’il n’est pas corseté par les unités ou la bienséance.']
            },
            {
                p: [7], cadre: { 7: '78% 50%' }, c: ['La rigueur sur le travail du vers sera la même que sur Bérénice.'],

            },
            {
                q: ['« Il vaut mieux mériter | le sort le plus étrange.', 'Tombe sur moi le ciel, | pourvu que je me venge ! »'],
                by: 'Cléophène, Acte V'
            },
            {
                p: [23, 16], cadre: { 23: '42% 30%', 16: '48% 55%' }, c: ['', ''],
                over: ['« Jusqu’où serez-vous', 'semblables ? »'], overAt: 'droite'
            },
            {
                text: 'Dans ce travail de la compagnie Crescite, les rebondissements vont arriver à chaque acte. L’acte final termine en apothéose quasi burlesque, et donne à cette adaptation de Rodogune de Corneille toute sa dimension shakespearienne.'
            },
            {
                video: 'https://www.youtube.com/watch?v=bTr685C1YL8',
                c: ['Bande annonce — Théâtre l’Étincelle, Ville de Rouen']
            },
        ]
    },

    'Fulguré.e.s': {
        slug: 'fulgurees',
        // La nuit et la foudre : bleus profonds, éclats blancs.
        palette: {
            bg: '#04050d', surface: '#0c1226', text: '#eef1ff', muted: '#8f9ac2',
            accent: '#8fa8ff', accentInk: '#a7bbff', onAccent: '#04050d',
            line: 'rgba(143,168,255,0.20)', glow: 'rgba(255,255,255,0.45)'
        },
        // L'accent est clair parce qu'il doit se détacher de la nuit de
        // l'univers. Sur le CV il n'a plus rien à éclairer : le filet prend
        // un bleu de nuit franc, plus sombre que la craie d'Audiences.
        cvAccent: '#4d5fc4',
        cast: ['Lia Alamichel', 'Amélie Chalmey', 'Adrien Vada'],
        credit: 'Thypa Photographie',
        genre: 'Fable contemporaine',
        lumiere: 'foudre',
        synopsis: ['Une fratrie. Un village. Perdu.',
            'La foudre y a frappé il y a quelques années et y a laissé des survivant.e.s : les fulguré.e.s. À l’occasion d’un nouvel an, la fratrie s’y perd et rencontre ses habitants. Alors que « tout est chaos », la foudre frappe à nouveau.'],
        sequence: [
            {
                chapter: '1h15',
                chapterTitle: 'Spectacle tout public à partir de 14 ans.'
            },
            {
                p: [10], cadre: { 10: '47% 35%' },
                c: ['Cette pièce réjouira les amateurs de musique électro, de relations familiales compliquées, et de phénomènes naturels extrêmes.']
            },
            {
                q: ['« Il n’est pas mort.', 'Il s’est fait FULGURER. »'],
                by: ''
            },
            {
                p: [3, 1, 4], cadre: { 3: '80% 25%', 1: '33% 25%', 4: '12% 35%' }, c: ['', '', ''],
                aside: ['« Quand la foudre frappe,', 'elle entre en toi en faisant un trou… »']
            },
            {
                p: [23], cadre: { 23: '25% 40%' }, c: ['La cellule familiale, subterfuge qui permet de passer l’humain au microscope.']
            },
            {
                p: [27, 5, 19], cadre: { 27: '52% 30%', 5: '62% 35%', 19: '33% 25%' }, c: ['', '', ''],
                aside: ['« Si tu ne trouves pas de deuxième trou, celui de la sortie, la charge est restée dans ton corps. Tu n’es plus fulguré·e, tu es FOUDROYÉ·E. »']
            },
            {
                p: [7], cadre: { 7: '70% 15%' },
                over: ['« La foudre frappe n’importe où,', 'n’importe qui, n’importe quand :', 'il n’y a aucun sens à ça. »'], overAt: 'droite'
            },
            { p: [8, 26], cadre: { 8: '32% 25%', 26: '72% 28%' }, c: ['', ''] },
            { p: [2], cadre: { 2: '72% 30%' }, c: ['Envisager le fait de vivre comme une succession de coups de foudre dont on réchappe en boitant, chargé.e.s à bloc, déformé.e.s, sublimé.e.s par la brûlure.'] },

            {
                text: 'Fulguré.e.s est un spectacle qui met à l’épreuve l’humain dans sa capacité à se débattre et à trouver des réponses face à la peur, à l’incompréhensible et à l’injustice.'
            },
        ]
    },

    'Bérénice': {
        slug: 'berenice',
        // Blanc majeur, rose et noir mineurs : la lumière crue d'une
        // séparation, le rose seulement là où ça touche.
        palette: {
            // L'accent a été assombri d'un cran (#c0637e → #b95370) : le
            // blanc des boutons n'y atteignait que 3,9:1, sous le seuil de
            // lecture de 4,5. La teinte est la même, un peu plus soutenue.
            bg: '#f6f3ef', surface: '#ffffff', text: '#181215', muted: '#6d5d63',
            accent: '#b95370', accentInk: '#a34a66', onAccent: '#ffffff',
            line: 'rgba(24,18,21,0.13)', glow: 'rgba(192,99,126,0.30)'
        },
        cast: ['Angelo Jossec', 'Manon Rivier', 'Lauren Toulin', 'Adrien Vada'],
        credit: 'Olivier Héron',
        genre: 'Tragédie',
        lumiere: 'crue',
        synopsis: 'Rome, an 79.\nHuit jours après la mort soudaine de l’empereur Vespasien, le destin de Bérénice, Titus et Antiochus bascule.',
        sequence: [
            { chapter: '1h25', chapterTitle: 'Une mise en scène resserrée, accessible et exigeante, au service d’un des plus beaux poèmes en alexandrin' },
            { p: [2], cadre: { 2: '55% 55%' }, c: ['Un triangle amoureux élevé au rang de la tragédie.'] },
            {
                q: ['« Que le jour recommence | et que le jour finisse', 'Sans que jamais Titus | puisse voir Bérénice. »'], by: 'Bérénice, acte V'
            },
            { p: [18], cadre: { 18: '52% 45%' }, c: ['La scène est une arène en hyper proximité avec le public, baignée dans une ambiance sonore et musicale live.'] },
            {
                p: [12, 5], cadre: { 12: '58% 15%', 5: '30% 45%' }, c: ['Bérénice, Antiochus, Acte III', 'Paulin, Titus, Bérénice, Acte II'],
                // REMPLISSAGE
                aside: 'Une des plus belles partitions classique pour un personnage féminin qui sert « d’exemple à l’univers ».'
            },
            {
                q: '« Depuis huit jours je règne ; | et jusques à ce jour,\n' +
                    'Qu’ai-je fait pour l’honneur ? | J’ai tout fait pour l’amour. »', by: 'Titus, acte IV'
            },
            {
                p: [1, 9, 11], cadre: { 1: '48% 15%', 9: '68% 20%', 11: '48% 18%' }, c: ['Bérénice, Titus, Acte II', 'Antiochus, Acte V', 'Paulin, Antiochus, Acte I'],
                // REMPLISSAGE
                aside: 'La pureté des émotions transposée en thriller psychologique.'
            },
            {
                p: [3], cadre: { 3: '62% 45%' }, c: ['Un travail au plus proche de l’alexandrin racinien pour en éprouver la virtuosité.'],
            },
            {
                q: ['« Vous m’aimez, vous me le soutenez,', 'Et cependant je pars, | et vous me l’ordonnez ! »'],
                by: 'Bérénice, acte IV'
            },
            { p: [7, 13, 16], cadre: { 7: '55% 25%', 13: '60% 40%', 16: '55% 25%' }, c: ['Bérénice, Antiochus, Acte I', 'Antiochus, Paulin, Titus, Acte IV', 'Bérénice, Antiochus, Titus, Acte V'] },
            {
                text: 'Un spectacle exigeant qui déconstruit les a priori sur le théâtre classique pour transmettre ce patrimoine universel.'
            },
            { p: [17, 19], cadre: { 17: '50% 55%', 19: '32% 35%' }, c: ['Lycée La Salle, Rouen', 'Espace Jean Legendre, Compiègne'] },

            {
                video: 'YxQEebMDEZI',
                c: ['Bande annonce']
            },
        ]
    },

    'As You Like It': {
        slug: 'asyoulikeit',
        // La forêt d'Ardenne : verts superposés, et les couleurs
        // criardes du bouffon qui viennent dérégler l'ensemble.
        palette: {
            bg: '#0c2013', surface: '#153322', text: '#eaf7e2', muted: '#9dc3a0',
            accent: '#c2d94b', accentInk: '#cfe36a', onAccent: '#0c2013',
            line: 'rgba(194,217,75,0.22)', glow: 'rgba(217,79,43,0.35)'
        },
        cast: ['Alexis Debieuvre*', 'Noémie Fourdan', 'Nicolas Gaspar', 'Nanou Harry',
            'Clotilde Maurin', 'Laurent Prache*', 'Bastien Spiteri', 'Laurène Thomas',
            'Adrien Vada'],
        castNote: '* en alternance',
        credit: 'Clara Delmas',
        genre: 'Comédie',
        // Une fête en plein air : les ampoules s'allument une à une.
        lumiere: 'guirlande',
        synopsis: ['Bannie de la cour, Rosalind s’enfuit dans la forêt des Ardennes. Déguisée en berger sous le nom de Ganymède, elle est accompagnée de son bouffon Touchstone et de sa cousine Celia. Elle y retrouvera d’autres membres de la cour exilés, les bergers du pays et le jeune homme dont elle est tombée amoureuse.'],
        sequence: [
            {
                chapter: '2h',
                chapterTitle: 'La comédie shakespearienne traduite et adaptée en spectacle théâtral et musical tout terrain, pour un public dès 12 ans.'
            },
            {
                p: [3],
                over: ['« Le monde entier est un théâtre… »'], overAt: 'centre'
            },
            {
                q: ['« …et tous les hommes et les femmes rien d’autre que des acteurs.', 'Ils ont leurs entrées et leurs sorties. »'],
                by: 'Jaques, ACTE II'
            },
            {
                p: [16, 14, 9], cadre: { 16: '45% 50%', 14: '50% 65%', 9: '60% 45%' }, c: ['Extérieur, ACTE I', 'Extérieur, ACTE V', 'Intérieur, ACTE V'],
                aside: 'Neuf comédiens incarnant gens de cour et paysans réunis dans la même forêt.'
            },
            {
                p: [8], cadre: { 8: '38% 40%' }, c: ['Dans As you like it, le rythme surprend et change à chaque instant. C’est lui qui doit nous emporter.'],
            },
            {
                q: ['« Un humain au cours de sa vie joue plusieurs rôles,',
                    'ses actes étant les sept âges. »'],
                by: 'Jaques, ACTE II'
            },
            {
                p: [11, 1, 4], cadre: { 11: '48% 32%', 1: '47% 30%', 4: '42% 35%' }, c: ['Audrey, Touchstone, ACTE V', 'Rosalind, Duke Frederick, Celia, ACTE I', 'Celia, Rosalind, ACTE II'],
            },
            {
                text: 'Des comédiens et des musiciens forment un joyeux orchestre. C’est comme une fête ! Et dans toute bonne fête, le rythme, la musique et le paysage sonore priment.'
            },
            {
                p: [15, 13], cadre: { 15: '50% 70%', 13: '40% 35%' },
                c: ['Château de Villerville', 'Le Studio d’Asnières'],
            },
        ]
    },

    "L’Homme moderne": {
        slug: 'hommemoderne',
        kind: 'film',
        affiche: true,
        subtitle: 'mini-série en quatre épisodes',
        role: 'Rôle · Arthur',
        // Le parchemin du générique — un codex de Vinci où l’homme de
        // Vitruve apprend la modernité — donne le fond ; le peignoir de
        // Melvin, l’abricot de l’accent ; le pull d’Arthur, le bleu du
        // halo. La série entière tient dans ce face-à-face de couleurs.
        palette: {
            // L'ENCRE DES BOUTONS EST SOMBRE, et non blanche : du blanc sur
            // l'abricot ne donnait que 3:1, et assombrir l'accent jusqu'au
            // seuil l'aurait fait virer au brun. Le texte des boutons prend
            // donc l'encre du parchemin (5,8:1), et l'abricot reste l'abricot.
            // L'encre écrite et le gris ont été foncés d'un cran pour la même
            // raison (texte fin sur fond clair : 3,6 et 4,3:1 avant).
            bg: '#e6dbc8', surface: '#f4edde', text: '#241b12', muted: '#695d4e',
            accent: '#cf8352', accentInk: '#8a5128', onAccent: '#241b12',
            line: 'rgba(36,27,18,0.15)', glow: 'rgba(74,108,138,0.38)'
        },
        genre: 'Comédie',
        synopsis: ['Arthur veut devenir un homme moderne. Melvin, coach en peignoir, a la méthode : exercices, carnet, chanson. Quatre séances pour tout réapprendre — à commencer par Magali.'],
        // Le générique de fin, tel qu’il s’écrit à l’écran : « de et avec ».
        cast: ['Max Laure', 'Adèle Rawinski', 'Adrien Vada'],
        castNote: 'Co-scénariste : Louis Mallejac · Générique illustré par Daphné Laure.',
        sequence: [
            {
                chapter: '4 épisodes',
                chapterTitle: 'La méthode Melvin en quatre séances — du premier date à la cérémonie du carnet, 2022-2023.'
            },
            {
                p: [1], cadre: { 1: '74% 36%' },
                over: ['« Ah Magali…', 'Oh Magali… »'],
                overAt: 'gauche', overBy: 'Arthur'
            },
            {
                p: [2, 3], cadre: { 2: '50% 40%', 3: '43% 31%' },
                c: ['Le souvenir de Magali', 'L’accueil de Melvin — épisode 1, Le date.']
            },
            {
                q: ['« Je sais qu’il y a pas que ça qui compte.', 'Mais c’est important, non — d’assurer ? »'],
                by: 'Arthur - épisode 2, Première séance'
            },
            {
                p: [4, 5], cadre: { 4: '80% 30%', 5: '42% 20%' },
                c: ['« Donc… je suis moderne. »', 'La séance se termine en chanson.'],
                aside: ['Un canapé pour cabinet, un carnet pour boussole : Melvin reçoit, Arthur récite.']
            },
            {
                p: [6], cadre: { 6: '33% 55%' },
                over: ['« J’avais envie d’elle, Melvin. »'],
                overAt: 'droite', overBy: 'Épisode 3, Prédateur ?'
            },
            {
                q: ['« J’aimerais que tu fasses attention aux femmes que tu croises.', 'Et surtout aux femmes qui t’attirent. »'],
                by: 'Melvin — l’exercice de la semaine'
            },
            {
                p: [7, 8], cadre: { 7: '20% 25%', 8: '58% 28%' },
                c: ['Le cabinet, à la nuit tombée.', 'Épisode 4, Le carnet — l’argile avant l’épreuve.']
            },
            {
                text: 'Écrite, tournée et montée à quatre mains avec Max Laure, la série suit ' +
                    'la méthode séance après séance : des exercices, un carnet — et la ' +
                    'modernité comme ligne d’arrivée.'
            },
            {
                p: [9, 10], cadre: { 9: '30% 33%', 10: '78% 22%' },
                c: ['Les concombres de la méthode.', 'Minuit : la cérémonie du carnet.']
            },
            {
                video: 'https://www.youtube.com/watch?v=OT85GdKWsaM',
                c: ['Épisode 1, Le date — la série commence ici.']
            },
        ]
    },

    "La peau des anges n’est pas si douce": {
        slug: 'peaudesanges',
        kind: 'film',
        affiche: true,
        role: 'Rôle · Narration',
        // Le film n'est pas accessible en entier depuis cette page — sequence
        // ci-dessous ne montre qu'une bande-annonce. « Le film » promettrait
        // plus qu'on ne peut tenir.
        heroCta: 'La bande-annonce',
        // Vermeer, littéralement : le plâtre clair d'un mur éclairé par la
        // gauche, l'outremer du turban, et le jaune de plomb-étain en
        // guise de lueur. La palette du film est celle des tableaux dont
        // il raconte l'histoire.
        palette: {
            bg: '#efe9dd', surface: '#ffffff', text: '#1c1a17', muted: '#6b6357',
            accent: '#2c4a8f', accentInk: '#223d78', onAccent: '#ffffff',
            line: 'rgba(28,26,23,0.15)', glow: 'rgba(199,158,58,0.30)'
        },
        genre: 'Film sur l’art',
        // Le synopsis officiel de la fiche Unifrance, tel quel.
        synopsis: ['Il était une fois la véritable histoire des tableaux de Vermeer. Tout le monde l’a oubliée. Certains détails de la vie d’une femme doivent rester secrets.'],
        // La distribution de l'affiche : luth, viole de gambe, narration.
        cast: ['Constance Grard', 'Louise Pierrard', 'Adrien Vada'],
        castNote: 'Luth, viole de gambe, narration.',
        prix: ['Prix du jury · Jeju International Film Festival, 2024',
            'Meilleur court métrage · Albany International Film Festival, 2023'],
        sequence: [
            {
                chapter: '12 min',
                chapterTitle: 'Entre documentaire et fiction, un voyage dans les tableaux de Vermeer — La Fémis, 2022.'
            },
            {
                p: [1], cadre: { 1: '50% 35%' },
                c: ['Au musée, devant « La Laitière ». C’est ici que le secret commence.']
            },
            {
                q: ['« Cette histoire est entièrement vraie,', 'puisque je l’ai imaginée d’un bout à l’autre. »'],
                by: 'Emma Fridé'
            },
            {
                p: [2, 3], cadre: { 2: '30% 45%', 3: '50% 45%' },
                c: ['Le globe du « Géographe ».', 'Un visage affleure dans les craquelures.'],
                aside: ['Le film s’approche des toiles jusqu’à ce que la peinture devienne paysage.']
            },
            {
                p: [4], cadre: { 4: '50% 40%' },
                over: ['« Lorsqu’il s’agit de la vie d’une femme,', 'certains secrets sont faits pour durer. »'],
                overAt: 'bas'
            },
            {
                text: 'Faites un voyage romanesque à travers ses peintures : découvrez ' +
                    'les paysages et les personnages issus de l’imagination du peintre.'
            },
            {
                p: [5], cadre: { 5: '50% 45%' },
                c: ['La peau des anges, au plus près.']
            },
            {
                video: 'https://vimeo.com/799006724',
                jaquette: 'teaser.jpg',
                c: ['Bande-annonce — Le FIFA 41, Montréal']
            },
        ]
    },

    'Le rapt': {
        slug: 'lerapt',
        kind: 'film',
        affiche: true,
        role: 'Rôle · Steven',
        // La palette est mesurée dans les images du film, et elle suit sa
        // note d'intention : « des couleurs vertes, marron et terreuses »
        // qui s'ouvrent vers le « bleu-rosé » de la plage. Le fond est le
        // sable des dunes, l'accent le rouge de la Fiat et des perruques —
        // le halo du titre, lui, prend le ciel.
        palette: {
            bg: '#eae4d3', surface: '#f7f3e8', text: '#211f18', muted: '#696454',
            accent: '#c2402f', accentInk: '#9d2f1e', onAccent: '#ffffff',
            line: 'rgba(33,31,24,0.15)', glow: 'rgba(154,180,210,0.40)'
        },
        // Le rouge de l'univers est celui d'À la barre sur le CV : le filet
        // prend un corail délavé de soleil — acidulé comme le film, et qui
        // ne se confond avec aucun voisin.
        cvAccent: '#de7a5a',
        genre: 'Comédie',
        synopsis: ['Deux ouvrières enlèvent le fils de leur patron pour en tirer une rançon. Elles se trompent d’homme : c’est un vendeur de ventilation ravi d’échapper à son quotidien.'],
        // La distribution du générique de fin du film.
        cast: ['Cécile Dessillons', 'Ladane Dehdar', 'Ardag Basmadjian',
            'Angélique Métier', 'Adrien Vada'],
        sequence: [
            {
                chapter: '25 min',
                chapterTitle: 'Une comédie de Cécile Dessillons et Ladane Dehdar, des routes de campagne aux plages du Nord.'
            },
            {
                p: [1], cadre: { 1: '66% 40%' },
                c: ['Une petite ville du Nord, à l’aube. Deux ouvrières, une Fiat rouge, un plan sans faille.']
            },
            {
                q: ['« Démarre ! Démarre ! Démarre ! »'],
                by: 'Véronique'
            },
            {
                p: [2, 3], cadre: { 2: '58% 30%', 3: '50% 50%' },
                c: ['L’otage. Encore engourdi.', '« Dis bonjour à Papa ! »'],
                aside: ['« Il a dit “Je ne comprends pas, Fabien est ici”, et il a raccroché. »']
            },
            {
                p: [4], cadre: { 4: '68% 45%' },
                over: ['« Vous êtes qui ?', 'Qu’est-ce que vous me voulez ? »'],
                overAt: 'gauche', overBy: 'Steven'
            },
            {
                q: ['« J’veux pas rentrer, c’est tout. »'],
                by: 'Steven'
            },
            {
                p: [5, 6], cadre: { 5: '45% 30%', 6: '46% 25%' },
                c: ['« Je vais pisser. »', 'Le muret des confidences.'],
                aside: ['« Elle et ma mère décident de tout : du mariage, de l’appart, de ma vie, de tout. »']
            },
            {
                p: [7], cadre: { 7: '62% 35%' },
                c: ['« Mangeons, mangeons ! On sait pas qui nous mangera demain… »']
            },
            {
                q: ['« Alors, ça te plaît l’Amérique ? »'],
                by: 'Véronique'
            },
            {
                p: [8, 9], cadre: { 8: '65% 30%', 9: '48% 50%' },
                c: ['Arsen, sa radio, la nuit qui monte.', 'Le lendemain, à l’aube.'],
                aside: ['« Téléphon, piège à con. »']
            },
            {
                p: [10], cadre: { 10: '49% 60%' },
                over: ['« Un silence profond', 'émane des arbres. »'],
                overAt: 'droite', overBy: 'Dernière séquence du scénario'
            },
            {
                text: 'Le Rapt évoque cette quête universellement partagée d’un ailleurs ' +
                    'toujours plus riche, plus gai et plus intense que la morne réalité. ' +
                    'Voyager vers la liberté, quels que soient les moyens à disposition — ' +
                    'et la personne que l’on est.'
            },
            {
                video: 'https://youtu.be/I_sibdqLJJQ',
                c: ['Le film intégral — 25 minutes']
            },
        ]
    },
};

/* ══════════════════════════════════════════════════════════════
   MOTEUR — ouverture, palette, parallaxe, fermeture
   ══════════════════════════════════════════════════════════════ */
(function () {
    'use strict';

    // Le moteur de montage vit dans univers-montage.js, partagé avec le
    // script qui fabrique les pages /spectacles/. On redéclare ici ses noms :
    // tout le fichier continue de les appeler comme avant, et l'opération
    // se relit sans avoir à vérifier deux cents points d'appel.
    const {
        panelHtml, datesHtml, escape, toLines, splitWords, splitChars, titleMetrics, revealWords,
        heroActionsHtml, footTitleText, footDatesHtml, footGhostHtml,
        longestLine, photoSrc, framePos, figureHtml, overHtml, videoRef,
        videoHtml, afficheHtml, beatsHtml, prixBlock, castBlock, couverture, photosOuverture, imagesDuPlan, agendaDe,
        FRAMES, FRAME_PAIR, YT_ID, VIMEO_ID, VIDEO_REF, JAQUETTE_OK, LAYOUT_BY_COUNT
    } = UniversMontage;

    const REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let overlay, scroller, lastFocus = null, isOpen = false, rafId = 0;
    let calModalData = null;
    // Ce qu'il faudra défaire en refermant : la page rendue inerte derrière
    // le panneau, le titre d'onglet d'avant.
    let libererPage = null, titreAvant = '';

    // ── LE FOCUS RESTE DANS LA COUCHE OUVERTE ────────────────────────
    //  Un panneau plein écran, un agrandissement, une petite fenêtre : ce
    //  qui est dessous reste dans la page, et donc au clavier. La touche
    //  Tab finissait par y passer — le focus disparaissait derrière la
    //  couche, et un lecteur d'écran lisait le CV à travers elle.
    //
    //  `inert` règle les deux d'un coup : tout ce qui n'est ni la couche ni
    //  l'un de ses ancêtres devient inatteignable, au clavier comme à
    //  l'oreille. On remonte de la couche jusqu'à <body> en rendant inertes
    //  les frères rencontrés à chaque étage — sauf ceux qui l'étaient déjà,
    //  qu'on ne touche pas : on ne défait jamais que ce qu'on a fait. Les
    //  couches s'empilent (univers, puis agrandissement, puis agenda) ;
    //  chacune rend la fonction qui la défait.
    //
    //  Exposée (window.isolerCouche) : les fenêtres de l'accueil s'en
    //  servent aussi — voir index.html.
    //
    //  L'INERTIE EST POSÉE UNE IMAGE PLUS TARD. `inert` change le style de
    //  tout ce qu'il touche : les frères de la couche, c'est la page entière.
    //  Posée dans le geste, la première lecture qui suivait — un scrollTop,
    //  un focus — recalculait aussitôt les 1 200 à 1 450 éléments du
    //  document, avant la première image de la couche : au téléphone à ×4,
    //  ouvrir la lettre répondait en 224 ms (136 désormais), la photo
    //  agrandie en 184 (104), l'agenda de l'onglet Dates en 240 (88). Elle
    //  attend donc que la couche ait paru (une image, puis une tâche) : le
    //  recalcul tombe pendant son arrivée, un fondu et un glissement que
    //  joue le compositeur. Pendant cette image, le focus est déjà dans la
    //  couche. La fonction rendue annule la pose si la couche se referme
    //  avant, et une couche qui s'ouvre par-dessus pose d'abord ce que
    //  celle de dessous attendait : l'ordre des couches ne change pas.
    const posesEnAttente = new Set();

    function isolerCouche(couche) {
        posesEnAttente.forEach(p => p());
        const rendus = [];
        let image = 0, tache = 0;
        const poser = () => {
            posesEnAttente.delete(poser);
            cancelAnimationFrame(image);
            clearTimeout(tache);
            for (let el = couche; el && el.parentElement && el !== document.body; el = el.parentElement) {
                for (const frere of el.parentElement.children) {
                    if (frere === el || frere.inert || /^(SCRIPT|STYLE|LINK|TEMPLATE)$/.test(frere.tagName)) continue;
                    frere.inert = true;
                    rendus.push(frere);
                }
            }
        };
        posesEnAttente.add(poser);
        image = requestAnimationFrame(() => { tache = setTimeout(poser, 0); });
        return () => {
            posesEnAttente.delete(poser);
            cancelAnimationFrame(image);
            clearTimeout(tache);
            rendus.forEach(n => { n.inert = false; });
            rendus.length = 0;
        };
    }
    window.isolerCouche = isolerCouche;


    // ── LE LIEN ENTRE UNE LIGNE DE CV ET SON UNIVERS ─────────────────
    //  Il repose sur le titre, écrit à deux endroits : `data-cv-show` dans
    //  index.html, et la clé de SHOW_UNIVERSES. Une égalité stricte les
    //  reliait — et une ESPACE INSÉCABLE a suffi à les séparer.
    //
    //  La typographie française demande une insécable avant « ? », « ! »,
    //  « : », « ; » et à l'intérieur des guillemets. « À la barre, peine
    //  perdue ? » en porte donc une. Le jour où un fichier l'a reçue et pas
    //  l'autre, la ligne a cessé d'ouvrir son univers — sans erreur, sans
    //  trace, sans rien à voir : deux titres identiques à l'œil qui ne le
    //  sont pas pour le programme.
    //
    //  On compare donc les titres NORMALISÉS : toute espace, quelle que
    //  soit sa nature (insécable, fine, insécable étroite), vaut une espace
    //  ordinaire, et les répétitions se réduisent. Le rapprochement devient
    //  insensible à la typographie — qu'on peut alors corriger d'un côté
    //  sans casser l'autre.
    //
    //  L'index est construit une fois, à la première demande.
    //  TOUTE APOSTROPHE VAUT L'APOSTROPHE DROITE, au m\u00eame titre que toute
    //  espace vaut l'espace ordinaire, et pour la m\u00eame raison : \u00ab L'Homme
    //  moderne \u00bb \u00e9crit avec la courbe et \u00ab L'Homme moderne \u00bb \u00e9crit avec la
    //  droite d\u00e9signent le m\u00eame spectacle. Sans cette r\u00e8gle, corriger la
    //  typographie d'un titre d'un seul c\u00f4t\u00e9 suffirait \u00e0 ce que son univers
    //  ne s'ouvre plus \u2014 en silence, puisqu'une cl\u00e9 introuvable ne rend que
    //  `null`. Les cl\u00e9s de SHOW_UNIVERSES peuvent donc rester telles qu'elles
    //  sont pendant que l'affichage se soigne.
    const ESPACES = /[\s\u00a0\u202f\u2009\u2007\u2060]+/g;
    const APOSTROPHES = /[\u2019\u02bc\u055a\uff07\u2018\u201b]/g;
    const normaliserTitre = (t) => String(t || '')
        .replace(ESPACES, ' ').replace(APOSTROPHES, "'").trim();
    let indexUnivers = null;

    function universeParTitre(brut) {
        if (!brut) return null;
        // Le chemin rapide d'abord : la plupart du temps les deux écritures
        // coïncident, et on évite alors de construire quoi que ce soit.
        const direct = SHOW_UNIVERSES[brut];
        if (direct) return direct;
        if (!indexUnivers) {
            indexUnivers = new Map();
            Object.keys(SHOW_UNIVERSES).forEach(k =>
                indexUnivers.set(normaliserTitre(k), SHOW_UNIVERSES[k]));
            // Les autres titres qu'un univers déclare (autresTitres) : des
            // écritures exactes de plus, jamais un rapprochement. Une clé
            // l'emporte toujours sur l'autre titre d'un autre univers.
            Object.keys(SHOW_UNIVERSES).forEach(k =>
                (SHOW_UNIVERSES[k].autresTitres || []).forEach(t => {
                    const n = normaliserTitre(t);
                    if (!indexUnivers.has(n)) indexUnivers.set(n, SHOW_UNIVERSES[k]);
                }));
        }
        return indexUnivers.get(normaliserTitre(brut)) || null;
    }

    function universeFor(li) {
        return universeParTitre(li?.dataset?.cvShow || '');
    }

    //  LE CALENDRIER NE CONNAÎT QUE DES TITRES — ceux de dates.js — et doit
    //  remonter jusqu'au spectacle pour ses données structurées : synopsis,
    //  durée, photo, compagnie. On lui prête la même reconnaissance qu'aux
    //  lignes du CV, espaces insécables compris (voir normaliserTitre) :
    //  c'est ici, et nulle part ailleurs, qu'on sait qu'« À la barre, peine
    //  perdue ? » écrit dans dates.js et celui écrit dans le CV sont le même
    //  spectacle. On rend AUSSI la ligne du CV, parce que la compagnie n'est
    //  pas dans l'univers : elle est écrite dans le CV, sous le titre.
    //
    //  POSÉ ICI, HORS DE init(), ET C'EST TOUT L'ENJEU. init() attend le
    //  DOMContentLoaded, et le calendrier — dont l'écouteur est inscrit plus
    //  haut dans la page — s'y rend AVANT lui. Une aide publiée depuis init()
    //  arriverait donc trop tard pour le premier rendu, le seul que voie un
    //  robot d'indexation qui ne clique sur rien. Au niveau du module, elle
    //  existe dès que ce fichier s'exécute, c'est-à-dire pendant l'analyse
    //  de la page — bien avant que le calendrier n'en ait besoin.
    window.spectacleParTitre = (titre) => {
        const uni = universeParTitre(titre);
        if (!uni) return null;
        const cible = normaliserTitre(titre);
        const li = Array.from(document.querySelectorAll('#page_cv li[data-cv-show]'))
            .find(x => normaliserTitre(x.dataset.cvShow) === cible) || null;
        return { uni, li };
    };

    // ── Dates : relues dans dates.js, jamais dupliquées ici ──────────
    function datesBlock(key, uni) {
        if (typeof upcomingPerformances !== 'function') return '';
        // Le dessin est dans univers-montage.js, partagé avec les pages
        // /spectacles/. Ici, on ne fait que réunir les représentations de
        // ce spectacle — elles restent lues dans dates.js, jamais recopiées.
        // Même prudence que pour universeFor : dates.js et SHOW_UNIVERSES
        // écrivent le titre chacun de leur côté, et une insécable de plus
        // ou de moins ne doit pas vider la liste des dates.
        const vise = normaliserTitre(key);
        const perfs = upcomingPerformances().filter(p => normaliserTitre(p.title) === vise);
        if (!uni) return datesHtml(perfs);
        // LE NOM QUE LE VISITEUR EMPORTE DANS SON AGENDA est celui du
        // spectacle, pas la clé technique de dates.js. La table écrit
        // « L'imaginaire forcé » et ignore le sous-titre ; l'univers écrit
        // « L'Imaginaire forcé, d'après Le Mariage forcé, de Molière », et
        // c'est ce que le panneau affiche en grand juste au-dessus. Le .ics
        // dit donc la même chose que la page — comme le faisaient déjà les
        // pages /spectacles/ générées, qui prenaient le titre de l'univers.
        return datesHtml(perfs.map(p => Object.assign({}, p, {
            title: uni.title || key, subtitle: uni.subtitle || ''
        })));
    }

    // Les titres du CV portent souvent une incise en <span> — l'auteur,
    // « (Racine) ». En plein écran elle ne peut pas rester dans le titre
    // en Cinzel 5rem : on la sépare pour la poser sous le titre.
    function titleParts(li) {
        const el = li.querySelector('.cv-title');
        if (!el) return { main: '', author: '' };
        const main = [...el.childNodes]
            .filter(n => n.nodeType === Node.TEXT_NODE)
            .map(n => n.textContent).join(' ').replace(/\s+/g, ' ').trim();
        const author = el.querySelector('span')?.textContent.trim().replace(/^\(|\)$/g, '') || '';
        return { main: main || el.textContent.trim(), author };
    }

    function rowInfo(li, uni) {
        const txt = (sel) => li.querySelector(sel)?.textContent
            .replace(/\s+/g, ' ').trim() || '';
        const t = titleParts(li);
        return {
            year: txt('.cv-year'),
            // Le CV écrit le titre en entier — « Cléophène, d'après
            // Rodogune ». En Cinzel 5rem c'est trop long : les univers
            // peuvent donner un titre court et renvoyer le reste en
            // sous-titre (champs `title` et `subtitle`).
            title: uni?.title || t.main,
            author: uni?.subtitle ?? t.author,
            // Les lignes de courts métrages du CV ne portent pas de rôle —
            // il n'y aurait pas la place. L'univers peut le donner lui-même.
            role: uni?.role ?? txt('.cv-role'),
            company: txt('.cv-subtitle'),
            badge: txt('.cv-badge'),
            url: li.dataset.cvUrl || '',
            key: li.dataset.cvShow || ''
        };
    }

    // ── Le récit s'écrit ─────────────────────────────────────────────
    //  Le titre se pose lettre à lettre, vite ; le synopsis s'inscrit
    //  mot à mot, lentement, en sortant d'un flou. Deux tempos, deux
    //  natures : une frappe, puis une voix.
    //
    //  Tout est piloté par un compteur en millisecondes que l'on fait
    //  avancer plus ou moins vite — et NON par des animation-delay CSS,
    //  qu'on ne pourrait pas accélérer en cours de route. Défiler pousse
    //  ce compteur : le texte s'écrit plus vite sous le geste, puis
    //  retrouve son tempo. Le hero reste collé pendant ce temps (voir
    //  .u-hero-wrap), de sorte que le premier geste écrit la page avant
    //  de la quitter.
    const CH_STEP = 34;      // ms par lettre du titre — rapide
    const WORD_STEP = 108;   // ms par mot du synopsis — doux
    const BREATH = 320;      // respiration entre le titre et le synopsis
    const MAX_RATE = 9;




    let writeRaf = 0, writeRate = 1, writeGuard = 0;

    function stopWriting() {
        if (writeRaf) cancelAnimationFrame(writeRaf);
        if (writeGuard) clearTimeout(writeGuard);
        writeRaf = writeGuard = 0;
    }

    function playWriting(opts) {
        stopWriting();
        const chars = [...overlay.querySelectorAll('.u-ch')];
        const words = [...overlay.querySelectorAll('.u-wd')];
        const hero = overlay.querySelector('.u-hero');
        if (!hero) return;

        const finish = () => {
            stopWriting();
            chars.forEach(el => el.classList.add('is-lit'));
            words.forEach(el => el.classList.add('is-lit'));
            hero.classList.add('is-titled', 'is-written');
        };
        if (REDUCED) { finish(); return; }

        // Garde-fou : requestAnimationFrame ne s'exécute pas dans un onglet
        // en arrière-plan, et certains navigateurs l'étranglent. Un titre
        // qui resterait invisible serait pire que pas d'animation du tout —
        // au-delà de ce délai, le texte s'affiche quoi qu'il arrive.
        const natural = chars.length * CH_STEP + BREATH + words.length * WORD_STEP;
        writeGuard = setTimeout(finish, natural + 6000);

        let clock = 0, last = performance.now();
        writeRate = 1;
        let litChars = 0, litWords = 0;
        // Le titre est arrivé par le passage : il est déjà écrit, le
        // synopsis enchaîne.
        if (opts && opts.titrePose) {
            chars.forEach(el => el.classList.add('is-lit'));
            litChars = chars.length;
            clock = chars.length * CH_STEP;
            hero.classList.add('is-titled');
        }

        const frame = (now) => {
            writeRaf = 0;
            clock += Math.min(now - last, 64) * writeRate;   // Math.min : un
            last = now;                                      // onglet revenu
            // au premier plan ne doit pas tout écrire d'un coup.

            const nCh = Math.min(chars.length, Math.floor(clock / CH_STEP));
            while (litChars < nCh) chars[litChars++].classList.add('is-lit');

            const after = clock - chars.length * CH_STEP - BREATH;
            const nWd = Math.min(words.length, Math.floor(after / WORD_STEP));
            while (litWords < nWd) words[litWords++].classList.add('is-lit');

            // Le raccourci vers les dates apparaît dès le titre posé :
            // c'est souvent la seule chose qu'on est venu chercher.
            if (litChars >= chars.length) hero.classList.add('is-titled');

            // Le tempo forcé par le défilement retombe tout seul.
            writeRate += (1 - writeRate) * 0.045;

            if (litWords >= words.length && litChars >= chars.length) {
                hero.classList.add('is-written');
                stopWriting();
                return;
            }
            if (isOpen) writeRaf = requestAnimationFrame(frame);
        };
        writeRaf = requestAnimationFrame(frame);
    }

    // Appelé par le défilement : pousse le tempo sans jamais le figer.
    function nudgeWriting(amount) {
        if (!writeRaf) return;
        writeRate = Math.min(MAX_RATE, writeRate + amount);
    }













    // L'affiche est demandée en haute définition — le bloc fait toute la
    // largeur, et le format courant de YouTube (480 px) y serait mou.
    // `maxresdefault` n'existe pourtant pas pour toutes les vidéos.
    //
    // ET SON ABSENCE NE SE SIGNALE PAS : YouTube ne renvoie pas d'erreur,
    // il rend une vignette grise de 120 × 90 en statut 200. Un repli monté
    // sur `error` ne se déclencherait donc jamais, et l'on afficherait ce
    // timbre-poste étiré sur toute la largeur. On mesure ce qui est arrivé
    // plutôt que d'attendre une erreur qui ne viendra pas.
    //
    // Le repli est posé ici et non en attribut `onerror` : pas de script
    // dans le balisage, et l'attribut retiré interdit toute boucle.
    const YT_PLACEHOLDER = 120;

    // L'affiche est un <picture> : son WebP passe avant le JPEG (voir
    // videoHtml). Le repli retire la source d'abord — tant qu'elle est là,
    // c'est elle que le navigateur retient, et changer le `src` de l'image
    // ne changerait rien.
    //
    // Posé aussi sur une page spectacle, où l'affiche est déjà dans la
    // page : si elle est arrivée avant, on la juge tout de suite.
    function wireVideoPosters(zone) {
        (zone || overlay).querySelectorAll('img[data-u-poster]').forEach(img => {
            const secours = () => {
                const id = img.dataset.uPoster;
                if (!id || !YT_ID.test(id)) return;
                img.removeAttribute('data-u-poster');
                img.parentElement?.querySelectorAll('source').forEach(s => s.remove());
                img.src = `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
            };
            if (img.complete && img.naturalWidth) {
                if (img.naturalWidth <= YT_PLACEHOLDER) secours();
                return;
            }
            img.addEventListener('error', secours);
            img.addEventListener('load', () => {
                if (img.naturalWidth > YT_PLACEHOLDER) return;
                secours();
            });
        });
    }





    // Le gabarit vit dans univers-montage.js, partagé avec les pages
    // /spectacles/ : c'est ce qui garantit qu'un univers et sa page ont le
    // même visage. Ici on ne fournit que ce qui vient du DOM et de l'état
    // du site — la ligne de CV, les dates du moment, le badge de création.
    //  LE SPECTACLE SUIVANT, dans l'ordre des lignes du CV (voir
    //  suivantHtml, univers-montage.js) : la ligne d'après qui ouvre un
    //  univers ; null après la dernière.
    function suivantDe(li) {
        const lignes = [...document.querySelectorAll('#page_cv li.cv-has-universe[data-cv-show]')];
        const apres = lignes[lignes.indexOf(li) + 1];
        const uni = apres && universeFor(apres);
        return uni && uni.slug ? { titre: uni.title || apres.dataset.cvShow, slug: uni.slug, film: uni.kind === 'film' } : null;
    }

    function render(li, uni, parPassage) {
        const info = rowInfo(li, uni);
        overlay.innerHTML = panelHtml(info, uni, {
            suivant: suivantDe(li),
            dates: datesBlock(info.key, uni),
            // Sans date à venir, un spectacle peut être arrêté OU pas encore
            // créé : le badge de la ligne du CV est ce qui les distingue.
            enCreation: window.cvShowIsEnCreation?.(li) || false,
            // Dans le passage, le montage vient après (voir monterLeMontage).
            montage: !parPassage,
            // Le travelling ouvre la page, sauf en mouvement réduit : ses
            // premières photos partent alors d'emblée (voir ouvertureHtml).
            travellingVu: !REDUCED
        });
        montageAPoser = parPassage ? beatsHtml(uni, info.title) : '';
        // innerHTML vient d'effacer la fenêtre « ajouter à l'agenda », qui
        // vit dans ce même conteneur : on la repose. Sans cette ligne, les
        // boutons agenda d'un univers ouvert depuis le CV ne faisaient RIEN
        // — ils ne marchaient que sur les pages /spectacles/, où le panneau
        // n'est jamais redessiné.
        poserFenetreAgenda();
    }

    function applyPalette(p) {
        const s = overlay.style;
        s.setProperty('--u-bg', p.bg);
        s.setProperty('--u-surface', p.surface);
        s.setProperty('--u-text', p.text);
        s.setProperty('--u-muted', p.muted);
        s.setProperty('--u-accent', p.accent);
        s.setProperty('--u-accent-ink', p.accentInk);
        s.setProperty('--u-on-accent', p.onAccent);
        s.setProperty('--u-line', p.line);
        s.setProperty('--u-glow', p.glow);
        // La barre du navigateur sur mobile suit aussi la palette : c'est
        // là que se joue vraiment le « le site change de peau ».
        document.querySelectorAll('meta[name="theme-color"]').forEach(m => {
            if (!m.dataset.uPrev) m.dataset.uPrev = m.content;
            m.content = p.bg;
        });
    }

    // La couleur d'avant est oubliée une fois rendue : gardée, elle aurait
    // servi à la fermeture suivante même après un changement de thème.
    function restoreThemeColor() {
        document.querySelectorAll('meta[name="theme-color"]').forEach(m => {
            if (m.dataset.uPrev) m.content = m.dataset.uPrev;
            delete m.dataset.uPrev;
        });
    }

    // ── LE DÉFILEMENT NE CALCULE PLUS RIEN À CHAQUE IMAGE ─────────────
    //  Il menait tout, image par image : la sortie du hero par couches, les
    //  mots des citations, la parallaxe des photos et des groupes. Trois
    //  querySelectorAll par image, des mesures et des écritures alternées —
    //  quatre à cinq recalculs de style par image, jusqu'à 1,7 s par
    //  défilement complet sur un téléphone modeste.
    //
    //  Tout cela est désormais écrit en CSS et mené par le navigateur (voir
    //  regie.js et « La régie » dans univers.css). Il ne reste ici que ce que
    //  le CSS ne sait pas faire : pousser l'écriture du titre sous le geste,
    //  et, là où le navigateur ne sait pas mener une animation au défilement,
    //  la barre de progression.
    let lastScrollTop = 0;
    const BARRE_NATIVE = !!(window.CSS && CSS.supports && CSS.supports('animation-timeline: scroll()'));

    // ── LES CHAPITRES (voir chapitresHtml, univers-montage.js) ─────────
    //  Chaque chapitre est retrouvé par sa cible dans le panneau, mesuré
    //  une fois (et de nouveau quand la page change de hauteur : le montage
    //  qui arrive après le passage, une police, un pivotement) ; au
    //  défilement, on ne fait que comparer une position à cette liste.
    let chapitres = [];
    let chapitresHauteur = 0;
    let chapitreCourant = -1;

    function cibleDuChapitre(zone, cle) {
        if (cle === 'montage') return zone.querySelector('.u-figs > *');
        if (cle === 'video') return zone.querySelector('.u-figs .u-video');
        if (cle === 'pied') return zone.querySelector('#u-foot');
        if (cle === 'distribution') return zone.querySelector('.u-cast');
        return null;
    }

    function mesurerChapitres(zone) {
        const nav = zone && zone.querySelector('.u-chapitres');
        chapitres = [];
        chapitreCourant = -1;
        if (!nav) return;
        const origine = zone.getBoundingClientRect().top - zone.scrollTop;
        nav.querySelectorAll('[data-u-chapitre]').forEach(b => {
            const cle = b.dataset.uChapitre;
            const el = cle === 'haut' ? null : cibleDuChapitre(zone, cle);
            if (cle !== 'haut' && !el) return;   // pas encore posé (le montage arrive après le passage)
            chapitres.push({
                cle, bouton: b,
                nom: b.lastChild ? b.lastChild.textContent : '',
                haut: el ? Math.max(0, Math.round(el.getBoundingClientRect().top - origine)) : 0
            });
        });
        chapitresHauteur = zone.scrollHeight;
        // Les débuts de chapitre, marqués sur la barre de progression.
        const barre = zone.querySelector('.u-progress');
        const total = zone.scrollHeight - zone.clientHeight;
        if (barre) {
            barre.querySelectorAll('.u-progress-repere').forEach(n => n.remove());
            if (total > 0) chapitres.slice(1).forEach(c => {
                const i = document.createElement('i');
                i.className = 'u-progress-repere';
                i.style.left = `${(Math.min(1, c.haut / total) * 100).toFixed(2)}%`;
                barre.appendChild(i);
            });
        }
        suivreChapitre(zone);
    }

    function suivreChapitre(zone) {
        if (!chapitres.length) return;
        if (zone.scrollHeight !== chapitresHauteur) { mesurerChapitres(zone); return; }
        const y = zone.scrollTop + zone.clientHeight * 0.35;
        let k = 0;
        chapitres.forEach((c, i) => { if (c.haut <= y) k = i; });
        const nav = zone.querySelector('.u-chapitres');
        // La pastille se tait pendant l'ouverture : le premier écran reste
        // au titre et à « Avancer ». Elle paraît quand le montage approche.
        const seuil = chapitres[1] ? chapitres[1].haut - zone.clientHeight * 0.6 : Infinity;
        if (nav) nav.classList.toggle('est-visible', zone.scrollTop > seuil);
        if (k === chapitreCourant) return;
        chapitreCourant = k;
        if (!nav) return;
        const n = nav.querySelector('[data-u-chapitre-n]');
        const nom = nav.querySelector('[data-u-chapitre-nom]');
        if (n) n.textContent = `${k + 1}/${chapitres.length}`;
        if (nom) nom.textContent = chapitres[k].nom;
        chapitres.forEach((c, i) => c.bouton.setAttribute('aria-current', i === k ? 'step' : 'false'));
    }

    function ouvrirChapitres(zone, ouvrir) {
        const nav = zone && zone.querySelector('.u-chapitres');
        if (!nav) return;
        const bouton = nav.querySelector('.u-chapitres-bouton');
        const liste = nav.querySelector('.u-chapitres-liste');
        if (!bouton || !liste) return;
        bouton.setAttribute('aria-expanded', String(ouvrir));
        liste.hidden = !ouvrir;
        nav.classList.toggle('est-ouverte', ouvrir);
        if (ouvrir) (liste.querySelector('[aria-current="step"]') || liste.querySelector('button'))?.focus({ preventScroll: true });
    }

    function allerAuChapitre(zone, cle) {
        if (!chapitres.length || zone.scrollHeight !== chapitresHauteur) mesurerChapitres(zone);
        const c = chapitres.find(x => x.cle === cle);
        if (!c) return;
        zone.scrollTo({ top: c.haut, behavior: REDUCED ? 'auto' : 'smooth' });
        window.track?.('univers_chapitre', { spectacle: overlay?.dataset.slug || document.body.dataset.uShow || '', chapitre: cle });
    }

    function onScroll() {
        // Le geste pousse l'écriture avant même d'avoir bougé la page :
        // c'est ce qui donne l'impression que le récit répond à la main.
        const moved = Math.abs(overlay.scrollTop - lastScrollTop);
        lastScrollTop = overlay.scrollTop;
        if (moved) nudgeWriting(moved / 90);
        suivreChapitre(overlay);

        if (BARRE_NATIVE || rafId) return;
        rafId = requestAnimationFrame(() => {
            rafId = 0;
            const total = scroller.scrollHeight - overlay.clientHeight;
            const bar = overlay.querySelector('.u-progress span');
            if (bar) bar.style.transform = `scaleX(${total > 0 ? scroller.scrollTop / total : 0})`;
        });
    }

    // ── L'ÉCRITURE À LA LUMIÈRE ──────────────────────────────────────
    //  Chaque ligne du texte, TELLE QU'ELLE TOMBE À L'ÉCRAN, reçoit une
    //  copie éclairée d'elle-même, posée pile dessus : une fenêtre qui
    //  glisse de gauche à droite pendant que son texte glisse en sens
    //  inverse. Le texte reste immobile, seule la lumière avance (voir
    //  « L'écriture à la lumière » dans univers.css).
    //
    //  POURQUOI LES LIGNES SONT MESURÉES ICI. On ne sait pas d'avance où
    //  une phrase se replie : cela dépend de la largeur de l'écran et de la
    //  police. On relève donc la position de chaque mot, on regroupe ceux
    //  d'une même ligne — et on coupe à la césure, qui fait deux segments
    //  d'une même ligne avec une pause entre eux.
    //
    //  QUAND LE TEXTE S'ÉCRIT. Là où l'on lit : la lumière part quand la
    //  première ligne passe aux trois quarts de l'écran (LECTURE_DEBUT), et
    //  la dernière est écrite quand elle arrive un peu au-dessus du milieu
    //  (LECTURE_FIN). C'est calculé sur les lignes elles-mêmes, dans la
    //  course de leur bloc (.rg-vue) — et non plus sur le haut du bloc, qui
    //  écrivait les citations avant qu'elles n'entrent à l'écran.
    //
    //  LES LIGNES S'ÉCRIVENT L'UNE APRÈS L'AUTRE, dans l'ordre du texte,
    //  chacune au prorata de sa longueur. Chaque ligne sur sa propre course,
    //  elles partaient presque ensemble : le second vers s'écrivait avant
    //  que le premier ait fini son second hémistiche. La lumière marque un
    //  temps à la césure (PAUSE_CESURE, en caractères), un plus bref au bout
    //  de chaque ligne (PAUSE_LIGNE).
    //
    //  Une seule mesure par ouverture (et par redimensionnement), jamais à
    //  chaque image : c'est le navigateur qui fait ensuite avancer la lumière.
    //
    //  TOUT DÉFAIRE, PUIS TOUT MESURER, PUIS TOUT ÉCRIRE. Bloc par bloc, la
    //  mesure d'un bloc suivait l'écriture du précédent (ses fenêtres, sa
    //  classe, ses césures) : le navigateur recalculait les styles de tout
    //  le document avant chaque bloc — 6 à 7 recalculs de 1 700 à
    //  2 000 éléments, 1,4 à 1,8 s de fil principal bloqué à ×4 sur un
    //  téléphone, en plein passage. Les trois temps séparés, il n'en reste
    //  qu'un : 250 à 280 ms — 45 à 65 ms depuis que la page couverte n'est
    //  plus rendue (voir cacherLaPage). Rien de ce qui est écrit ne déplace
    //  un mot (des fenêtres en position absolue, une opacité, des
    //  variables) : les mesures sont les mêmes, fenêtre pour fenêtre.
    const LECTURE_DEBUT = 0.74, LECTURE_FIN = 0.5;
    const PAUSE_CESURE = 7, PAUSE_LIGNE = 2;

    function ecrireALaLumiere(zone) {
        if (REDUCED) return;
        const blocs = [...zone.querySelectorAll('.u-ecrit')];
        blocs.forEach(bloc => bloc.querySelectorAll('.u-lum').forEach(n => n.remove()));
        const plans = blocs.map(mesurerLaLumiere);
        plans.forEach((plan, i) => { if (plan) poserLaLumiere(blocs[i], plan); });
    }

    //  MESURER LA MISE EN PAGE, PAS L'IMAGE À L'ÉCRAN. Un texte posé dans
    //  une scène en profondeur (le carton de l'ancienne ouverture, arrivé
    //  du fond) serait mesuré réduit par la perspective :
    //  getBoundingClientRect() rendrait ses lignes vingt fois trop petites,
    //  et les fenêtres de lumière ne couvriraient qu'un coin du texte une
    //  fois arrivé. Les décalages de mise en page (offsetLeft, offsetTop)
    //  ignorent les transformations — comme la chronologie de défilement
    //  elle-même.
    function position(el) {
        let x = 0, y = 0;
        for (let n = el; n; n = n.offsetParent) { x += n.offsetLeft; y += n.offsetTop; }
        return [x, y];
    }

    //  La mesure d'un bloc : ses segments et leurs plages, sans rien écrire
    //  dans la page. Rend ce que poserLaLumiere posera, ou null.
    function mesurerLaLumiere(bloc) {
        const texte = bloc.matches('p, h2, h3') ? bloc : bloc.querySelector('p, h2, h3');
        if (!texte) return null;
        const elements = [...texte.querySelectorAll('.u-rw, .u-cesure')];
        if (!elements.some(el => el.classList.contains('u-rw'))) return null;
        if (!texte.offsetWidth) return null;   // pas encore mis en page : on reviendra
        const [tx, ty] = position(texte);

        // 1. Les segments : une ligne visuelle, ou la moitié d'un vers.
        const segments = [];
        let seg = null;
        for (const el of elements) {
            if (el.classList.contains('u-cesure')) {
                if (seg) seg.cesure = el;
                seg = null;
                continue;
            }
            const [x, y] = position(el);
            const haut = y - ty, gauche = x - tx, hauteur = el.offsetHeight;
            if (!seg || Math.abs(haut - seg.haut) > hauteur * 0.5) {
                seg = { haut, gauche, droite: gauche + el.offsetWidth, hauteur, mots: [el] };
                segments.push(seg);
            } else {
                seg.droite = gauche + el.offsetWidth;
                seg.hauteur = Math.max(seg.hauteur, hauteur);
                seg.mots.push(el);
            }
        }
        if (!segments.length) return null;

        // 2. Les plages de chaque segment : la plage du texte entier, puis
        //    sa part à chacun, l'un après l'autre.
        const enScene = texte.dataset.ecrire === 'scene';
        let de, a;
        if (enScene) {
            // Dans une scène tenue : la plage que la scène accorde au texte.
            de = +texte.dataset.de || 0;
            a = +texte.dataset.a || 1;
        } else {
            // Au fil de la lecture, dans la course (« cover ») du bloc qui
            // porte la chronologie.
            const hote = bloc.closest('.rg-vue') || bloc;
            const decal = ty - position(hote)[1];
            const H = (overlay && overlay.contains(hote)) ? overlay.clientHeight : window.innerHeight;
            const course = H + hote.offsetHeight;
            de = ((1 - LECTURE_DEBUT) * H + decal + segments[0].haut) / course;
            a = ((1 - LECTURE_FIN) * H + decal + segments[segments.length - 1].haut) / course;
        }
        let total = 0;
        segments.forEach((sg, i) => {
            sg.poids = sg.mots.reduce((n, m) => n + m.textContent.length + 1, 0);
            sg.pause = i === segments.length - 1 ? 0 : sg.cesure ? PAUSE_CESURE : PAUSE_LIGNE;
            total += sg.poids + sg.pause;
        });
        const pas = (a - de) / (total || 1);
        let t = de;
        segments.forEach(sg => {
            sg.s = t;
            t += sg.poids * pas;
            sg.e = t;
            t += sg.pause * pas;
            sg.reprise = t;
        });

        const em = parseFloat(getComputedStyle(texte).fontSize) || 16;
        return { texte, segments, enScene, em };
    }

    function poserLaLumiere(bloc, { texte, segments, enScene, em }) {
        // 3. Les fenêtres de lumière.
        const frag = document.createDocumentFragment();
        segments.forEach(sg => {
            const lum = document.createElement('span');
            lum.className = 'u-lum rg-k';
            lum.setAttribute('aria-hidden', 'true');
            lum.style.cssText = `left:${sg.gauche.toFixed(1)}px;top:${sg.haut.toFixed(1)}px;` +
                `width:${(sg.droite - sg.gauche + em).toFixed(1)}px;height:${sg.hauteur.toFixed(1)}px;` +
                `--s:${sg.s.toFixed(4)};--e:${sg.e.toFixed(4)}`;
            const t = document.createElement('span');
            t.className = 'u-lum-t rg-k';
            t.textContent = sg.mots.map(m => m.textContent).join(' ');
            const bord = document.createElement('span');
            bord.className = 'u-lum-bord rg-k';
            lum.append(t, bord);
            frag.appendChild(lum);
            // La marque de césure s'avive pendant la pause, le temps que la
            // lumière reprenne.
            if (sg.cesure) {
                sg.cesure.classList.add('rg-k');
                sg.cesure.style.setProperty('--s', sg.e.toFixed(4));
                sg.cesure.style.setProperty('--e', sg.reprise.toFixed(4));
            }
        });
        texte.appendChild(frag);
        bloc.classList.add('a-lumiere');

        // 4. La signature (auteur d'une citation, personnage d'une
        //    incrustation) arrive juste après la dernière ligne.
        const signe = bloc.querySelector(':scope > cite');
        const dernier = segments[segments.length - 1];
        if (signe && !enScene) {
            signe.style.setProperty('--s', dernier.e.toFixed(4));
            signe.style.setProperty('--e', (dernier.e + 0.06).toFixed(4));
        }
    }

    // ── LA PHOTO DANS LA LETTRE ────────────────────────────────────────
    //  Au bout du travelling, le titre se pose et DÉTOURE LA PHOTO du
    //  spectacle : elle paraît dans ses lettres, en pleine lumière, sur la
    //  salle. Le récit s'écrit dessous ; puis une lettre — la « porte » —
    //  grandit jusqu'à ce que la photo remplisse l'écran, et l'on entre
    //  dans le spectacle (plages --of-lettre-* et --of-zoom-*, voir
    //  tempoOuverture dans univers-montage.js).
    //
    //  C'EST UN CALQUE SVG POSÉ SUR LE TITRE, pas le titre lui-même : la
    //  photo (<image>) n'y paraît qu'à travers un masque fait des lettres
    //  du titre, placées une à une là où la mise en page a posé chacune
    //  (offsetLeft/offsetTop, qui ignorent la perspective de la scène —
    //  voir position). Le vrai titre reste dessous, du texte, lu par les
    //  lecteurs d'écran et les moteurs ; le calque est décoratif. Un trait
    //  d'un pixel et demi autour de chaque lettre du masque couvre les
    //  écarts d'arrondi entre les deux.
    //
    //  LA PORTE est la lettre au trait le plus épais près du milieu du
    //  titre : on dessine chaque lettre dans un canevas et l'on cherche le
    //  point de son encre le plus loin de tout bord (une transformée de
    //  distance). Le zoom se fait autour de ce point, jusqu'à ce que
    //  l'écran entier tienne dans l'encre de la lettre (--lettre-z) : au
    //  bout, il n'y a plus que la photo.
    //
    //  Refait à chaque changement de largeur, comme l'écriture à la
    //  lumière. Rien à chaque image : c'est la régie qui fait avancer la
    //  lettre. En mouvement réduit, le titre détoure la photo, sans zoom.
    const SVGNS = 'http://www.w3.org/2000/svg';
    let lettres = 0;
    const photosLettre = new Map();

    // LA PORTE D'UNE LETTRE NE DÉPEND QUE DE LA LETTRE ET DE SA POLICE, pas
    // de la mise en page : elle est gardée. Elle était redessinée et
    // recherchée à chaque détourage — à chaque ouverture, et deux fois par
    // ouverture tant que la mesure était doublée : 70 à 110 ms à ×4 sur un
    // téléphone. On ne garde qu'une porte tracée dans la police du titre
    // arrivée : dessinée avec la police de secours, elle serait fausse, et
    // le serait restée.
    const portes = new Map();

    function porteDe(car, police) {
        const cle = `${car}|${police.style}|${police.weight}|${police.family}`;
        if (portes.has(cle)) return portes.get(cle);
        const porte = tracerLaPorte(car, police);
        let prete = false;
        try {
            prete = !document.fonts || document.fonts.check(`${police.style} ${police.weight} 96px ${police.family}`, car);
        } catch (e) { /* une police illisible : on ne garde rien */ }
        if (prete) portes.set(cle, porte);
        return porte;
    }

    function tracerLaPorte(car, police) {
        const F = 96, pad = 8;
        const c = document.createElement('canvas');
        const ctx = c.getContext('2d', { willReadFrequently: true });
        ctx.font = `${police.style} ${police.weight} ${F}px ${police.family}`;
        const m = ctx.measureText(car);
        const w = Math.ceil(m.width) + pad * 2, h = Math.ceil(F * 1.4) + pad * 2;
        if (w < 4 || h < 4) return null;
        c.width = w; c.height = h;
        ctx.font = `${police.style} ${police.weight} ${F}px ${police.family}`;
        ctx.fillStyle = '#fff';
        const base = pad + F * 1.05;
        ctx.fillText(car, pad, base);
        const px = ctx.getImageData(0, 0, w, h).data;
        // Transformée de distance (chanfrein 3-4), en deux passes.
        const d = new Float32Array(w * h);
        const GRAND = 1e6;
        for (let i = 0; i < w * h; i++) d[i] = px[i * 4 + 3] > 127 ? GRAND : 0;
        for (let y = 1; y < h; y++) for (let x = 1; x < w - 1; x++) {
            const i = y * w + x;
            if (!d[i]) continue;
            d[i] = Math.min(d[i], d[i - 1] + 3, d[i - w] + 3, d[i - w - 1] + 4, d[i - w + 1] + 4);
        }
        for (let y = h - 2; y >= 0; y--) for (let x = w - 2; x >= 1; x--) {
            const i = y * w + x;
            if (!d[i]) continue;
            d[i] = Math.min(d[i], d[i + 1] + 3, d[i + w] + 3, d[i + w + 1] + 4, d[i + w - 1] + 4);
        }
        // UN POINT QUI RESTE DANS L'ENCRE MÊME DÉCALÉ. Le canevas et la page
        // ne posent pas la lettre au pixel près (l'arrondi de la ligne de
        // base, surtout) : un point pris à la jonction de deux traits
        // tombait, sur la page, deux pixels à côté, au bord du trait — et la
        // lettre ouverte laissait un pan d'écran sans photo. On retient donc
        // le point dont le PIRE voisin, à k pixels autour, est encore le
        // plus loin d'un bord.
        const k = 4, tmp = new Float32Array(w * h);
        for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
            let m = Infinity;
            for (let j = Math.max(0, x - k); j <= Math.min(w - 1, x + k); j++) m = Math.min(m, d[y * w + j]);
            tmp[y * w + x] = m;
        }
        let best = 0, bx = 0, by = 0;
        for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
            let m = Infinity;
            for (let j = Math.max(0, y - k); j <= Math.min(h - 1, y + k); j++) m = Math.min(m, tmp[j * w + x]);
            if (m > best) { best = m; bx = x; by = y; }
        }
        if (best <= 3) return null;
        // En fractions de la taille de la police, depuis l'origine du glyphe
        // (le bord gauche de la lettre, sur la ligne de base). Le rayon est
        // celui qui reste sûr : le pire voisin, moins le décalage possible ;
        // l'épaisseur, la demi-largeur du trait en ce point.
        return { r: Math.max(1, best / 3 - k) / F, e: best / 3 / F, x: (bx - pad) / F, y: (by - base) / F };
    }

    function detourerLeTitre(zone) {
        const scene = zone.querySelector('.u-ouverture');
        const wrap = scene && scene.querySelector('.u-hero-wrap');
        const titre = wrap && wrap.querySelector('.u-title');
        // LA PHOTO DE LA LETTRE n'est pas la couverture — elle ouvre le
        // montage juste après le carton, on l'aurait vue deux fois de suite :
        // c'est une photo plein cadre prise plus loin (voir photoLettre dans
        // univers-montage.js). Il faut ses proportions : on attend qu'elle
        // soit chargée.
        // L'image est gardée (photosLettre) : une image que rien ne retient
        // peut être ramassée par le navigateur avant d'avoir fini de charger,
        // et son « load » ne vient jamais — le titre restait sans photo.
        const src = scene && scene.dataset.uSrc;
        if (!titre || !src) return;
        let fond = photosLettre.get(src);
        if (!fond) {
            fond = new Image();
            fond.decoding = 'async';
            photosLettre.set(src, fond);
            fond.addEventListener('load', () => { if (isOpen) detourerLeTitre(zone); }, { once: true });
            fond.src = src;
        }
        if (!fond.complete || !fond.naturalWidth) return;
        // LE CALQUE EST POSÉ SUR LA SCÈNE, HORS DE SA PROFONDEUR. Posé à côté
        // du titre, dans le haut de la page en perspective (preserve-3d), il
        // était à la même profondeur que les textes, et c'est le navigateur
        // qui décidait qui passait devant : sur téléphone, les textes
        // repassaient par-dessus la photo au bout du zoom. Enfant direct de
        // la scène (.u-of-scene, qui n'est pas en 3D), il est peint après
        // tout le haut de la page, sans ambiguïté.
        const plateau = scene.querySelector('.u-of-scene') || wrap;
        plateau.querySelector(':scope > .u-lettre')?.remove();
        const W = plateau.offsetWidth, H = plateau.offsetHeight;
        const chars = [...titre.querySelectorAll('.u-ch')];
        if (!W || !H || !chars.length || !titre.offsetWidth) return;

        const [wx, wy] = position(plateau);
        const cs = getComputedStyle(titre);
        const taille = parseFloat(cs.fontSize) || 48;
        const police = { family: cs.fontFamily, weight: cs.fontWeight, style: cs.fontStyle };

        // La ligne de base, dans la boîte d'une lettre : une sonde posée
        // dessus, sans taille.
        const sonde = document.createElement('span');
        sonde.style.cssText = 'display:inline-block;width:0;height:0;vertical-align:baseline';
        chars[0].appendChild(sonde);
        const baseline = position(sonde)[1] - position(chars[0])[1];
        sonde.remove();

        const n = ++lettres;
        const svg = document.createElementNS(SVGNS, 'svg');
        svg.setAttribute('class', 'u-lettre rg-k');
        svg.setAttribute('aria-hidden', 'true');
        svg.setAttribute('focusable', 'false');
        svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
        svg.setAttribute('width', W);
        svg.setAttribute('height', H);
        const masque = document.createElementNS(SVGNS, 'mask');
        masque.id = `u-lettre-${n}`;
        masque.setAttribute('maskUnits', 'userSpaceOnUse');
        // LE MASQUE NE COUVRE QUE LA SCÈNE. Il couvrait neuf écrans (de −W à
        // 2W, de −H à 2H), comme l'aplat qui le fonde et la nuit : la scène
        // rogne à W × H (overflow: clip), rien n'en paraissait, mais chaque
        // image du zoom les pixellisait tous. Ramenés à la scène — un pixel
        // de marge, pour une largeur qui ne tombe pas sur un pixel entier —,
        // la pixellisation du zoom baisse d'un bon tiers, de moitié avec le
        // filet caché au bout de son fondu (voir .u-lettre-trait : mesuré à
        // ×4 au téléphone, 329 → 152 ms par passage du zoom). La cadence ne
        // change pas : c'est la lettre masquée elle-même qui coûte (voir
        // « La photo dans la lettre » dans README-build.md).
        const [rx, ry, rw, rh] = [-1, -1, W + 2, H + 2];
        masque.setAttribute('x', rx); masque.setAttribute('y', ry);
        masque.setAttribute('width', rw); masque.setAttribute('height', rh);
        const mot = document.createElementNS(SVGNS, 'g');
        mot.setAttribute('class', 'u-lettre-mot rg-k');
        mot.setAttribute('fill', '#fff');
        mot.setAttribute('stroke', '#fff');
        mot.setAttribute('stroke-width', '1.5');
        mot.setAttribute('stroke-linejoin', 'round');

        // Les lettres, et la porte.
        const cx = W / 2, cy = H / 2;
        let porte = null;
        chars.forEach((ch) => {
            const car = ch.textContent;
            if (!car.trim()) return;
            const [x, y] = position(ch);
            const gx = x - wx, gy = y - wy + baseline;
            const t = document.createElementNS(SVGNS, 'text');
            t.setAttribute('x', gx.toFixed(2));
            t.setAttribute('y', gy.toFixed(2));
            t.setAttribute('font-family', police.family);
            t.setAttribute('font-weight', police.weight);
            t.setAttribute('font-size', taille);
            t.textContent = car;
            mot.appendChild(t);
            const p = porteDe(car, police);
            if (!p) return;
            const px = gx + p.x * taille, py = gy + p.y * taille, r = p.r * taille;
            // Un trait épais, près du milieu de l'écran.
            const score = r / (1 + Math.hypot(px - cx, py - cy) / Math.max(W, H));
            if (!porte || score > porte.score) porte = { x: px, y: py, r, e: p.e * taille, score };
        });
        if (!porte) return;
        // Jusqu'où grandir : que l'écran entier tienne dans l'encre de la
        // porte — mais pas au-delà de ce que l'écran sait dessiner. Une
        // lettre de plus de quelques milliers de pixels, un téléphone renonce
        // à en faire un masque : la photo s'en allait par carreaux, puis ne
        // revenait qu'en fondu, voilée. La lettre s'arrête donc à 2 400 px
        // de corps sur un écran tactile (12 000 ailleurs).
        //
        // LA PORTE S'OUVRE. Ce qu'il reste d'écran hors de la lettre, c'est
        // elle qui le prend : sur la fin du zoom, son trait s'épaissit
        // (--lettre-gonfle, en unités de la lettre) jusqu'à ce que l'écran
        // entier tienne dans son encre. Les bords de la lettre partent vers
        // ceux de l'écran ; la photo déjà dans la lettre ne bouge pas.
        const loin = Math.max(Math.hypot(porte.x, porte.y), Math.hypot(W - porte.x, porte.y),
            Math.hypot(porte.x, H - porte.y), Math.hypot(W - porte.x, H - porte.y));
        const corps = matchMedia('(pointer: coarse)').matches ? 2400 : 12000;
        const z = Math.max(4, Math.min(loin / (porte.e * 0.9), corps / taille));
        // Le trait gagne tout ce qu'il faut depuis le point de la porte, sans
        // compter sur l'encre autour de lui : le point peut être à deux
        // pixels de sa place, et, cent fois grossis, ils laissaient un pan
        // d'écran vide.
        const gonfle = 2 * (loin / z + 2) * 1.05;
        svg.style.setProperty('--lettre-gonfle', gonfle.toFixed(1));
        mot.style.transformOrigin = `${porte.x.toFixed(1)}px ${porte.y.toFixed(1)}px`;
        svg.style.setProperty('--lettre-z', z.toFixed(1));
        const fondNoir = document.createElementNS(SVGNS, 'rect');
        fondNoir.setAttribute('x', rx); fondNoir.setAttribute('y', ry);
        fondNoir.setAttribute('width', rw); fondNoir.setAttribute('height', rh);
        fondNoir.setAttribute('fill', '#000');
        masque.append(fondNoir, mot);

        // La photo, cadrée comme dans le montage (object-fit: cover et son
        // cadre, data-lettre-pos), sur tout l'écran de la scène.
        const nw = fond.naturalWidth, nh = fond.naturalHeight;
        const k = Math.max(W / nw, H / nh);
        const iw = nw * k, ih = nh * k;
        const op = (scene.dataset.lettrePos || '50% 50%').split(/\s+/);
        const cadre = (v, libre) => (/%$/.test(v) ? parseFloat(v) / 100 : 0.5) * libre;
        const image = document.createElementNS(SVGNS, 'image');
        image.setAttribute('class', 'u-lettre-photo');
        image.setAttribute('href', fond.src);
        image.setAttribute('x', cadre(op[0] || '50%', W - iw).toFixed(1));
        image.setAttribute('y', cadre(op[1] || '50%', H - ih).toFixed(1));
        image.setAttribute('width', iw.toFixed(1));
        image.setAttribute('height', ih.toFixed(1));
        image.setAttribute('preserveAspectRatio', 'none');
        const g = document.createElementNS(SVGNS, 'g');
        g.setAttribute('mask', `url(#${masque.id})`);
        g.appendChild(image);
        // LIRE LE TITRE QUELLE QUE SOIT LA PHOTO. Une photo sombre dans les
        // lettres, sur une salle sombre, les rendait illisibles par
        // endroits (le noir d'une robe sur le noir du plateau) ; une photo
        // pâle sur une salle claire, de même. Deux aides, dans la couleur du
        // texte de la salle (claire dans une salle sombre, sombre dans une
        // salle claire) : un voile léger sur la photo des lettres, qui la
        // tire vers cette couleur, et un filet autour de chaque lettre, qui
        // en dessine la forme. Les deux s'effacent dès que la porte
        // s'ouvre : dans la photo, il n'y a plus de titre à lire.
        const voile = document.createElementNS(SVGNS, 'rect');
        voile.setAttribute('class', 'u-lettre-aide rg-k');
        voile.setAttribute('x', 0); voile.setAttribute('y', 0);
        voile.setAttribute('width', W); voile.setAttribute('height', H);
        voile.setAttribute('fill-opacity', '0.3');
        g.appendChild(voile);
        const trait = document.createElementNS(SVGNS, 'g');
        trait.setAttribute('class', 'u-lettre-aide u-lettre-trait rg-k');
        const traitMot = mot.cloneNode(true);
        traitMot.removeAttribute('fill');
        traitMot.setAttribute('fill', 'none');
        traitMot.setAttribute('stroke-width', '1.2');
        traitMot.setAttribute('stroke-opacity', '0.6');
        traitMot.querySelectorAll('text').forEach((t) => t.setAttribute('vector-effect', 'non-scaling-stroke'));
        trait.appendChild(traitMot);
        mot.querySelectorAll('text').forEach((t) => t.classList.add('u-lettre-gonfle', 'rg-k'));
        // LA SALLE S'ÉTEINT autour de la porte : pendant le zoom, un aplat
        // de la couleur de la salle monte sur tout le haut de la page, sous
        // la photo. Quand la photo entière prend le relais, dessous, il n'y
        // a plus rien à voir transparaître.
        const nuit = document.createElementNS(SVGNS, 'rect');
        nuit.setAttribute('class', 'u-lettre-nuit rg-k');
        nuit.setAttribute('x', rx); nuit.setAttribute('y', ry);
        nuit.setAttribute('width', rw); nuit.setAttribute('height', rh);
        // LA PHOTO ENTIÈRE, tout au bout, la porte ouverte : la même photo,
        // au même endroit, sous l'encre qui couvre déjà l'écran — rien n'y
        // change à l'œil. Elle garantit la fin sur la photo, plein écran,
        // si un navigateur dessinait mal la lettre.
        const plein = image.cloneNode();
        plein.setAttribute('class', 'u-lettre-plein rg-k');
        const defs = document.createElementNS(SVGNS, 'defs');
        defs.appendChild(masque);
        svg.append(defs, nuit, g, trait, plein);
        plateau.appendChild(svg);
        scene.classList.add('a-lettre');
        // LE VRAI TITRE S'EFFACE sous ses lettres de photo, pendant qu'elles
        // paraissent : posées exactement dessus, elles le couvraient au
        // repos, mais la porte qui s'ouvre le découvrait — un second titre,
        // blanc, derrière la photo. Ce sont ses mots qui s'effacent, pas le
        // h1 : il reste du texte, lu par les lecteurs d'écran et les
        // moteurs, et garde sa propre course (le travelling).
        titre.querySelectorAll('.u-word').forEach((mot) => mot.classList.add('u-lettre-sous', 'rg-k'));
    }

    // Les lignes dépendent de la largeur : on les refait quand elle change.
    let reecriture = 0;
    function reecrireALaLumiere() {
        clearTimeout(reecriture);
        reecriture = setTimeout(() => {
            if (!isOpen || !overlay) return;
            ecrireALaLumiere(overlay);
            detourerLeTitre(overlay);
        }, 180);
    }

    // ── LE TOP LUMIÈRE ─────────────────────────────────────────────────
    //  La première photo après l'ouverture attend dans le noir (.u-voile) ;
    //  quand elle entre dans le quart inférieur de l'écran — la ligne de
    //  lecture du site, aux trois quarts de sa hauteur (voir
    //  --ligne-lecture dans index.html) —, on donne le top, et sa signature
    //  se joue (voir « La lumière qui monte » dans univers.css). Le top
    //  attendait qu'elle ait gagné la MOITIÉ de l'écran : un demi-écran de
    //  noir, qu'on prenait pour une page cassée. Une fois, dans le temps :
    //  un top lumière ne se rembobine pas.
    let guets = [];

    function guetterAllumage(zone) {
        const figures = [...zone.querySelectorAll('.u-allumage')];
        if (!figures.length) return;
        if (REDUCED || !('IntersectionObserver' in window)) {
            figures.forEach(f => f.classList.add('est-allume'));
            return;
        }
        const io = new IntersectionObserver((entrees) => entrees.forEach(e => {
            if (!e.isIntersecting) return;
            e.target.classList.add('est-allume');
            io.unobserve(e.target);
        }), { rootMargin: '0px 0px -25% 0px' });
        figures.forEach(f => io.observe(f));
        guets.push(io);
    }

    // La mise au point n'a lieu qu'une fois la photo nette arrivée : sans
    // cela on fondrait vers un cadre vide (voir .est-nette dans univers.css).
    function guetterNettete(zone) {
        zone.querySelectorAll('.u-fig').forEach(fig => {
            const img = fig.querySelector('.u-fig-img');
            if (!img) return;
            const nette = () => fig.classList.add('est-nette');
            if (img.complete && img.naturalWidth) nette();
            else img.addEventListener('load', nette, { once: true });
        });
    }

    function lacherLesGuets() {
        guets.forEach(io => io.disconnect());
        guets = [];
    }

    // LES LIGNES SE MESURENT SUR LA MISE EN PAGE FINALE, une image plus
    // tard, le temps que tout se pose — et UNE FOIS : une seule mesure en
    // attente à la fois. La mesure était relancée d'office sur
    // document.fonts.ready, déjà tenue quand les polices sont là : les deux
    // tombaient dans la même image, et la lumière comme la lettre étaient
    // mesurées et écrites deux fois (74 fenêtres créées pour 37 gardées,
    // sur Cléophène). On ne remesure plus que si une police est EN ROUTE
    // une fois la mesure faite : c'est souvent la mesure elle-même qui l'a
    // demandée (le titre en Cinzel, l'italique d'une citation), et les
    // lignes posées avec la police de secours seraient fausses.
    let mesurePrevue = 0;

    function mesurerLesLignes() {
        if (mesurePrevue) return;
        mesurePrevue = requestAnimationFrame(() => {
            mesurePrevue = 0;
            if (!isOpen) return;
            ecrireALaLumiere(overlay);
            detourerLeTitre(overlay);
            mesurerChapitres(overlay);
            if (document.fonts && document.fonts.status === 'loading') document.fonts.ready.then(mesurerLesLignes);
        });
    }

    // Tout ce qui donne vie au montage, une fois qu'il est dans la page.
    function animerLeMontage(zone) {
        window.Regie?.observer(zone);
        guetterNettete(zone);
        guetterAllumage(zone);
    }

    // ── LE MONTAGE APRÈS LE PASSAGE ──────────────────────────────────
    //  Le rappel du passage — ce qui construit le panneau pendant que la
    //  vignette attend de devenir la page — insérait tout d'un coup :
    //  l'ouverture, le pied, et le montage entier, cinq à sept cents
    //  éléments dont le premier écran ne montre rien. Il ne pose plus que
    //  l'ouverture et le pied (« Accéder aux dates » répond tout de suite) ;
    //  le montage suit le passage, par tranches de quelques temps qui
    //  rendent la main entre elles — à l'image, à un geste.
    //
    //  PENDANT LE PASSAGE, RIEN NE SE MESURE non plus. La vignette devient
    //  la page sur la carte graphique, mais chaque image du passage attend
    //  que le fil principal soit libre : la mesure des lignes et de la
    //  lettre, qui tombait dedans, le figeait — 620 ms prévues, 2,6 s
    //  jouées à ×4, dont une image figée 1,8 s. Rien n'est à éclairer au
    //  premier écran — la lumière part au défilement, la lettre au bout du
    //  travelling : on mesure une fois le montage posé.
    //
    //  L'ORDRE COMPTE : les tranches, puis la régie, la mise au point et le
    //  top lumière sur ce qui vient d'arriver, puis la mesure des lignes,
    //  qui porte sur la page finie. Un saut vers les dates pendant ce
    //  temps pose d'un coup ce qui manque (poserToutLeMontage) : la page ne
    //  doit plus grandir au-dessus du pied une fois qu'on y va.
    let montageAPoser = '';
    let finirLeMontage = null;
    const TEMPS_PAR_TRANCHE = 4;

    // RENDRE LA MAIN JUSQU'À L'IMAGE SUIVANTE : la tranche posée est mise
    // en page et peinte avant la suivante. scheduler.yield() ne suffisait
    // pas — il rend la main aux gestes, pas à l'image : les tranches
    // s'additionnaient dans la même image, figée 350 ms à ×4 juste après
    // le passage, contre 210 à 280 ms ainsi. Le minuteur couvre l'onglet
    // passé en arrière-plan, où les images ne viennent plus.
    const ceder = () => new Promise(ok => {
        let fait = false;
        const suite = () => { if (!fait) { fait = true; ok(); } };
        requestAnimationFrame(() => setTimeout(suite, 0));
        setTimeout(suite, 200);
    });

    async function monterLeMontage() {
        const figs = overlay.querySelector('.u-figs');
        const html = montageAPoser;
        montageAPoser = '';
        const token = openToken;
        if (figs && html) {
            const modele = document.createElement('template');
            modele.innerHTML = html;
            const temps = [...modele.content.childNodes];
            const poser = (n) => figs.append(...temps.splice(0, n));
            finirLeMontage = () => poser(temps.length);
            while (temps.length) {
                // Une tranche : quelques temps du montage, sans compter les
                // blancs qui les séparent.
                let n = 0, pris = 0;
                while (n < temps.length && pris < TEMPS_PAR_TRANCHE) if (temps[n++].nodeType === 1) pris++;
                poser(n);
                if (!temps.length) break;
                await ceder();
                if (token !== openToken) return;
            }
            finirLeMontage = null;
            wireVideoPosters(figs);
            animerLeMontage(figs);
        }
        mesurerLesLignes();
    }

    // LE SAUT AUX DATES N'ATTEND PAS LE MONTAGE. Pendant les tranches,
    // finirLeMontage pose ce qui reste. Mais pendant le passage lui-même,
    // les tranches ne sont pas parties : finirLeMontage n'existe pas
    // encore, et « Accéder aux dates » — au clavier, ou d'un lecteur
    // d'écran, qui active sans viser — allait au pied posé juste sous
    // l'ouverture ; le passage fini, le montage s'insérait au-dessus, et
    // l'on se retrouvait au milieu des photos, le pied 10 000 à 13 000 px
    // plus bas. On pose alors tout, tout de suite : la fin du passage ne
    // trouve plus rien à poser et ne fait que mesurer (monterLeMontage).
    function poserToutLeMontage() {
        if (finirLeMontage) { finirLeMontage(); return; }
        const figs = overlay.querySelector('.u-figs');
        if (!figs || !montageAPoser) return;
        figs.insertAdjacentHTML('beforeend', montageAPoser);
        montageAPoser = '';
        wireVideoPosters(figs);
        animerLeMontage(figs);
    }

    // ── Agrandissement d'une photo ───────────────────────────────────
    //  Le défilé recadre : plein cadre en 16:10, en duo, en médaillon.
    //  L'agrandissement est le seul endroit où la photo est montrée
    //  ENTIÈRE (object-fit: contain), avec sa légende.
    let zoomIndex = 0, zoomToken = 0;

    function zoomEl() { return overlay.querySelector('.u-zoom'); }

    // La liste des photos est relue DANS LE DÉFILÉ, à chaque ouverture.
    // Elle était auparavant reconstruite en parallèle depuis les données,
    // et les deux pouvaient se désaccorder : on cliquait sur une photo,
    // c'en était une autre qui s'agrandissait. Le DOM affiché est la seule
    // source qui ne puisse pas mentir sur ce qu'on vient de cliquer.
    function zoomList() {
        return [...overlay.querySelectorAll('.u-figs [data-u-zoom]')].map(btn => ({
            src: btn.querySelector('img')?.getAttribute('src') || '',
            // Une poursuite porte sa légende sous le cadre, pas dans une
            // figure : on la cherche là aussi.
            caption: btn.closest('.u-fig, .u-poursuite')?.querySelector('.u-cap span, .u-pa-legende')
                ?.textContent.replace(/\s+/g, ' ').trim() || ''
        }));
    }

    function showZoom(i) {
        const box = zoomEl();
        const list = zoomList();
        if (!box || !list.length) return;
        zoomIndex = (i + list.length) % list.length;
        const ph = list[zoomIndex];
        const img = box.querySelector('img');
        const cap = box.querySelector('figcaption');
        img.src = ph.src;
        img.alt = ph.caption || '';
        cap.textContent = ph.caption || '';
        box.querySelectorAll('.u-zoom-nav').forEach(b => b.hidden = list.length < 2);
    }

    // On passe le BOUTON cliqué, pas un numéro : sa position dans le défilé
    // fait foi.
    // Ce qui a ouvert l'agrandissement, et ce qu'il a rendu inerte : le
    // focus y retourne à la fermeture — sans cela il tombait sur <body>, et
    // la touche Tab repartait du haut du panneau.
    let zoomDepuis = null, zoomLibere = null;

    function openZoom(btn) {
        const box = zoomEl();
        if (!box) return;
        const all = [...overlay.querySelectorAll('.u-figs [data-u-zoom]')];
        zoomToken++;
        showZoom(Math.max(0, all.indexOf(btn)));
        box.hidden = false;
        void box.offsetHeight;
        box.classList.add('is-open');
        window.pushOverlayState?.('u-zoom');
        zoomDepuis = btn;
        zoomLibere = isolerCouche(box);
        box.querySelector('.u-zoom-close')?.focus({ preventScroll: true });
    }

    //  `instantane` : sans le fondu (le geste de retour du téléphone a déjà
    //  montré la page d'avant, voir le popstate d'index.html).
    function closeZoom(instantane) {
        const box = zoomEl();
        if (!box || box.hidden) return;
        box.classList.remove('is-open');
        window.dropOverlayState?.('u-zoom');
        if (zoomLibere) { zoomLibere(); zoomLibere = null; }
        if (zoomDepuis && zoomDepuis.isConnected) zoomDepuis.focus({ preventScroll: true });
        zoomDepuis = null;
        // Le vidage est différé le temps du fondu. S'il a été rouvert
        // entre-temps sur une autre photo, ce vidage-là n'a plus lieu d'être :
        // il effacerait l'image qu'on vient d'ouvrir.
        const token = ++zoomToken;
        const done = () => {
            if (token !== zoomToken || !box.isConnected) return;
            box.hidden = true;
            box.querySelector('img').src = '';
        };
        if (REDUCED || instantane === true) done(); else setTimeout(done, 300);
    }

    function zoomIsOpen() {
        const box = zoomEl();
        return !!box && !box.hidden;
    }

    // Le titre s'affiche tout de suite ; les photos n'apparaissent qu'une
    // fois la première DÉCODÉE. Sans cette attente, l'image se peint au
    // milieu de l'animation d'ouverture et la fait tomber à ~20 i/s : c'est
    // le décodage, pas le téléchargement, qui saccadait.
    // La croix et le bouton « Accéder aux dates » restent actifs pendant ce
    // temps : on doit toujours pouvoir renoncer.
    const MAX_WAIT_MS = 2500;

    function awaitFirstPhoto() {
        // On attend L'IMAGE DU PANNEAU ELLE-MÊME — et non une copie chargée à
        // part. Depuis que les téléphones reçoivent une version allégée
        // (<picture>, voir univers-montage.js), une copie faite d'après le
        // `src` aurait téléchargé l'original de 2400 px EN PLUS de la version
        // affichée : le double du poids, pour attendre la mauvaise image.
        // CELLE QU'ON VOIT D'ABORD. Avec une ouverture, c'est la première
        // photo du travelling : c'est elle qui se peint pendant que le
        // panneau se déplie. On attendait la première photo du montage, six
        // à dix écrans plus bas — qui n'est plus demandée d'emblée (voir
        // beatsHtml), et aurait fait attendre le filet de 2,5 s. En
        // mouvement réduit, le travelling n'est pas montré : c'est la
        // couverture, le fond du titre posé. Sans ouverture, la première
        // photo du montage, ou l'affiche qui ouvre un film.
        const first = !overlay.querySelector('.u-ouverture')
            ? overlay.querySelector('.u-figs .u-affiche img, .u-figs .u-fig-img')
            : overlay.querySelector(REDUCED ? '.u-hero-fond img' : '.u-of-photo img');
        if (!first) return Promise.resolve();
        return Promise.race([
            new Promise(resolve => {
                if (first.decode) first.decode().then(resolve, resolve);
                else if (first.complete) resolve();
                else first.addEventListener('load', resolve, { once: true });
                first.addEventListener('error', resolve, { once: true });
            }),
            // Filet : une image manquante ou un réseau qui traîne ne doit
            // jamais laisser le panneau bloqué sur son voile de chargement.
            new Promise(resolve => setTimeout(resolve, MAX_WAIT_MS))
        ]);
    }

    // LES PHOTOS DU TRAVELLING S'ALLUMENT, ELLES NE CLAQUENT PAS. Tant
    // qu'elle n'est pas décodée, une photo attend invisible — sa carte
    // aussi, dont l'ombre dessinait un cadre vide au point de fuite — puis
    // paraît en fondu (voir .u-of-photo img dans univers.css). Une image
    // déjà décodée — rouverte, venue du cache — est posée d'emblée : on
    // ne la fait pas repartir du noir. Une image cassée reste cachée.
    // Sur une page spectacle, l'en-tête les allume déjà à leur arrivée (voir
    // build/generer-pages-spectacles.js) ; l'appel de demarrerStatique est
    // un filet, pour une page d'une version précédente restée en cache.
    function allumerLesPlans(zone) {
        zone.querySelectorAll('.u-of-photo img').forEach((img) => {
            const prete = () => { if (img.naturalWidth) img.classList.add('est-decodee'); };
            if (img.complete && img.naturalWidth) { prete(); return; }
            const repli = () => (img.complete && img.naturalWidth ? prete() : img.addEventListener('load', prete, { once: true }));
            if (img.decode) img.decode().then(prete, repli);
            else repli();
        });
    }

    // ── Ouverture : le panneau se déplie depuis la ligne cliquée ─────
    let openToken = 0;
    let ouvertDepuis = 0;      // horodatage d'ouverture, pour mesurer la lecture
    let defilementAvant = 0;   // où l'on en était dans la page avant d'ouvrir

    // LA FEUILLE DES UNIVERS PEUT ARRIVER APRÈS LA PAGE. Sur l'accueil,
    // elle ne retient plus l'affichage (voir son <link> dans index.html) :
    // elle se télécharge à part et s'applique quand elle est là. Un clic
    // ne la devance pour ainsi dire jamais ; une adresse d'univers ouverte
    // directement, si. Le panneau attend donc qu'elle soit appliquée —
    // sans elle, il se déplierait nu, texte brut sur la page.
    // Les pages /spectacles/ la chargent normalement : pas de marqueur,
    // rien à attendre.
    const lienFeuille = document.querySelector('link[data-feuille-univers]');

    function feuilleUniversPrete() {
        if (!lienFeuille || lienFeuille.media === 'all') return true;
        // Arrivée, mais pas encore basculée : on bascule soi-même.
        if (lienFeuille.sheet) { lienFeuille.media = 'all'; return true; }
        return false;
    }

    function attendreFeuilleUnivers(suite) {
        let fait = false;
        const une = () => {
            if (fait) return;
            fait = true;
            lienFeuille.media = 'all';
            suite();
        };
        lienFeuille.addEventListener('load', une, { once: true });
        // Perdue en route : on ouvre quand même, mieux vaut un panneau
        // brut qu'un clic sans réponse.
        lienFeuille.addEventListener('error', une, { once: true });
    }

    // ── LA VIGNETTE DEVIENT L'UNIVERS ────────────────────────────────
    //  On touche une ligne du CV : sa vignette grandit jusqu'à devenir le
    //  fond du titre (voir heroFondHtml), le titre de la ligne vient se
    //  poser en grand, et la ligne entière s'ouvre aux dimensions de
    //  l'écran, dans la couleur du spectacle. À la fermeture, tout revient
    //  se ranger dans la ligne.
    //
    //  PAR UNE VIEW TRANSITION : trois noms — la boîte (u-boite), la photo
    //  (u-photo), le titre (u-titre) —, posés sur la ligne juste avant le
    //  passage, repris par le panneau juste après. Le navigateur capture
    //  l'avant et l'après, et fait voyager chacun de l'un à l'autre sur la
    //  carte graphique. Le clip-path d'avant repeignait tout le panneau à
    //  chaque image, sur un contenu injecté à l'instant.
    //
    //  LA PHOTO EST DÉCODÉE AVANT LE PASSAGE — un tiers de seconde au plus :
    //  sans elle, la vignette grandirait vers un cadre vide. Et le titre est
    //  posé d'emblée (playWriting, titrePose) : c'est lui qui voyage, il
    //  ne peut pas s'écrire lettre à lettre en même temps. Le synopsis,
    //  lui, s'écrit ensuite comme avant.
    //
    //  AILLEURS — navigateur sans View Transitions, mouvement réduit, ligne
    //  hors de l'écran (une adresse d'univers ouverte directement), retour
    //  par l'historique —, le panneau se déplie comme avant depuis la ligne.
    const PASSAGE = typeof document.startViewTransition === 'function' && !REDUCED;
    let ligneOuverte = null;   // la ligne d'où l'on est parti : on y revient
    let passageEnCours = false;
    // Le passage d'ouverture qui joue : ce qui doit attendre sa fin (les
    // mesures, voir animerLeMontage) s'accroche à sa promesse.
    let passageCourant = null;

    // ── LA PAGE SOUS LE PANNEAU CESSE D'ÊTRE RENDUE ──────────────────
    //  Une fois le panneau à l'écran, la page qu'il couvre (#site, le CV et
    //  ses deux mille éléments) passe en content-visibility: hidden (voir
    //  html.u-page-cachee dans univers.css). Sans cela, tout ce que le
    //  panneau faisait recalculer — sa construction, son défilement remis à
    //  zéro, le focus sur la croix — recalculait aussi le CV, entièrement
    //  couvert : 1 200 à 1 970 éléments à chaque fois. Et pendant le
    //  passage, le navigateur le recalculait à CHAQUE image. La page garde
    //  sa taille (contain-intrinsic-size: auto) : rien ne bouge dessous.
    //
    //  DANS LE PASSAGE, dès la construction du panneau : la page est déjà
    //  capturée, et le nouvel état de la racine est invisible à l'aller —
    //  personne ne voit la page disparaître. SANS PASSAGE (mouvement
    //  réduit, navigateur sans View Transitions, historique), le panneau se
    //  déplie depuis la ligne sur la page encore visible autour : elle n'est
    //  cachée qu'une fois le dépliement fini, ou le fondu du panneau quand
    //  rien ne se déplie — d'emblée en mouvement réduit, où rien ne bouge.
    //
    //  Toute fermeture la rend EN PREMIER (voir fermer) : la position à
    //  rendre, la ligne où revenir et le focus s'y lisent.
    function cacherLaPage() {
        if (isOpen) document.documentElement.classList.add('u-page-cachee');
    }

    function montrerLaPage() {
        document.documentElement.classList.remove('u-page-cachee');
    }

    // On retient où l'on en était dans la page AVANT de la verrouiller.
    // `u-locked` pose overflow:hidden sur <html> : la page cesse d'être
    // défilable, et le navigateur ramène aussitôt son défilement à zéro.
    // Le retrait de la classe ne le rend pas — d'où un « précédent » qui
    // renvoyait tout en haut du CV, alors qu'on avait ouvert un spectacle
    // depuis le bas de la liste. C'est à nous de le rendre (voir close()).
    function verrouillerLaPage(cacher) {
        defilementAvant = window.scrollY || document.documentElement.scrollTop || 0;
        document.documentElement.classList.add('u-locked');
        if (cacher) document.documentElement.classList.add('u-page-cachee');
    }

    // L'écoute de la fin du dépliement (voir montrer), retirée à sa fin
    // comme à la fermeture.
    let depliement = null;

    function lacherLeDepliement() {
        if (!depliement) return;
        overlay.removeEventListener('transitionend', depliement);
        depliement = null;
    }

    function nommer(el, nom) {
        if (el) el.style.viewTransitionName = nom;
    }

    function aLEcran(el) {
        const r = el.getBoundingClientRect();
        return r.width > 0 && r.bottom > 0 && r.top < window.innerHeight;
    }

    // LA COUVERTURE SE DÉCODE DÈS QU'ON VISE LA LIGNE. Au clic, il fallait
    // encore la télécharger et la décoder avant que le passage parte : 30 à
    // 85 ms sur ordinateur, jusqu'au plafond de 350 ms à ×4. L'appui et le
    // survol précèdent le clic : ils la lancent, et le clic trouve le
    // décodage en route, ou fini (voir bindPrechauffage). Une promesse par
    // univers, gardée avec son image — une image que rien ne retient peut
    // être ramassée avant d'avoir fini (voir photosLettre) — : une
    // réouverture ne refait rien.
    //
    // CE QUE LE PASSAGE MONTRERA D'ABORD, PAS TOUJOURS LA COUVERTURE. Un
    // univers qui s'ouvre sur son travelling — aujourd'hui, tous ceux qui
    // ont des photos — n'en montre que la première, au point de fuite : la couverture n'y devient
    // le fond du titre qu'au bout de la scène (voir nomsDuPanneau), et le
    // panneau la demande lui-même, en priorité basse (heroFondHtml). La
    // décoder d'avance, c'était la faire passer devant la seule image du
    // premier écran — 323 Ko pour Audiences, en 4G lente — et attendre
    // jusqu'à 350 ms, avant le passage, une image qu'il ne montrait pas.
    // C'est donc cette première photo qu'on prépare, aux tailles mêmes où
    // le panneau la demandera (imagesDuPlan) : il la trouve prête. En
    // mouvement réduit, pas de travelling : la couverture, qui ouvre alors
    // la page (voir awaitFirstPhoto).
    const couvertures = new Map();

    function imageDAbord(uni) {
        const plans = REDUCED ? [] : photosOuverture(uni);
        if (plans.length >= 2) return imagesDuPlan(uni, plans[0]);
        const c = couverture(uni);
        if (!c) return null;
        const base = c.src.replace(/-240\.webp$/, '');
        return { src: `${base}-1280.webp`, srcset: `${base}-640.webp 640w, ${base}-1280.webp 1280w`, sizes: '100vw' };
    }

    function prechaufferCouverture(uni) {
        let prete = couvertures.get(uni.slug);
        if (!prete) {
            const im = imageDAbord(uni);
            const img = im ? new Image() : null;
            if (img) {
                img.sizes = im.sizes;
                img.srcset = im.srcset;
                img.src = im.src;
            }
            prete = { img, decodee: img && img.decode ? img.decode().catch(() => { }) : Promise.resolve() };
            couvertures.set(uni.slug, prete);
        }
        return prete.decodee;
    }

    function decoderCouverture(uni) {
        return Promise.race([prechaufferCouverture(uni), new Promise(ok => setTimeout(ok, 350))]);
    }

    // LE TITRE AU FOND DU TRAVELLING (voir ouvertureHtml) : au premier
    // écran il n'est pas encore là. La vignette et le titre de la ligne n'y
    // voyagent donc pas — ils fileraient vers un point invisible au fond
    // de la scène ; seule la ligne s'ouvre en page, et le titre s'écrit
    // lettre à lettre au fond, pendant qu'il avance.
    const titreAuFond = () => !!overlay.querySelector('.u-of-titre');

    function nomsDuPanneau(nom) {
        const aussiLeTitre = nom && !titreAuFond();
        nommer(overlay, nom ? 'u-boite' : '');
        nommer(overlay.querySelector('.u-hero-fond'), aussiLeTitre ? 'u-photo' : '');
        nommer(overlay.querySelector('.u-title'), aussiLeTitre ? 'u-titre' : '');
    }

    function nomsDeLaLigne(li, nom) {
        nommer(li, nom ? 'u-boite' : '');
        nommer(li.querySelector('.cv-vignette img'), nom ? 'u-photo' : '');
        nommer(li.querySelector('.cv-title'), nom ? 'u-titre' : '');
    }

    function open(li, fromHistory) {
        const uni = universeFor(li);
        if (!uni) return false;
        if (!feuilleUniversPrete()) {
            attendreFeuilleUnivers(() => open(li, fromHistory));
            return true;
        }
        if (passageEnCours) return true;
        if (PASSAGE && !fromHistory && !isOpen && aLEcran(li)) {
            passageEnCours = true;
            decoderCouverture(uni).then(() => {
                const racine = document.documentElement;
                nomsDeLaLigne(li, true);
                racine.classList.add('vt-univers');
                const passage = document.startViewTransition(() => {
                    nomsDeLaLigne(li, false);
                    montrer(li, uni, false, true);
                    nomsDuPanneau(true);
                });
                passageCourant = passage;
                passage.finished.catch(() => { }).finally(() => {
                    passageEnCours = false;
                    passageCourant = null;
                    nomsDuPanneau(false);
                    racine.classList.remove('vt-univers');
                });
            });
            return true;
        }
        return montrer(li, uni, fromHistory, false);
    }

    function montrer(li, uni, fromHistory, parPassage) {
        // Dans le passage, la page est verrouillée et cachée AVANT que le
        // panneau soit construit : chaque recalcul qui suit ne porte plus
        // que sur lui (voir cacherLaPage). À ×4, le rappel du passage tombe
        // de 600-650 ms à 220-240 ms (130-165 ms, le montage posé après :
        // voir monterLeMontage).
        if (parPassage) verrouillerLaPage(true);
        ligneOuverte = li;
        const token = ++openToken;
        lastFocus = document.activeElement;
        render(li, uni, parPassage);
        allumerLesPlans(overlay);
        wireVideoPosters();
        applyPalette(uni.palette);
        overlay.dataset.slug = uni.slug;
        scroller = overlay;
        // Le panneau s'appelle comme le spectacle : c'est ce qu'un lecteur
        // d'écran annonce en y entrant (« Bérénice, dialogue »), au lieu du
        // générique « Univers du spectacle ».
        overlay.removeAttribute('aria-label');
        overlay.setAttribute('aria-labelledby', 'u-titre');

        // La ligne n'est mesurée que pour s'y déplier : dans le passage, c'est
        // le navigateur qui l'a déjà capturée.
        const r = parPassage ? null : li.getBoundingClientRect();
        const vw = window.innerWidth, vh = window.innerHeight;
        overlay.hidden = false;
        // Pas de retard de chargement dans un passage : la photo du fond est
        // déjà là, et c'est elle qu'on regarde.
        // APRÈS avoir rendu le panneau visible : tant qu'il est `hidden`, il
        // n'a pas de boîte de défilement et l'affectation est ignorée. Sans
        // cela, ouvrir un second spectacle après avoir lu le premier jusqu'aux
        // dates faisait arriver directement en bas de page.
        overlay.scrollTop = 0;
        if (!parPassage) overlay.classList.add('is-loading');
        const deplie = !REDUCED && !parPassage;
        if (deplie) {
            overlay.style.willChange = 'clip-path';
            overlay.style.clipPath = `inset(${r.top}px ${vw - r.right}px ${vh - r.bottom}px ${r.left}px round 10px)`;
            // Reflow imposé : sans lui, le navigateur fusionne l'état de
            // départ et l'état d'arrivée et rien ne s'anime.
            void overlay.offsetHeight;
        }
        overlay.classList.add('is-open');
        overlay.style.clipPath = 'inset(0px 0px 0px 0px round 0px)';
        // Le cadre final ne sert à rien une fois ouvert, et il gardait au
        // panneau un détourage et un contexte d'empilement pour toute sa vie.
        // Le dépliement fini, le panneau couvre tout : la page peut cesser
        // d'être rendue (voir cacherLaPage).
        // Écouté seulement quand on déplie : dans le passage, le clip-path
        // ne s'anime pas, sa fin ne venait jamais, et chaque ouverture
        // laissait un écouteur de plus sur le panneau.
        if (deplie) {
            const finDuDepliement = () => {
                lacherLeDepliement();
                if (token !== openToken) return;
                overlay.style.clipPath = '';
                overlay.style.willChange = '';
                cacherLaPage();
                // Les mesures de la lumière et du titre détouré, APRÈS le
                // dépliement : faites pendant, elles recalculaient le
                // panneau et peignaient le titre dans une image au milieu de
                // l'animation — des images perdues au téléphone (relevé par
                // l'expertise d'octobre 2026). Rien de ce qu'elles posent ne
                // se voit avant qu'on défile.
                mesurerLesLignes();
            };
            depliement = (e) => {
                if (e.target === overlay && e.propertyName === 'clip-path') finDuDepliement();
            };
            overlay.addEventListener('transitionend', depliement);
            // Un dépliement qui ne part pas n'a pas de fin à écouter : c'est
            // le cas d'un univers rouvert par « suivant », où le navigateur
            // n'anime pas le clip-path. On le constate à l'image suivante, et
            // l'on attend seulement la fin du fondu du panneau : la page se
            // voit à travers tant qu'il n'est pas opaque.
            requestAnimationFrame(() => {
                if (!depliement || token !== openToken || !overlay.getAnimations) return;
                const enCours = overlay.getAnimations();
                if (enCours.some(a => a.transitionProperty === 'clip-path')) return;
                Promise.all(enCours.map(a => a.finished)).then(finDuDepliement, () => { });
            });
        }

        awaitFirstPhoto().then(() => {
            // Panneau refermé, ou déjà rouvert sur un autre spectacle,
            // pendant le chargement : ce résultat ne vaut plus rien.
            if (token !== openToken || !isOpen) return;
            overlay.classList.remove('is-loading');
            overlay.style.willChange = '';
            onScroll();
        });

        // Sans passage, la page est verrouillée APRÈS avoir mesuré la ligne
        // (le verrou ramène le défilement à zéro, voir verrouillerLaPage) ;
        // en mouvement réduit, rien ne se déplie : elle est cachée d'emblée.
        if (!parPassage) verrouillerLaPage(REDUCED);
        // Une entrée d'historique de plus : « précédent » referme l'univers
        // et rend le CV, au lieu de quitter le site (voir index.html).
        // Cette entrée porte désormais UNE ADRESSE : #/univers/berenice. Un
        // univers cesse d'être un cul-de-sac qu'il fallait avoir sous les yeux
        // pour en parler — il s'envoie, se met en bio, se colle dans une
        // candidature. Quand l'ouverture VIENT de l'historique, l'entrée
        // existe déjà : on l'adopte au lieu d'en créer une seconde, sans quoi
        // la refermer retomberait sur elle-même.
        if (fromHistory) window.adoptOverlayState?.('univers');
        else window.pushOverlayState?.('univers', ROUTE + uni.slug);
        isOpen = true;
        // Quel univers ouvre-t-on, et lequel n'ouvre-t-on jamais ? La durée est
        // relevée à la fermeture : ouvrir puis refermer en deux secondes n'est
        // pas lire (voir close()).
        ouvertDepuis = Date.now();
        window.track?.('univers_ouvert', { spectacle: uni.slug, par: fromHistory ? 'historique' : 'cv' });
        overlay.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', reecrireALaLumiere);
        onScroll();
        animerLeMontage(overlay);
        // Dans le passage, le montage et les mesures l'attendent (voir
        // monterLeMontage) ; sans lui, tout est déjà là.
        if (parPassage) (passageCourant ? passageCourant.finished : Promise.resolve()).catch(() => { }).finally(monterLeMontage);
        else if (!deplie) mesurerLesLignes();   // déplié : à la fin du dépliement (voir finDuDepliement)
        lastScrollTop = 0;
        playWriting({ titrePose: parPassage && !titreAuFond() });
        // LA PAGE DERRIÈRE DEVIENT INERTE. Le panneau couvre l'écran, mais le
        // CV restait atteignable au clavier : après la dernière photo, la
        // touche Tab repartait dans l'en-tête caché dessous, et un lecteur
        // d'écran pouvait y lire à travers le panneau.
        libererPage = isolerCouche(overlay);
        overlay.querySelector('.u-close')?.focus({ preventScroll: true });
        // L'onglet porte le nom de ce qu'on regarde — dans l'historique, dans
        // la liste des onglets, et pour qui navigue à l'oreille.
        titreAvant = document.title;
        document.title = `${uni.title || li.dataset.cvShow || ''} · Adrien Vada`;
        return true;
    }

    //  LE RETOUR DANS LA LIGNE. Le panneau se referme sur la ligne d'où l'on
    //  était parti, la photo et le titre compris — s'ils sont encore à
    //  l'écran : descendu dans le montage, on ne voit plus le titre, et
    //  seule la boîte revient. Mêmes exceptions qu'à l'aller.
    function close(opts) {
        if (!isOpen) return;
        const li = ligneOuverte;
        const avecPassage = PASSAGE && !(opts && opts.sansPassage) && !passageEnCours && li && li.isConnected;
        // `instantane` : sans le fondu de sortie non plus (le geste de retour
        // du téléphone a déjà montré la page d'avant, voir index.html).
        if (!avecPassage) { fermer(!!(opts && opts.instantane)); return; }
        passageEnCours = true;
        const racine = document.documentElement;
        const heroVu = overlay.scrollTop < window.innerHeight * 0.5 && !titreAuFond();
        nommer(overlay, 'u-boite');
        if (heroVu) {
            nommer(overlay.querySelector('.u-hero-fond'), 'u-photo');
            nommer(overlay.querySelector('.u-title'), 'u-titre');
        }
        racine.classList.add('vt-univers-retour');
        const passage = document.startViewTransition(() => {
            nomsDuPanneau(false);
            fermer(true);
            if (!aLEcran(li)) return;
            nommer(li, 'u-boite');
            if (heroVu) {
                nommer(li.querySelector('.cv-vignette img'), 'u-photo');
                nommer(li.querySelector('.cv-title'), 'u-titre');
            }
        });
        passage.finished.catch(() => { }).finally(() => {
            passageEnCours = false;
            nomsDeLaLigne(li, false);
            racine.classList.remove('vt-univers-retour');
        });
    }

    function fermer(direct) {
        // La page d'abord, et quoi qu'il arrive : une page restée cachée
        // serait un écran vide (voir cacherLaPage).
        montrerLaPage();
        if (!isOpen) return;
        lacherLeDepliement();
        // L'agrandissement est empilé PAR-DESSUS l'univers : le dépiler
        // d'abord, sinon l'historique garderait une entrée orpheline.
        closeZoom();
        stopWriting();
        // Combien de temps y est-on resté ? C'est cette durée, pas le nombre
        // d'ouvertures, qui dit si un univers tient ou si on le referme aussitôt.
        if (ouvertDepuis) {
            window.track?.('univers_ferme', {
                spectacle: overlay?.dataset.slug || '',
                secondes: Math.round((Date.now() - ouvertDepuis) / 1000)
            });
            ouvertDepuis = 0;
        }
        isOpen = false;
        openToken++;
        montageAPoser = '';
        finirLeMontage = null;
        overlay.classList.remove('is-open', 'is-loading');
        overlay.style.willChange = '';
        overlay.removeEventListener('scroll', onScroll);
        window.removeEventListener('resize', reecrireALaLumiere);
        window.Regie?.oublier(overlay);
        lacherLesGuets();
        document.documentElement.classList.remove('u-locked');
        restoreThemeColor();
        window.dropOverlayState?.('univers');

        // ── REPOSER LA PAGE LÀ OÙ ON L'AVAIT LAISSÉE ──
        //  Ce n'est pas la restauration de défilement du navigateur qu'il faut
        //  contrer, contrairement à ce qu'on croirait : c'est L'ADRESSE. Le
        //  retour ramène le fragment à `#page_cv`, et le navigateur défile donc
        //  vers cet élément — en DOUCEUR, puisque <html> porte `scroll-smooth`.
        //  On voyait la page glisser vers le haut bien après notre remise en
        //  place, qui n'y pouvait rien.
        //
        //  Chercher LE bon instant pour repositionner est une course perdue :
        //  le retour d'historique et l'application du fragment n'arrivent pas
        //  au même moment selon le chemin emprunté (croix, Échap, bouton du
        //  navigateur). On insiste donc, image par image, pendant le court
        //  moment où ça peut encore bouger — et on lâche prise dès que la
        //  personne touche à la page, pour ne jamais lutter contre son geste.
        if (defilementAvant) {
            const y = defilementAvant;
            defilementAvant = 0;
            const html = document.documentElement;
            const glissementInitial = html.style.scrollBehavior;
            html.style.scrollBehavior = 'auto';   // sinon on ne fait que redonner une cible au glissement

            const jusqua = Date.now() + 320;
            let rendu = false;
            const rendreLaMain = () => {
                if (rendu) return;
                rendu = true;
                html.style.scrollBehavior = glissementInitial;
                GESTES.forEach(g => window.removeEventListener(g, rendreLaMain));
            };
            const GESTES = ['wheel', 'touchstart', 'keydown', 'pointerdown'];
            GESTES.forEach(g => window.addEventListener(g, rendreLaMain, { passive: true, once: true }));

            const insister = () => {
                if (rendu) return;
                if (Math.abs(window.scrollY - y) > 1) window.scrollTo({ top: y, behavior: 'instant' });
                if (Date.now() < jusqua) requestAnimationFrame(insister);
                else rendreLaMain();
            };
            insister();
        }
        // Le vidage différé appartient à CETTE fermeture : un univers rouvert
        // dans les 420 ms (sans View Transitions, ou Échap en plein passage)
        // se faisait vider et cacher sous les pieds de la réouverture — plus
        // rien à l'écran, la page inerte et verrouillée derrière. Même garde
        // que closeModal (index.html) : la réouverture a changé le jeton.
        const jeton = openToken;
        const done = () => {
            if (isOpen || jeton !== openToken) return;
            overlay.hidden = true;
            overlay.innerHTML = '';
        };
        // Dans le passage, le panneau doit avoir disparu de la capture
        // d'arrivée : c'est la ligne qui l'y remplace.
        if (REDUCED || direct) done(); else setTimeout(done, 420);
        // La page redevient vivante AVANT de lui rendre le focus : un élément
        // inerte ne peut pas le recevoir.
        if (libererPage) { libererPage(); libererPage = null; }
        if (titreAvant) { document.title = titreAvant; titreAvant = ''; }
        lastFocus?.focus?.({ preventScroll: true });
    }

    // ════════════════════════════════════════════════════════════════════
    //  L'ADRESSE D'UN UNIVERS
    //  Chaque spectacle a désormais la sienne : #/univers/berenice.
    //
    //  POURQUOI UN FRAGMENT ET PAS UN CHEMIN. Le site est une page unique
    //  servie telle quelle par GitHub Pages : /univers/berenice réclamerait
    //  un fichier à cet endroit et rendrait un 404 à froid. Le fragment, lui,
    //  ne quitte jamais index.html — l'adresse tient sans serveur.
    //
    //  POURQUOI ÇA NE HEURTE PAS LES ONGLETS, qui utilisent aussi le fragment
    //  (#page_cv). Leur gestionnaire ne réagit qu'aux valeurs correspondant à
    //  un identifiant réel de la page ; « /univers/… » n'en est jamais un, et
    //  passe donc à travers sans changer d'onglet.
    // ════════════════════════════════════════════════════════════════════
    const ROUTE = '#/univers/';

    function slugFromHash() {
        const h = location.hash || '';
        if (!h.startsWith(ROUTE)) return '';
        // Une adresse tronquée — un « % » orphelin en fin de lien partagé —
        // faisait lever une erreur ici, et la page restait avec son texte
        // invisible : l'écriture ne démarrait jamais. On l'ignore, tout
        // simplement : un slug illisible est un slug inconnu.
        try { return decodeURIComponent(h.slice(ROUTE.length)); } catch (e) { return ''; }
    }

    // Retrouve la ligne de CV d'un slug. La comparaison se fait sur le dataset
    // et non par sélecteur : les clés portent apostrophes, accents et points
    // d'interrogation (« À la barre, peine perdue ? »), qu'il faudrait sinon
    // échapper — et une seule erreur d'échappement rendrait le spectacle
    // introuvable, silencieusement.
    //
    // LA COMPARAISON PASSE PAR normaliserTitre, COMME PARTOUT AILLEURS. Elle
    // était la seule du fichier à comparer au caractère près, et cela a fini
    // par se voir : le jour où les titres du CV sont passés à l'apostrophe
    // courbe, les quatre spectacles dont le titre en porte une — L’imaginaire
    // forcé, Cléophène, L’Homme moderne, La peau des anges — ont cessé de
    // s'ouvrir par leur adresse. Le clic depuis le CV, lui, continuait de
    // fonctionner : seule l'entrée en profondeur était morte, c'est-à-dire
    // précisément le lien qu'on envoie à un directeur de casting.
    function liForSlug(slug) {
        if (!slug) return null;
        const cle = Object.keys(SHOW_UNIVERSES).find(k => SHOW_UNIVERSES[k].slug === slug);
        if (!cle) return null;
        const vise = normaliserTitre(cle);
        return Array.prototype.find.call(
            document.querySelectorAll('.cv-item'),
            li => normaliserTitre(li.dataset.cvShow) === vise
        ) || null;
    }

    function initRouting() {
        // Entrée directe : l'adresse a été collée, ouverte depuis une bio,
        // un message, une candidature.
        const slugInitial = slugFromHash();
        if (slugInitial) {
            // On repose d'abord l'entrée courante sur l'onglet CV. Sans elle,
            // refermer l'univers ferait un « précédent » qui sortirait du
            // site : il n'y aurait rien derrière.
            history.replaceState(null, '', '#page_cv');
            // Un frame d'attente : `open` mesure la ligne du CV pour en faire
            // partir le panneau, et cette mesure ne vaut rien tant que la page
            // n'est pas mise en page.
            requestAnimationFrame(() => {
                const li = liForSlug(slugInitial);
                if (li) open(li);
                else history.replaceState(null, '', '#page_cv'); // slug inconnu : on reste au CV
            });
        }

        // « Suivant » du navigateur vers une adresse d'univers : l'entrée
        // existe déjà dans l'historique, on ouvre sans en créer une seconde.
        // Le retour, lui, est déjà traité par le popstate d'index.html qui
        // referme la couche — d'où le garde-fou `isOpen`, qui évite de
        // rouvrir ce qu'on vient de fermer.
        window.addEventListener('hashchange', () => {
            const slug = slugFromHash();
            if (!slug || isOpen) return;
            const li = liForSlug(slug);
            if (li) open(li, true);
        });
    }

    // ── Ajouter une date au calendrier, depuis une page spectacle ──────
    //  Même geste que le bandeau « Prochainement » et la page Dates, mais
    //  ici la donnée voyage dans l'attribut `data-cal` de chaque bouton
    //  (posé par datesHtml, dans univers-montage.js — qui ne touche pas au
    //  DOM et ne peut donc pas ouvrir cette fenêtre lui-même). Une seule
    //  petite fenêtre, injectée une fois dans #show-universe : elle sert
    //  aussi bien le panneau ouvert depuis le CV que les pages statiques,
    //  qui partagent toutes deux ce même conteneur.
    const AGENDA_MODAL_HTML = `
        <div id="u-cal-modal" class="u-cal-modal" hidden>
            <div class="u-cal-modal-backdrop" data-u-cal-close></div>
            <div class="u-cal-modal-card" role="dialog" aria-modal="true" aria-labelledby="u-cal-modal-title">
                <!-- Au téléphone, une feuille qu'on tire vers le bas (voir
                     feuilleAuDoigt) : la poignée et le titre sont la prise. -->
                <div class="u-cal-poignee" data-u-cal-prise aria-hidden="true"></div>
                <button type="button" class="u-cal-modal-close" data-u-cal-close aria-label="Fermer">
                    <svg class="ico" aria-hidden="true"><use href="#i-solid-xmark"></use></svg>
                </button>
                <h3 id="u-cal-modal-title" data-u-cal-prise>Ajouter à l'agenda</h3>
                <p class="u-cal-modal-subtitle"></p>
                <!-- Les séances d'une série (voir openAgendaModal) : on
                     choisit laquelle emporter, la première publique d'abord. -->
                <div class="u-cal-modal-seances" role="group" aria-label="Séance à ajouter" hidden></div>
                <div class="u-cal-modal-options">
                    <button type="button" data-cal-type="google">Google Agenda</button>
                    <button type="button" data-cal-type="outlook">Outlook</button>
                    <button type="button" data-cal-type="ics">Fichier .ics</button>
                    <button type="button" data-cal-type="share" hidden>Partager</button>
                </div>
            </div>
        </div>`;

    // La fenêtre vit dans #show-universe. Sur l'accueil le panneau est
    // redessiné à chaque ouverture (render), qui l'efface : elle est donc
    // reposée à chaque fois, et une seule — jamais deux.
    function poserFenetreAgenda() {
        if (overlay && !overlay.querySelector('#u-cal-modal')) {
            overlay.insertAdjacentHTML('beforeend', AGENDA_MODAL_HTML);
        }
    }

    // Même contrat que l'agrandissement : on y entre au clavier, on n'en
    // sort pas par Tab, et le focus revient au bouton qui l'a ouverte.
    let agendaDepuis = null, agendaLibere = null;

    //  UNE SÉRIE SUR UNE LIGNE, UNE SÉANCE DANS L'AGENDA. Le pied d'un
    //  univers range une série sur une ligne, avec un seul bouton
    //  d'agenda (voir datesHtml) : la fenêtre demande alors laquelle
    //  emporter — une puce par séance, la première publique choisie
    //  d'emblée, comme dans l'onglet Dates de l'accueil.
    function sousTitreAgenda(modal, data) {
        const sub = modal.querySelector('.u-cal-modal-subtitle');
        if (!sub) return;
        const cleanSubtitle = data.subtitle ? ` (${data.subtitle})` : '';
        // La date telle qu'on la lit (« Vendredi 29 janvier 2027 »), et
        // non « 2027-01-29 » : l'ISO ne sert qu'à fabriquer l'agenda.
        sub.textContent = `${data.dateLabel || data.icsDate || ''}${cleanSubtitle} • ${data.location || ''}`;
    }

    function openAgendaModal(data, depuis) {
        calModalData = data;
        const modal = overlay.querySelector('#u-cal-modal');
        if (!modal) return;
        agendaDepuis = depuis || null;
        sousTitreAgenda(modal, data);
        const choix = modal.querySelector('.u-cal-modal-seances');
        if (choix) {
            const seances = Array.isArray(data.seances) ? data.seances : [];
            choix.hidden = seances.length < 2;
            choix.innerHTML = seances.length < 2 ? '' : seances.map((s, i) => {
                const heure = Array.isArray(s.times) && s.times.length ? s.times.join(' & ') : (s.time || '');
                const choisie = s.icsDate === data.icsDate && (s.time || '') === (data.time || '');
                return `<button type="button" data-u-cal-seance="${i}" aria-pressed="${choisie}">`
                    + `${escape(s.dateLabel || s.icsDate)}${heure ? ' · ' + escape(heure) : ''}${s.scolaire ? ' · <i>scolaire</i>' : ''}</button>`;
            }).join('');
            choix._seances = seances;
        }
        const shareBtn = modal.querySelector('[data-cal-type="share"]');
        if (shareBtn) {
            let canShareFile = false;
            try {
                const testFile = new File([''], 'test.ics', { type: 'text/calendar' });
                canShareFile = !!(navigator.canShare && navigator.canShare({ files: [testFile] }));
            } catch (e) { canShareFile = false; }
            shareBtn.hidden = !canShareFile;
        }
        modal.hidden = false;
        requestAnimationFrame(() => modal.classList.add('is-open'));
        agendaLibere = isolerCouche(modal);
        modal.querySelector('[data-cal-type]')?.focus({ preventScroll: true });
    }

    function closeAgendaModal() {
        const modal = overlay?.querySelector('#u-cal-modal');
        if (!modal || modal.hidden) return;
        // Refermée en plein glissement (Échap, retour du navigateur) : la
        // feuille part de là où le doigt l'a laissée.
        if (feuilleTiree) {
            feuilleTiree.carte.style.transition = feuilleTiree.carte.style.transform = '';
            if (feuilleTiree.voile) feuilleTiree.voile.style.transition = feuilleTiree.voile.style.opacity = '';
            feuilleTiree = null;
        }
        modal.classList.remove('is-open');
        calModalData = null;
        if (agendaLibere) { agendaLibere(); agendaLibere = null; }
        if (agendaDepuis && agendaDepuis.isConnected) agendaDepuis.focus({ preventScroll: true });
        agendaDepuis = null;
        // Cachée à la fin de son départ (--dur-base : 320 ms — la feuille
        // du téléphone descend jusque-là), et seulement si personne ne l'a
        // rouverte entre-temps : rouverte aussitôt, elle disparaissait sous
        // les yeux.
        setTimeout(() => { if (!calModalData) modal.hidden = true; }, 320);
    }

    // ── LA FEUILLE AU DOIGT ──
    //  Au téléphone (sous 768 px, comme l'agenda de l'accueil), la fenêtre
    //  est une feuille posée en bas de l'écran (voir univers.css). Elle se
    //  renvoie comme celle de l'accueil (calFeuilleAuDoigt, index.html) :
    //  tirée par sa poignée ou son titre, elle suit le doigt ; lâchée
    //  au-delà du tiers de sa hauteur (140 px au plus) ou lancée vers le
    //  bas (plus de 0,45 px/ms sur les 100 dernières ms), elle se referme
    //  par closeAgendaModal ; sinon, elle remonte. Délégué à #show-universe :
    //  la fenêtre est réécrite à chaque ouverture d'un univers.
    let feuilleTiree = null;
    function feuilleAuDoigt() {
        if (!window.PointerEvent || !window.matchMedia) return;
        const feuille = window.matchMedia('(max-width: 767px)');
        const lacher = (e) => {
            const t = feuilleTiree;
            if (!t || e.pointerId !== t.id) return;
            t.pas.push([e.timeStamp, e.clientY]);
            const [t0, y0] = t.pas.find(([s]) => e.timeStamp - s <= 100);
            const vitesse = e.timeStamp > t0 ? (e.clientY - y0) / (e.timeStamp - t0) : 0;
            const renvoyee = e.type === 'pointerup' && (t.dy > Math.min(140, t.h / 3) || (vitesse > 0.45 && t.dy > 12));
            feuilleTiree = null;
            t.carte.style.transition = t.carte.style.transform = '';
            if (t.voile) t.voile.style.transition = t.voile.style.opacity = '';
            if (renvoyee) closeAgendaModal();
        };
        overlay.addEventListener('pointerdown', (e) => {
            if (feuilleTiree || !feuille.matches || !calModalData) return;
            if (e.pointerType === 'mouse' && e.button !== 0) return;
            if (!e.target.closest('#u-cal-modal [data-u-cal-prise]') || e.target.closest('button')) return;
            const carte = e.target.closest('.u-cal-modal-card');
            if (!carte) return;
            feuilleTiree = {
                id: e.pointerId, y0: e.clientY, dy: 0, carte,
                voile: overlay.querySelector('#u-cal-modal .u-cal-modal-backdrop'),
                h: carte.getBoundingClientRect().height || 1, pas: [[e.timeStamp, e.clientY]]
            };
            try { carte.setPointerCapture(e.pointerId); } catch (err) { }
            carte.style.transition = 'none';
            if (feuilleTiree.voile) feuilleTiree.voile.style.transition = 'none';
        });
        overlay.addEventListener('pointermove', (e) => {
            const t = feuilleTiree;
            if (!t || e.pointerId !== t.id) return;
            t.dy = Math.max(0, e.clientY - t.y0);
            t.pas.push([e.timeStamp, e.clientY]);
            while (t.pas.length > 2 && e.timeStamp - t.pas[0][0] > 100) t.pas.shift();
            t.carte.style.transform = `translateY(${t.dy}px)`;
            if (t.voile) t.voile.style.opacity = String(1 - 0.75 * Math.min(1, t.dy / t.h));
        });
        overlay.addEventListener('pointerup', lacher);
        overlay.addEventListener('pointercancel', lacher);
    }

    // ── ENVOYER UNE DATE ──
    //  Le geste de « Partager » : la date part chez quelqu'un. Le texte et
    //  l'adresse viennent de partageDe (univers-montage.js). Par la feuille
    //  de partage du téléphone quand il en a une (Web Share) ; sinon —
    //  Firefox, un ordinateur sous Linux — le message est copié, et le
    //  bouton le dit deux secondes (une coche, « copiée » pour les lecteurs
    //  d'écran). Refermer la feuille sans rien envoyer n'est pas un échec :
    //  rien ne se passe. Publié (window.partagerUneDate) : l'onglet Dates de
    //  l'accueil s'en sert aussi. La copie et l'annonce de l'accueil
    //  (window.copierTexte, window.annoncerCopie) sont reprises quand elles
    //  sont là ; sur une page spectacle, ce sont celles d'ici.
    function annoncerEnvoi(texte) {
        if (typeof window.annoncerCopie === 'function') { window.annoncerCopie(texte); return; }
        let zone = document.getElementById('u-annonce-envoi');
        if (!zone) {
            zone = document.createElement('p');
            zone.id = 'u-annonce-envoi';
            zone.className = 'u-sr';
            zone.setAttribute('aria-live', 'polite');
            document.body.appendChild(zone);
        }
        zone.textContent = '';
        requestAnimationFrame(() => { zone.textContent = texte; });
    }
    function copierEnvoi(texte) {
        if (typeof window.copierTexte === 'function') return window.copierTexte(texte);
        const parSelection = () => {
            const avant = document.activeElement;
            const champ = document.createElement('textarea');
            champ.value = texte;
            champ.setAttribute('readonly', '');
            champ.style.cssText = 'position:fixed;top:0;left:0;opacity:0;pointer-events:none';
            document.body.appendChild(champ);
            champ.select();
            let ok = false;
            try { ok = document.execCommand('copy'); } catch (e) { }
            champ.remove();
            if (avant && avant !== document.body && avant.isConnected) avant.focus({ preventScroll: true });
            return ok;
        };
        if (navigator.clipboard && window.isSecureContext) {
            return navigator.clipboard.writeText(texte).then(() => true, parSelection);
        }
        return Promise.resolve(parSelection());
    }
    const envoiMinuteries = new WeakMap();
    //  → une promesse : 'partage', 'copie', ou false (annulé, impossible).
    function partagerUneDate(partage, bouton) {
        if (!partage) return Promise.resolve(false);
        if (typeof track === 'function') track('date_partage', { detail: partage.spectacle || partage.titre || '' });
        const parCopie = () => copierEnvoi(partage.message).then((ok) => {
            if (!ok) { annoncerEnvoi(`Copie impossible. ${partage.message}`); return false; }
            annoncerEnvoi(`Date copiée : ${partage.message.split('\n')[0]}. À coller dans un message.`);
            const use = bouton && bouton.querySelector('use');
            if (use) {
                use.setAttribute('href', '#i-solid-check');
                bouton.classList.add('est-copie');
                clearTimeout(envoiMinuteries.get(bouton));
                envoiMinuteries.set(bouton, setTimeout(() => {
                    use.setAttribute('href', '#i-solid-share-nodes');
                    bouton.classList.remove('est-copie');
                }, 2000));
            }
            return 'copie';
        });
        if (typeof navigator.share !== 'function') return parCopie();
        // Le texte seul, liens compris (voir partageDe) : l'univers y vient
        // avant la billetterie, et c'est lui qui fait l'aperçu.
        return navigator.share({ title: partage.titre, text: partage.message }).then(
            () => 'partage',
            (e) => (e && e.name === 'AbortError' ? false : parCopie()));
    }
    window.partagerUneDate = partagerUneDate;

    //  Le dossier du spectacle sous /spectacles/ : celui de l'univers ouvert
    //  depuis le CV, ou celui de la page statique, lu dans son adresse —
    //  son <body> ne porte que le titre (data-u-show), qui n'en est pas un.
    function dossierDuSpectacle() {
        if (overlay?.dataset.slug) return overlay.dataset.slug;
        const m = location.pathname.match(/\/spectacles\/([a-z0-9-]+)\//);
        return m ? m[1] : '';
    }

    // La même fabrique que calOptionClick(), dans index.html : agendaDe
    // (univers-montage.js) écrit le fichier et les adresses — l'heure de
    // Paris, un identifiant tiré de la séance, la norme iCalendar.
    function agendaAction(type, data) {
        if (!data) return;
        if (typeof track === 'function') track('date_agenda', { spectacle: data.title || '', par: type });
        const slug = dossierDuSpectacle();
        const agenda = agendaDe(Object.assign({}, data, {
            page: slug ? `https://adrienvada.fr/spectacles/${slug}/` : ''
        }));
        if (!agenda) return;

        if (type === 'google' || type === 'outlook') {
            window.open(type === 'google' ? agenda.google() : agenda.outlook(), '_blank', 'noopener');
            closeAgendaModal();
            return;
        }

        // Fichier .ics standard ('ics' ou 'share')
        const icsContent = agenda.ics();
        const filename = agenda.fichier;

        if (type === 'share' && navigator.canShare) {
            try {
                const file = new File([icsContent], filename, { type: 'text/calendar' });
                if (navigator.canShare({ files: [file] })) {
                    navigator.share({ files: [file], title: 'Ajouter à l’agenda' }).catch(() => { });
                    closeAgendaModal();
                    return;
                }
            } catch (e) { }
        }

        const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url; a.download = filename;
        document.body.appendChild(a); a.click();
        setTimeout(() => { document.body.removeChild(a); URL.revokeObjectURL(url); }, 100);
        closeAgendaModal();
    }

    function init() {
        overlay = document.getElementById('show-universe');
        if (!overlay) return;
        // Le moteur a démarré : la page spectacle peut garder ses mots en
        // attente (voir .u-anime dans univers.css et le garde de l'en-tête).
        window.__universPret = true;
        // Et les photos du travelling, jusqu'à ce qu'elles soient là (voir
        // allumerLesPlans).
        document.documentElement.classList.add('u-allume-plans');

        // Une seule fenêtre pour tout le panneau : le CV comme les pages
        // /spectacles/ passent par ce même #show-universe (voir demarrerStatique).
        poserFenetreAgenda();
        feuilleAuDoigt();

        // AU CLAVIER, LE TITRE VIENT À SOI. Au bout du travelling (voir
        // ouvertureHtml), le bouton « Accéder aux dates » n'est pas encore
        // là quand la touche Tab l'atteint : il paraît après le titre, à la
        // toute fin de la scène. On avance alors jusqu'au bout : le
        // travelling se déroule, le titre se pose, le reste paraît, et le
        // focus se voit.
        overlay.addEventListener('focusin', (e) => {
            const scene = e.target.closest?.('.u-ouverture');
            if (!scene || !e.target.closest('.u-of-titre')) return;
            const fin = scene.offsetTop + scene.offsetHeight - overlay.clientHeight;
            if (overlay.scrollTop < fin - 1) overlay.scrollTo({ top: fin, behavior: 'auto' });
        });

        overlay.addEventListener('click', (e) => {
            // Les chapitres : la pastille ouvre la liste, une entrée y mène.
            // Un clic ailleurs referme la liste ouverte.
            const versChapitre = e.target.closest('[data-u-chapitre]');
            if (versChapitre) {
                ouvrirChapitres(overlay, false);
                overlay.querySelector('.u-chapitres-bouton')?.focus({ preventScroll: true });
                allerAuChapitre(overlay, versChapitre.dataset.uChapitre);
                return;
            }
            if (e.target.closest('.u-chapitres-bouton')) {
                const ouverte = overlay.querySelector('.u-chapitres-bouton').getAttribute('aria-expanded') === 'true';
                ouvrirChapitres(overlay, !ouverte);
                return;
            }
            if (overlay.querySelector('.u-chapitres.est-ouverte')) ouvrirChapitres(overlay, false);
            // La fenêtre « ajouter à l'agenda » d'abord : elle vit dans ce même
            // conteneur, ses propres clics ne doivent pas retomber plus bas.
            const calBtn = e.target.closest('.u-date-cal');
            if (calBtn) {
                let data = null;
                try { data = JSON.parse(calBtn.dataset.cal || '{}'); } catch (err) { }
                if (data) openAgendaModal(data, calBtn);
                return;
            }
            // Envoyer la date : les données sont celles du bouton d'agenda
            // voisin (voir agendaHtml, univers-montage.js) — toutes les
            // séances d'une série.
            const envoi = e.target.closest('.u-date-partage');
            if (envoi) {
                let data = null;
                try { data = JSON.parse(envoi.closest('.u-dl')?.querySelector('.u-date-cal')?.dataset.cal || 'null'); } catch (err) { }
                if (!data) return;
                partagerUneDate(UniversMontage.partageDe(Array.isArray(data.seances) ? data.seances : [data], { page: dossierDuSpectacle() }), envoi);
                return;
            }
            const seance = e.target.closest('[data-u-cal-seance]');
            if (seance) {
                const groupe = seance.parentElement;
                const s = groupe && groupe._seances && groupe._seances[+seance.dataset.uCalSeance];
                if (s) {
                    calModalData = Object.assign({}, s, { seances: groupe._seances });
                    groupe.querySelectorAll('[data-u-cal-seance]').forEach(b => b.setAttribute('aria-pressed', String(b === seance)));
                    sousTitreAgenda(overlay.querySelector('#u-cal-modal'), calModalData);
                }
                return;
            }
            const calOption = e.target.closest('[data-cal-type]');
            if (calOption) { agendaAction(calOption.dataset.calType, calModalData); return; }
            if (e.target.closest('[data-u-cal-close]')) { closeAgendaModal(); return; }

            // L'agrandissement d'abord : sa croix porte aussi la classe
            // .u-close, elle ne doit pas refermer tout l'univers.
            if (e.target.closest('.u-zoom-close')) { closeZoom(); return; }
            if (e.target.closest('.u-zoom-prev')) { showZoom(zoomIndex - 1); return; }
            if (e.target.closest('.u-zoom-next')) { showZoom(zoomIndex + 1); return; }
            // Clic sur le fond noir de l'agrandissement (pas sur l'image)
            if (zoomIsOpen() && e.target.closest('.u-zoom') && !e.target.closest('figure')) {
                closeZoom(); return;
            }

            const zoomBtn = e.target.closest('[data-u-zoom]');
            if (zoomBtn) { openZoom(zoomBtn); return; }

            // La vidéo n'existe qu'à partir d'ici : le lecteur remplace
            // l'affiche, et démarre — on vient de cliquer sur « lire ».
            const play = e.target.closest('[data-u-video]');
            if (play) {
                const ref = play.dataset.uVideo;
                if (!VIDEO_REF.test(ref)) return;
                const id = ref.slice(ref.indexOf(':') + 1);
                const frame = document.createElement('iframe');
                // Les deux hébergeurs, chacun sous sa forme la plus sobre :
                // nocookie pour YouTube, dnt (do not track) pour Vimeo.
                frame.src = ref.startsWith('yt:')
                    ? `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1`
                    : `https://player.vimeo.com/video/${id}?autoplay=1&dnt=1&title=0&byline=0&portrait=0`;
                frame.title = play.getAttribute('aria-label') || 'Vidéo';
                frame.allow = 'accelerometer; autoplay; encrypted-media; picture-in-picture; fullscreen';
                frame.allowFullscreen = true;
                frame.loading = 'lazy';
                play.replaceWith(frame);
                return;
            }

            const closeEl = e.target.closest('.u-close');
            // Sur une page statique, .u-close est un vrai lien vers le
            // répertoire (voir panelHtml) : le laisser naviguer, pas
            // appeler close(), qui n'a rien à refermer ici et déclencherait
            // en plus un suivi « univers_ferme » qui n'a pas eu lieu.
            if (closeEl && closeEl.tagName !== 'A') { close(); return; }

            // « Accéder aux dates » : on saute au pied du panneau. Les
            // photos restent au-dessus, on ne les a pas perdues.
            if (e.target.closest('[data-u-jump]')) {
                // Le montage encore en route, ou pas encore parti (dans le
                // passage) : posé d'un coup, sinon il pousserait le pied
                // pendant qu'on y va.
                poserToutLeMontage();
                const foot = overlay.querySelector('.u-foot');
                if (!foot) return;
                // Rien à préparer : ce qui se trouve en chemin s'anime au
                // défilement, et se trouve dans son état final à l'arrivée.
                // Une date envoyée (accueillirLaDateVisee) : on va à sa ligne.
                const visee = foot.querySelector('.u-dl--visee');
                (visee || foot).scrollIntoView({ behavior: REDUCED ? 'auto' : 'smooth', block: visee ? 'center' : 'start' });
                // LE FOCUS SUIT LE SAUT. La page défilait jusqu'aux dates, mais
                // le focus restait sur le bouton, là-haut : la touche Tab
                // suivante renvoyait à la première photo, et il fallait
                // traverser tout le montage pour atteindre une date.
                const titre = foot.querySelector('.u-foot-title');
                if (titre) {
                    titre.setAttribute('tabindex', '-1');
                    titre.focus({ preventScroll: true });
                }
                return;
            }

            const toDates = e.target.closest('[data-u-dates]');
            if (toDates) {
                const key = toDates.dataset.uDates;
                // Sans passage : le changement d'onglet qui suit a le sien.
                close({ sansPassage: true });
                if (typeof goToDatesForShow === 'function') setTimeout(() => goToDatesForShow(key), 60);
            }
        });

        document.addEventListener('keydown', (e) => {
            if (!isOpen) return;
            if (calModalData && e.key === 'Escape') { e.stopPropagation(); closeAgendaModal(); return; }
            if (e.key === 'Escape' && overlay.querySelector('.u-chapitres.est-ouverte')) {
                e.stopPropagation();
                ouvrirChapitres(overlay, false);
                overlay.querySelector('.u-chapitres-bouton')?.focus({ preventScroll: true });
                return;
            }
            if (zoomIsOpen()) {
                if (e.key === 'Escape') { e.stopPropagation(); closeZoom(); }
                else if (e.key === 'ArrowLeft') showZoom(zoomIndex - 1);
                else if (e.key === 'ArrowRight') showZoom(zoomIndex + 1);
                return;
            }
            if (e.key === 'Escape') { e.stopPropagation(); close(); }
        }, true);

        // Le CV appelle openShowUniverse() avant de replier son tiroir.
        window.openShowUniverse = open;
        window.closeShowUniverse = close;
        window.closeUniverseZoom = closeZoom;
        window.hasShowUniverse = (li) => !!universeFor(li);

        // LE FOND, LU AVANT TOUTE ÉCRITURE (voir calerLesCretes) : ici, le
        // style est encore propre, la lecture ne coûte rien.
        markCvRows(lireLeFond());
        bindLongPress();
        bindAmbianceSurvol();
        bindMurmures();
        bindPrechauffage();
        bindPreconnexion();
        // Après markCvRows : la vignette et la place du murmure sont dans
        // la ligne, et la mesure doit porter sur la ligne finie. Les mots
        // du murmure, eux, n'y changent rien (voir ecrireLeMurmure).
        suivreLesHauteurs();
        // Après markCvRows : le routage ouvre un univers, et une ligne doit
        // déjà porter sa marque pour que le panneau en reprenne la couleur.
        initRouting();

        // Une page /spectacles/ : le panneau y est déjà rempli, il n'y a rien
        // à ouvrir. On rebranche seulement ce qui lui donne vie.
        if (document.body.classList.contains('u-page-spectacle')) demarrerStatique();
    }

    // ── LA PAGE SPECTACLE S'ANIME COMME LE PANNEAU ──────────────────
    //  Pas un second moteur d'animation — le même, dans le même
    //  environnement. La page pose son #show-universe exactement comme
    //  l'accueil : une boîte qui occupe l'écran et défile pour son compte.
    //  Du coup `scroller = overlay` reste vrai, et l'écriture, la parallaxe,
    //  les révélations au défilement, l'agrandissement des photos et le saut
    //  vers les dates fonctionnent sans qu'une ligne leur soit adaptée.
    //
    //  Ce qui n'a pas lieu d'être ici : l'ouverture en clip-path (il n'y a pas
    //  de ligne de CV d'où partir), la croix de fermeture (rien à refermer) et
    //  l'entrée d'historique (la page EST l'adresse).
    //
    //  SI LE JAVASCRIPT NE CHARGE PAS, la page ne serait qu'un écran vide :
    //  les mots attendent à `opacity: 0`. C'est pourquoi elle embarque
    //  univers-statique.css dans un <noscript>, qui remet tout à l'état
    //  lisible. Voir build/generer-pages-spectacles.js.
    // ── LA MESURE, SUR LES PAGES SPECTACLE AUSSI ─────────────────────
    //  track() est défini par l'accueil (index.html) : c'est l'unique
    //  point de sortie du site vers l'outil de mesure, et c'est lui qui,
    //  par délégation, compte tout élément marqué `data-track`. Les pages
    //  /spectacles/ chargent univers.js mais pas ce script-là : leurs
    //  clics « Réserver » ne comptaient nulle part — alors que ces pages
    //  existent POUR être trouvées, et qu'un clic « Réserver » est le
    //  seul chiffre qui dise si elles servent à quelque chose. Même
    //  fonction et même verrou (l'interrupteur « ?sansmesure », lu dans
    //  le stockage où l'accueil le pose), même délégation.
    function brancherMesure() {
        if (typeof window.track !== 'function') {
            window.track = function (nom, details) {
                try {
                    if (localStorage.getItem('av.sansMesure')) return;
                    if (window.umami && typeof window.umami.track === 'function') {
                        window.umami.track(nom, details || undefined);
                    } else if (window.avMesureEnAttente && window.avMesureEnAttente.length < 20) {
                        // Umami arrive en `async`, et seulement une fois la
                        // page montrée (voir le chargeur du <head>) : le geste
                        // attend, le chargeur le rejouera. Même file, même
                        // borne que sur l'accueil.
                        window.avMesureEnAttente.push([nom, details || undefined]);
                    }
                } catch (e) { /* la mesure ne casse jamais la page */ }
            };
        }
        document.addEventListener('click', (e) => {
            const cible = e.target.closest?.('[data-track]');
            if (!cible) return;
            const detail = cible.getAttribute('data-track-detail');
            window.track(cible.getAttribute('data-track'), detail ? { detail } : undefined);
        }, true);
    }

    function demarrerStatique() {
        brancherMesure();
        scroller = overlay;
        isOpen = true;
        overlay.classList.add('is-open');
        overlay.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', reecrireALaLumiere);
        allumerLesPlans(overlay);
        wireVideoPosters();
        animerLeMontage(overlay);
        mesurerLesLignes();
        lastScrollTop = 0;
        // AVANT l'écriture : le pied se refait en silence, la page n'a pas
        // encore bougé. Si rien n'a changé depuis la génération, l'opération
        // réécrit à l'identique et personne ne voit rien.
        rafraichirDatesSpectacle();
        // UNE PAGE PRÉ-RENDUE N'EST PAS ENCORE REGARDÉE. L'accueil fait
        // préparer ces pages au survol de leurs liens (règles de
        // spéculation), parfois des secondes avant le clic — au téléphone,
        // Chrome les prépare même sans toucher, d'après ce qui est à
        // l'écran. requestAnimationFrame ne tourne pas pendant ce temps,
        // mais le minuteur de garde de l'écriture, si : au-delà de quelques
        // secondes il écrivait tout, et la page s'ouvrait sur un titre déjà
        // écrit (vérifié : 10 lettres sur 10 après 15 s de pré-rendu).
        // L'écriture, et sa garde avec elle, attendent qu'on la montre.
        if (document.prerendering) {
            document.addEventListener('prerenderingchange', () => playWriting(), { once: true });
        } else {
            playWriting();
        }
        onScroll();
    }

    // ── LE PIED D'UNE PAGE SPECTACLE SE REMET À L'HEURE ─────────────
    //  La page /spectacles/ a son pied écrit en dur, à la génération. C'est
    //  un repli honnête — il part avec le fichier, se lit sans JavaScript,
    //  s'indexe — mais il est daté du jour où le script est passé. Deux
    //  choses le périment :
    //
    //    · une date SAISIE depuis /admin/ — elle va dans Supabase, que
    //      l'accueil lit en direct et que cette page ignorait ; il fallait
    //      relancer les deux scripts de build et committer pour qu'elle
    //      paraisse ici. C'est ainsi que L'Imaginaire forcé a pu annoncer
    //      « les dates seront annoncées ici » pendant que l'accueil en
    //      affichait six ;
    //    · une date PASSÉE — « à venir » se calcule par rapport au jour
    //      de la génération, pas au jour de la visite.
    //
    //  On refait donc ici ce que les dates commandent, et RIEN D'AUTRE :
    //  le bouton du hero, le titre du pied, la liste, le renvoi vers
    //  l'agenda. Les quatre fragments viennent d'univers-montage.js, les
    //  mêmes qui ont servi à écrire la page — ils ne sont pas réécrits ici.
    //  Le montage de photos, lui, n'est pas touché : l'écriture du titre
    //  et le défilé continuent comme si de rien n'était.
    //
    //  Appelée deux fois : au démarrage (dates.js, la copie de repli) puis,
    //  si Supabase répond, par dates-live.js.
    function rafraichirDatesSpectacle() {
        const corps = document.body;
        if (!corps || !corps.classList.contains('u-page-spectacle')) return;
        // `overlay` n'est renseigné qu'à partir d'init(). Supabase peut
        // répondre avant : on retrouve alors le conteneur soi-même plutôt
        // que d'abandonner la mise à jour en silence.
        const racine = overlay || document.getElementById('show-universe');
        if (!racine) return;
        // Le titre exact du spectacle, écrit par le générateur (voir
        // build/generer-pages-spectacles.js). Sans lui on ne saurait pas de
        // quel spectacle cette page parle — et on ne devine pas.
        const cle = corps.dataset.uShow || '';
        const uni = universeParTitre(cle);
        if (!uni) return;

        const etat = {
            isFilm: uni.kind === 'film',
            dates: datesBlock(cle, uni),
            // Sans date à venir, un spectacle peut être arrêté OU pas encore
            // créé. Sur l'accueil, le badge du CV tranche ; ici, l'attribut.
            enCreation: corps.dataset.uCreation === '1',
            statique: true,
            key: cle
        };

        const actions = racine.querySelector('.u-hero-actions');
        if (actions) actions.innerHTML = heroActionsHtml(etat, uni);

        const pied = racine.querySelector('.u-foot');
        if (!pied) return;

        const titre = pied.querySelector('.u-foot-title');
        if (titre) titre.textContent = footTitleText(etat);

        // La liste (ou la phrase qui en tient lieu) vit juste sous le titre.
        // On retire celle qui s'y trouve avant de poser la nouvelle, plutôt
        // que d'en empiler deux.
        pied.querySelectorAll(':scope > .u-dates, :scope > .u-empty').forEach(n => n.remove());
        const bloc = footDatesHtml(etat);
        if (bloc && titre) titre.insertAdjacentHTML('afterend', bloc);

        // « Voir toutes les dates » n'a pas lieu d'être pour un spectacle en
        // création sans date : il renverrait vers un agenda qui ne le
        // mentionne pas.
        const barre = pied.querySelector('.u-actions');
        if (barre) {
            barre.querySelectorAll(':scope > .u-btn-ghost').forEach(n => n.remove());
            const ghost = footGhostHtml(etat);
            if (ghost) barre.insertAdjacentHTML('beforeend', ghost);
        }
        accueillirLaDateVisee(racine);
    }

    // ── LA DATE QU'ON VOUS A ENVOYÉE ──
    //  Une date partagée mène à la page de son spectacle, la date dans
    //  l'adresse (/spectacles/berenice/?date=2027-01-30 ; voir partageDe,
    //  univers-montage.js) : l'aperçu du message est la carte du spectacle,
    //  et la page accueille la date sans rien ajouter à l'écran. Le bouton
    //  d'en-tête, « Accéder aux dates », la dit (« Sam. 30 janv. ·
    //  Saint-Lô ») et y mène ; sa ligne, au pied, est mise en avant
    //  (.u-dl--visee), avec sa réservation et son agenda. Une date passée ou
    //  retirée ne change rien : la page reste celle de tout le monde.
    //  Refait après chaque réécriture du pied (les dates en direct).
    const JOURS_BREFS = ['Dim.', 'Lun.', 'Mar.', 'Mer.', 'Jeu.', 'Ven.', 'Sam.'];
    const MOIS_BREFS = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'];
    function accueillirLaDateVisee(racine) {
        let visee = '';
        try { visee = new URLSearchParams(location.search).get('date') || ''; } catch (e) { }
        if (!/^\d{4}-\d{2}-\d{2}$/.test(visee) || !racine) return;
        const ligne = [...racine.querySelectorAll('.u-foot .u-dl')].find((li) => {
            let d = null;
            try { d = JSON.parse(li.querySelector('.u-date-cal')?.dataset.cal || 'null'); } catch (e) { }
            return d && (Array.isArray(d.seances) ? d.seances : [d]).some((s) => s.icsDate === visee);
        });
        if (!ligne) return;
        ligne.classList.add('u-dl--visee');
        const bouton = racine.querySelector('.u-hero-actions [data-u-jump]');
        if (!bouton) return;
        const [a, m, j] = visee.split('-').map(Number);
        const jour = new Date(Date.UTC(a, m - 1, j, 12));
        const ville = ligne.querySelector('.u-dl-ville')?.textContent.trim() || '';
        const libelle = `${JOURS_BREFS[jour.getUTCDay()]} ${j === 1 ? '1er' : j} ${MOIS_BREFS[m - 1]}${ville ? ` · ${ville}` : ''}`;
        bouton.innerHTML = `${escape(libelle)} <svg class="ico" aria-hidden="true"><use href="#i-solid-arrow-down"></use></svg>`;
        bouton.setAttribute('aria-label', `Aller à la date : ${libelle}`);
        bouton.dataset.uVisee = '';
    }

    // dates-live.js appelle ce nom quand Supabase a répondu. Il est posé au
    // niveau du module, et non dans init() : la réponse peut arriver avant
    // le DOMContentLoaded, et un nom encore absent ferait passer la mise à
    // jour à la trappe, en silence. La fonction ne fait rien d'elle-même
    // hors d'une page /spectacles/.
    window.rafraichirDatesSpectacle = rafraichirDatesSpectacle;

    // ── Ce que le CV promet ──────────────────────────────────────────
    //  Deux signaux, posés ici plutôt que dans le balisage : c'est ce
    //  fichier qui sait quelles lignes ont un univers, et la marque suit
    //  donc automatiquement les univers qu'on ajoute ou qu'on retire.
    //
    //  1. L'ICÔNE. Le chevron annonçait « ceci se déplie » — un tiroir.
    //     Or la ligne ouvre une page plein écran. Les lignes dotées d'un
    //     univers portent donc une flèche oblique : on va quelque part.
    //     Les autres gardent leur chevron, qui redevient exact.
    //
    //  2. LA COULEUR. Un filet à gauche, dans la couleur du spectacle.
    //     Presque muet au repos, franc au survol. Le CV devient un
    //     sommaire : huit lignes, et derrière chacune un monde qui a
    //     déjà sa couleur avant qu'on y entre.
    // ── L'ÉCLAT DE LA GUIRLANDE, ÉGALISÉ ─────────────────────────────
    //  La guirlande allumait toutes les lignes à la même OPACITÉ (.16). Elle
    //  ne les allumait donc pas au même ÉCLAT : sur fond sombre, le rouge
    //  profond d'À la barre rendait quatre fois moins que le vert-jaune d'As
    //  You Like It. La vague était régulière — vérifié image par image — mais
    //  l'œil sautait les lignes ternes et la lisait en dents de scie.
    //
    //  Ce qu'on égalise, c'est donc l'écart de LUMINANCE au fond, pas
    //  l'opacité. Et le calcul est simple parce que la luminance perçue est
    //  une somme pondérée des composantes : poser une couleur à l'opacité α
    //  sur un fond déplace la luminance de exactement
    //
    //      Δ = α × | L(accent) − L(fond) |
    //
    //  Pour obtenir un Δ constant, il suffit donc de α = CIBLE / écart. Une
    //  division, une fois par ligne. Rien par image.
    //
    //  LES DEUX THÈMES SONT SERVIS PAR LA MÊME FORMULE, et c'est tout
    //  l'intérêt de partir du fond réel : en thème clair le rapport
    //  s'INVERSE — le vert-jaune, éclatant sur noir, disparaît sur blanc,
    //  tandis que le bleu nuit de La peau des anges devient le plus franc.
    //  Une table de valeurs écrite à la main aurait été juste dans un thème
    //  et fausse dans l'autre.
    const ECLAT_CIBLE = 19;      // écart de luminance visé, sur 255
    const CRETE_MIN = 0.09, CRETE_MAX = 0.42;

    function luminance(r, g, b) { return 0.2126 * r + 0.7152 * g + 0.0722 * b; }

    // Accepte « #rrggbb » et « r, g, b » — les accents viennent des palettes
    // d'univers (hexadécimal) comme des variables du thème (triplets).
    function versRgb(c) {
        const t = String(c).trim();
        let m = t.match(/^#?([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i);
        if (m) return [parseInt(m[1], 16), parseInt(m[2], 16), parseInt(m[3], 16)];
        m = t.match(/(\d+)[,\s]+(\d+)[,\s]+(\d+)/);
        if (m) return [+m[1], +m[2], +m[3]];
        return null;
    }

    //  LE FOND EST LU UNE FOIS, AVANT QU'ON ÉCRIVE DANS LES LIGNES. Lu
    //  juste après — markCvRows venait d'y poser couleur, vignette et
    //  murmure —, il forçait le navigateur à recalculer sur-le-champ tout
    //  ce qui venait d'être écrit (724 éléments, 100 ms au démarrage à ×4),
    //  puis les --cv-crete posées dans la foulée faisaient tout recalculer
    //  une seconde fois à la mesure des hauteurs. init() le lit donc
    //  d'abord, et le passe ; seul le changement de thème le fait relire.
    //  C'est toujours le fond RÉEL, pas une table : voir ci-dessus.
    function lireLeFond() {
        return versRgb(getComputedStyle(document.documentElement)
            .getPropertyValue('--c-bg')) || [10, 9, 7];
    }

    function calerLesCretes(fond = lireLeFond()) {
        const lFond = luminance(fond[0], fond[1], fond[2]);
        document.querySelectorAll('.cv-has-universe').forEach(li => {
            const rgb = versRgb(li.style.getPropertyValue('--cv-accent'));
            if (!rgb) return;
            const ecart = Math.abs(luminance(rgb[0], rgb[1], rgb[2]) - lFond);
            // Un accent confondu avec le fond ne se rattrape pas à coups
            // d'opacité : on plafonne plutôt que de virer à l'aplat.
            const crete = ecart < 1 ? CRETE_MAX
                : Math.min(CRETE_MAX, Math.max(CRETE_MIN, ECLAT_CIBLE / ecart));
            li.style.setProperty('--cv-crete', crete.toFixed(3));
        });
    }

    // Le thème peut changer à tout moment, par le bouton comme au chargement.
    // On observe l'attribut plutôt que de se brancher sur applyTheme() : la
    // guirlande n'a pas à savoir QUI a changé le thème, seulement qu'il a
    // changé.
    function suivreLeTheme() {
        new MutationObserver(() => calerLesCretes()).observe(document.documentElement,
            { attributes: true, attributeFilter: ['data-theme'] });
    }

    function markCvRows(fond) {
        document.querySelectorAll('.cv-item').forEach(li => {
            const uni = universeFor(li);
            if (!uni) return;
            li.classList.add('cv-has-universe');
            // CETTE LIGNE OUVRE UNE FENÊTRE, ELLE NE SE DÉPLIE PAS. Le balisage
            // lui donne l'état d'un tiroir (aria-expanded, aria-controls) : un
            // lecteur d'écran annonçait « replié » pour quelque chose qui ne se
            // déplie jamais. On dit ce qui arrive vraiment.
            const bouton = li.querySelector('.cv-row-toggle');
            if (bouton) {
                bouton.removeAttribute('aria-expanded');
                bouton.removeAttribute('aria-controls');
                bouton.setAttribute('aria-haspopup', 'dialog');
            }
            // `cvAccent` prime sur l'accent de l'univers quand les deux ne
            // peuvent pas être la même couleur — voir Audiences et
            // Fulguré.e.s. Sinon l'accent suffit.
            li.style.setProperty('--cv-accent', uni.cvAccent || uni.palette.accent);
            // LA FRISE (voir « La frise » dans index.html) : la ligne et sa
            // liste s'allument au défilement. Là où le navigateur ne le lit
            // pas lui-même, regie.js leur écrit leur place à l'écran — elles
            // portent donc son repère, rg-ligne.
            li.classList.add('rg-ligne');
            li.parentElement?.classList.add('cv-frise', 'rg-ligne');

            const icon = li.querySelector('.cv-chevron');
            if (icon) {
                // Le chevron « je me déplie » devient une flèche « j'ouvre
                // autre chose ». Avec le sprite, c'est le dessin visé qui
                // change, plus la classe qui le nommait.
                window.setIcon?.(icon, 'solid-arrow-right');
            }

            addVignette(li, uni);
            addGenre(li, uni);
            addWhisper(li, uni);
            addTrailerPill(li, uni);
            // LES RELAIS DE LA RÉGIE (voir « La frise » dans index.html et
            // regie.js) : en repli, --ph et --pt n'héritent plus, et ce qui
            // les lit dans la ligne les reçoit en main propre — le bouton,
            // voilé tant que le fil ne l'a pas atteint, et la vignette dont
            // le halo s'allume avec le point.
            li.querySelectorAll('.cv-row-toggle, .cv-vignette.a-etat')
                .forEach(el => el.classList.add('rg-relais'));
        });
        calerLesCretes(fond);
        suivreLeTheme();
        window.Regie?.observer(document.getElementById('page_cv'));
    }

    // ── LA VIGNETTE, ET L'ANNÉE DESSUS ───────────────────────────────
    //  Chaque ligne de spectacle ou de film s'ouvre sur la couverture de
    //  son univers — la photo que l'onglet Dates montre en tête de chaque
    //  spectacle — ou, tant qu'il n'a pas de photos, sur ses initiales dans
    //  sa couleur. L'année s'imprime au bas de la photo ; l'état du
    //  spectacle (« création », « tournée ») en bandeau, en haut, comme sur
    //  la feuille des Dates.
    //
    //  POURQUOI L'ANNÉE QUITTE LE TITRE. Collée au titre, elle en suivait
    //  les retours à la ligne, et le contenu se centrait dans une hauteur
    //  commune à toute la liste : l'année tombait plus haut ou plus bas
    //  d'une ligne à l'autre. La vignette a la même taille partout — l'année
    //  y tombe au même endroit, toujours.
    //
    //  RIEN N'EST RECOPIÉ DANS LE BALISAGE. L'année et l'état sont LUS dans
    //  la ligne (.cv-year, .cv-badge), qui les garde : les lecteurs d'écran
    //  les y trouvent — la vignette leur est cachée, elle ne ferait que les
    //  répéter —, l'impression aussi, et sans JavaScript le CV reste tel
    //  qu'il était. Le CSS ne fait disparaître les originaux qu'à l'écran,
    //  et seulement sur les lignes qui portent la vignette (.a-vignette).
    function addVignette(li, uni) {
        const row = li.querySelector('.cv-row-toggle > div');
        if (!row || li.querySelector('.cv-vignette')) return;
        const lire = (sel) => (li.querySelector(sel)?.textContent || '').replace(/\s+/g, ' ').trim();
        const annee = lire('.cv-year');
        // « En tournée » → « tournée » : le bandeau n'a que 48 px de large,
        // et c'est le mot qui compte. Le CSS le met en capitales.
        const etat = lire('.cv-badge').replace(/^en\s+/i, '');
        const c = couverture(uni);

        const el = document.createElement('span');
        el.className = 'cv-vignette' + (etat ? ' a-etat' : '') + (c ? '' : ' sans-photo');
        el.setAttribute('aria-hidden', 'true');
        el.innerHTML = '<span class="cv-vignette-cadre">'
            + (c
                ? `<img src="${escape(c.vignette)}" data-repli="${escape(c.repli)}" alt="" width="48" height="64" loading="lazy" decoding="async"${c.pos ? ` style="object-position:${escape(c.pos)}"` : ''}>`
                : `<span class="cv-vignette-initiales">${escape(initiales(uni.title || li.dataset.cvShow || ''))}</span>`)
            + (etat ? `<span class="cv-vignette-etat">${escape(etat)}</span>` : '')
            + (annee ? `<span class="cv-vignette-annee">${escape(annee)}</span>` : '')
            + '</span>';
        // L'encre du bandeau et des initiales, calculée sur la couleur même
        // de la ligne (voir encreSur).
        li.style.setProperty('--cv-sur-accent', encreSur(uni.cvAccent || uni.palette.accent));
        row.insertBefore(el, row.firstChild);
        li.classList.add('a-vignette');
    }

    //  Les initiales d'un spectacle sans photo : les deux premiers mots
    //  qui comptent, articles écartés — « L'Imaginaire forcé » donne IF.
    //  La même règle que la vignette de l'onglet Dates (dlInitiales).
    function initiales(titre) {
        return String(titre).replace(/^(l['’]|la |le |les |à la |au |aux )/i, '')
            .split(/[\s,]+/).filter(m => m.length > 2).slice(0, 2)
            .map(m => m.charAt(0).toUpperCase()).join('');
    }

    //  L'ENCRE SUR LA COULEUR DU SPECTACLE : du blanc ou un quasi-noir,
    //  celui des deux qui tranche le mieux (rapport de contraste WCAG).
    //  La palette a son `onAccent`, mais il est calé sur `accent`, pas sur
    //  `cvAccent` quand la ligne en porte un : on calcule donc, la même
    //  chose dans les deux cas. Relevé sur les cinq spectacles qui ont un
    //  bandeau aujourd'hui, le choix est celui des palettes.
    function encreSur(couleur) {
        const rgb = versRgb(couleur);
        if (!rgb) return '#ffffff';
        const lin = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
        const L = 0.2126 * lin(rgb[0]) + 0.7152 * lin(rgb[1]) + 0.0722 * lin(rgb[2]);
        const L_NOIR = 0.0062; // #141210
        return (1.05 / (L + 0.05)) >= ((L + 0.05) / (L_NOIR + 0.05)) ? '#ffffff' : '#141210';
    }

    //  LE GENRE DU FILM, SOUS SON TITRE. Un court métrage n'a ni rôle ni
    //  compagnie : sa ligne ne portait qu'un titre et un réalisateur, et
    //  flottait à côté de la vignette. Le genre vient de l'univers — le
    //  même mot qu'en tête de sa page — et reprend l'incise du titre quand
    //  il y en a une : « (mini-série) » devient « Mini-série · Comédie »,
    //  et l'incise s'efface alors à l'écran pour ne pas se lire deux fois.
    //  À l'impression, rien de tout cela : le papier garde sa ligne unique.
    function addGenre(li, uni) {
        if (uni.kind !== 'film' || !uni.genre || li.querySelector('.cv-genre')) return;
        const sous = li.querySelector('.cv-subtitle');
        if (!sous) return;
        const incise = (li.querySelector('.cv-title > span')?.textContent || '')
            .replace(/\s+/g, ' ').replace(/^\s*\(|\)\s*$/g, '').trim();
        const texte = [incise, uni.genre].filter(Boolean).join(' · ');
        const p = document.createElement('p');
        p.className = 'cv-genre';
        p.textContent = texte.charAt(0).toUpperCase() + texte.slice(1);
        sous.parentNode.insertBefore(p, sous);
        li.classList.add('a-genre');
    }

    //  3. LE MURMURE. Au survol, la ligne laisse entrevoir de quoi parle
    //     le spectacle. Le texte est le synopsis de l'univers — relu ici,
    //     jamais recopié : il n'y a qu'un endroit où le corriger.
    //
    //     L'élément se glisse entre la colonne de texte et celle de droite
    //     (le badge, ou la flèche quand la ligne a sa vignette). Sur
    //     grand écran il occupe le vide de la ligne ; sur petit il passe
    //     à la ligne suivante. Une seule place dans le balisage, deux
    //     mises en page (voir .cv-whisper dans index.html).
    //
    //     LA PLACE AU CHARGEMENT, LES MOTS À LA DEMANDE. Écrits d'avance,
    //     les murmures faisaient 355 mots de plus dans la page — un élément
    //     sur sept, chacun avec son style propre —, calculés et mis en
    //     page au démarrage pour un texte que personne ne voit au repos :
    //     100 ms de la plus longue tâche du chargement, à ×4. La place
    //     est posée ici, vide ; elle suffit à la mise en page (sur grand
    //     écran elle prend le vide de la ligne quel que soit son texte,
    //     sur petit elle est repliée à zéro) — mesuré identique à onze
    //     largeurs, de 360 à 1 440 px. Les mots, eux, sont écrits la
    //     première fois qu'on la désigne (voir ecrireLeMurmure).
    function addWhisper(li, uni) {
        if (!murmureDe(uni).length || li.querySelector('.cv-whisper')) return;

        const row = li.querySelector('.cv-row-toggle > div');
        const badges = row && row.lastElementChild;
        if (!badges) return;

        const el = document.createElement('div');
        el.className = 'cv-whisper';
        // Caché aux lecteurs d'écran : l'élément vit DANS le bouton, et son
        // texte s'ajouterait au nom de la ligne — « Cassandres, Rôle…,
        // Compagnie Crescite, Rome an 79, huit jours après la mort… ».
        // Le synopsis leur est donné en entier dans l'univers, à un clic.
        el.setAttribute('aria-hidden', 'true');
        row.insertBefore(el, badges);
    }

    function murmureDe(uni) {
        return uni && uni.synopsis
            ? toLines(uni.synopsis).map(l => l.trim()).filter(Boolean) : [];
    }

    //  LES MOTS, LA PREMIÈRE FOIS QU'ON DÉSIGNE LA LIGNE : le pointeur qui
    //  s'y pose, le clavier qui l'atteint, le doigt qui y reste (voir
    //  bindMurmures et bindLongPress). Une ligne, une fois : une dizaine de
    //  millisecondes à ×4.
    //
    //  LE FONDU DOIT AVOIR UN DÉPART. Un mot qui entre dans une ligne déjà
    //  survolée — ou déjà atteinte au clavier — y prend d'emblée l'état
    //  visé : un élément neuf n'a pas d'état d'avant, donc pas de
    //  transition, et le murmure paraissait d'un bloc. Chaque mot naît
    //  donc dans l'état de repos de .cv-wd (invisible, teinté du
    //  spectacle), posé en ligne pour l'emporter sur le survol ; une
    //  lecture fait calculer cet état, puis on le retire, et l'écriture
    //  mot à mot part bien de zéro. (@starting-style le dirait en CSS,
    //  mais la publication allégée le casse : voir index.html.) Cet état
    //  de repos est celui que .cv-wd déclare dans index.html.
    const MOT_AU_REPOS = 'opacity:0;color:var(--cv-accent, currentColor)';

    function ecrireLeMurmure(li) {
        const el = li && li.querySelector('.cv-whisper');
        if (!el || el.firstChild) return;
        const lines = murmureDe(universeFor(li));
        if (!lines.length) return;
        // Mot à mot, comme le synopsis s'inscrit dans l'univers : `--i` est
        // le rang du mot, et le CSS en fait un retard. Le compteur court
        // d'une ligne à l'autre, sinon chaque ligne repartirait de zéro et
        // les trois s'écriraient en même temps.
        let i = 0;
        const html = lines.map(line =>
            `<span class="cv-whisper-line">` + line.split(/[^\S\u00A0]+/).filter(Boolean)
                .map(w => `<span class="cv-wd" style="--i:${i++};${MOT_AU_REPOS}">${escape(w)}</span>`)
                .join(' ') + `</span>`
        ).join('');
        // Chaque murmure s'écrit dans le même temps, quelle que soit sa
        // longueur : c'est une phrase, pas un métronome. Les cinquante et
        // un mots d'As You Like It couleraient sinon deux fois plus
        // longtemps que les dix-huit d'À la barre.
        el.style.setProperty('--wd-step',
            Math.min(240, Math.max(56, Math.round(3280 / i))) + 'ms');
        el.innerHTML = `<div class="cv-whisper-clip"><p>${html}</p></div>`;
        const mots = el.querySelectorAll('.cv-wd');
        void getComputedStyle(mots[0]).opacity;
        mots.forEach(m => { m.style.opacity = ''; m.style.color = ''; });
    }

    //  À LA SOURIS ET AU CLAVIER. Le survol attend 150 ms avant d'écrire
    //  (voir .cv-wd) : les mots ont largement le temps d'être là. Le doigt
    //  passe par l'appui maintenu (bindLongPress) : écrire ici à chaque
    //  toucher, ce serait écrire pour chaque défilement commencé sur une
    //  ligne. (Un navigateur sans événements de pointeur a encore la
    //  souris : mouseover, qui ne sait pas distinguer le doigt.)
    function bindMurmures() {
        const ligne = (e) => e.target.closest?.('.cv-item.cv-has-universe');
        document.addEventListener(window.PointerEvent ? 'pointerover' : 'mouseover', (e) => {
            if (e.pointerType !== 'touch') ecrireLeMurmure(ligne(e));
        }, { passive: true });
        document.addEventListener('focusin', (e) => ecrireLeMurmure(ligne(e)));
    }

    // ── La bande-annonce, en pastille sous le badge ────────────────────
    //  Un accès DIRECT à la vidéo, pas un raccourci vers le panneau :
    //  le geste demandé est d'y accéder tout de suite, pas de rouvrir
    //  l'univers pour aller la chercher dans son défilé. On prend la
    //  première vidéo du montage — c'est la bande-annonce sur les fiches
    //  qui en posent une, et il n'y en a jamais deux.
    //
    //  Elle se joue dans la salle noire de la bande démo, sur la page
    //  (ouvrirBandeAnnonce, index.html), le halo pris à la photo du
    //  spectacle. La pastille reste un lien vers la vidéo : clic du milieu,
    //  Ctrl-clic, « ouvrir dans un nouvel onglet » mènent à la plateforme,
    //  et sans salle sur la page, le clic aussi.
    function addTrailerPill(li, uni) {
        const beat = (uni.sequence || []).find(b => b && b.video);
        if (!beat) return;
        const ref = videoRef(uni, beat.video);
        if (!ref) return;
        const [kind, id] = ref.split(':');
        const url = kind === 'yt' ? `https://www.youtube.com/watch?v=${id}` : `https://vimeo.com/${id}`;

        const badges = li.querySelector('.cv-row-toggle > div')?.lastElementChild;
        if (!badges || li.querySelector('.cv-trailer')) return;
        const badge = badges.querySelector('.cv-badge');
        const chevron = badges.querySelector('.cv-chevron');

        // LA PLACE, DANS LE BOUTON ; LE LIEN, HORS DU BOUTON. Un lien ne peut
        // pas vivre dans un <button> : c'est interdit par le HTML, un lecteur
        // d'écran ne l'annonçait pas comme lien (son nom se collait à celui
        // de la ligne), et certains navigateurs n'y posaient jamais le focus.
        // La pastille garde donc sa place dans la colonne du badge — une
        // réserve invisible de la même taille — et le vrai lien, frère du
        // bouton, vient se poser exactement dessus (voir placerPastilles).
        const place = document.createElement('span');
        place.className = 'cv-trailer cv-trailer-place';
        place.setAttribute('aria-hidden', 'true');

        const titre = uni.title || li.dataset.cvShow || '';
        const pill = document.createElement('a');
        pill.href = url;
        pill.target = '_blank';
        pill.rel = 'noopener';
        pill.className = 'cv-trailer cv-trailer-lien';
        pill.setAttribute('aria-label', `Voir la bande-annonce — ${titre}`);
        pill.setAttribute('data-track', 'cv_trailer');
        pill.setAttribute('data-track-detail', titre);
        pill.innerHTML = '<svg class="ico" aria-hidden="true"><use href="#i-solid-play"></use></svg>';
        // La ligne entière écoute les clics (repli des tiroirs, appui
        // maintenu) : celui-ci ne la concerne pas.
        pill.addEventListener('click', (e) => {
            e.stopPropagation();
            if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
            if (window.ouvrirBandeAnnonce && window.ouvrirBandeAnnonce({ ref, titre, image: couverture(uni)?.src })) e.preventDefault();
        });

        // AU TÉLÉPHONE, UNE SECONDE RÉSERVE, SUR LA VIGNETTE. La colonne de
        // droite prenait 44 px au texte sur chaque ligne, pour une pastille
        // que deux lignes sur trois n'ont pas : le CV y coupait ses noms
        // (« Compagnie Crescite — Angelo Jos… »). Sous 768 px, la pastille
        // devient le bouton de lecture rond posé au milieu de la photo — le
        // signe de toute vidéo — et la colonne ne garde que la flèche. Le
        // CSS n'affiche qu'une réserve à la fois ; le lien se pose sur
        // celle qui a une taille (voir mesurerPastille).
        const vignette = li.querySelector('.cv-vignette');
        if (vignette) {
            const surVignette = document.createElement('span');
            surVignette.className = 'cv-trailer cv-trailer-place cv-trailer-place--vignette';
            surVignette.setAttribute('aria-hidden', 'true');
            vignette.appendChild(surVignette);
        }

        badges.classList.remove('items-center');
        if (badge) {
            // LA PASTILLE S'ALIGNE SUR LE BADGE, PAS SUR LA FLÈCHE. Le badge
            // et sa réserve vivent dans leur propre colonne, alignée sur son
            // bord droit à elle ; la flèche reste à côté, HORS de cette
            // colonne — si elle y était, son bord droit à elle deviendrait
            // la référence, et la pastille se retrouverait sous elle plutôt
            // que sous le badge.
            const col = document.createElement('div');
            col.className = 'flex flex-col items-end gap-1.5';
            col.appendChild(badge);
            col.appendChild(place);
            badges.classList.add('items-start');
            badges.insertBefore(col, chevron || null);
        } else {
            // PAS DE BADGE (courts métrages, films) : rien à mettre en
            // colonne avec la pastille — elle s'aligne alors directement
            // sur la flèche, seule référence disponible.
            badges.classList.add('flex-col', 'items-end', 'gap-1.5');
            badges.appendChild(place);
        }
        li.appendChild(pill);
        li.classList.add('a-bande-annonce');
        suivrePastille(li);
    }

    // ── LE LIEN SE POSE SUR SA RÉSERVE ───────────────────────────────
    //  La ligne est positionnée (.cv-has-universe) : le lien s'y cale en
    //  absolu, aux coordonnées de la réserve. On le replace chaque fois que
    //  la ligne change de taille — polices arrivées, égalisation des
    //  hauteurs, pivotement, et surtout retour sur l'onglet CV : caché, il
    //  n'a pas de mise en page, et une mesure faite là rendrait zéro.
    //
    //  Toutes les lignes d'abord mesurées, puis tous les liens posés : poser
    //  un lien entre deux mesures obligeait le navigateur à refaire sa mise
    //  en page avant la suivante — quatre fois au démarrage.
    //  DEUX RÉSERVES, UNE SEULE AFFICHÉE (la colonne sur grand écran, la
    //  vignette au téléphone) : le lien va sur celle qui a une taille, et
    //  en prend la taille — ronde sur la photo, en 16/9 dans la colonne.
    function mesurerPastille(li) {
        const lien = li.querySelector('.cv-trailer-lien');
        if (!lien) return null;
        const r = li.getBoundingClientRect();
        if (!r.width) return null;
        for (const place of li.querySelectorAll('.cv-trailer-place')) {
            const p = place.getBoundingClientRect();
            if (p.width) return [lien, (p.top - r.top) + 'px', (p.left - r.left) + 'px', place.classList.contains('cv-trailer-place--vignette')];
        }
        return null;
    }

    function placerPastilles(lignes) {
        lignes.map(mesurerPastille).forEach(pose => {
            if (!pose) return;
            pose[0].style.top = pose[1];
            pose[0].style.left = pose[2];
            pose[0].classList.toggle('sur-vignette', pose[3]);
        });
    }

    let guetPastilles = null;
    function suivrePastille(li) {
        if (!('ResizeObserver' in window)) { requestAnimationFrame(() => placerPastilles([li])); return; }
        guetPastilles = guetPastilles || new ResizeObserver(entrees =>
            placerPastilles(entrees.map(e => e.target)));
        guetPastilles.observe(li);
    }

    // ── L'appui maintenu ─────────────────────────────────────────────
    //  Le survol n'existe pas au doigt. On lui substitue l'appui tenu :
    //  au bout de 400 ms sans que le doigt ait bougé, la ligne murmure ;
    //  elle se tait dès qu'il se lève.
    //
    //  Trois précautions. Un doigt qui glisse fait défiler la page : au
    //  delà de 10 px on abandonne — et les écouteurs sont passifs, le
    //  défilement n'est jamais retenu. Le relâchement produit ensuite un
    //  clic, qui ouvrirait l'univers : on l'avale, puisque l'appui avait
    //  un autre but. Enfin Android propose son menu contextuel sur appui
    //  long : on le refuse, mais seulement pendant un appui en cours, de
    //  sorte que le clic droit reste normal partout ailleurs.
    const PRESS_DELAY = 400;
    const PRESS_SLOP = 10;
    //  L'APPUI N'EST MARQUÉ QU'AU BOUT DE 110 MS SANS GLISSER. Au
    //  téléphone, presque tout défilement du CV commence sur une ligne :
    //  marqué dès le contact, chaque glissement allumait lavis, grain et
    //  couleur de salle, puis les éteignait dix pixels plus loin — un
    //  éclair coloré, et deux tâches longues (110 à 210 ms à ×4) au départ
    //  de chaque geste. C'est ce que fait le navigateur pour son propre
    //  `:active`. Un tap plus bref ouvre l'univers comme avant.
    const APPUI_MARQUE = 110;

    // ── LES LIGNES D'UNE MÊME CATÉGORIE, À LA MÊME HAUTEUR ───────────
    //  Le CSS pose le rôle sur une ligne et centre le contenu ; il ne sait
    //  pas, lui, quelle est la ligne la plus haute d'une liste. On la
    //  mesure donc, et on donne sa hauteur à toutes ses voisines.
    //
    //  CHAQUE LISTE EST TRAITÉE À PART, et c'est voulu : un court métrage
    //  n'affiche ni rôle ni compagnie, l'aligner sur le théâtre ne ferait
    //  que du vide. L'égalité ne veut dire quelque chose qu'entre pairs.
    //
    //  On remet à zéro AVANT de mesurer : sans cela on mesurerait la
    //  hauteur qu'on a imposée au passage précédent, et la liste ne
    //  pourrait plus jamais rétrécir — elle grandirait à chaque
    //  redimensionnement, sans retour.
    //
    //  TOUT RETIRER, PUIS TOUT MESURER, PUIS TOUT POSER — toutes listes
    //  confondues. Liste par liste, chaque mesure suivait l'écriture de la
    //  précédente, et le navigateur refaisait sa mise en page à chaque
    //  fois : une par liste (quatre), au lieu d'une seule.
    function egaliserLesLignes() {
        const listes = [];
        document.querySelectorAll('#page_cv ul').forEach(ul => {
            const lignes = ul.querySelectorAll(':scope > li.cv-item');
            if (lignes.length < 2) return;
            lignes.forEach(li => li.style.removeProperty('min-height'));
            listes.push(lignes);
        });
        const cibles = listes.map(lignes => {
            let max = 0;
            lignes.forEach(li => {
                // UNE LIGNE DÉPLIÉE NE COMPTE PAS. Son murmure lui donne
                // trois lignes de synopsis de plus, et depuis qu'il reste
                // épinglé il peut être ouvert au moment où l'on mesure —
                // un simple pivotement de téléphone suffirait alors à
                // imposer sa hauteur à TOUTE la liste, et à l'y laisser
                // une fois le murmure refermé.
                if (li.classList.contains('is-whispering')) return;
                const h = li.getBoundingClientRect().height;
                if (h > max) max = h;
            });
            // Un demi-pixel de marge : les hauteurs mesurées sont
            // fractionnaires, et arrondir vers le bas rognerait la ligne
            // la plus haute — celle-là même qui a donné la mesure.
            return max ? Math.ceil(max) + 'px' : '';
        });
        listes.forEach((lignes, i) => {
            if (cibles[i]) lignes.forEach(li => li.style.minHeight = cibles[i]);
        });
    }

    //  LA MESURE DÉPEND DE CE QUI EST DÉJÀ AFFICHÉ. Les polices arrivent
    //  après le HTML, et un titre en Montserrat ne se replie pas comme le
    //  même titre en police de secours : mesurer trop tôt, c'est figer une
    //  hauteur fausse. On mesure donc au chargement, à l'arrivée des
    //  polices, et à chaque changement de largeur — le repli des titres en
    //  dépend entièrement.
    //
    //  DE LARGEUR, PAS DE HAUTEUR. Au téléphone, la barre d'adresse se
    //  replie au premier défilement et revient quand on remonte : la
    //  fenêtre reçoit un « resize » où seule la hauteur change. Aucun
    //  titre ne s'y replie autrement, et l'égalisation repartait pour
    //  rien — 30 ms de mises en page forcées à ×4, au moment même où le
    //  doigt lance le défilement.
    //
    //  Et les polices, seulement si l'une est EN ROUTE une fois la mesure
    //  faite — c'est souvent la mesure elle-même qui l'a demandée (le
    //  titre en Cinzel). Relancée d'office sur document.fonts.ready, déjà
    //  tenue quand les polices sont là, elle refaisait tout le travail
    //  dans la même tâche (même règle que mesurerLesLignes).
    function suivreLesHauteurs() {
        egaliserLesLignes();
        if (document.fonts && document.fonts.status === 'loading') {
            document.fonts.ready.then(egaliserLesLignes);
        }
        let minuteur = 0, largeur = window.innerWidth;
        window.addEventListener('resize', () => {
            if (window.innerWidth === largeur) return;
            largeur = window.innerWidth;
            clearTimeout(minuteur);
            minuteur = setTimeout(egaliserLesLignes, 150);
        });
    }

    // ── LA SALLE AUX COULEURS DU SPECTACLE ───────────────────────────
    //  Emprunté au répertoire (/spectacles/), où survoler une carte teinte
    //  la page entière. Ici la mécanique est plus simple : le répertoire
    //  doit écrire une règle CSS par spectacle, parce que le CSS ne sait
    //  pas lire la couleur d'une carte survolée. Nous, nous avons déjà posé
    //  `--cv-accent` sur chaque ligne (voir markCvRows) — il n'y a qu'à la
    //  relayer vers ce qui l'affiche : la lueur de salle et la barre collée.
    //
    //  L'ambiance est déclarée en <color> dans index.html (@property), donc
    //  elle S'INTERPOLE : passer d'un carmin à un bleu est un glissement,
    //  pas un claquement. C'est ce qui fait la lumière de salle plutôt
    //  qu'un interrupteur.
    //
    //  Le geste est le même que celui du murmure — survol à la souris,
    //  appui maintenu au doigt : la couleur monte en même temps que le
    //  synopsis, et la page tout entière écoute le spectacle qu'on regarde.
    const racine = document.documentElement;
    let ambianceEnCours = null;

    //  LA CIBLE NE VA QU'À CEUX QUI LA LISENT : le <body>, dont la lueur
    //  (body::before) la reçoit en héritage explicite, et la barre collée.
    //  Posée sur <html>, elle descendait jusqu'au dernier élément de la
    //  page, et chaque allumage, chaque extinction les recalculait tous —
    //  1 199 éléments, 130 à 160 ms à ×4 sous le doigt, une image perdue à
    //  chaque ligne survolée sur ordinateur. Elle n'hérite plus (voir
    //  @property --ambiance-cible dans index.html).
    let eclaires = null;
    const lesEclaires = () => eclaires ||
        (eclaires = [document.body, document.getElementById('nav-barre')].filter(Boolean));

    function allumerLaSalle(li) {
        const c = li && li.style.getPropertyValue('--cv-accent').trim();
        if (!c || c === ambianceEnCours) return;
        ambianceEnCours = c;
        // LA CIBLE, pas la couleur animée : la lueur et la barre collée
        // glissent chacune vers elle (voir @property --ambiance).
        lesEclaires().forEach(el => el.style.setProperty('--ambiance-cible', c));
        // La classe pilote le grain de pellicule (voir body::after dans
        // index.html) : il n'apparaît qu'avec la salle, et repart avec
        // elle. Une couleur seule reste une couleur ; c'est le bruit qui
        // fait la matière.
        racine.classList.add('salle-allumee');
    }

    function eteindreLaSalle() {
        if (ambianceEnCours === null) return;
        ambianceEnCours = null;
        // On retire la déclaration plutôt que de reposer l'or : la valeur
        // par défaut vit dans la feuille de style, et c'est elle qui doit
        // décider — y compris quand le thème change.
        lesEclaires().forEach(el => el.style.removeProperty('--ambiance-cible'));
        racine.classList.remove('salle-allumee');
    }

    //  À LA SOURIS. On écoute la page, pas chaque ligne : une seule paire
    //  d'écouteurs pour tout le CV, et les lignes ajoutées plus tard sont
    //  servies sans qu'on y pense.
    //
    //  LA SALLE ATTEND QU'ON S'ARRÊTE. Elle ne prend la couleur d'une
    //  ligne qu'une fois le pointeur posé dessus, la ligne immobile sous
    //  lui : 120 ms quand c'est le pointeur qui est venu à elle — ce qu'on
    //  regarde, pas ce qu'on traverse. À la molette, c'est l'inverse : le
    //  pointeur ne bouge pas, les lignes défilent sous lui, et le
    //  navigateur signale chacune comme survolée — la salle passait par
    //  sept à neuf couleurs en deux secondes. Une ligne arrivée ainsi
    //  attend donc qu'on ait cessé de défiler (400 ms) ; d'ici là, la
    //  salle garde sa couleur. Le lavis de la ligne et son murmure, eux,
    //  répondent toujours au survol. Même pause pour s'éteindre : d'une
    //  ligne à la suivante, la salle glisse de l'une à l'autre sans
    //  retomber à l'or entre les deux.
    const PAUSE_SALLE = 120;
    const PAUSE_DEFILEMENT = 400;

    function bindAmbianceSurvol() {
        if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
        let visee = null, attente = 0, repere = 0, bouge = false;
        const guetter = (pause) => {
            attente = setTimeout(() => {
                if (!visee) { eteindreLaSalle(); return; }
                // La ligne a bougé sous le pointeur : la page défile
                // encore, on attend qu'elle s'arrête.
                const y = visee.getBoundingClientRect().top;
                if (Math.abs(y - repere) > 1) { repere = y; guetter(PAUSE_DEFILEMENT); return; }
                allumerLaSalle(visee);
            }, pause);
        };
        const viser = (li, pause) => {
            // D'un mot à l'autre dans la même ligne, rien ne change.
            if (li === visee) return;
            visee = li;
            clearTimeout(attente);
            repere = li ? li.getBoundingClientRect().top : 0;
            guetter(pause);
        };
        // Le pointeur qui bouge vraiment : le défilement, lui, ne produit
        // que des survols (pointerover), jamais de pointermove.
        document.addEventListener('pointermove', () => { bouge = true; }, { passive: true });
        // Le doigt a son geste à lui : l'appui maintenu (bindLongPress).
        document.addEventListener('pointerover', (e) => {
            if (e.pointerType === 'touch') return;
            const pause = bouge ? PAUSE_SALLE : PAUSE_DEFILEMENT;
            bouge = false;
            viser(e.target.closest?.('.cv-item.cv-has-universe') || null, pause);
        }, { passive: true });
        // Le pointeur qui sort de la fenêtre ne survole plus rien.
        document.addEventListener('pointerout', (e) => {
            if (e.pointerType !== 'touch' && !e.relatedTarget) viser(null, PAUSE_SALLE);
        }, { passive: true });
    }

    //  LA PREMIÈRE IMAGE AVANT LE CLIC (voir prechaufferCouverture) : la
    //  couverture, ou la première photo du travelling. Au doigt, dès
    //  l'appui — en capture, avant que quiconque ne l'arrête ; le clic suit
    //  de 100 à 250 ms. À la souris, après une pause de 90 ms sur la ligne :
    //  le survol précède le clic de bien plus, et une ligne seulement
    //  traversée ne télécharge pas son image.
    const PAUSE_PRECHAUFFE = 90;

    function bindPrechauffage() {
        const prechauffer = (li) => {
            const uni = li && universeFor(li);
            if (uni) prechaufferCouverture(uni);
        };
        document.addEventListener('pointerdown', (e) => {
            prechauffer(e.target.closest?.('.cv-item.cv-has-universe'));
        }, { capture: true, passive: true });
        let visee = null, attente = 0;
        document.addEventListener('pointerover', (e) => {
            if (e.pointerType === 'touch') return;
            const li = e.target.closest?.('.cv-item.cv-has-universe') || null;
            if (li === visee) return;
            visee = li;
            clearTimeout(attente);
            if (li) attente = setTimeout(() => prechauffer(li), PAUSE_PRECHAUFFE);
        }, { passive: true });
    }

    //  LE LECTEUR YOUTUBE, DÈS L'APPUI. Une vidéo ne se fabrique qu'au clic
    //  (voir data-u-video et addTrailerPill) ; il faut alors encore ouvrir
    //  une connexion vers youtube-nocookie.com, une poignée de main de deux
    //  à trois allers-retours sur un réseau mobile. On l'ouvre à l'appui,
    //  qui précède le clic de 100 à 250 ms (l'audit a mesuré, en 4G lente,
    //  8,2 → 7,8 s du clic au lecteur). À l'appui seulement, JAMAIS au
    //  survol : ce serait ouvrir une connexion vers Google avant tout geste,
    //  ce que la façade de la vidéo est là pour éviter. Une fois par page.
    const LECTEUR_YOUTUBE = 'https://www.youtube-nocookie.com';

    function bindPreconnexion() {
        let fait = false;
        document.addEventListener('pointerdown', (e) => {
            if (fait || !e.target.closest?.('[data-u-video^="yt:"], .cv-trailer-lien[href^="https://www.youtube.com/"]')) return;
            fait = true;
            const lien = document.createElement('link');
            lien.rel = 'preconnect';
            lien.href = LECTEUR_YOUTUBE;
            document.head.appendChild(lien);
        }, { capture: true, passive: true });
    }

    //  LE MURMURE S'ÉPINGLE UNE FOIS PARU. Tant qu'il fallait garder le
    //  doigt posé, le texte était illisible : le pouce couvre une ligne sur
    //  trois, et le moindre glissement — celui qu'on fait sans y penser
    //  pour dégager la vue — l'effaçait. On lisait donc à travers sa propre
    //  main, ou pas du tout.
    //
    //  Passé le seuil, la ligne reste donc allumée après le relâchement :
    //  murmure, lavis et couleur de salle. Ce n'est pas un état perdu — il
    //  se referme au prochain contact, où qu'il soit, car touchstart
    //  commence par tout éteindre. Toucher ailleurs referme, toucher la
    //  même ligne la rouvre ou l'ouvre pour de bon.
    //
    //  L'épingle ne vaut qu'AU DOIGT : à la souris, le survol garde le
    //  dernier mot, et il n'y a aucune raison qu'une ligne reste éclairée
    //  quand le pointeur est parti ailleurs.
    function bindLongPress() {
        let timer = 0, marque = 0, row = null, x0 = 0, y0 = 0, shown = false, epingle = false;

        const disarm = () => { clearTimeout(timer); clearTimeout(marque); timer = marque = 0; };
        const hush = () => {
            if (row) row.classList.remove('is-whispering', 'is-pressed');
            eteindreLaSalle();
            row = null; epingle = false;
        };

        document.addEventListener('touchstart', (e) => {
            disarm(); hush(); shown = false;
            const li = e.target.closest?.('.cv-item.cv-has-universe');
            if (!li) return;
            // L'APPUI EST MARQUÉ ICI, ET NON LAISSÉ À `:active`. Au doigt,
            // `:active` est repris par le navigateur dès qu'il croit
            // reconnaître autre chose qu'un tap — un début de défilement,
            // un appui long — et la couleur retombait alors à zéro sous le
            // doigt, la guirlande reprenant la main. Ce marqueur-ci ne
            // dépend que de nous : il tient de l'appui reconnu (voir
            // APPUI_MARQUE) jusqu'à touchend.
            const t = e.touches[0];
            row = li; x0 = t.clientX; y0 = t.clientY;
            marque = setTimeout(() => {
                marque = 0;
                li.classList.add('is-pressed');
                allumerLaSalle(li);
                // Les mots du murmure, s'il doit venir : les 290 ms qui
                // restent avant lui leur donnent leur état de départ.
                ecrireLeMurmure(li);
            }, APPUI_MARQUE);
            // Le murmure, lui, demande un synopsis : sans lui la ligne
            // s'allume au doigt mais n'a rien à dire (voir Cassandres).
            if (!li.querySelector('.cv-whisper')) return;
            timer = setTimeout(() => {
                timer = 0; shown = true; epingle = true;
                li.classList.add('is-whispering');
            }, PRESS_DELAY);
        }, { passive: true });

        document.addEventListener('touchmove', (e) => {
            // Avant le seuil, bouger veut dire « je voulais défiler » et
            // le murmure est abandonné. Après, il est épinglé : le doigt
            // peut aller où il veut, y compris se retirer de l'écran.
            if (!row || epingle) return;
            const t = e.touches[0];
            if (Math.abs(t.clientX - x0) > PRESS_SLOP ||
                Math.abs(t.clientY - y0) > PRESS_SLOP) {
                disarm(); hush(); shown = false;
            }
        }, { passive: true });

        document.addEventListener('touchend', () => {
            disarm();
            if (!epingle) hush();
        }, { passive: true });
        // Le système reprend la main sur le geste — un défilement qu'il
        // décide de mener lui-même. Sans épingle, c'est un abandon ; avec,
        // c'est simplement le doigt qui s'en va, et rien ne doit s'éteindre.
        document.addEventListener('touchcancel', () => {
            disarm();
            if (epingle) return;
            hush(); shown = false;
        }, { passive: true });

        // Le clic qui suit un appui maintenu n'en est pas un.
        document.addEventListener('click', (e) => {
            if (!shown) return;
            shown = false;
            if (!e.target.closest?.('.cv-item.cv-has-universe')) return;
            e.preventDefault();
            e.stopPropagation();
        }, true);

        document.addEventListener('contextmenu', (e) => { if (row) e.preventDefault(); });
    }

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
    else init();
})();
