/* M.A.M.A — Un site statique, sans dépendance ni serveur.
   Pour changer les textes et photos, modifier la configuration AGENTS ci-dessous. */

const AGENTS = {
  adelinouch: {
    prenom: 'Adeline', alias: 'Adelinouch', dossier: 'A-001',
    question: {
      title: "Quel est l'équipement indispensable de l'agente Adelinouch pour une mission réussie ?",
      choices: [
        'Une belle paire de baskets, une bonne playlist et ses potes.',
        "Un plaid, des pantoufles, sa console et surtout… qu'on lui foute la paix.",
        'Les deux. Tout dépend de son niveau de batterie sociale.'
      ],
      multiple: false,
      correctChoice: 2,
      acceptedReactions: [
        {
          title: 'MODE SOCIABLE ACTIVÉ',
          text: 'La Direction valide. Mais attention, cette agente peut disparaître des radars sans préavis pour rejoindre son canapé.'
        },
        {
          title: 'MODE ERMITE DÉTECTÉ',
          text: 'Toute tentative de sortie non sollicitée pourrait être ignorée. La Direction recommande de ne pas insister.'
        },
        {
          title: 'PROFIL ADELINOUCH CONFIRMÉ !',
          text: "L'agente dispose de deux modes parfaitement opérationnels : reine de la soirée ou reine du canapé. Le basculement entre les deux reste totalement imprévisible."
        }
      ]
    },
    archive: [
      {
        image: 'assets/adeline-photo-classe.webp',
        tag: 'PREUVE 001 — ORIGINE DU DOSSIER',
        title: 'Une rencontre diplomatiquement compliquée',
        text: 'Collège Raoul Dufy, Le Havre, classe de 5e. À l’époque, toi et tes copines ne pouviez pas me piffrer. Motif : je traînais avec Mélanie, classée dans les archives sous le nom de « racaille pouf ». Les services de renseignement s’étaient manifestement trompés sur mon compte. 👀'
      },
      {
        image: 'assets/adeline-archive-02.webp',
        focusOnFaces: true,
        tag: 'PREUVE 002 — COMPORTEMENTS INEXPLIQUÉS',
        title: 'Niveau de sérieux : proche de zéro',
        text: 'Plusieurs documents attestent de comportements particulièrement douteux. Les enquêtrices n’ont toujours pas compris ce que nous étions en train de faire.'
      },
      {
        image: 'assets/adeline-photo-voyage.webp',
        tag: 'PREUVE 003 — CARRIÈRE INTERNATIONALE',
        title: 'Une agente qui a fait du chemin',
        text: 'Depuis le collège, l’agente Adelinouch a parcouru du chemin, voyagé, découvert de nouveaux horizons et constitué un réseau relationnel particulièrement solide. La Direction est impressionnée.'
      },
      {
        image: 'assets/adeline-archive-03.webp',
        tag: 'PREUVE 004 — LOYAUTÉ EXCEPTIONNELLE',
        title: 'Une présence qui ne s’est jamais démentie',
        text: 'Malgré un recrutement initial très hostile, nous ne nous sommes finalement jamais quittées. L’agente a notamment assuré un suivi rigoureux de mes nombreuses histoires de cœur. Service après-vente irréprochable.'
      }
    ],
    personal: `Quand je repense à notre rencontre en 5e, je me dis qu’on était vraiment mal parties !\n\nEt pourtant, depuis ce jour-là, tu n’as jamais vraiment quitté ma vie.\n\nTu as été là pour mes histoires de cœur, mes doutes, mes moments heureux et probablement quelques décisions discutables. J’ai aussi eu la chance de connaître tes parents, des personnes formidables, et cette maison du Havre qui fait partie de nos souvenirs, avec Iroise aussi, qui restera forcément liée à cette période de nos vies.\n\nTu as grandi, voyagé, construit tellement de choses. Et malgré les années et les kilomètres, notre amitié est toujours là.\n\nFinalement, heureusement que tu ne pouvais pas me piffrer ! ❤️`,
    finalLine: 'Parce que je ne m’imagine pas vivre ce moment sans toi à mes côtés.',
    mention: 'Pour sa loyauté légendaire, sa patience face aux histoires de cœur et son aptitude exceptionnelle à rester dans ma vie.'
  },
  bloup: {
    prenom: 'Anaïs', alias: 'Bloup', dossier: 'B-002',
    question: {
      title: 'Comment reconnaît-on qu’une situation a profondément choqué l’agente Bloup ?',
      choices: [
        'Elle crie immédiatement.',
        'Elle lève UN seul sourcil.',
        'Elle rédige une plainte de 12 pages.'
      ],
      multiple: true,
      reaction: 'PROFIL BLOUP CONFIRMÉ. Les trois réponses sont exactes. La Direction confirme qu’un simple choc peut déclencher une réaction sonore, faciale ET administrative.',
      incorrectReactions: {
        0: "Tu as identifié le système d'alarme sonore. Mais tu oublies deux autres fonctionnalités particulièrement redoutables.",
        1: "Le sourcil légendaire a bien été identifié. Mais attention, Bloup dispose d'un arsenal de réactions beaucoup plus développé.",
        2: "Le service juridique confirme cette possibilité. Mais l'agente possède également des moyens d'expression nettement plus rapides.",
        '0,1': "Cri et sourcil : combinaison redoutable. Il manque toutefois la phase administrative.",
        '0,2': "Tu as identifié le vacarme et la procédure judiciaire. Mais tu as oublié son arme la plus silencieuse…",
        '1,2': "Le sourcil juge, la plainte condamne. Mais il manque encore le signal d'alerte sonore."
      }
    },
    archive: [
      {
        image: 'assets/anais-archive-01.webp',
        tag: 'PREUVE 001 — PREMIER CONTACT',
        title: 'Lycée François Ier, Le Havre',
        text: 'Tout commence en classe de première. Une Mathilde particulièrement investie dans l’art d’embêter sa camarade. Résultat : une concentration proche de zéro et des fous rires beaucoup trop fréquents.'
      },
      {
        image: 'assets/anais-photo-sourcil.webp',
        focusOnFaces: true,
        tag: 'PREUVE 002 — COMMUNICATION NON VERBALE',
        title: 'Le pouvoir du regard',
        text: 'L’agente Bloup possède une compétence rare : faire comprendre son niveau de désapprobation sans prononcer un mot. Un seul sourcil suffit. La Direction recommande de ne jamais la provoquer inutilement.'
      },
      {
        image: 'assets/anais-photo-retrouvailles.webp',
        tag: 'PREUVE 003 — RÉINTÉGRATION DE LA CELLULE',
        title: 'Une reconnexion réussie',
        text: 'Après une interruption des communications à la fin du lycée, l’agente Adelinouch a joué un rôle déterminant dans le rétablissement du contact. La cellule a pu reprendre ses opérations.'
      },
      {
        image: 'assets/anais-archive-04.webp',
        tag: 'PREUVE 004 — COMPLICITÉ RETROUVÉE',
        title: 'Une agente qu’on ne perd plus',
        text: 'Malgré quelques années hors radar, les retrouvailles ont confirmé que certaines connexions résistent parfaitement au temps. La Direction recommande de maintenir celle-ci à durée indéterminée.'
      }
    ],
    personal: `Quand je repense à nos années lycée, je me souviens surtout de nos fous rires.

Après le lycée, on a fini par se perdre de vue. Et puis il y a eu Adeline, qui a réussi à nous remettre sur le même chemin. Et j’en suis vraiment heureuse.

Parce qu’au-delà de tes vocaux interminables et de ton sourcil qui part en cacahuète, il y a surtout quelqu’un qui compte énormément pour moi.

Tu es une personne intelligente, formidable, avec tellement de belles qualités, même si tu ne t’en rends pas toujours compte. Et quand je regarde tout ce que tu as construit, je me dis que tu peux vraiment être fière de toi.

Je sais que professionnellement, la période n’est pas forcément simple en ce moment. Mais ça n’enlève absolument rien à tout ce que tu as accompli, ni à la personne que tu es. Tu as construit une très belle vie, et surtout une famille formidable, que j’aime plus que tout et dont je suis tellement heureuse de faire partie à ma façon.

Certaines amitiés connaissent des parenthèses. Je suis heureuse que la nôtre ait repris, et je n’ai aucune intention de te laisser repartir !

D’ailleurs, puisque le marché de l’emploi est un peu compliqué en ce moment, la Direction générale de la M.A.M.A a décidé de prendre les choses en main.

J’ai le plaisir de t’annoncer que je t’offre officiellement un CDI d’amitié.

Poste à pourvoir immédiatement, sans période d’essai, sans possibilité de rupture conventionnelle et avec renouvellement automatique des fous rires, des confidences et des vocaux de 14 minutes.

Contrat à durée indéterminée. Et cette fois, c’est vraiment pour la vie. ❤️`,
    finalLine: 'Parce que nos chemins se sont retrouvés, et que je veux absolument t’avoir à mes côtés pour cette nouvelle aventure.',
    mention: 'Pour sa compétence en communication vocale longue durée, son sourcil expressif homologué et sa fidélité retrouvée à la cellule.'
  }
};

const COMMON_QUESTIONS = [
  {
    eyebrow: 'DOSSIER DE LOYAUTÉ',
    title: 'Quand un message commence par « LES FILLES !!! », quelle est la procédure ?',
    choices: [
      'Attendre quelques heures, ça peut patienter.',
      'Ouvrir WhatsApp immédiatement.',
      'Appeler les secours et préparer du pop-corn.',
      'Répondre « QUOI ??? » avant même de lire.'
    ],
    multiple: false,
    correctChoice: 1,
    reaction: 'Réponse enregistrée. Le Haut Commandement prend note. Ton niveau de réactivité sera ajouté à ton dossier.',
    incorrectReactions: {
      0: "Quelques heures ?! L'agente vient officiellement d'être placée sous surveillance. La M.A.M.A n'a manifestement pas la même définition du mot URGENCE.",
      2: "On apprécie l'enthousiasme, mais les pompiers ont demandé à ne plus être contactés pour nos histoires de cul.",
      3: "Très belle démonstration de panique anticipée. En revanche, lire le message AVANT de déclencher une crise serait une piste intéressante."
    }
  },
  {
    eyebrow: 'LE PROTOCOLE AUDIO',
    title: 'Un message vocal de 14 minutes commence par « Alors attends, je vais essayer de faire court ». Que conclut-on ?',
    choices: [
      'Une urgence nationale.',
      'Un énorme ragot.',
      'Une déclaration de guerre.',
      'C’est juste Bloup, tout va bien.'
    ],
    multiple: false,
    correctChoice: 3,
    reaction: 'Selon l’article 2 du règlement intérieur, la durée maximale a été dépassée de 11 minutes. Une dérogation exceptionnelle est à l’étude.',
    incorrectReactions: {
      0: "Le ministère de l'Intérieur a été contacté. Il refuse désormais de prendre nos appels.",
      1: "Hypothèse crédible. Mais avec Bloup, 14 minutes peuvent aussi simplement servir à expliquer ce qu'elle a mangé hier midi.",
      2: "La mobilisation générale a été annulée. Il s'agissait finalement d'un problème de livraison de colis."
    }
  }
];

const app = document.getElementById('app');
const params = new URLSearchParams(location.search);
const requestedAgent = (params.get('agent') || '').toLowerCase();
const agentKey = Object.prototype.hasOwnProperty.call(AGENTS, requestedAgent) ? requestedAgent : 'adelinouch';
const agent = AGENTS[agentKey];

const state = {
  screen: 1,
  codeFailures: 0,
  codeNotice: null,
  protocolAccepted: false,
  questionIndex: 0,
  selections: [],
  feedback: '',
  archiveIndex: 0,
  groupIndex: 0,
  noMoves: 0,
  loadingProgress: 0,
  loadingDone: false
};

const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
const escapeHtml = str => String(str).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
const button = (text, id, type='primary', extra='') => `<button type="button" class="btn btn-${type} ${extra}" id="${id}">${text}</button>`;
const pick = id => document.getElementById(id);
const on = (id, event, callback) => {const e=pick(id);if(e)e.addEventListener(event,callback)};
function makeHeader(eyebrow,title,subtitle=''){
  return `<div class="eyebrow">${eyebrow}</div><h1 class="screen-title">${title}</h1>${subtitle ? `<p class="lead">${subtitle}</p>` : ''}`;
}
function show(html){app.innerHTML=`<section class="screen">${html}</section>`;}
function setScreen(screen){
  state.screen=screen;
  render();
  window.scrollTo({top:0,behavior:'instant'});
}
function render(){
  pick('step-indicator').textContent=`${String(state.screen).padStart(2,'0')} / 10`;
  pick('progress-fill').style.width=`${state.screen*10}%`;
  const screens=[screenIntro,screenAccess,screenProtocol,screenQuiz,screenAnalyze,screenArchive,screenShared,screenTransmission,screenReveal,screenCertificate];
  screens[state.screen-1]();
}

/* 1 — Intro, sans image personnelle */
function screenIntro(){
  show(`<div class="intro">
    <div>
      <div class="eyebrow">M.A.M.A / DIRECTION GÉNÉRALE</div>
      <div class="intro-topline"><span class="badge">🚨 ULTRA CONFIDENTIEL 🚨</span></div>
      <h1 class="intro-title">ALERTE !!!<br><em>NOUVELLE MISSION</em></h1>
      <p class="intro-sub">Agente ${agent.alias}, <strong>ceci n'est pas un exercice.</strong></p>
    </div>
    <div class="secret-folder" aria-label="Dossier secret scellé">
      <div class="folder-shape"><span class="folder-stamp">TOP SECRET</span><span class="folder-lock">🔒</span></div>
    </div>
    <div>
      <p class="intro-sub">Le Haut Commandement a besoin de toi !</p>
      <p>Le Haut Commandement de la M.A.M.A requiert immédiatement ta présence pour une opération de la plus haute importance.</p>
      <p><strong>Niveau de confidentialité : MAXIMAL !</strong></p>
    </div>
    <div>${button('Entrer dans le QG →','intro-enter','wasabi','btn-block')}
    <p class="intro-footnote italic">Toute fuite d'information fera l'objet d'un regard désapprobateur.</p></div>
  </div>`);
  on('intro-enter','click',()=>setScreen(2));
}

/* 2 — LARDON */
function screenAccess(){
  show(`<div class="card">
    ${makeHeader('IDENTIFICATION RÉGLEMENTAIRE','Contrôle d’accès','Avant de consulter les documents classifiés, merci de prouver que tu appartiens bien à la cellule.')}
    <h2 class="archive-heading spaced">Quel est le code réglementaire de confirmation des agentes ?</h2>
    <form id="code-form" autocomplete="off">
      <label class="form-label" for="secret-input">6 caractères</label>
      <div class="secret-code-field">
        <input id="secret-input" class="secret-code" type="text" inputmode="text" maxlength="6" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder=" " aria-label="Code secret à six lettres"${state.codeNotice?.type==='error'?' aria-invalid="true"':''} required>
        <span class="secret-code-dots" aria-hidden="true"><span>•</span><span>•</span><span>•</span><span>•</span><span>•</span><span>•</span></span>
      </div>
      <div class="btn-row">${button('Déverrouiller le dossier →','code-submit','primary','btn-block')}</div>
    </form>
    ${state.codeNotice?`<div class="notice ${state.codeNotice.type}" role="${state.codeNotice.type==='success'?'status':'alert'}">${escapeHtml(state.codeNotice.text)}</div>`:''}
    ${state.codeFailures>=2?'<div class="notice"><strong>Indice :</strong> six lettres, une grande valeur administrative et un potentiel gastronomique incontestable.</div>':''}
    ${state.codeFailures>=3?`<p class="helper">La Direction est exceptionnellement clémente : le mot commence par L et se termine par ON. <button id="code-help" type="button" class="no-consent">Je réclame une dérogation</button></p>`:''}
  </div>`);
  const form=pick('code-form');
  on('secret-input','input',e=>e.target.removeAttribute('aria-invalid'));
  form.addEventListener('submit',e=>{
    e.preventDefault();
    const value=pick('secret-input').value.trim().toUpperCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
    if(value==='LARDON'){setScreen(3);return;}
    state.codeFailures++;
    state.codeNotice={type:'error',text:'Code refusé. La Direction commence à douter de ton ancienneté.'};
    render();
    pick('secret-input')?.focus();
  });
  on('code-submit','click',e=>{e.preventDefault();form.requestSubmit()});
  on('code-help','click',()=>{
    state.codeNotice={type:'success',text:'Dérogation accordée. Le code est LARDON. Entre-le ci-dessus et nous oublierons cet incident.'};
    render();
    pick('secret-input').focus();
  });
}

/* 3 — Consentement et tampon */
function screenProtocol(){
  show(`<div class="card">
    <div class="eyebrow">AVANT DE POURSUIVRE…</div>
    <h1 class="screen-title small">Accord de confidentialité</h1>
    <div class="paper">
      <p>En acceptant cette mission, tu reconnais que la Direction générale de la M.A.M.A est autorisée à :</p>
      <ul class="term-list">
        <li><label class="check-line"><input type="checkbox" autocomplete="off"><span>Ressortir des archives que tu pensais disparues.</span></label></li>
        <li><label class="check-line"><input type="checkbox" autocomplete="off"><span>Poser des questions dont les réponses ne serviront probablement à rien.</span></label></li>
        <li><label class="check-line"><input type="checkbox" autocomplete="off"><span>Analyser ton comportement avec des méthodes scientifiquement douteuses.</span></label></li>
      </ul>
      <label class="check-line protocol-confirmation" for="protocol-check"><input id="protocol-check" type="checkbox" autocomplete="off"><span>J'ai lu les conditions. Enfin, plus ou moins.</span></label>
      <div class="protocol-stamp-area" id="protocol-stamp-area" aria-live="polite"></div>
    </div>
    <div class="btn-row">${button('J’accepte les conséquences →','protocol-submit','wasabi','btn-block')}</div>
  </div>`);
  const submit=pick('protocol-submit');submit.disabled=true;
  const checks=Array.from(app.querySelectorAll('.paper input[type="checkbox"]'));
  checks.forEach(check=>{
    check.checked=false;
    check.addEventListener('change',()=>{submit.disabled=!checks.every(item=>item.checked)});
  });
  on('protocol-submit','click',()=>{
    if(state.protocolAccepted){state.questionIndex=0;state.selections=[];state.feedback='';setScreen(4);return;}
    state.protocolAccepted=true;
    submit.disabled=true;
    checks.forEach(check=>{check.disabled=true});
    pick('protocol-stamp-area').innerHTML='<span class="stamp">PROTOCOLE<br>VALIDÉ</span>';
    submit.textContent='Accéder aux épreuves →';
    submit.disabled=false;

  });
}

/* 4 — 3 questions, la dernière spécifique à l'agente */
function getQuestion(){return state.questionIndex<2?COMMON_QUESTIONS[state.questionIndex]:{...agent.question,eyebrow:`SPÉCIALE ${agent.alias.toUpperCase()}`};}
function isQuizAnswerCorrect(question){
  return question.multiple
    ? state.selections.length===question.choices.length
    : state.selections[0]===(question.correctChoice ?? 0);
}
function quizResponse(question,correct){
  const acceptedReaction=question.acceptedReactions?.[state.selections[0]];
  if(acceptedReaction)return acceptedReaction.text;
  return correct ? question.reaction : question.incorrectReactions[state.selections.join(',')];
}
function screenQuiz(){
  const question=getQuestion();
  const index=state.questionIndex;
  const acceptedReaction=question.acceptedReactions?.[state.selections[0]];
  const validated=Boolean(state.feedback)&&(isQuizAnswerCorrect(question)||Boolean(acceptedReaction));
  const choices=question.choices.map((choice,i)=>`
    <button type="button" class="choice ${state.selections.includes(i)?'selected':''}" data-choice="${i}" data-multi="${question.multiple}" aria-pressed="${state.selections.includes(i)}" ${validated?'disabled':''}>
      <span class="fake-radio"></span><span>${escapeHtml(choice)}</span>
    </button>`).join('');
  show(`<div class="quiz-wrap card">
    <div class="eyebrow">ÉPREUVES DE SÉLECTION</div>
    ${index===0?'<p class="helper italic quiz-timing">⏱ Tu as 2 secondes pour répondre à chaque question et prouver ton identité ! (Bon, techniquement, tu as tout ton temps.) Mais ça casse un peu le suspense.</p>':''}
    <div class="quiz-meta"><strong>Question ${index+1}/3</strong><div class="quiz-line"><span style="width:${(index+1)/3*100}%"></span></div></div>
    <span class="badge">${question.eyebrow}</span>
    <h1 class="quiz-prompt">${escapeHtml(question.title)}</h1>
    ${question.multiple?'<p class="helper">Plusieurs réponses possibles.</p>':''}
    <div class="choice-grid">${choices}</div>
    ${state.feedback?`<div class="${validated?'quiz-feedback':'notice error'}" role="status">${acceptedReaction?`<strong>${escapeHtml(acceptedReaction.title)}</strong><br>`:''}${escapeHtml(state.feedback)}</div>`:''}
    ${validated?button(index===2?'Terminer mon évaluation →':'Question suivante →','quiz-next','primary','btn-block'):button('Valider ma réponse','quiz-submit','primary','btn-block')}
  </div>`);
  if(!validated){
    document.querySelectorAll('[data-choice]').forEach(el=>el.addEventListener('click',()=>{
      const n=Number(el.dataset.choice);
      if(question.multiple){state.selections=state.selections.includes(n)?state.selections.filter(x=>x!==n):[...state.selections,n].sort()}
      else state.selections=[n];
      state.feedback='';
      render();
      app.querySelector(`[data-choice="${n}"]`).focus({preventScroll:true});
    }));
    const submit=pick('quiz-submit');submit.disabled=state.selections.length===0;
    on('quiz-submit','click',()=>{
      const correct=isQuizAnswerCorrect(question);
      state.feedback=quizResponse(question,correct);
      render();
      (pick('quiz-next') || pick('quiz-submit')).focus();
    });
  }else{
    on('quiz-next','click',()=>{
      if(index===2){state.loadingDone=false;state.loadingProgress=0;setScreen(5);return;}
      state.questionIndex++;state.selections=[];state.feedback='';render();window.scrollTo({top:0,behavior:'instant'});
    });
  }
}

/* 5 — Analyse factice, sans prise de données */
function screenAnalyze(){
  show(`<div class="analyzer">
    <div class="eyebrow">M.A.M.A / UNITÉ D’ÉVALUATION</div>
    <h1 class="screen-title small">Analyse du profil en cours...</h1>
    <p>Veuillez ne pas débrancher l'agente pendant la procédure.</p>
    <div class="analyzer-track"><div id="analysis-bar" class="analyzer-bar" style="width:${state.loadingProgress}%"></div></div>
    <div id="analysis-number" class="analyzer-nb">${state.loadingProgress} %</div>
    <p id="analysis-caption" class="analyzer-note" role="status">Vérification des antécédents M.A.M.A…</p>
    <div class="analyzer-results">
      <div><b>✓</b> Loyauté : confirmée</div>
      <div><b>✓</b> Humour discutable : confirmé</div>
      <div><b>✓</b> Capacité à supporter Mathilde : exceptionnelle</div>
      <div><b>?</b> Analyse de la stabilité mentale : résultat incertain</div>
    </div>
    <div id="analysis-result" class="notice success" style="display:${state.loadingDone?'block':'none'}"><strong>PROFIL VALIDÉ. CONTRE TOUTE ATTENTE.</strong></div>
    ${button('Voir mon dossier confidentiel →','analysis-next','wasabi','btn-block')}
  </div>`);
  pick('analysis-next').disabled=!state.loadingDone;
  on('analysis-next','click',()=>{state.archiveIndex=0;setScreen(6)});
  if(!state.loadingDone){runAnalysis();}
}
let analysisRunning=false;
async function runAnalysis(){
  if(analysisRunning)return;
  analysisRunning=true;
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const steps=reduced?[[100,'Analyse terminée.']]:[
    [13,'Lecture des dossiers sensibles…'],[37,'Évaluation du sens de l’humour…'],
    [62,'Tentative de comptage des vocaux…'],[83,'Vérification des antécédents…'],
    [97,'Un instant…'],[82,'Vérification de l’état du dernier neurone…'],
    [97,'Recalcul en cours. Oui, encore.'],[100,'Analyse terminée. Contre toute attente.']
  ];
  for(const [amount,caption] of steps){
    await sleep(reduced?30:(amount===82?2600:2100));
    if(state.screen!==5){analysisRunning=false;return;}
    state.loadingProgress=amount;
    if(pick('analysis-bar'))pick('analysis-bar').style.width=amount+'%';
    if(pick('analysis-number'))pick('analysis-number').textContent=amount+' %';
    if(pick('analysis-caption'))pick('analysis-caption').textContent=caption;
  }
  if(state.screen===5){state.loadingDone=true;pick('analysis-result').style.display='block';pick('analysis-next').disabled=false;}
  analysisRunning=false;
}

/* 6 — Pièces à conviction individuelles */
function screenArchive(){
  const entry=agent.archive[state.archiveIndex];
  show(`<div class="card archive-card">
    <div class="eyebrow">ARCHIVES CONFIDENTIELLES</div>
    <h1 class="screen-title small">Les pièces à conviction</h1>
    <div class="archive-counter">Archive ${state.archiveIndex+1} sur ${agent.archive.length} · Agente ${agent.alias}</div>
    <figure class="archive-photo${entry.focusOnFaces?' archive-photo-faces':''}"><img src="${entry.image}" alt="Souvenir des archives de l'agente ${agent.alias}" loading="eager"><button class="photo-button" type="button" id="enlarge-photo">Agrandir ↗</button></figure>
    <div class="archive-details">
      <div class="archive-caption"><span class="evidence-label">${entry.tag}</span><h2 class="archive-heading">${entry.title}</h2><p class="archive-text">${escapeHtml(entry.text)}</p></div>
      <div class="archive-nav">${state.archiveIndex>0?button('← Précédente','archive-prev','outline'):''}${button(state.archiveIndex===3?'Voir les archives de la cellule →':'Preuve suivante →','archive-next','primary')}</div>
    </div>
  </div>`);
  on('archive-prev','click',()=>{state.archiveIndex--;render();window.scrollTo({top:0,behavior:'instant'})});
  on('archive-next','click',()=>{if(state.archiveIndex===3){state.groupIndex=0;setScreen(7)}else{state.archiveIndex++;render();window.scrollTo({top:0,behavior:'instant'})}});
  on('enlarge-photo','click',()=>openPhoto(entry.image,'Souvenir des archives de la M.A.M.A'));
}

/* 7 — Groupe puis mot intime */
function screenShared(){
  if(state.groupIndex===0){
    show(`<div class="card archive-card">
      <div class="eyebrow">ARCHIVES HISTORIQUES DE LA CELLULE</div>
      <h1 class="screen-title small">Opération camouflage ratée</h1>
      <figure class="archive-photo"><img src="assets/mama-archive-01.webp" alt="Photo historique des trois amies devant un décor de palmiers"><button id="group-zoom" class="photo-button" type="button">Agrandir ↗</button></figure>
      <div class="archive-details">
        <p class="lead spaced">Trois agentes. Des années de missions. Une efficacité parfois discutable, mais une fidélité à toute épreuve.</p>
        ${button('Consulter l’archive suivante →','group-next','primary','btn-block')}
      </div>
    </div>`);
    on('group-next','click',()=>{state.groupIndex=1;render();window.scrollTo({top:0,behavior:'instant'})});
    on('group-zoom','click',()=>openPhoto('assets/mama-archive-01.webp','Les trois amies devant un décor de palmiers'));
  }else{
    const photo=agentKey==='adelinouch'
      ? {src:'assets/adeline-archive-iroise.webp',alt:'Deux amies embrassent un chat gris'}
      : {src:'assets/mama-archive-repas.webp',alt:'Les trois amies avec un enfant autour d’une table'};
    show(`<div class="card archive-card${agentKey==='bloup'?' archive-card-align-top':''}">
      <div class="eyebrow">ARCHIVES HISTORIQUES DE LA CELLULE</div>
      <h1 class="screen-title small">Certaines choses ne changent pas.</h1>
      <figure class="archive-photo"><img src="${photo.src}" alt="${photo.alt}"><button id="group-zoom" class="photo-button" type="button">Agrandir ↗</button></figure>
      <div class="archive-details">
        <div class="group-soft spaced"><p class="heart-note">${escapeHtml(agent.personal)}</p></div>
        ${button('Continuer ♥','group-next','primary','btn-block spaced')}
      </div>
    </div>`);
    on('group-next','click',()=>{state.loadingProgress=0;state.loadingDone=false;setScreen(8)});
    on('group-zoom','click',()=>openPhoto(photo.src,photo.alt));
  }
}

/* 8 — Suspense et ouverture de l'ordre */
function screenTransmission(){
  show(`<div class="analyzer">
    <div class="eyebrow">TRANSMISSION SÉCURISÉE</div>
    <h1 class="screen-title small">Décryptage de la mission finale</h1>
    <p>Transmission d’un ordre de mission classé au plus haut niveau.</p>
    <div class="analyzer-track"><div class="analyzer-bar" id="transmission-bar" style="width:${state.loadingProgress}%"></div></div>
    <div class="analyzer-nb" id="transmission-number">${state.loadingProgress} %</div>
    <p id="transmission-caption">Vérification des autorisations…</p>
    <div class="notice" style="display:none" id="transmission-note">Alerte : le niveau d'importance de cette mission dépasse les capacités habituelles du système.</div>
    ${button('Ouvrir l’ordre de mission <span class="transmission-icon" aria-hidden="true">✉</span>','transmission-next','wasabi','btn-block')}
  </div>`);
  pick('transmission-next').disabled=!state.loadingDone;
  on('transmission-next','click',()=>{state.noMoves=0;setScreen(9)});
  if(!state.loadingDone)runTransmission();
}
let transmissionRunning=false;
async function runTransmission(){
  if(transmissionRunning)return;transmissionRunning=true;
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  for(const value of (reduced?[99]:[12,43,78,99])){
    await sleep(reduced?30:2100);
    if(state.screen!==8){transmissionRunning=false;return;}
    state.loadingProgress=value;
    pick('transmission-bar').style.width=value+'%';
    pick('transmission-number').textContent=value+' %';
  }
  if(state.screen===8){
    state.loadingDone=true;pick('transmission-caption').textContent='Dernière vérification… Oh. C’est sérieux, en fait.';
    pick('transmission-note').style.display='block';pick('transmission-next').disabled=false;
  }
  transmissionRunning=false;
}

/* 9 — Surprise finale */
function screenReveal(){
  show(`<div class="reveal">
    <div class="eyebrow">MESSAGE STRICTEMENT PERSONNEL</div>
    <div style="font-size:38px" aria-hidden="true">💌</div>
    <p class="reveal-intro">Bon, on arrête les conneries deux minutes.</p>
    <h1 class="screen-title">${agent.alias}, veux-tu être ma <span class="highlight-word">témoin de mariage</span> ?</h1>
    <p class="lead" style="margin-left:auto;margin-right:auto">${agent.finalLine}</p>
    <div class="yesno">
      ${button('OUIIIII !!! ♥','answer-yes','pink','btn-block')}
      <div class="no-playground" id="no-playground"><button type="button" id="answer-no" class="no-button">Non, désolée.</button></div>
      <div class="escape-note" id="escape-note" role="status"></div>
      <button type="button" class="no-consent" id="think-answer" ${state.noMoves<3?'hidden':''}>J’ai besoin d’y réfléchir</button>
    </div>
  </div>`);
  on('answer-yes','click',()=>{setScreen(10);confettiBurst()});
  on('think-answer','click',()=>showThinkMessage());
  const no=pick('answer-no');
  let lastMove=0;
  function escapeNo(e){
    const now=Date.now();if(now-lastMove<240)return;lastMove=now;
    if(e&&e.type==='pointerdown'){e.preventDefault();}
    state.noMoves++;
    const zone=pick('no-playground');
    const w=zone.clientWidth,h=zone.clientHeight;
    const width=no.offsetWidth,height=no.offsetHeight;
    const safeX=Math.max(0,w-width-12),safeY=Math.max(0,h-height-10);
    no.style.left=`${6+Math.random()*safeX}px`;
    no.style.top=`${5+Math.random()*safeY}px`;
    no.style.transform='none';
    pick('escape-note').textContent=['Ce choix n’est pas disponible.','Tu as dû mal cliquer.','Le Haut Commandement désapprouve.','Bon, c’est gênant là.'][Math.min(state.noMoves-1,3)];
    if(state.noMoves>=3)pick('think-answer').hidden=false;
  }
  no.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')escapeNo(e)});
  no.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse')escapeNo(e)});
  no.addEventListener('click',e=>{e.preventDefault();if(e.detail===0)showThinkMessage();else escapeNo(e)});
}
function showThinkMessage(){
  show(`<div class="card center">
    <div class="eyebrow">MESSAGE PERSONNEL</div>
    <h1 class="screen-title">Bien sûr, prends ton temps ♥</h1>
    <p class="lead">La mission est importante, et j’aimerais que tu répondes comme tu en as envie. Tu peux revenir quand tu veux.</p>
    <div class="btn-row">${button('Revenir à la question','back-reveal','primary')}${button('Envoyer un message à Mathilde','share-think','outline')}</div>
  </div>`);
  on('back-reveal','click',()=>setScreen(9));
  on('share-think','click',()=>{
    const message='Coucou Mathilde ! J’ai ouvert mon dossier M.A.M.A et j’aimerais qu’on parle de ta question ❤️';
    window.open('https://wa.me/33676349089?text='+encodeURIComponent(message),'_blank','noopener,noreferrer');
  });
}

/* 10 — Attestation Canvas téléchargeable */
function screenCertificate(){
  show(`<div class="card certificate-card">
    ${makeHeader('MISSION ACCEPTÉE ✓','Félicitations, agente '+agent.alias+' !','La Direction générale de la M.A.M.A te délivre ton attestation officielle. Document totalement authentique. Selon moi-même.')}
    <div class="certificate-wrap"><canvas id="certificate-canvas" width="1000" height="1270" role="img" aria-label="Attestation officielle de témoin de mariage de ${agent.prenom}"></canvas></div>
    <div class="certificate-actions">
    <div class="btn-row">
      ${button('↓ Enregistrer mon attestation','download-certificate','primary')}
      ${button('Envoyer ma réponse','share-answer','outline')}
    </div>
    <div class="btn-row">${button('↺ Revoir le dossier','restart-mission','outline','btn-block')}</div>
    <p class="helper spaced italic">L’attestation s’enregistre en PDF. Le bouton « Envoyer ma réponse » ouvre le partage, sans rien envoyer automatiquement.</p>
    </div>
  </div>`);
  drawCertificate(pick('certificate-canvas'));
  on('download-certificate','click',downloadCertificate);
  on('share-answer','click',()=>shareText(`MISSION ACCEPTÉE ✅\nIci l’agente ${agent.alias}. Je confirme officiellement que j’accepte d’être ta témoin de mariage, Mathilde ! ❤️\nCode : LARDON`));
  on('restart-mission','click',()=>{state.codeFailures=0;state.codeNotice=null;state.questionIndex=0;state.selections=[];state.feedback='';state.archiveIndex=0;state.groupIndex=0;state.protocolAccepted=false;setScreen(1)});
}

function drawCertificate(canvas){
  const ctx=canvas.getContext('2d');const W=canvas.width,H=canvas.height;
  ctx.fillStyle='#fffdf7';ctx.fillRect(0,0,W,H);
  ctx.strokeStyle='#171a31';ctx.lineWidth=7;ctx.strokeRect(35,35,W-70,H-70);
  ctx.strokeStyle='#d5d9e3';ctx.lineWidth=2;ctx.strokeRect(48,48,W-96,H-96);
  ctx.fillStyle='#3e55ff';ctx.fillRect(35,35,W-70,16);
  ctx.fillStyle='#e9f056';ctx.fillRect(35,H-51,W-70,16);
  function txt(t,x,y,size,color='#171a31',weight='normal',align='center'){
    ctx.font=`${weight} ${size}px ui-sans-serif,system-ui,-apple-system,'Segoe UI',Arial`;
    ctx.textAlign=align;ctx.fillStyle=color;ctx.fillText(t,x,y);
  }
  function wrap(t,x,y,maxWidth,lineHeight,size,color,weight='normal'){
    ctx.font=`${weight} ${size}px ui-sans-serif,system-ui,-apple-system,'Segoe UI',Arial`;
    let words=t.split(' '),line='',yy=y;
    for(let i=0;i<words.length;i++){
      const test=line?line+' '+words[i]:words[i];
      if(ctx.measureText(test).width>maxWidth&&line){txt(line,x,yy,size,color,weight);yy+=lineHeight;line=words[i];}
      else line=test;
    }
    if(line)txt(line,x,yy,size,color,weight);return yy+lineHeight;
  }
  txt('M.A.M.A',W/2,135,32,'#3e55ff','800');
  txt('DIRECTION GÉNÉRALE · DOCUMENT ULTRA CONFIDENTIEL',W/2,175,16,'#62677b','600');
  ctx.strokeStyle='#e2e4ec';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(140,200);ctx.lineTo(W-140,200);ctx.stroke();
  let y=280;
  y=wrap('ATTESTATION OFFICIELLE',W/2,y,800,64,49,'#171a31','850')+2;
  y=wrap('DE PRISE DE FONCTION',W/2,y,800,64,49,'#171a31','850')+45;
  txt('La Direction générale certifie que l’agente',W/2,y,27,'#494c62');
  y+=82;
  txt(agent.prenom.toLocaleUpperCase('fr-FR'),W/2,y,74,'#3e55ff','850');
  y+=49;txt('alias '+agent.alias,W/2,y,28,'#171a31','600');
  y+=80;
  y=wrap('a accepté, en pleine possession de ses moyens (à vérifier), le poste exceptionnel de :',W/2,y,740,42,24,'#494c62')+23;
  ctx.fillStyle='#e9f056';ctx.fillRect(105,y-42,790,128);
  txt('TÉMOIN DE MARIAGE',W/2,y+15,45,'#171a31','850');
  txt('DE MATHILDE',W/2,y+58,32,'#171a31','700');
  y+=151;
  wrap(agent.mention,W/2,y,750,39,24,'#494c62');
  ctx.strokeStyle='#e2e4ec';ctx.beginPath();ctx.moveTo(130,1050);ctx.lineTo(W-130,1050);ctx.stroke();
  txt('Signé : Mathilde',145,1110,26,'#171a31','650','left');
  txt('et la Direction M.A.M.A',145,1150,18,'#62677b','600','left');
  ctx.save();ctx.translate(803,1125);ctx.rotate(-.16);
  ctx.strokeStyle='#ff5c34';ctx.lineWidth=5;
  ctx.beginPath();ctx.arc(0,0,66,0,2*Math.PI);ctx.stroke();
  txt('MISSIONS',0,-7,19,'#ff5c34','850');txt('APPROUVÉE',0,20,17,'#ff5c34','850');ctx.restore();
}
function downloadCertificate(){
  const canvas=pick('certificate-canvas');
  const image=Uint8Array.from(atob(canvas.toDataURL('image/jpeg',.97).split(',')[1]),char=>char.charCodeAt(0));
  const pageWidth=595.28,pageHeight=841.89;
  const imageWidth=pageWidth-48,imageHeight=imageWidth*canvas.height/canvas.width;
  const drawing=`q\n${imageWidth} 0 0 ${imageHeight} 24 ${(pageHeight-imageHeight)/2} cm\n/Certificate Do\nQ\n`;
  const objects=[
    ['<< /Type /Catalog /Pages 2 0 R >>'],
    ['<< /Type /Pages /Kids [3 0 R] /Count 1 >>'],
    [`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pageWidth} ${pageHeight}] /Resources << /XObject << /Certificate 4 0 R >> >> /Contents 5 0 R >>`],
    [`<< /Type /XObject /Subtype /Image /Width ${canvas.width} /Height ${canvas.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${image.length} >>\nstream\n`,image,'\nendstream'],
    [`<< /Length ${drawing.length} >>\nstream\n${drawing}endstream`]
  ];
  const parts=['%PDF-1.4\n'];
  const offsets=[];
  let length=parts[0].length;
  // PDF offsets count bytes. All syntax strings here are ASCII.
  objects.forEach((object,index)=>{
    offsets.push(length);
    const partsForObject=[`${index+1} 0 obj\n`,...object,'\nendobj\n'];
    parts.push(...partsForObject);
    length+=partsForObject.reduce((total,part)=>total+part.length,0);
  });
  const entries=offsets.map(offset=>`${String(offset).padStart(10,'0')} 00000 n \n`).join('');
  parts.push(`xref\n0 ${offsets.length+1}\n0000000000 65535 f \n${entries}trailer\n<< /Size ${offsets.length+1} /Root 1 0 R >>\nstartxref\n${length}\n%%EOF\n`);
  const url=URL.createObjectURL(new Blob(parts,{type:'application/pdf'}));
  const link=document.createElement('a');
  link.download=`attestation-mama-${agentKey}.pdf`;
  link.href=url;
  document.body.appendChild(link);link.click();link.remove();
  setTimeout(()=>URL.revokeObjectURL(url),1000);
}
async function shareText(message){
  if(navigator.share){
    try{await navigator.share({text:message});return}catch(err){if(err.name==='AbortError')return}
  }
  // Ouverture du brouillon WhatsApp. Le destinataire valide lui-même l'envoi.
  window.open('https://wa.me/?text='+encodeURIComponent(message),'_blank','noopener,noreferrer');
}
function confettiBurst(){
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const colors=['#ff5c34','#3e55ff','#e9f056','#ff3d94','#d7efff'];
  for(let i=0;i<95;i++){
    const p=document.createElement('div');p.className='confetti-piece';
    p.style.left=(Math.random()*100)+'vw';p.style.setProperty('--dx',(Math.random()*160-80)+'px');
    p.style.setProperty('--dur',(2.5+Math.random()*2.2)+'s');
    p.style.setProperty('--rot',(Math.random()*980)+'deg');
    p.style.setProperty('--c',colors[i%colors.length]);
    p.style.width=(7+Math.random()*8)+'px';p.style.height=(9+Math.random()*10)+'px';
    document.body.appendChild(p);p.addEventListener('animationend',()=>p.remove());
  }
}
function openPhoto(src,alt){const modal=pick('photo-modal');pick('modal-image').src=src;pick('modal-image').alt=alt;modal.hidden=false;pick('modal-close').focus()}
function closePhoto(){pick('photo-modal').hidden=true;pick('modal-image').src=''}
on('modal-close','click',closePhoto);
pick('photo-modal').addEventListener('click',e=>{if(e.target.id==='photo-modal')closePhoto()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!pick('photo-modal').hidden)closePhoto()});

pick('home-link').href=`?agent=${agentKey}`;
render();
