// Contenu détaillé de la veille technologique.
// Sujet : rançongiciels et phishing avancé (BTS SIO option SISR).

export const veille = {
  subject: 'Cybersécurité : rançongiciels et phishing avancé',
  problem:
    'Comment un rançongiciel parvient-il à chiffrer le système d’information d’une organisation, et pourquoi les protections classiques (antivirus, mot de passe fort, double authentification par SMS) ne suffisent-elles plus ?',
  period: 'Septembre 2025 — juin 2027',
  figures: [
    { value: '128', label: 'compromissions par rançongiciel signalées à l’ANSSI en 2025', source: 'ANSSI, Panorama 2025' },
    { value: '48 %', label: 'des victimes de rançongiciels sont des PME, TPE ou ETI', source: 'ANSSI, Panorama 2025' },
    { value: '173', label: 'victimes françaises revendiquées en 2025, +54 % sur un an', source: 'CERT-XMCO, 2026' },
    { value: '2 830', label: 'victimes publiées sur les sites de fuite au 3e trimestre 2026, un record', source: 'Check Point, nov. 2026' },
    { value: '117', label: 'marques de rançongiciels actives au 3e trimestre 2026 (91 au trimestre précédent)', source: 'Check Point, nov. 2026' },
    { value: '500 k$', label: 'rançon médiane demandée en France', source: 'Sophos, 2026' },
    { value: '44,6 %', label: 'du phishing observé passe par un proxy AiTM', source: 'Microsoft, 2026' },
    { value: '1/3', label: 'des demandes d’assistance concernent l’hameçonnage', source: 'Cybermalveillance, 2025' },
  ],
  why:
    'Les rançongiciels restent la menace la plus coûteuse pour les organisations, et le phishing en est le principal vecteur d’entrée : 30 % des attaques partent d’identifiants compromis et 27 % d’un hameçonnage réussi. J’ai choisi ce sujet pour comprendre la chaîne complète, du courriel frauduleux au chiffrement des données, et pour identifier les mesures qu’un technicien SISR peut réellement déployer.',
  method: [
    { tool: 'Feedly', usage: 'Flux RSS du CERT-FR, de l’ANSSI, de Cybermalveillance et de cinq éditeurs, classés par dossier', frequency: 'Consultation 2 fois par semaine' },
    { tool: 'Alertes CERT-FR', usage: 'Avis et alertes de sécurité, pour repérer les vulnérabilités exploitées', frequency: 'À chaque publication' },
    { tool: 'Rapports périodiques', usage: 'Panorama ANSSI, rapport Cybermalveillance, APWG, Sophos, Check Point et XMCO', frequency: '1 synthèse par trimestre' },
    { tool: 'Notion', usage: 'Fiches de lecture datées et sources classées par thème', frequency: 'Mise à jour après chaque lecture' },
    { tool: 'YouTube / webinaires', usage: 'Retours d’expérience d’incidents et démonstrations techniques', frequency: '1 fois par mois' },
  ],
  sources: [
    { name: 'ANSSI — guides et recommandations', href: 'https://www.ssi.gouv.fr', type: 'Officiel' },
    { name: 'CERT-FR — alertes et avis', href: 'https://www.cert.ssi.gouv.fr', type: 'Officiel' },
    { name: 'Cybermalveillance.gouv.fr — fiches menaces', href: 'https://www.cybermalveillance.gouv.fr', type: 'Officiel' },
    { name: 'CNIL — sécurité et données personnelles', href: 'https://www.cnil.fr', type: 'Officiel' },
    { name: 'APWG — Phishing Activity Trends', href: 'https://apwg.org/trendsreports/', type: 'Rapport' },
    { name: 'CERT-XMCO — panoramas de la menace', href: 'https://www.xmco.fr', type: 'Éditeur FR' },
    { name: 'Sekoia TDR — analyses AiTM', href: 'https://blog.sekoia.io', type: 'Éditeur FR' },
    { name: 'Microsoft Security Blog', href: 'https://www.microsoft.com/en-us/security/blog/', type: 'Éditeur' },
    { name: 'Cisco Talos', href: 'https://blog.talosintelligence.com', type: 'Éditeur' },
    { name: 'Sophos — State of Ransomware', href: 'https://www.sophos.com/en-us/content/state-of-ransomware', type: 'Éditeur' },
    { name: 'The Hacker News', href: 'https://thehackernews.com', type: 'Presse' },
  ],
  synthesis: [
    {
      title: 'Du courriel au chiffrement',
      what:
        'Accès initial (phishing, identifiants volés, VPN exposé), puis vol de session, reconnaissance, élévation de privilèges, exfiltration, chiffrement et double extorsion. Les rapports convergent : l’attaque commence rarement par une exploitation sophistiquée, mais par un accès légitime obtenu autrement.',
      soWhat:
        'Conséquence pour une PME : le contrôle des accès et des identifiants pèse plus lourd que l’antivirus dans la prévention.',
    },
    {
      title: 'Le MFA à l’épreuve du proxy inverse',
      what:
        'En AiTM, un proxy s’interpose entre la victime et le vrai portail : mot de passe et code sont validés par le service légitime, mais le cookie de session est capturé puis rejoué. Microsoft mesure 44,6 % du phishing sous cette forme, industrialisée par le phishing-as-a-service (Evilginx, Tycoon 2FA, Mamba 2FA).',
      soWhat:
        'La parade est une authentification résistante au phishing (clés FIDO2, passkeys), complétée par le number matching et la limitation des notifications push.',
    },
    {
      title: 'Des cibles ordinaires',
      what:
        '48 % des victimes de rançongiciels sont des PME, TPE ou ETI ; les hôpitaux, mairies et lycées remplissent les sites de fuite. Le point commun n’est pas la richesse de la cible mais son exposition : systèmes non cloisonnés, comptes d’administration partagés, sauvegardes joignables depuis le réseau.',
      soWhat:
        'C’est exactement le périmètre d’un technicien SISR : cloisonnement, moindre privilège, sauvegarde hors ligne testée.',
    },
  ],
  learnings: [
    {
      title: 'Le phishing reste la première porte d’entrée',
      what:
        'Chez Sophos, 30 % des incidents partent d’identifiants compromis et 27 % d’un hameçonnage, loin devant les vulnérabilités exploitées (13 %). Les campagnes récentes ciblent des fonctions précises (comptabilité, direction, support) plutôt que d’écrire à tout le monde.',
      action:
        'Je vérifie systématiquement le domaine expéditeur et la cible réelle d’un lien, et je fais confirmer par un autre canal toute demande sensible.',
    },
    {
      title: 'Le MFA seul ne suffit plus',
      what:
        'Un proxy AiTM renvoie la victime vers le vrai portail : le second facteur est validé, mais le jeton de session est volé. L’ANSSI observe aussi du MFA fatigue, du SIM-swapping et du vishing, souvent par faux support informatique.',
      action:
        'Je retiens FIDO2 et passkeys pour les comptes à privilèges, le number matching et la limitation des push, conformément à la recommandation CNIL de mars 2025.',
    },
    {
      title: 'L’extorsion sans chiffrement progresse',
      what:
        'Le CERT-XMCO note l’abandon progressif du chiffrement au profit de la seule exfiltration de données : la menace devient la publication, pas la panne. Saint-Pierre-des-Corps en octobre 2026 en est l’illustration : rien à déchiffrer, mais 5 400 personnes exposées.',
      action:
        'Je documente désormais les données sensibles et leur emplacement, pour savoir ce qui fuirait réellement en cas d’exfiltration.',
    },
    {
      title: 'Une sauvegarde hors ligne change tout',
      what:
        'Les groupes chiffrent d’abord les sauvegardes accessibles depuis le réseau. Sophos mesure que 76 % des organisations françaises ont restauré depuis une sauvegarde, pour un coût moyen de récupération de 2,02 M$ hors rançon.',
      action:
        'J’applique la règle 3-2-1 avec une copie hors ligne ou immuable, et je teste la restauration au lieu de constater que la sauvegarde existe.',
    },
    {
      title: 'Les cibles sont des organisations ordinaires',
      what:
        'Le CHI de Haute-Comté (octobre 2025) est revenu au papier pendant des semaines et a reconstruit plus de 1 000 postes ; le CHU de la Guadeloupe a déclenché son plan blanc en novembre 2026. En 2024, 144 communes françaises ont été attaquées selon l’ANSSI.',
      action:
        'Je garde en tête qu’un service de taille modeste est une cible légitime, et je priorise les accès exposés (VPN, RDP, messagerie).',
    },
  ],
  notes: [
    {
      date: '21 novembre 2026',
      source: 'RFI',
      title: 'Le CHU de Guadeloupe victime d’une cyberattaque de grande ampleur',
      href: 'https://www.rfi.fr/fr/france/20261122-le-chu-de-guadeloupe-victime-d-une-cyberattaque-de-grande-ampleur',
      fact:
        'Bases de données cryptées sur les trois sites, téléphonie bloquée, plan blanc déclenché le 22, activité programmée reportée au 27 et retour au papier.',
      takeaway:
        'Les équipes ont d’abord cru à une panne : la détection passe par l’indisponibilité, pas par une alerte. Couper le téléphone suffit à désorganiser un hôpital.',
    },
    {
      date: '28 novembre 2026',
      source: 'CyberVeille / FalconFeeds',
      title: 'The Gentlemen : 1 147 victimes revendiquées en 2026',
      href: 'https://cyberveille.ch/posts/2026-11-29-the-gentlemen-profil-complet-du-groupe-ransomware-raas-avec-1-147-victimes-en-2026/',
      fact:
        'Groupe apparu mi-2025, écrit en Go, ouvert aux affiliés depuis septembre 2025, double extorsion ; son fondateur est un ancien affilié de Qilin et Microsoft le suit sous le nom Storm-2697.',
      takeaway:
        'Un groupe se résume à une marque : les mêmes personnes passent d’un nom à l’autre. C’est le modèle RaaS qu’il faut savoir expliquer, pas la liste des noms.',
    },
    {
      date: '27 novembre 2026',
      source: 'Cyberattaque.org',
      title: 'Infflux, éditeur de logiciels logistiques, revendiqué par The Gentlemen',
      href: 'https://www.cyberattaque.org/cyberattaque-infflux-bext-ws-ransomware/',
      fact:
        'L’éditeur équipe plus de 200 sites logistiques (Carrefour, Chronopost, Safran, Système U) ; la revendication apparaît à la mi-novembre.',
      takeaway:
        'Attaquer un éditeur, c’est atteindre tous ses clients d’un coup. Cible à fort effet de levier, très prisée des groupes RaaS.',
    },
    {
      date: '26 novembre 2026',
      source: 'CERT-FR',
      title: 'Drupal : CVE-2026-136716 activement exploitée',
      href: 'https://cert.cyber.gouv.fr/avis/CERTFR-2026-AVI-1623',
      fact:
        'La vulnérabilité permet un contournement de la politique de sécurité et affecte Drupal 11.4.x avant 11.4.14, 11.x avant 11.3.23 et les versions antérieures à 10.6.23.',
      takeaway:
        'Un CMS exposé se met à jour dans la journée, surtout quand l’éditeur signale une exploitation active.',
    },
    {
      date: '24 novembre 2026',
      source: 'Help Net Security / Check Point',
      title: 'Ransomware gangs keep multiplying, even as fewer victims pay',
      href: 'https://www.helpnetsecurity.com/2026/11/24/check-point-ransomware-attacks-q3-2026-report/',
      fact:
        '2 830 victimes publiées au 3e trimestre 2026, record ; 117 marques actives contre 91 au trimestre précédent ; le top 10 ne pèse plus que 49 % des victimes.',
      takeaway:
        'L’écosystème se fragmente : suivre trois groupes ne suffit plus. Le volume monte même si les victimes paient moins.',
    },
    {
      date: '18 novembre 2026',
      source: 'CERT-FR',
      title: 'F5 NGINX : exécution de code à distance non authentifiée via HTTP/2',
      href: 'https://cert.cyber.gouv.fr/alerte/CERTFR-2026-ALE-017',
      fact:
        'Deux vulnérabilités (CVE-2026-123633 et CVE-2026-123007) affectent NGINX Open Source et NGINX Plus ; un attaquant non authentifié peut exécuter du code à distance via HTTP/2.',
      takeaway:
        'Un serveur web exposé se met à jour dans la journée. L’alerte donne le produit, la version et le correctif : c’est directement applicable.',
    },
    {
      date: '16 novembre 2026',
      source: 'Microsoft Security Blog',
      title: 'Campagne de phishing « Outage » visant plusieurs secteurs',
      href: 'https://www.microsoft.com/en-us/security/blog/2026/11/16/high-volume-phishing-campaign-uses-microsoft-365-outage-lures-target-multiple-industry-sectors-2',
      fact:
        'Objets du type « Outage – aF7vG6 », faux incident Exchange Online, suppression annoncée sous 24 h et bouton « RESTORE MESSAGES » ; liens de suivi personnalisés par destinataire.',
      takeaway:
        'L’urgence fabriquée reste le levier numéro un. Un lien de tracking légitime sert à produire une URL unique par victime et à échapper aux listes de blocage.',
    },
    {
      date: '12 novembre 2026',
      source: 'Huntress',
      title: 'Device code phishing caché dans un flux de réservation Teams',
      href: 'https://www.huntress.com/blog/crafty-microsoft-teams-booking-flow-disguises-device-code-phishing',
      fact:
        'Faux rendez-vous Teams imitant un vice-président d’une autre entreprise, domaine typosquatté ; le flux « device code » légitime de Microsoft sert à voler la session.',
      takeaway:
        'Nouveau contournement du MFA, sans proxy ni page clonée : on détourne une fonctionnalité prévue pour les objets connectés.',
    },
    {
      date: '10 novembre 2026',
      source: 'Cyberattaque.org',
      title: 'Softway Medical : 18 millions de dossiers revendiqués',
      href: 'https://www.cyberattaque.org/softway-medical-une-cyberattaque-compromet-des-donnees-sur-un-logiciel-utilise-par-les-centres-de-radiologie/',
      fact:
        'Mise en vente d’une base attribuée au logiciel de radiologie One Manager ; les centres clients se découvrent touchés, dont le Groupe de Chelles et IMRO fin novembre.',
      takeaway:
        'Le risque fournisseur : une structure de santé est exposée par son éditeur, sans avoir été attaquée elle-même.',
    },
    {
      date: '10 novembre 2026',
      source: 'Infos Yvelines',
      title: 'Chambourcy : la mairie paralysée par une cyberattaque',
      href: 'https://www.infosyvelines.fr/articles/chambourcy-mairie-victime-cyberattaque-services-mode',
      fact:
        'Réseau mis à l’arrêt par précaution le week-end des 7 et 8 novembre, services en mode papier, plainte déposée et CNIL informée.',
      takeaway:
        'La coupure préventive est un choix assumé : mieux vaut une mairie à l’arrêt qu’un réseau contaminé. La communication aux habitants fait partie de la réponse.',
    },
    {
      date: '5 novembre 2026',
      source: 'Microsoft Security Blog',
      title: 'Email threat landscape, 3e trimestre 2026',
      href: 'https://www.microsoft.com/en-us/security/blog/2026/11/05/email-threat-landscape-q3-2026-trends-and-insights/',
      fact:
        'Environ 7,3 milliards de menaces par courriel au trimestre, près de 3 milliards en septembre (+41 %) ; QR code en baisse de 67 % ; 63 % des messages usurpant DocuSign ou Adobe passés via des exceptions de sécurité configurées par les clients.',
      takeaway:
        'Le vecteur change de format chaque mois, l’objectif reste le vol d’identifiants. La mauvaise configuration d’un tenant pèse plus que la qualité de la passerelle.',
    },
    {
      date: '5 novembre 2026',
      source: 'CERT-FR',
      title: 'OpenSSH : contournement de l’authentification (CVE-2026-123158)',
      href: 'https://cert.cyber.gouv.fr/alerte/CERTFR-2026-ALE-015',
      fact:
        'OpenSSH publie le 5 novembre un avis sur une vulnérabilité permettant de contourner l’authentification d’un service SSH ; le CERT-FR demande de vérifier la configuration avant correction.',
      takeaway:
        'SSH est l’accès d’administration par excellence : une faille d’authentification y est critique, et les machines Debian du lab doivent être mises à jour.',
    },
    {
      date: '5 novembre 2026',
      source: 'Push Security',
      title: 'Faux événements OpenAI, SpaceX et Anthropic : deux kits PhaaS combinés',
      href: 'https://pushsecurity.com/blog/ai-themed-fake-event-campaign-analysis',
      fact:
        'Pages d’inscription factices : bouton Microsoft vers Kali365 (device code) puis VoidProxy, bouton Google vers un proxy inverse.',
      takeaway:
        'Les kits de phishing-as-a-service se combinent. La vitrine (un webinaire IA) n’a aucun rapport avec la cible réelle.',
    },
    {
      date: '2 novembre 2026',
      source: 'CERT-FR',
      title: 'Ivanti Connect Secure : deux vulnérabilités exploitées activement',
      href: 'https://cert.cyber.gouv.fr/alerte/CERTFR-2026-ALE-013',
      fact:
        'CVE-2026-111357 et CVE-2026-118527 permettent à un attaquant authentifié d’élever ses privilèges et de téléverser un fichier arbitraire ; Ivanti confirme une exploitation active et publie des correctifs.',
      takeaway:
        'Un accès VPN est exactement ce qu’un rançongiciel cherche : une passerelle non corrigée, c’est la porte d’entrée du réseau.',
    },
    {
      date: '28 octobre 2026',
      source: 'Centre canadien pour la cybersécurité',
      title: 'Vishing au faux support : prétexte de migration de passkey',
      href: 'https://www.cyber.gc.ca/en/alerts-advisories/al26-028-ongoing-help-desk-voice-phishing-campaign-targeting-canadian-organizations',
      fact:
        'Appels imitant le support interne, prétexte de migration MFA, relais en temps réel pour contourner le MFA, domaines qui tournent.',
      takeaway:
        'Le facteur humain reste la porte d’entrée, et le MFA classique ne protège pas d’un relais en direct. Un appel non sollicité se vérifie par un autre canal.',
    },
    {
      date: '6 octobre 2026',
      source: 'France 3 Régions',
      title: 'Saint-Pierre-des-Corps : la reconstruction du service informatique progresse',
      href: 'https://france3-regions.franceinfo.fr/centre-val-de-loire/indre-loire/tours/cyberattaque-de-saint-pierre-des-corps-la-reconstruction-du-service-informatique-de-la-mairie-progresse-3436800.html',
      fact:
        'Fichiers dérobés : données de plus de 5 400 personnes (2017-2026), rançon de 140 000 €, groupe cybercriminel russe identifié.',
      takeaway:
        'Extorsion sans chiffrement : la donnée volée est le levier. Les services touchés montrent l’étendue des données détenues par une mairie.',
    },
  ],
  defense: [
    {
      question: 'En une phrase, quelle est votre veille ?',
      answer:
        'Je suis l’évolution des rançongiciels et du phishing avancé depuis septembre 2025, à partir des alertes du CERT-FR et des rapports annuels de l’ANSSI, de Cybermalveillance, de Sophos et de XMCO, avec une synthèse par trimestre et seize notes datées.',
    },
    {
      question: 'Concrètement, qu’avez-vous retenu ces dernières semaines ?',
      answer:
        'Trois choses datées : le CHU de la Guadeloupe est passé en plan blanc le 21 novembre 2026 après le chiffrement de ses bases ; Check Point a compté 2 830 victimes publiées au 3e trimestre, un record ; et le CERT-FR a publié le 18 novembre une exécution de code à distance non authentifiée dans NGINX, corrigée depuis.',
    },
    {
      question: 'Pourquoi ce sujet plutôt qu’un autre ?',
      answer:
        'Il recoupe le cœur du SISR : identité, accès distant, sauvegarde, cloisonnement. Et il est vivant : il se passe quelque chose chaque semaine, donc la veille ne s’arrête pas faute d’actualité.',
    },
    {
      question: 'La double authentification suffit-elle ?',
      answer:
        'Non. Un proxy AiTM valide le mot de passe et le code, puis vole le cookie de session : Microsoft mesure 44,6 % du phishing sous cette forme. Il faut une authentification résistante au phishing (FIDO2, passkeys) et limiter les notifications push.',
    },
    {
      question: 'Que feriez-vous en premier dans une PME ?',
      answer:
        'Inventorier les accès exposés (VPN, RDP, messagerie), vérifier qu’une sauvegarde hors ligne existe et se restaure réellement, séparer les comptes d’administration des comptes du quotidien, puis généraliser le MFA résistant au phishing sur les comptes à privilèges.',
    },
    {
      question: 'Comment savez-vous qu’une information est fiable ?',
      answer:
        'Je remonte à la source primaire — l’avis CERT-FR ou le rapport lui-même — et je ne retiens une tendance que si elle est confirmée par une source officielle ou par deux éditeurs distincts. Une reprise de presse seule ne suffit pas.',
    },
  ],
  articles: [
    {
      title: 'Panorama de la cybermenace 2025',
      source: 'ANSSI / CERT-FR',
      date: '11 mars 2026',
      summary:
        '128 compromissions par rançongiciel en 2025, Qilin en tête (21 %), PME et ETI premières victimes, ingénierie sociale avancée en hausse.',
      takeaway: 'Le volume baisse à peine ; ce sont les modes opératoires qui changent.',
      href: 'https://www.cert.ssi.gouv.fr/uploads/CERTFR-2026-CTI-002.pdf',
    },
    {
      title: 'Panorama de la menace ransomware',
      source: 'CERT-XMCO',
      date: 'septembre 2026',
      summary:
        '7 300 victimes revendiquées dans le monde en 2025, dont 173 en France (+54 %). Qilin, Akira, Cl0p et Play dominent ; l’extorsion sans chiffrement se développe.',
      takeaway: 'La France est surreprésentée par rapport à son poids économique.',
      href: 'https://www.xmco.fr/publications/panorama-de-la-menace-ransomware-les-mutations-de-2025-dessinent-le-paysage-de-2026',
    },
    {
      title: 'L’état des ransomwares en France 2026',
      source: 'Sophos',
      date: 'juillet 2026',
      summary:
        'Rançon médiane de 500 000 $, coût moyen de récupération de 2,02 M$, 76 % de restaurations depuis une sauvegarde, 15 % des entrées par VPN.',
      takeaway: 'Les identifiants et le phishing passent devant les vulnérabilités logicielles.',
      href: 'https://assets.sophos.com/X24WTUEQ/at/4grjt66bcgtv9f63ghjq8wx/sophos-state-of-ransomware-in-france-2026-fr.pdf',
    },
    {
      title: 'Rapport d’activité 2025',
      source: 'Cybermalveillance.gouv.fr',
      date: '26 mars 2026',
      summary:
        '504 000 victimes assistées (+20 %). L’hameçonnage représente un tiers des demandes ; chez les professionnels, le piratage de compte devient la première menace (21 %, +52 %).',
      takeaway: 'Les fuites de données alimentent directement les campagnes suivantes.',
      href: 'https://www.cybermalveillance.gouv.fr/tous-nos-contenus/actualites/rapport-activite-2025',
    },
    {
      title: 'Top 10 des cybermalveillances visant les professionnels en 2025',
      source: 'Cybermalveillance.gouv.fr',
      date: 'mai 2026',
      summary:
        'Piratage de compte 21 % (+52 %), hameçonnage 16 % (+29 %), fraude au virement 13,5 % (+93 %), rançongiciels 8,1 % (+9 %).',
      takeaway: 'La fraude au virement double : c’est un scénario à connaître pour un service informatique.',
      href: 'https://www.cybermalveillance.gouv.fr/tous-nos-contenus/actualites/top10-cybermalveillances-professionnels-2025',
    },
    {
      title: 'Phishing Activity Trends Report, Q2 2026',
      source: 'APWG',
      date: 'septembre 2026',
      summary:
        '1 069 681 attaques au deuxième trimestre (+10,1 %), 425 808 en juin, plus haut niveau mensuel depuis avril 2023.',
      takeaway: 'Malgré la sensibilisation, le volume continue d’augmenter.',
      href: 'https://docs.apwg.org/reports/apwg_trends_report_q2_2026.pdf',
    },
    {
      title: 'State of Ransomware Q3 2026',
      source: 'Check Point Research',
      date: 'novembre 2026',
      summary:
        '2 830 victimes publiées, 117 marques actives, top 10 à 49 % : l’activité se disperse entre de nombreux groupes.',
      takeaway: 'La détection doit viser des comportements, pas une liste de groupes connus.',
      href: 'https://www.helpnetsecurity.com/2026/11/24/check-point-ransomware-attacks-q3-2026-report/',
    },
    {
      title: 'Ransomware and Cyber Threat Insights, Q3 2026',
      source: 'GuidePoint GRIT',
      date: 'octobre 2026',
      summary:
        'TheGentlemen dépasse légèrement Qilin au 3e trimestre (13 % chacun) ; Inc et Krybit remplacent Akira et DragonForce dans le haut du classement.',
      takeaway: 'Les marques tournent vite : c’est le modèle RaaS qui est stable.',
      href: 'https://www.guidepointsecurity.com/wp-content/uploads/2026/10/GRIT-Q3-2026-Ransomware-Cyber-Threat-Insights-Report.pdf',
    },
    {
      title: 'Campagne « code of conduct » et vol de jeton AiTM',
      source: 'Microsoft Security Blog',
      date: '4 mai 2026',
      summary:
        'Chaîne complète : leurre par courriel, page de connexion clonée, proxy inverse, capture du jeton de session et accès immédiat à la boîte.',
      takeaway: 'Le MFA non résistant au phishing ne bloque pas ce scénario.',
      href: 'https://www.microsoft.com/en-us/security/blog/2026/05/04/breaking-the-code-multi-stage-code-of-conduct-phishing-campaign-leads-to-aitm-token-compromise',
    },
    {
      title: 'Analyse globale des menaces de phishing AiTM',
      source: 'Sekoia TDR',
      date: 'juin 2025',
      summary:
        'Classement des kits les plus actifs (Tycoon 2FA, Storm-1167, NakedPages, Sneaky 2FA, EvilProxy, Evilginx) et évolution des leurres : QR code, puis pièces jointes HTML, puis SVG.',
      takeaway: 'Le format du leurre change tous les trimestres ; la cible reste la session.',
      href: 'https://blog.sekoia.io/global-analysis-of-adversary-in-the-middle-phishing-threats',
    },
    {
      title: 'Recommandation relative à l’authentification multifacteur',
      source: 'CNIL',
      date: 'mars 2025',
      summary:
        'Hiérarchie des facteurs, limites du SMS et des push, mesures contre le MFA fatigue (contexte de connexion, limitation de fréquence, number matching).',
      takeaway: 'Cadre directement utilisable pour rédiger une politique d’accès.',
      href: 'https://www.cnil.fr/sites/cnil/files/2025-03/recommandation_relative_a_l_authentification_multifacteur.pdf',
    },
    {
      title: 'Implementing Phishing-Resistant MFA',
      source: 'CISA',
      date: 'fiche de référence',
      summary:
        'Pourquoi les clés FIDO2 et la connexion liée à l’appareil résistent aux attaques par push bombing, SIM swap et proxy inverse.',
      takeaway: 'Référence courte pour justifier un choix technique devant le jury.',
      href: 'https://www.cisa.gov/sites/default/files/2023-01/fact-sheet-implementing-phishing-resistant-mfa-508c.pdf',
    },
    {
      title: 'Le quishing : l’hameçonnage par QR code',
      source: 'Cybermalveillance.gouv.fr',
      date: 'mise à jour août 2026',
      summary:
        'Faux avis de contravention, faux QR codes sur des bornes ou des parcmètres, QR codes dans des courriels pour contourner le filtrage.',
      takeaway: 'Le QR code déplace la victime hors du poste protégé par l’entreprise.',
      href: 'https://www.cybermalveillance.gouv.fr/tous-nos-contenus/actualites/quishing-hameconnage-qr-code',
    },
    {
      title: 'Le CHU de la Guadeloupe visé par une attaque par rançongiciel',
      source: 'ZDNet.fr',
      date: '23 novembre 2026',
      summary:
        'Données chiffrées, plan blanc déclenché, interventions chirurgicales et consultations déprogrammées, retour au papier.',
      takeaway: 'Cas récent : l’impact se mesure d’abord en soins reportés.',
      href: 'https://www.zdnet.fr/actualites/le-chu-de-la-guadeloupe-vise-par-une-attaque-par-rancongiciel-508447.htm',
    },
  ],
}
