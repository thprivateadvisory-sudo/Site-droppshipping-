// Chaque guide : slug, titre SEO, h1, description, resume, date, corps HTML, faq facultative, produit conseillé
const S = {
  wunsch: '<a href="https://pubmed.ncbi.nlm.nih.gov/24286286/" rel="noopener">Wunsch et Matuschka, Photomedicine and Laser Surgery, 2014</a>',
  corps: '<a href="https://pubmed.ncbi.nlm.nih.gov/39883205/" rel="noopener">Álvarez-Martínez et Borden, Lasers in Medical Science, 2025</a>',
  sport: '<a href="https://link.springer.com/article/10.1007/s10103-013-1465-4" rel="noopener">Leal-Junior et al., Lasers in Medical Science, 2013</a>',
  aad: '<a href="https://www.aad.org/public/cosmetic/safety/red-light-therapy" rel="noopener">American Academy of Dermatology, fiche « Red light therapy »</a>',
};
const sources = (...k) => `<h2 id="sources">Sources</h2><ul class="sources">${k.map(x => `<li>${S[x]}</li>`).join('')}</ul>`;

export default [
{
  slug: 'bienfaits-lumiere-rouge-etudes', titre: 'Bienfaits de la lumière rouge : ce que disent les études', h1: 'Lumière rouge : ce que les études montrent, et ce qu’elles ne montrent pas',
  desc: 'Peau, sport, sommeil : ce que les essais cliniques sur la lumière rouge ont réellement trouvé, leurs limites, et les promesses à ne pas croire.',
  resume: 'Peau, sport, sommeil : le point sur les essais publiés, y compris ceux qui n’ont rien trouvé.', produit: 'aurouge-91',
  corps: `
<p class="chapo">La lumière rouge est étudiée depuis des décennies sous le nom de photobiomodulation. Certains résultats sont encourageants, d’autres sont décevants, et beaucoup de sites marchands ne citent que les premiers. Voici les deux.</p>
<h2 id="principe">Le principe en deux phrases</h2>
<p>On expose la peau à une lumière rouge (autour de 630 à 660 nanomètres) ou proche infrarouge (autour de 810 à 850 nanomètres), sans ultraviolets et à une intensité qui ne brûle pas. L’hypothèse la plus étudiée est que cette lumière est absorbée dans les cellules et modifie légèrement leur activité.</p>
<h2 id="peau">La peau : le sujet le mieux servi</h2>
<p>L’essai le plus cité a suivi 136 volontaires répartis au hasard entre des groupes exposés et un groupe témoin. Les personnes exposées ont vu leur teint, la rugosité de leur peau et la densité de collagène mesurée par échographie s’améliorer par rapport au groupe témoin. Autre enseignement utile : une lumière au spectre plus large n’a pas fait mieux que la lumière rouge seule.</p>
<p>La limite est réelle : l’étude avait des liens avec le développement des appareils testés, et les revues récentes rappellent qu’il n’existe toujours pas de protocole standard selon le type de peau. Il faut donc parler d’un effet cosmétique plausible et progressif, pas d’un lifting.</p>
<h2 id="sport">Le sport : tout dépend de ce qu’on éclaire</h2>
<p>Une méta-analyse de 2013 a conclu que la lumière appliquée directement sur les muscles améliorait la performance et accélérait la récupération, surtout lorsqu’elle était appliquée <em>avant</em> l’effort.</p>
<p>À l’inverse, une revue de 2025 sur l’exposition du corps entier n’a trouvé aucun bénéfice démontré sur la récupération ni sur la performance dans les cinq études examinées. Les auteurs demandent d’autres travaux pour comprendre cet écart avec les études localisées.</p>
<h2 id="sommeil">Le sommeil : une piste, pas une preuve</h2>
<p>La même revue de 2025 relève deux études où la qualité du sommeil s’est améliorée après des expositions du corps entier. Deux études, c’est peu, et le sommeil a été évalué en partie par questionnaire. C’est intéressant, ce n’est pas acquis.</p>
<h2 id="promesses">Les promesses à ne pas croire</h2>
<ul>
<li><strong>« Fait maigrir », « détoxifie », « rajeunit de dix ans »</strong> : aucune des sources citées ici ne le démontre.</li>
<li><strong>« Soigne »</strong> telle ou telle maladie : un panneau de bien-être n’est pas un dispositif médical. Les usages médicaux de la lumière existent, avec d’autres appareils et un professionnel.</li>
<li><strong>« Approuvé par la FDA »</strong> : l’Académie américaine de dermatologie rappelle que cette mention n’a pas de sens pour ces appareils. L’autorisation américaine porte sur la sécurité, pas sur l’efficacité.</li>
</ul>
<h2 id="conclusion">Ce qu’on peut raisonnablement en attendre</h2>
<p>Un moment calme, régulier, et un possible effet progressif sur l’aspect de la peau. Pour les muscles, visez la zone concernée plutôt que tout le corps. Si vous achetez un panneau en espérant traiter un problème de santé, gardez votre argent et prenez rendez-vous chez un médecin.</p>
${sources('wunsch', 'sport', 'corps', 'aad')}`,
  faq: [['En combien de temps voit-on un résultat ?', 'Les essais sur la peau s’étalent sur plusieurs semaines, à raison de quelques séances par semaine. Aucun changement visible après une ou deux séances n’est à attendre.'], ['La lumière rouge remplace-t-elle un traitement ?', 'Non. Ne modifiez jamais un traitement pour l’essayer et parlez-en à votre médecin si vous êtes suivi.']],
},
{
  slug: 'lumiere-rouge-sommeil', titre: 'Lumière rouge et sommeil : que valent les promesses ?', h1: 'La lumière rouge aide-t-elle à mieux dormir ?',
  desc: 'Lampe rouge le soir ou panneau de lumière rouge : ce que l’on sait vraiment de leur effet sur le sommeil, et comment les utiliser sans se gêner.',
  resume: 'Une ampoule rouge et un panneau ne font pas la même chose. Ce que l’on sait des deux.', produit: 'aurouge-91',
  corps: `
<p class="chapo">Deux idées circulent sous le même nom : remplacer l’éclairage du soir par une ampoule rouge, et s’exposer à un panneau puissant. Elles ne reposent pas sur les mêmes raisons.</p>
<h2 id="ampoule">L’ampoule rouge du soir</h2>
<p>La lumière vive, surtout bleue, envoie à l’horloge interne un signal de journée. Un éclairage faible et rouge la stimule beaucoup moins. L’intérêt vient donc de ce qu’on enlève : moins de lumière bleue, moins d’intensité. Une petite ampoule suffit, inutile d’acheter un panneau pour cela.</p>
<h2 id="panneau">Le panneau : deux études, pas plus</h2>
<p>Une revue publiée en 2025 a examiné les expositions du corps entier. Deux des études retenues rapportent une meilleure qualité de sommeil, mesurée par un questionnaire et par un capteur grand public. Les auteurs parlent d’une amélioration possible et demandent d’autres travaux. C’est une piste, pas une promesse de vente.</p>
<h2 id="quand">À quelle heure faire sa séance ?</h2>
<p>Un panneau reste une source très lumineuse. Si vous êtes sensible à la lumière le soir, terminez au moins une heure avant de vous coucher, ou passez votre séance au matin. Observez votre propre sommeil pendant deux semaines avant de conclure.</p>
<h2 id="dabord">Ce qui passe avant</h2>
<p>Des horaires de lever réguliers, de la lumière du jour le matin, une chambre fraîche et sombre. Ces habitudes coûtent zéro euro. Si vous dormez mal depuis plus d’un mois, parlez-en à votre médecin.</p>
${sources('corps')}`,
  faq: [['Peut-on dormir avec une lumière rouge allumée ?', 'L’obscurité reste préférable. S’il vous faut une veilleuse, une lumière rouge très faible gêne moins qu’une lumière blanche. N’utilisez jamais un panneau comme veilleuse.']],
},
{
  slug: 'choisir-panneau-lumiere-rouge', titre: 'Comment choisir un panneau de lumière rouge en 2027', h1: 'Choisir un panneau de lumière rouge sans se faire avoir',
  desc: 'Surface, irradiance, longueurs d’onde, normes, garantie : les critères qui comptent pour choisir un panneau de lumière rouge, et ceux à ignorer.',
  resume: 'Cinq critères qui comptent, trois arguments à ignorer, et les questions à poser avant de payer.', produit: 'aurouge-91',
  corps: `
<p class="chapo">Deux panneaux presque identiques en photo peuvent valoir 70 € et 1 200 €. La différence se lit dans cinq informations. Si l’une d’elles manque sur la fiche, demandez-la avant d’acheter.</p>
<h2 id="surface">1. La surface éclairée</h2>
<p>C’est le critère qui décide de tout, parce qu’il décide du temps que vous y passerez. Un panneau éclaire correctement une zone à peu près égale à sa propre taille. Un modèle de 30 cm convient au visage. Pour un dos entier, comptez environ 90 cm. Pour tout le corps debout, environ 180 cm.</p>
<div class="def"><table><thead><tr><th>Zone visée</th><th>Hauteur utile</th><th>Séances pour tout couvrir</th></tr></thead><tbody>
<tr><td>Visage, cou, buste</td><td>30 à 50 cm</td><td>1</td></tr><tr><td>Dos ou jambes</td><td>90 cm</td><td>1</td></tr><tr><td>Corps entier avec un panneau de 90 cm</td><td>90 cm</td><td>4 (haut et bas, devant et derrière)</td></tr><tr><td>Corps entier avec un panneau de 180 cm</td><td>180 cm</td><td>2 (devant et derrière)</td></tr></tbody></table></div>
<h2 id="irradiance">2. L’irradiance, avec sa distance</h2>
<p>L’irradiance est la quantité de lumière qui arrive sur votre peau, en milliwatts par centimètre carré. Un chiffre sans distance ne veut rien dire : à 5 cm il est toujours flatteur. Cherchez une mesure à 15 cm, faite avec un spectromètre. Notre <a href="/guides/irradiance-watts-panneau/">guide sur l’irradiance</a> explique comment repérer les chiffres gonflés.</p>
<h2 id="ondes">3. Les longueurs d’onde</h2>
<p>Un bon panneau combine du rouge (630 à 660 nm) et du proche infrarouge (810 à 850 nm). Au-delà, l’ajout de cinq ou sept longueurs d’onde est surtout un argument commercial : l’essai le plus cité sur la peau n’a pas trouvé d’avantage à élargir le spectre. <a href="/guides/660-nm-850-nm-difference/">Voir la différence entre 660 et 850 nm</a>.</p>
<h2 id="normes">4. Les normes</h2>
<p>Le marquage CE est obligatoire. Pour un appareil qui expose la peau à un rayonnement optique, demandez aussi si les essais ont été menés selon la norme EN 60335-2-27. Un vendeur sérieux peut fournir la déclaration de conformité.</p>
<h2 id="garantie">5. La garantie et le retour</h2>
<p>En France, tout vendeur professionnel vous doit deux ans de garantie légale de conformité et quatorze jours pour vous rétracter après un achat en ligne. Vérifiez qui paie le retour : renvoyer onze kilos à l’autre bout du monde coûte parfois plus que le panneau.</p>
<h2 id="ignorer">Trois arguments à ignorer</h2>
<ul><li><strong>Les watts annoncés.</strong> Un panneau « 1 500 W » en consomme en réalité trois fois moins.</li><li><strong>Le nombre de LED seul.</strong> Il ne dit rien de leur puissance ni de leur angle.</li><li><strong>La réduction de 60 % qui finit ce soir.</strong> Elle était déjà là la semaine dernière.</li></ul>
<h2 id="questions">Les cinq questions à envoyer au vendeur</h2>
<ol><li>Quelle irradiance à 15 cm, mesurée avec quel appareil ?</li><li>Quelle consommation réelle à la prise ?</li><li>Pouvez-vous m’envoyer la déclaration de conformité CE ?</li><li>D’où part le colis, et qui paie la douane ?</li><li>À quelle adresse renvoyer l’appareil en cas de panne ?</li></ol>
${sources('wunsch')}`,
},
{
  slug: '660-nm-850-nm-difference', titre: '660 nm ou 850 nm : quelle différence, laquelle choisir ?', h1: '660 nm ou 850 nm : à quoi sert chaque longueur d’onde',
  desc: 'Le 660 nm est rouge et visible, le 850 nm est infrarouge et presque invisible. Profondeur, usages, confort : les différences expliquées simplement.',
  resume: 'L’une se voit, l’autre non. Pourquoi la moitié des LED de votre panneau semble éteinte.', produit: 'aurouge-47',
  corps: `
<p class="chapo">Votre panneau arrive, vous l’allumez, et une LED sur deux semble morte. Elle fonctionne : elle émet à 850 nanomètres, dans une zone que l’œil perçoit à peine.</p>
<h2 id="nanometre">Ce que mesure un nanomètre</h2>
<p>La longueur d’onde donne la couleur de la lumière. L’œil humain voit à peu près de 380 à 750 nm. À 660 nm, on est dans un rouge profond. À 850 nm, on est passé dans le proche infrarouge : une faible lueur, ou rien du tout.</p>
<div class="def"><table><thead><tr><th></th><th>660 nm</th><th>850 nm</th></tr></thead><tbody>
<tr><td>Famille</td><td>Rouge visible</td><td>Proche infrarouge</td></tr><tr><td>À l’œil</td><td>Rouge intense</td><td>Presque éteint</td></tr><tr><td>Pénétration</td><td>Plutôt en surface</td><td>Plus en profondeur</td></tr><tr><td>Étudié surtout pour</td><td>L’aspect de la peau</td><td>Les muscles et tissus sous la peau</td></tr><tr><td>Confort en soirée</td><td>Lumière forte dans la pièce</td><td>Discret</td></tr></tbody></table></div>
<h2 id="profondeur">Pourquoi l’infrarouge va plus loin</h2>
<p>La peau et le sang absorbent moins la lumière dans cette zone du spectre. Le proche infrarouge traverse donc davantage, tout en s’atténuant vite : on parle de millimètres à quelques centimètres, pas d’un rayon qui traverse le corps.</p>
<h2 id="choisir">Faut-il choisir ?</h2>
<p>Pour la plupart des gens, non. Les panneaux combinés émettent les deux en même temps. Pour le visage, le rouge seul est un choix logique. Pour une cuisse ou un dos, gardez les deux.</p>
<h2 id="saunas">Ne pas confondre avec les saunas infrarouges</h2>
<p>Un sauna infrarouge utilise l’infrarouge lointain, à des longueurs d’onde bien plus grandes, pour chauffer le corps. Un panneau LED n’a pas ce but. <a href="/guides/lumiere-rouge-ou-sauna-infrarouge/">Nous comparons les deux ici</a>.</p>
<h2 id="yeux">L’invisible éblouit aussi</h2>
<p>Comme on ne voit presque pas le 850 nm, on ne cligne pas des yeux par réflexe. C’est une raison de plus pour porter les lunettes de protection, même quand le panneau paraît peu lumineux.</p>`,
  faq: [['Pourquoi une LED sur deux ne s’allume pas sur mon panneau ?', 'Elle émet probablement dans le proche infrarouge, que l’œil perçoit très peu. Regardez-la à travers l’appareil photo de votre téléphone : beaucoup de capteurs la montrent allumée.']],
},
{
  slug: 'danger-lumiere-rouge-contre-indications', titre: 'Lumière rouge : dangers, yeux et contre-indications', h1: 'La lumière rouge est-elle dangereuse ? Précautions et contre-indications',
  desc: 'Yeux, peau, médicaments, grossesse : les précautions avant d’utiliser un panneau de lumière rouge et les cas où il faut d’abord voir un médecin.',
  resume: 'Les cas où il faut demander un avis médical, et les règles simples pour les autres.', produit: 'aurouge-47',
  corps: `
<p class="chapo">La réponse courte : les appareils à LED pour la maison sont généralement considérés comme sûrs par les dermatologues, à condition de protéger ses yeux et de respecter quelques exclusions. Les effets à très long terme, eux, ne sont pas connus.</p>
<h2 id="avis">Demandez d’abord un avis médical si…</h2>
<ul>
<li>vous avez une maladie qui rend sensible à la lumière, comme le lupus : la lumière rouge peut l’aggraver ;</li>
<li>vous avez ou avez eu un cancer de la peau ;</li>
<li>vous prenez un médicament photosensibilisant (certains antibiotiques, traitements de l’acné ou de l’humeur) : votre pharmacien vous le dira en une minute ;</li>
<li>vous avez une maladie de l’œil ou de la rétine ;</li>
<li>vous êtes enceinte, par prudence, faute de données suffisantes ;</li>
<li>vous êtes épileptique, si l’appareil propose un mode pulsé ;</li>
<li>vous avez une peau foncée ou des taches pigmentaires : la lumière visible peut accentuer la pigmentation. L’Académie américaine de dermatologie conseille d’en parler à un dermatologue avant.</li>
</ul>
<p>Un panneau n’est pas destiné aux enfants.</p>
<h2 id="yeux">Les yeux : la vraie précaution</h2>
<p>Un panneau puissant éblouit, et sa partie infrarouge est presque invisible. Portez les lunettes de protection, gardez les yeux fermés quand vous éclairez le visage, et ne fixez jamais les LED.</p>
<h2 id="peau">La peau : rougeur et chaleur</h2>
<p>L’effet indésirable le plus courant est une irritation ou une gêne légère et passagère. Si la peau tire ou chauffe, éloignez-vous et raccourcissez. Si la rougeur dure plus d’une journée, arrêtez.</p>
<h2 id="uv">Fait-elle bronzer ou vieillir la peau ?</h2>
<p>Non, un panneau à LED rouges n’émet pas d’ultraviolets. Il ne fait pas bronzer et n’a pas l’effet des cabines UV.</p>
<h2 id="maison">Sécurité électrique</h2>
<p>N’utilisez pas le panneau dans une pièce humide en eau courante, ne couvrez pas ses aérations et ne le laissez pas allumé sans surveillance. Un panneau haut doit être posé sur un sol plat ou fixé.</p>
${sources('aad')}`,
  faq: [['Peut-on utiliser la lumière rouge tous les jours ?', 'Beaucoup d’utilisateurs font trois à cinq séances par semaine. En faire plus n’a pas montré de meilleur résultat, et la dose trop forte peut annuler l’effet recherché.'], ['Faut-il des lunettes ?', 'Oui, dès que le panneau est dirigé vers le visage. Gardez aussi les yeux fermés.']],
},
{
  slug: 'duree-distance-seance-lumiere-rouge', titre: 'Lumière rouge : durée, distance et fréquence des séances', h1: 'Combien de temps, à quelle distance, combien de fois par semaine ?',
  desc: 'Durée, distance, fréquence : comment régler une séance de lumière rouge avec un calcul simple, et pourquoi en faire plus ne sert à rien.',
  resume: 'Le calcul qui remplace toutes les notices, et un programme simple pour le premier mois.', produit: 'aurouge-91',
  corps: `
<p class="chapo">Toutes les réponses tiennent dans une formule : dose = irradiance × temps. Une fois qu’on l’a comprise, on n’a plus besoin de suivre le tableau d’un vendeur.</p>
<h2 id="formule">La formule</h2>
<p>La dose se mesure en joules par centimètre carré (J/cm²). Avec une irradiance en mW/cm² :</p>
<p class="formule">dose (J/cm²) = irradiance (mW/cm²) × secondes ÷ 1 000</p>
<p>Exemple : 50 mW/cm² pendant 3 minutes (180 secondes) donnent 9 J/cm². Notre <a href="/calculateur-dose-lumiere-rouge/">calculateur de dose</a> le fait pour vous.</p>
<h2 id="distance">La distance</h2>
<p>Plus vous reculez, moins vous recevez de lumière, mais plus elle est répartie. En pratique, 15 à 30 cm est une bonne plage pour un panneau. Pour le visage, commencez à 30 cm : c’est plus confortable.</p>
<h2 id="trop">Pourquoi en faire plus ne sert à rien</h2>
<p>La photobiomodulation suit une réponse en cloche : trop peu ne fait rien, trop peut réduire l’effet. Doubler la durée d’une séance ne double donc pas le résultat. C’est la régularité qui compte.</p>
<h2 id="programme">Un premier mois raisonnable</h2>
<div class="def"><table><thead><tr><th>Semaine</th><th>Séances</th><th>Durée par zone</th><th>Distance</th></tr></thead><tbody><tr><td>1</td><td>3</td><td>3 minutes</td><td>30 cm</td></tr><tr><td>2</td><td>3</td><td>5 minutes</td><td>30 cm</td></tr><tr><td>3 et 4</td><td>3 à 5</td><td>5 à 10 minutes</td><td>15 à 30 cm</td></tr></tbody></table></div>
<p>Ce sont des repères prudents pour un adulte sans contre-indication, pas une prescription. La notice de votre appareil passe avant. Relisez aussi les <a href="/guides/danger-lumiere-rouge-contre-indications/">contre-indications</a>.</p>
<h2 id="moment">Matin ou soir ?</h2>
<p>Choisissez l’heure que vous tiendrez. Beaucoup préfèrent le matin, avant la douche. Le soir, une lumière très vive juste avant de dormir peut gêner : gardez une heure de marge si vous y êtes sensible.</p>
<h2 id="peau-nue">Peau nue et propre</h2>
<p>La lumière ne traverse pas correctement les vêtements ni une couche de crème solaire teintée. Démaquillez-vous, séchez-vous, et appliquez vos soins après.</p>`,
  faq: [['Combien de minutes de lumière rouge par jour ?', 'Entre 5 et 10 minutes par zone suffisent dans la plupart des cas à 15 ou 30 cm d’un panneau. La durée exacte dépend de son irradiance.'], ['Peut-on rester habillé ?', 'Non, la zone doit être nue : les tissus bloquent une grande partie de la lumière.']],
},
{
  slug: 'irradiance-watts-panneau', titre: 'Irradiance et watts : lire la fiche d’un panneau LED rouge', h1: '1 500 watts sur l’étiquette, 460 à la prise : comment lire une fiche',
  desc: 'Pourquoi un panneau de 1 500 W consomme en réalité trois fois moins, ce que mesure l’irradiance en mW/cm² et comment repérer un chiffre gonflé.',
  resume: 'Pourquoi la puissance affichée est presque toujours fausse, et quoi regarder à la place.', produit: 'aurouge-91',
  corps: `
<p class="chapo">Sur presque tous les panneaux vendus en Europe, la puissance en gros caractères n’est pas la puissance consommée. Ce n’est pas toujours une tromperie volontaire, c’est une habitude du secteur. Mieux vaut la connaître.</p>
<h2 id="origine">D’où sort le chiffre</h2>
<p>On prend 300 LED capables de supporter 5 watts chacune, on multiplie, on obtient 1 500 W. Mais les LED ne sont jamais poussées à leur maximum, sinon elles grilleraient. Un panneau de ce format consomme plutôt entre 460 et 490 W selon les fiches des fabricants qui publient la valeur réelle.</p>
<h2 id="cout">Combien ça coûte en électricité</h2>
<p>Bonne nouvelle : la vraie valeur est basse. Un panneau de 460 W allumé dix minutes consomme environ 0,08 kWh. À 0,20 € le kWh, cela fait moins de 2 centimes par séance, soit environ 4 € par an à quatre séances par semaine.</p>
<h2 id="irradiance">L’irradiance, le chiffre utile</h2>
<p>Elle indique la lumière reçue par centimètre carré de peau, en mW/cm². Trois conditions pour qu’elle ait un sens :</p>
<ul><li><strong>une distance</strong>, idéalement 15 cm ;</li><li><strong>un appareil de mesure</strong> : un spectromètre est fiable, un solarimètre bon marché surestime souvent la lumière rouge de façon importante ;</li><li><strong>un endroit</strong> : au centre du panneau la valeur est maximale, sur les bords elle chute.</li></ul>
<h2 id="reperes">Quelques repères</h2>
<p>À 15 cm, les panneaux sérieux de 90 cm mesurés au spectromètre annoncent autour de 80 à 90 mW/cm². Des valeurs de 150 ou 200 à cette distance méritent une question : avec quel instrument ?</p>
<h2 id="nous">Ce que nous ferons</h2>
<p>Avant d’ouvrir les ventes, nous mesurons nos propres exemplaires et nous publions la consommation à la prise et l’irradiance à 15 et 30 cm sur chaque fiche. Tant que ces mesures ne sont pas faites, la fiche le dit.</p>`,
},
{
  slug: 'prix-panneau-lumiere-rouge', titre: 'Prix d’un panneau de lumière rouge : combien payer en 2027', h1: 'Combien coûte un panneau de lumière rouge ?',
  desc: 'De 70 € à plus de 3 000 € : les prix relevés en décembre 2026 par format, ce qui les explique, et le coût réel sur trois ans.',
  resume: 'Les prix relevés en Europe par format, et ce que l’on paie vraiment.', produit: 'aurouge-duo',
  corps: `
<p class="chapo">Les prix vont de 40 € pour une lampe d’appoint à plus de 3 000 € pour un panneau professionnel. Voici les fourchettes que nous avons relevées en décembre 2026 sur des sites livrant en France.</p>
<div class="def"><table><thead><tr><th>Format</th><th>Prix relevés</th><th>Chez Aurouge</th></tr></thead><tbody>
<tr><td>Petite lampe ou panneau portable</td><td>40 à 150 €</td><td>Non proposé</td></tr>
<tr><td>Compact, 30 à 50 cm</td><td>415 à 695 €</td><td><a href="/panneaux/aurouge-47/">590 €</a></td></tr>
<tr><td>Moitié du corps, environ 90 cm</td><td>990 à 1 215 €</td><td><a href="/panneaux/aurouge-91/">990 €</a></td></tr>
<tr><td>Corps entier, environ 180 cm</td><td>2 095 à 3 295 €</td><td><a href="/panneaux/aurouge-duo/">1 890 €</a></td></tr></tbody></table></div>
<p class="petit">Relevé non exhaustif de prix publics de marques européennes de panneaux LED. Les prix changent, vérifiez-les au moment d’acheter.</p>
<h2 id="explique">Ce qui explique l’écart</h2>
<ul><li><strong>La surface</strong> : deux fois plus de LED, d’alimentation et d’aluminium.</li><li><strong>Le refroidissement et l’alimentation</strong> : c’est là que les modèles à 70 € économisent.</li><li><strong>Les essais de conformité</strong>, qui coûtent cher et que tout le monde ne fait pas.</li><li><strong>Le service</strong> : stock en Europe, garantie honorée, quelqu’un qui répond.</li></ul>
<h2 id="cout-reel">Le coût par séance</h2>
<p>Un panneau à 990 € utilisé quatre fois par semaine pendant trois ans, c’est environ 620 séances, donc 1,60 € la séance. Le même panneau utilisé dix fois revient à 99 € la séance. La bonne question n’est pas « est-ce cher ? » mais « est-ce que je m’en servirai ? ».</p>
<h2 id="quand-pas">Quand ne pas acheter</h2>
<p>Si vous n’êtes pas sûr de tenir le rythme, essayez d’abord quelques séances dans un institut ou une salle de sport équipée. Si la régularité vous convient, achetez la bonne taille du premier coup.</p>
<h2 id="pas-cher">Et les panneaux à 70 € ?</h2>
<p>Ils éclairent une petite zone et suffisent parfois pour essayer. Regardez surtout s’il y a un vrai vendeur européen derrière, un marquage CE documenté et une adresse de retour.</p>`,
},
{
  slug: 'masque-led-ou-panneau', titre: 'Masque LED ou panneau de lumière rouge : que choisir ?', h1: 'Masque LED ou panneau : lequel vous servira vraiment ?',
  desc: 'Confort, surface, polyvalence, prix : masque LED et panneau de lumière rouge comparés pour le visage et pour le reste du corps.',
  resume: 'Le masque gagne sur la liberté de mouvement, le panneau sur tout le reste. Ou presque.', produit: 'aurouge-47',
  corps: `
<p class="chapo">Si vous ne visez que le visage et que vous voulez bouger pendant la séance, prenez un masque. Oui, nous vendons des panneaux, et c’est quand même la bonne réponse.</p>
<div class="def"><table><thead><tr><th></th><th>Masque LED</th><th>Panneau</th></tr></thead><tbody><tr><td>Zone</td><td>Visage seul</td><td>Visage, buste, dos, jambes</td></tr><tr><td>Pendant la séance</td><td>On peut se déplacer</td><td>On reste devant</td></tr><tr><td>Contact avec la peau</td><td>Oui, à nettoyer</td><td>Aucun</td></tr><tr><td>Partage</td><td>Personnel</td><td>Toute la maison</td></tr><tr><td>Batterie</td><td>Souvent, elle vieillit</td><td>Sur secteur</td></tr><tr><td>Place</td><td>Un tiroir</td><td>Un coin de pièce</td></tr></tbody></table></div>
<h2 id="masque">Prenez un masque si…</h2>
<ul><li>le visage est votre seul objectif ;</li><li>vous voyagez souvent ;</li><li>vous savez que vous ne resterez pas dix minutes au même endroit.</li></ul>
<h2 id="panneau">Prenez un panneau si…</h2>
<ul><li>vous voulez aussi éclairer le cou, le buste, le dos ou les jambes ;</li><li>vous êtes plusieurs à vous en servir ;</li><li>vous supportez mal d’avoir quelque chose sur le visage ;</li><li>vous voulez un appareil sans batterie à remplacer.</li></ul>
<h2 id="cou">Le détail qu’on oublie : le cou</h2>
<p>La plupart des masques s’arrêtent au menton. Un panneau de 47 cm posé sur une table éclaire le visage, le cou et le décolleté en même temps, sans rien porter.</p>
<h2 id="yeux">Et les yeux ?</h2>
<p>Avec un masque, vérifiez la présence de coques autour des yeux. Avec un panneau, portez des lunettes et gardez les paupières fermées.</p>`,
},
{
  slug: 'lumiere-rouge-ou-sauna-infrarouge', titre: 'Lumière rouge ou sauna infrarouge : les vraies différences', h1: 'Panneau de lumière rouge ou sauna infrarouge ?',
  desc: 'L’un éclaire, l’autre chauffe. Sensation, durée, place, prix et installation : comment choisir entre lumière rouge et sauna infrarouge.',
  resume: 'L’un éclaire, l’autre chauffe. On les confond à cause d’un mot.', produit: 'aurouge-duo',
  corps: `
<p class="chapo">Les deux contiennent le mot « infrarouge » et la ressemblance s’arrête presque là. Un sauna vous fait transpirer. Un panneau, non.</p>
<div class="def"><table><thead><tr><th></th><th>Panneau de lumière rouge</th><th>Sauna infrarouge</th></tr></thead><tbody><tr><td>Rayonnement</td><td>Rouge et proche infrarouge</td><td>Infrarouge, surtout lointain</td></tr><tr><td>Effet recherché</td><td>Une dose de lumière</td><td>De la chaleur</td></tr><tr><td>Sensation</td><td>Tiède, au plus</td><td>Transpiration</td></tr><tr><td>Durée</td><td>5 à 20 minutes</td><td>30 à 45 minutes, plus la chauffe</td></tr><tr><td>Place au sol</td><td>Environ 30 × 30 cm</td><td>Environ 1 m² ou plus</td></tr><tr><td>Installation</td><td>Une prise</td><td>Montage d’une cabine</td></tr><tr><td>Budget courant</td><td>600 à 2 000 €</td><td>1 800 à 5 000 €</td></tr></tbody></table></div>
<h2 id="sauna">Le sauna, si vous cherchez la chaleur</h2>
<p>Si ce que vous aimez est la détente d’une bonne suée, aucun panneau ne la remplacera. Il faut de la place, du temps, et une bonne tolérance à la chaleur. En cas de problème cardiaque, demandez l’avis de votre médecin.</p>
<h2 id="panneau">Le panneau, si vous manquez de temps</h2>
<p>Dix minutes avant la douche, sans préchauffage ni serviette trempée. C’est plus facile à tenir plusieurs fois par semaine, et ça passe dans un appartement.</p>
<h2 id="lampes-sauna">Les saunas « avec lumière rouge »</h2>
<p>Certaines cabines ajoutent des lampes rouges. Demandez l’irradiance à la distance où vous êtes assis. S’il s’agit d’un simple éclairage d’ambiance, le vendeur ne pourra pas répondre.</p>`,
},
{
  slug: 'installer-panneau-lumiere-rouge', titre: 'Où installer un panneau de lumière rouge chez soi', h1: 'Où installer son panneau, pièce par pièce',
  desc: 'Chambre, salle de sport, bureau, salle de bains : où poser un panneau de lumière rouge, quel espace prévoir et les erreurs à éviter.',
  resume: 'L’emplacement décide de votre régularité. Quelques règles et les erreurs classiques.', produit: 'aurouge-91',
  corps: `
<p class="chapo">Un panneau rangé dans un placard ne sert à rien. Le bon emplacement est celui où vous passez déjà chaque jour, avec une prise et un mètre libre devant.</p>
<h2 id="place">La place à prévoir</h2>
<p>Comptez 60 cm de large et environ un mètre de profondeur : l’épaisseur du panneau, 15 à 30 cm de distance, et vous. Laissez 10 cm derrière l’appareil pour que l’air circule.</p>
<h2 id="chambre">La chambre</h2>
<p>C’est l’endroit le plus simple pour une séance peau nue au réveil. Si vous dormez à deux, pensez que la lumière remplit toute la pièce.</p>
<h2 id="bureau">Le bureau ou la coiffeuse</h2>
<p>Idéal pour un panneau de 47 cm, à hauteur de visage. Ne travaillez pas sur écran en même temps : la lumière éblouit et vous oublierez de fermer les yeux.</p>
<h2 id="sport">Le coin sport</h2>
<p>Placez-le près du tapis. Les études qui ont trouvé un intérêt pour les muscles ont surtout éclairé la zone travaillée avant l’effort.</p>
<h2 id="sdb">La salle de bains : attention</h2>
<p>Un panneau LED courant n’est pas protégé contre les projections d’eau. Ne l’installez pas dans les volumes proches de la douche ou de la baignoire. Une chambre voisine est un meilleur choix.</p>
<h2 id="stabilite">Stabilité et enfants</h2>
<p>Un panneau de 11 kg qui bascule fait mal. Sol plat, pieds montés, câble plaqué au mur. Avec des enfants ou un gros chien, fixez-le ou rangez-le après usage.</p>
<h2 id="voisins">Et les voisins ?</h2>
<p>De nuit, une fenêtre éclairée en rouge vif intrigue. Tirez les rideaux.</p>`,
},
];
