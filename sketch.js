/**
 * HUB SCIENTIFIQUE : ASTROLABE v16.5
 * Dossier Technique : Hipparque vs Ptolémée
 * Version "Zéro Erreur" pour p5.js
 */

function setup() {
  noCanvas(); // Supprime le canvas J5 pour laisser place au HTML

  // 1. LES STYLES (Design Musée Scientifique)
  createElement('style', `
    body { background: #05050a; color: #e0e0e0; font-family: 'Inter', sans-serif; margin: 0; padding-bottom: 50px; }
    header { background: #0c0c14; padding: 25px; text-align: center; border-bottom: 2px solid #d4af37; position: sticky; top: 0; z-index: 100; box-shadow: 0 4px 20px rgba(0,0,0,0.5); }
    .nav-btn { background: #1a1a24; color: #d4af37; border: 1px solid #d4af37; padding: 12px 25px; cursor: pointer; margin: 5px; font-weight: bold; font-size: 1rem; text-transform: uppercase; transition: 0.3s; }
    .nav-btn:hover { background: #d4af37; color: black; }
    .nav-btn.active-btn { background: #d4af37; color: black; }
    
    .content-page { display: none; padding: 40px; max-width: 900px; margin: 80px auto 0; animation: fade 0.5s; }
    .active { display: block; }
    @keyframes fade { from {opacity: 0;} to {opacity: 1;} }

    .card { background: #11111b; border: 1px solid #222; padding: 30px; border-radius: 12px; margin-bottom: 40px; line-height: 1.7; }
    h1, h2, h3 { color: #d4af37; font-family: serif; margin-top: 0; }
    .evidence-box { border-left: 4px solid #d4af37; padding-left: 20px; font-style: italic; color: #bbb; margin: 20px 0; }
    
    .viewer { background: black; border: 1px solid #d4af37; aspect-ratio: 1/1; width: 100%; border-radius: 8px; overflow: hidden; margin: 20px 0; }
    iframe { width: 100%; height: 100%; border: none; }
    
    .img-placeholder { background: #222; border: 1px solid #444; color: #888; display: flex; align-items: center; justify-content: center; height: 200px; border-radius: 8px; font-size: 0.9rem; margin: 20px 0; }
    b { color: #d4af37; }
    ul { color: #bbb; }
    li { margin-bottom: 10px; }
  `);

  // 2. LA BARRE DE NAVIGATION
  let head = createElement('header');
  let b1 = createButton('LES SIMULATEURS').parent(head).addClass('nav-btn active-btn');
  let b2 = createButton('DOSSIER HIPPARQUE').parent(head).addClass('nav-btn');
  let b3 = createButton('DOSSIER PTOLÉMÉE').parent(head).addClass('nav-btn');
  let b4 = createButton('LEXIQUE').parent(head).addClass('nav-btn');

  // 3. LES PAGES DE CONTENU
  
  // -- PAGE 1 : LE SCANNER INTERACTIF --
  let labo = createDiv('').id('labo').addClass('content-page active');
  createElement('h2', '🔭 COMPARAISON DES MODÈLES CÉLESTES').parent(labo);
  
  let boxH = createDiv('').addClass('card').parent(labo);
  boxH.html('<h3>1. L\'Astrolabe d\'Hipparque (-130)</h3><p>Observez la <b>Précession</b> : les étoiles glissent lentement d\'un degré par siècle. C\'est la réalité brute, mesurée par l\'observation.</p>');
  createDiv('').addClass('viewer').parent(boxH).html('<iframe src="https://el1-sys.github.io/astrolabe_hipparque/"></iframe>'); // REMPLACER URL_HIPPARQUE

  let boxP = createDiv('').addClass('card').parent(labo);
  boxP.html('<h3>2. Le Système de Ptolémée (150)</h3><p>Observez les <b>Épicycles</b> : les planètes font des boucles complexes pour justifier l\'immobilité de la Terre. C\'est une illusion mathématique géniale.</p>');
  createDiv('').addClass('viewer').parent(boxP).html('<iframe src="https://el1-sys.github.io/astrolabe_ptolemee/"></iframe>'); // REMPLACER URL_PTOLEMEE

  // -- PAGE 2 : LE DOSSIER HIPPARQUE --
  let fHipp = createDiv('').id('fHipp').addClass('content-page');
  createElement('h2', '💎 LES FONDATIONS DE L\'ASTRONOMIE MODERNE').parent(fHipp);
  
  let c1 = createDiv('').addClass('card').parent(fHipp);
  c1.html(`
    <h3>La Découverte de la Précession</h3>
    <p>En comparant ses mesures à celles de ses prédécesseurs, Hipparque remarque un écart de 2 degrés sur l'étoile <b>Spica</b>. Il comprend que le ciel n'est pas fixe, mais que l'axe de la Terre bascule doucement comme celui d'une toupie.</p>
    <div class="evidence-box">La Conséquence : Les constellations se décalent lentement par rapport au Soleil au fil des siècles.</div>
  `);
  
  
  let c2 = createDiv('').addClass('card').parent(fHipp);
  c2.html(`
    <h3>Le Premier Catalogue d'Étoiles</h3>
    <p>C'est son œuvre majeure. Hipparque liste 850 étoiles, mesurant leur position et classant leur éclat selon 6 magnitudes. Ce catalogue est la base de toute la cartographie céleste.</p>
  `);

  // -- PAGE 3 : LE DOSSIER PTOLÉMÉE --
  let fPto = createDiv('').id('fPto').addClass('content-page');
  createElement('h2', '🌀 L\'UNIVERS GÉOCENTRIQUE DE PTOLÉMÉE').parent(fPto);
  
  let c3 = createDiv('').addClass('card').parent(fPto);
  c3.html(`
    <h3>Sauver les Apparences : L'Épicycle</h3>
    <p>Ptolémée refuse de faire bouger la Terre. Pour expliquer que les planètes semblent parfois reculer (mouvement rétrograde), il imagine une géométrie complexe : l'<b>Épicycle</b>.</p>
    <div class="evidence-box">Le Principe : La planète tourne sur un petit cercle, qui tourne lui-même sur un grand cercle (le déférent) autour de la Terre.</div>
  `);
  
  
  let c4 = createDiv('').addClass('card').parent(fPto);
  c4.html(`
    <h3>L'Almageste : Le Dogme</h3>
    <p>Son traité, l'Almageste, est une encyclopédie mathématique si parfaite qu'elle figera l'astronomie pendant 1400 ans. Son modèle géocentrique, bien que faux physiquement, permettait de prédire la position des planètes à la minute près.</p>
  `);

  // -- PAGE 4 : LE LEXIQUE --
  let lex = createDiv('').id('lex').addClass('content-page');
  createElement('h2', '📖 LEXIQUE TECHNIQUE').parent(lex);
  let c5 = createDiv('').addClass('card').parent(lex);
  c5.html(`
    <ul>
      <li><b>Rete :</b> La grille mobile représentant le ciel étoilé. C'est le "cœur" de l'astrolabe.</li>
      <li><b>Écliptique :</b> Le cercle décalé qui représente le chemin annuel du Soleil.</li>
      <li><b>Tympan :</b> La plaque fixe gravée selon la latitude de l'observateur (Rhodes pour Hipparque).</li>
      <li><b>Équante :</b> Le point mathématique imaginaire inventé par Ptolémée pour uniformiser la vitesse des planètes. C'est l'ultime "patch" de son modèle.</li>
    </ul>
  `);

  // 4. LOGIQUE DE NAVIGATION (Simplifiée et blindée)
  const btns = [b1, b2, b3, b4];
  const pages = ['labo', 'fHipp', 'fPto', 'lex'];

  // On attache les événements à la fin pour être sûr que tout est chargé
  btns.forEach((btn, i) => {
    btn.mousePressed(() => {
      // Gérer l'état actif des boutons
      btns.forEach(b => b.removeClass('active-btn'));
      btn.addClass('active-btn');
      
      // Gérer l'affichage des pages
      selectAll('.content-page').forEach(p => p.removeClass('active'));
      select('#' + pages[i]).addClass('active');
      
      // Scroll automatique vers le haut
      window.scrollTo(0, 0);
    });
  });
}