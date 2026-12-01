export const languages = ['de', 'fr', 'en'];
export const locales = { de: 'de-CH', fr: 'fr-CH', en: 'en-GB' };
export const translatedEditionHash = '3fe768bd60468d09bfb084ef8611269c7d269922323913ac7c4e617300808baa';

// The translations are drafts of this exact public edition, not a new editorial approval.
export const notices = {
  fr: 'Traduction française de l’édition allemande approuvée. Cette traduction attend sa propre validation éditoriale. Les sources liées, le service et l’espace personnel restent en allemand.',
  en: 'English translation of the approved German edition. This translation awaits its own editorial review. Linked sources, service information and the account area remain in German.'
};
export const unavailable = {
  fr: 'La traduction de cette version n’est pas disponible. L’édition allemande est affichée ; ses sources restent consultables.',
  en: 'The translation of this version is unavailable. The German edition is displayed; its source links remain available.'
};

const rows = [
  ['Zum Inhalt', 'Aller au contenu', 'Skip to content'],
  ['Hauptnavigation', 'Navigation principale', 'Main navigation'],
  ['Sprache', 'Langue', 'Language'],
  ['Kostenlos lesen', 'Lire gratuitement', 'Read for free'],
  ['Unsere Methode', 'Notre méthode', 'Our method'],
  ['Unterstützen', 'Soutenir', 'Support'],
  ['Mein Zugang', 'Mon espace (allemand)', 'My account (German)'],
  ['Unabhängige Abstimmungsinformation · Schweiz', 'Information indépendante sur les votations · Suisse', 'Independent voting information · Switzerland'],
  ['Verstehen.', 'Comprendre.', 'Understand.'],
  ['Belege prüfen.', 'Vérifier les sources.', 'Check the evidence.'],
  ['Selbst entscheiden.', 'Décider soi-même.', 'Decide for yourself.'],
  ['Was ändert ein Ja? Was bedeutet ein Nein? Was ist belegt, was eine Prognose und was noch offen? Klarheit für Ihre Abstimmung, ohne Ihnen die Entscheidung abzunehmen.', 'Que change un oui ? Que signifie un non ? Qu’est-ce qui est étayé, prévu ou encore incertain ? Comprendre votre vote, sans décider à votre place.', 'What changes with a Yes? What does a No mean? What is supported by evidence, forecast or still uncertain? Clarity for your vote, without making the decision for you.'],
  ['Die kostenlose Ausgabe entdecken', 'Découvrir l’édition gratuite', 'Explore the free edition'],
  ['Was Civic Plus ergänzt', 'Ce que Civic Plus ajoute', 'What Civic Plus adds'],
  ['Kein Konto zum Lesen. Keine politische Profilierung. Kein amtlicher Dienst.', 'Lecture sans compte. Aucun profilage politique. Aucun service officiel.', 'No account needed to read. No political profiling. Not an official service.'],
  ['Die Grundidee', 'L’idée de départ', 'The starting point'],
  ['Die Evidenz gehört allen.', 'Les éléments de preuve appartiennent à tous.', 'Evidence belongs to everyone.'],
  ['Alle Entscheidungsbriefe, Quellen und Korrekturen bleiben frei zugänglich. Sie bezahlen nicht für eine andere Wahrheit, sondern für ein vorbereitetes Paket und die passende Zustellung.', 'Tous les guides, sources et corrections restent accessibles gratuitement. Vous ne payez pas pour une autre vérité, mais pour un dossier préparé et un envoi adapté.', 'All decision briefs, sources and corrections remain freely available. You pay not for a different truth, but for a prepared package and convenient delivery.'],
  ['Die erste freigegebene Ausgabe ist online. Der Pilot basiert auf amtlichen Erläuterungen, nicht auf einem abgeschlossenen unabhängigen Evidenzaudit. E-Mail und Bezahlung sind noch nicht aktiv.', 'La première édition approuvée est en ligne. Le pilote repose sur les explications officielles, et non sur un audit indépendant achevé. L’envoi par e-mail et les paiements ne sont pas encore actifs.', 'The first approved edition is online. The pilot is based on official explanations, not a completed independent evidence audit. Email delivery and payments are not yet active.'],
  ['Frei:', 'Gratuit :', 'Free:'],
  ['die vollständigen Entscheidungsbriefe', 'les guides de décision complets', 'complete decision briefs'],
  ['Transparent:', 'Transparent :', 'Transparent:'],
  ['Beleg zu jeder Aussage', 'une source pour chaque affirmation', 'evidence for every claim'],
  ['Ehrlich:', 'Honnête :', 'Honest:'],
  ['Unsicherheit statt Scheingenauigkeit', 'l’incertitude plutôt qu’une fausse précision', 'uncertainty rather than false precision'],
  ['Erste Ausgabe · Bund · Deutsch', 'Première édition · Confédération · Traduction française', 'First edition · Federal · English translation'],
  ['29. November 2026', '29 novembre 2026', '29 November 2026'],
  ['Vier eidgenössische Vorlagen. Hier beginnt Ihr kostenloser Einstieg mit den amtlichen Ausgangsquellen. Kantonale und kommunale Vorlagen sind in diesem Pilot nicht enthalten.', 'Quatre objets fédéraux. Commencez gratuitement avec les sources officielles. Ce pilote ne couvre pas les objets cantonaux ou communaux.', 'Four federal proposals. Start here for free with the official source material. Cantonal and municipal proposals are not included in this pilot.'],
  ['Abstimmungsdatum und Vorlagen: Bundeskanzlei', 'Date et objets de la votation : Chancellerie fédérale (allemand)', 'Voting date and proposals: Federal Chancellery (German)'],
  ['Amtliche Ausgangsquelle', 'Source officielle · allemand', 'Official source · German'],
  ['AHV-Zusatzfinanzierung', 'Financement supplémentaire de l’AVS', 'Additional OASI pension funding'],
  ['Bundesbeschluss über die Zusatzfinanzierung der AHV durch eine Erhöhung der Mehrwertsteuer.', 'Arrêté fédéral sur le financement supplémentaire de l’AVS par une augmentation de la TVA.', 'Federal decree on additional funding for old-age and survivors’ insurance (OASI) through an increase in VAT.'],
  ['Amtliche Erläuterung zur AHV lesen', 'Lire les explications officielles sur l’AVS (allemand)', 'Read the official OASI explanation (German)'],
  ['Feuerwerksinitiative', 'Initiative sur les feux d’artifice', 'Fireworks initiative'],
  ['Volksinitiative «Für eine Einschränkung von Feuerwerk».', 'Initiative populaire « Pour une limitation des feux d’artifice ».', 'Popular initiative “For restrictions on fireworks”.'],
  ['Amtliche Erläuterung zu Feuerwerk lesen', 'Lire les explications officielles sur les feux d’artifice (allemand)', 'Read the official fireworks explanation (German)'],
  ['Ehepaarbesteuerung', 'Imposition des couples mariés', 'Taxation of married couples'],
  ['Volksinitiative «Ja zu fairen Bundessteuern auch für Ehepaare – Diskriminierung der Ehe endlich abschaffen!».', 'Initiative populaire « Oui à des impôts fédéraux équitables aussi pour les couples mariés – abolissons enfin la discrimination du mariage ! ».', 'Popular initiative “Yes to fair federal taxes for married couples too – finally abolish discrimination against marriage!”.'],
  ['Amtliche Erläuterung zur Besteuerung lesen', 'Lire les explications officielles sur l’imposition (allemand)', 'Read the official taxation explanation (German)'],
  ['Kriegsmaterialgesetz', 'Loi sur le matériel de guerre', 'War Materiel Act'],
  ['Änderung vom 19. Dezember 2025 des Bundesgesetzes über das Kriegsmaterial.', 'Modification du 19 décembre 2025 de la loi fédérale sur le matériel de guerre.', 'Amendment of 19 December 2025 to the Federal Act on War Materiel.'],
  ['Amtliche Erläuterung zu Kriegsmaterial lesen', 'Lire les explications officielles sur le matériel de guerre (allemand)', 'Read the official war materiel explanation (German)'],
  ['Quellenstatus wird geprüft. Ein Quellenabruf ist keine redaktionelle Freigabe.', 'Vérification de l’état des sources. Leur consultation ne constitue pas une validation éditoriale.', 'Checking source status. Retrieving sources is not editorial approval.'],
  ['Deutsche Ausgabe redaktionell geprüft:', 'Édition allemande validée par la rédaction :', 'German edition editorially reviewed:'],
  ['So arbeiten wir', 'Notre façon de travailler', 'How we work'],
  ['Entscheidungsbrief · Bund', 'Guide de décision · Confédération', 'Decision brief · Federal'],
  ['Ja bedeutet', 'Ce que signifie un oui', 'What a Yes means'],
  ['Nein bedeutet', 'Ce que signifie un non', 'What a No means'],
  ['Was offen bleibt', 'Ce qui reste incertain', 'What remains uncertain'],
  ['Argument dafür', 'Argument en faveur', 'Argument in favour'],
  ['Argument dagegen', 'Argument contre', 'Argument against'],
  ['Mechanismus', 'Mécanisme', 'Mechanism'],
  ['Schätzung', 'Estimation', 'Estimate'],
  ['Position', 'Position attribuée', 'Attributed position'],
  ['Umsetzung', 'Mise en œuvre', 'Implementation'],
  ['Prognose', 'Prévision', 'Forecast'],
  ['[Quelle]', '[Source]', '[Source]'],
  ['Trade-offs, Argumente und Unsicherheit lesen', 'Lire les compromis, arguments et incertitudes', 'Read trade-offs, arguments and uncertainties'],
  ['Belege zu jeder Aussage', 'Sources et contexte de chaque affirmation', 'Evidence and context for each claim'],
  ['Einordnung:', 'Mise en contexte :', 'Context:'],
  ['Die Vorlage in Kürze, Absatz 2', 'L’objet en bref, paragraphe 2', 'The proposal in brief, paragraph 2'],
  ['Die Vorlage in Kürze, Absatz 1', 'L’objet en bref, paragraphe 1', 'The proposal in brief, paragraph 1'],
  ['Die Vorlage in Kürze, Absätze 1 und 2', 'L’objet en bref, paragraphes 1 et 2', 'The proposal in brief, paragraphs 1 and 2'],
  ['Die Vorlage in Kürze und beide Empfehlungen', 'L’objet en bref et les deux recommandations', 'The proposal in brief and both recommendations'],
  ['Empfehlung von Bundesrat und Parlament', 'Recommandation du Conseil fédéral et du Parlement', 'Recommendation of the Federal Council and Parliament'],
  ['Standpunkt der Minderheit im Parlament', 'Position de la minorité parlementaire', 'Position of the parliamentary minority'],
  ['Empfehlung des Initiativkomitees', 'Recommandation du comité d’initiative', 'Recommendation of the initiative committee'],
  ['Empfehlung des Referendumskomitees', 'Recommandation du comité référendaire', 'Recommendation of the referendum committee'],
  ['Soll die Mehrwertsteuer einen Teil der 13. AHV-Rente finanzieren?', 'La TVA doit-elle financer une partie de la 13e rente AVS ?', 'Should VAT fund part of the 13th OASI pension payment?'],
  ['Ein Ja ermöglicht die beschlossene Mehrwertsteuererhöhung um 0,4 Prozentpunkte zur teilweisen Finanzierung der 13. AHV-Rente. Der reduzierte Satz für bestimmte Alltagsgüter wird nicht erhöht.', 'Un oui permet l’augmentation décidée de la TVA de 0,4 point de pourcentage pour financer partiellement la 13e rente AVS. Le taux réduit pour certains biens du quotidien n’augmente pas.', 'A Yes enables the agreed VAT increase of 0.4 percentage points to partly fund the 13th OASI pension payment. The reduced rate for certain everyday goods is not increased.'],
  ['Die Erhöhung kann laut offizieller Erläuterung frühestens Anfang 2028 wirksam werden.', 'Selon les explications officielles, l’augmentation peut entrer en vigueur au plus tôt au début de 2028.', 'According to the official explanation, the increase can take effect no earlier than the beginning of 2028.'],
  ['Ein Nein lehnt diese zusätzliche Finanzierung ab, nicht den bereits beschlossenen Anspruch auf die 13. AHV-Rente. Für deren Finanzierung wären andere politische Entscheide nötig.', 'Un non rejette ce financement supplémentaire, et non le droit déjà décidé à la 13e rente AVS. D’autres décisions politiques seraient nécessaires pour la financer.', 'A No rejects this additional funding, not the already agreed entitlement to the 13th OASI pension payment. Other political decisions would be needed to fund it.'],
  ['Welche Alternative beschlossen würde, steht mit dieser Abstimmung nicht fest.', 'Cette votation ne détermine pas quelle autre solution serait adoptée.', 'This vote does not determine which alternative would be adopted.'],
  ['Die offizielle Erläuterung erwartet zusätzliche Einnahmen von etwa 1,4 Milliarden Franken jährlich. Zusammen mit dem Bundesbeitrag soll dies ungefähr die Hälfte der Zusatzkosten decken.', 'Les explications officielles prévoient environ 1,4 milliard de francs de recettes supplémentaires par an. Avec la contribution fédérale, cela devrait couvrir environ la moitié des coûts supplémentaires.', 'The official explanation forecasts additional revenue of about CHF 1.4 billion annually. Together with the federal contribution, this is intended to cover roughly half of the additional costs.'],
  ['Das ist eine Schätzung, keine garantierte Einnahme oder vollständige Finanzierung.', 'Il s’agit d’une estimation, et non de recettes garanties ou d’un financement intégral.', 'This is an estimate, not guaranteed revenue or complete funding.'],
  ['Bundesrat und Parlamentsmehrheit begründen ihr Ja mit der Stabilisierung der AHV und einer Verteilung der Finanzierung auf mehrere Generationen.', 'Le Conseil fédéral et la majorité parlementaire justifient leur oui par la stabilisation de l’AVS et une répartition du financement entre plusieurs générations.', 'The Federal Council and parliamentary majority justify their Yes by stabilising OASI and sharing the funding across several generations.'],
  ['Dies ist eine politische Begründung, kein unabhängiger Wirksamkeitsnachweis.', 'C’est une justification politique, et non une preuve indépendante d’efficacité.', 'This is a political justification, not independent evidence of effectiveness.'],
  ['Die parlamentarische Minderheit möchte die Finanzierung mit einer nächsten Reform verbinden, die auch strukturelle Massnahmen umfasst.', 'La minorité parlementaire souhaite lier le financement à une prochaine réforme comprenant aussi des mesures structurelles.', 'The parliamentary minority wants to link the funding to a future reform that also includes structural measures.'],
  ['Ob und wann eine solche Reform zustande käme, ist offen.', 'On ignore si et quand une telle réforme aboutirait.', 'Whether and when such a reform would be agreed remains uncertain.'],
  ['Soll lärmerzeugendes Feuerwerk national eingeschränkt werden?', 'Faut-il limiter les feux d’artifice bruyants à l’échelle nationale ?', 'Should noisy fireworks be restricted nationally?'],
  ['Die Initiative verlangt ein nationales Verbot des Verkaufs und Gebrauchs lärmerzeugender Feuerwerkskörper. Kantone könnten Ausnahmen für Anlässe von überregionaler Bedeutung bewilligen.', 'L’initiative demande une interdiction nationale de la vente et de l’utilisation des feux d’artifice bruyants. Les cantons pourraient autoriser des exceptions pour des manifestations d’importance suprarégionale.', 'The initiative calls for a national ban on the sale and use of noisy fireworks. Cantons could authorise exceptions for events of supraregional importance.'],
  ['Die genaue Abgrenzung lärmerzeugender und lärmarmer Feuerwerkskörper muss konkretisiert werden.', 'La distinction précise entre les feux d’artifice bruyants et peu bruyants doit encore être définie.', 'The precise distinction between noisy and low-noise fireworks still needs to be defined.'],
  ['Diese nationale Verfassungsregel wird nicht eingeführt. Bestehende Vorschriften sowie die Möglichkeiten von Kantonen und Gemeinden, Feuerwerk einzuschränken, bleiben bestehen.', 'Cette règle constitutionnelle nationale n’est pas introduite. Les prescriptions existantes et les possibilités des cantons et communes de limiter les feux d’artifice sont maintenues.', 'This national constitutional rule is not introduced. Existing rules and the powers of cantons and municipalities to restrict fireworks remain in place.'],
  ['Lokale Regeln können unterschiedlich sein und sich unabhängig von dieser Abstimmung ändern.', 'Les règles locales peuvent varier et évoluer indépendamment de cette votation.', 'Local rules can differ and change independently of this vote.'],
  ['Die Initiative definiert nicht abschliessend, welche Feuerwerkskörper wegen ihres Lärms verboten würden.', 'L’initiative ne définit pas de manière exhaustive quels feux d’artifice seraient interdits en raison de leur bruit.', 'The initiative does not exhaustively define which fireworks would be banned because of their noise.'],
  ['Konkrete Produktgrenzen dürfen nicht als bereits feststehend dargestellt werden.', 'Les catégories précises de produits ne doivent pas être présentées comme déjà arrêtées.', 'Specific product boundaries must not be presented as already settled.'],
  ['Das Initiativkomitee wirbt mit dem Schutz von Menschen, Tieren und Umwelt sowie einheitlicheren nationalen Regeln.', 'Le comité d’initiative invoque la protection des personnes, des animaux et de l’environnement, ainsi que des règles nationales plus uniformes.', 'The initiative committee argues for protecting people, animals and the environment, and for more uniform national rules.'],
  ['Die behauptete Schutzwirkung wird hier als Position wiedergegeben, nicht quantifiziert.', 'L’effet protecteur invoqué est présenté ici comme une position, sans être quantifié.', 'The claimed protective effect is presented here as a position, not quantified.'],
  ['Bundesrat und Parlament halten die Initiative für zu weitgehend und verweisen auf bestehende Vorschriften und lokale Einschränkungsmöglichkeiten.', 'Le Conseil fédéral et le Parlement jugent l’initiative trop contraignante et renvoient aux règles existantes et aux possibilités de restrictions locales.', 'The Federal Council and Parliament consider the initiative too far-reaching and point to existing rules and local restriction powers.'],
  ['Ob bestehende Regeln ausreichen, ist eine zentrale politische Streitfrage.', 'La question de savoir si les règles existantes suffisent est au cœur du débat politique.', 'Whether existing rules are sufficient is a central political dispute.'],
  ['Soll die gemeinsame Besteuerung von Ehepaaren beim Bund verankert werden?', 'Faut-il inscrire l’imposition commune des couples mariés au niveau fédéral ?', 'Should joint taxation of married couples be enshrined at federal level?'],
  ['Die Initiative würde für die direkte Bundessteuer die gemeinsame Erfassung der Einkommen von Ehepaaren und ein Benachteiligungsverbot in der Verfassung verankern.', 'Pour l’impôt fédéral direct, l’initiative inscrirait dans la Constitution la prise en compte commune des revenus des couples mariés et une interdiction de les désavantager.', 'For direct federal tax, the initiative would enshrine joint assessment of married couples’ incomes and a prohibition on disadvantaging them in the Constitution.'],
  ['Das konkrete Gesetz und damit die individuellen Auswirkungen hängen von der Umsetzung ab.', 'La loi concrète, et donc les effets individuels, dépendent de la mise en œuvre.', 'The specific legislation, and therefore individual effects, depend on implementation.'],
  ['Die Initiative wird nicht eingeführt. Die im März 2026 angenommene Individualbesteuerung bleibt der bereits beschlossene Reformpfad.', 'L’initiative n’est pas introduite. L’imposition individuelle acceptée en mars 2026 reste la voie de réforme déjà décidée.', 'The initiative is not introduced. Individual taxation approved in March 2026 remains the already agreed reform path.'],
  ['Laut offizieller Erläuterung ist die individuelle Besteuerung ab 2032 vorgesehen; spätere Gesetzesänderungen sind nicht ausgeschlossen.', 'Selon les explications officielles, l’imposition individuelle est prévue à partir de 2032 ; des modifications législatives ultérieures restent possibles.', 'According to the official explanation, individual taxation is planned from 2032; later legislative changes are not ruled out.'],
  ['Die offizielle Erläuterung nennt je nach Umsetzung eine geschätzte jährliche Entlastung bei der direkten Bundessteuer von 680 Millionen bis 3 Milliarden Franken.', 'Selon la mise en œuvre, les explications officielles estiment l’allègement annuel de l’impôt fédéral direct entre 680 millions et 3 milliards de francs.', 'Depending on implementation, the official explanation estimates annual relief on direct federal tax of CHF 680 million to CHF 3 billion.'],
  ['Die Bandbreite ist umsetzungsabhängig und keine Zusage einer individuellen Steuerersparnis.', 'Cette fourchette dépend de la mise en œuvre et ne garantit pas une économie d’impôt individuelle.', 'The range depends on implementation and is not a promise of individual tax savings.'],
  ['Das Initiativkomitee sieht in der gemeinsamen Veranlagung mit Benachteiligungsverbot eine pragmatische und gerechte Lösung für Ehepaare.', 'Le comité d’initiative considère l’imposition commune assortie d’une interdiction de désavantager les couples mariés comme une solution pragmatique et équitable.', 'The initiative committee sees joint assessment with a prohibition on disadvantaging married couples as a pragmatic and fair solution.'],
  ['Die Bewertung als gerecht ist eine politische Wertung.', 'La qualification d’équitable est un jugement politique.', 'The assessment of fairness is a political value judgement.'],
  ['Bundesrat und Parlament verweisen auf die bereits beschlossene Individualbesteuerung und befürchten Privilegien sowie unterschiedliche Systeme bei Bund und Kantonen.', 'Le Conseil fédéral et le Parlement renvoient à l’imposition individuelle déjà décidée et craignent des privilèges ainsi que des systèmes différents entre la Confédération et les cantons.', 'The Federal Council and Parliament point to the already agreed individual taxation and fear privileges and differing federal and cantonal systems.'],
  ['Die tatsächlichen Folgen hängen auch von der gesetzlichen Umsetzung ab.', 'Les conséquences réelles dépendent aussi de la mise en œuvre législative.', 'The actual effects also depend on legislative implementation.'],
  ['Sollen die Exportbedingungen für Kriegsmaterial geändert werden?', 'Faut-il modifier les conditions d’exportation du matériel de guerre ?', 'Should the export conditions for war materiel be changed?'],
  ['Die Änderung erweitert unter Bedingungen Exportmöglichkeiten an Partnerstaaten in bewaffneten Konflikten. Sie schafft eine Abweichungskompetenz bei ausserordentlichen Umständen und verändert Zusicherungen zur Weitergabe.', 'La modification élargit, sous conditions, les possibilités d’exportation vers des États partenaires engagés dans des conflits armés. Elle crée une compétence de dérogation dans des circonstances extraordinaires et modifie les garanties de retransmission.', 'Subject to conditions, the amendment expands export possibilities to partner states involved in armed conflicts. It creates a power to derogate in extraordinary circumstances and changes assurances concerning onward transfers.'],
  ['Neutralitätsrecht, Menschenrechte und internationale Verpflichtungen gelten weiter; konkrete Bewilligungen sind Einzelfallentscheide.', 'Le droit de la neutralité, les droits humains et les obligations internationales restent applicables ; les autorisations concrètes sont décidées au cas par cas.', 'Neutrality law, human rights and international obligations continue to apply; specific licences are decided case by case.'],
  ['Die zur Abstimmung vorgelegten Änderungen treten nicht in Kraft. Die bestehenden Exportbedingungen bleiben ohne diese Revision bestehen.', 'Les modifications soumises au vote n’entrent pas en vigueur. Sans cette révision, les conditions d’exportation existantes sont maintenues.', 'The amendments put to the vote do not take effect. Existing export conditions remain in place without this revision.'],
  ['Ein Nein entscheidet nicht über jede einzelne spätere Exportbewilligung.', 'Un non ne tranche pas chaque autorisation d’exportation future.', 'A No does not decide every individual future export licence.'],
  ['Die Vorlage regelt Bewilligungsmöglichkeiten; konkrete Folgen für Sicherheit, Exportvolumen oder Weitergaberisiken lassen sich daraus allein nicht als garantiert ableiten.', 'L’objet règle les possibilités d’autorisation ; on ne peut en déduire à lui seul des effets garantis sur la sécurité, le volume des exportations ou les risques de retransmission.', 'The proposal regulates licensing possibilities; it alone cannot establish guaranteed effects on security, export volumes or onward-transfer risks.'],
  ['Wirkungsprognosen hängen von künftigen Entscheiden und dem internationalen Umfeld ab.', 'Les prévisions d’effets dépendent des décisions futures et du contexte international.', 'Forecast effects depend on future decisions and the international environment.'],
  ['Bundesrat und Parlament begründen ihr Ja mit Exportmöglichkeiten an Partnerstaaten und dem Erhalt einer wettbewerbsfähigen inländischen Rüstungsindustrie.', 'Le Conseil fédéral et le Parlement justifient leur oui par les possibilités d’exportation vers des États partenaires et le maintien d’une industrie nationale de l’armement compétitive.', 'The Federal Council and Parliament justify their Yes by export possibilities to partner states and preserving a competitive domestic defence industry.'],
  ['Der Zusammenhang mit der Verteidigungsfähigkeit ist eine politische Begründung.', 'Le lien avec la capacité de défense est une justification politique.', 'The link to defence capability is a political justification.'],
  ['Das Referendumskomitee befürchtet problematische Verkäufe und Weitergaben sowie höhere Risiken, dass Waffen in Kriegen oder bei Terrorgruppen eingesetzt werden.', 'Le comité référendaire craint des ventes et retransmissions problématiques, ainsi qu’un risque accru d’utilisation des armes dans des guerres ou par des groupes terroristes.', 'The referendum committee fears problematic sales and onward transfers, and higher risks of weapons being used in wars or by terrorist groups.'],
  ['Diese Risiken sind die Position des Komitees, keine hier belegte quantitative Vorhersage.', 'Ces risques constituent la position du comité, et non une prévision quantitative étayée ici.', 'These risks are the committee’s position, not a quantitative forecast evidenced here.'],
  ['So ist jeder Brief aufgebaut', 'La structure de chaque guide', 'How each brief is structured'],
  ['So kurz wie nötig.', 'Aussi bref que nécessaire.', 'As brief as needed.'],
  ['So tief wie Sie möchten.', 'Aussi détaillé que vous le souhaitez.', 'As detailed as you wish.'],
  ['1 Minute: die Entscheidung', '1 minute : la décision', '1 minute: the decision'],
  ['Die Frage, der Unterschied zwischen Ja und Nein und die wichtigsten Grenzen der Aussage.', 'La question, la différence entre oui et non, et les principales limites des affirmations.', 'The question, the difference between Yes and No, and the main limits of the claims.'],
  ['5 Minuten: die Abwägung', '5 minutes : la réflexion', '5 minutes: the trade-offs'],
  ['Mechanismus, betroffene Gruppen, zugeschriebene Argumente und offene Umsetzungsfragen.', 'Le mécanisme, les groupes concernés, les arguments attribués et les questions de mise en œuvre encore ouvertes.', 'The mechanism, affected groups, attributed arguments and unresolved implementation questions.'],
  ['Nachprüfen: die Evidenz', 'Vérifier : les sources', 'Verify: the evidence'],
  ['Zu jeder Aussage der Herausgeber, das Dokument, die relevante Stelle und die Einordnung. Technische Quellenkennungen bleiben im Hintergrund nachvollziehbar.', 'Pour chaque affirmation : l’éditeur, le document, le passage pertinent et le contexte. Les identifiants techniques des sources restent traçables en arrière-plan.', 'For every claim: the publisher, document, relevant passage and context. Technical source identifiers remain traceable in the background.'],
  ['Alle drei Lesetiefen gehören zum kostenlosen Angebot. Die Zeitangaben sind Orientierung, keine gemessenen Lesezeiten.', 'Les trois niveaux de lecture sont gratuits. Les durées sont indicatives et non des temps de lecture mesurés.', 'All three reading depths are free. Times are guidance, not measured reading times.'],
  ['Frei lesen. Auf Wunsch besser vorbereitet.', 'Lire librement. Mieux se préparer, si souhaité.', 'Read freely. Prepare further if you wish.'],
  ['Ein Guide. Zwei Wege, ihn zu nutzen.', 'Un guide. Deux façons de l’utiliser.', 'One guide. Two ways to use it.'],
  ['Die öffentliche Ausgabe ist das Herzstück. Civic Plus ergänzt ein vertiefendes Dossier, Entscheidungsblätter und persönliche Zustellung – nicht exklusiven Zugang zu wesentlichen Fakten.', 'L’édition publique est au cœur du projet. Civic Plus ajoute un dossier approfondi, des fiches de décision et un envoi personnel, et non un accès exclusif aux faits essentiels.', 'The public edition is the core. Civic Plus adds an in-depth dossier, decision worksheets and personal delivery, not exclusive access to essential facts.'],
  ['Unser Ausgangspunkt', 'Notre point de départ', 'Our starting point'],
  ['Ohne Konto und ohne Kreditkarte lesen', 'Lire sans compte ni carte de crédit', 'Read without an account or credit card'],
  ['Alle freigegebenen Entscheidungsbriefe online', 'Tous les guides de décision approuvés en ligne', 'All approved decision briefs online'],
  ['Alle Lesetiefen und Belege zu einzelnen Aussagen', 'Tous les niveaux de lecture et les sources de chaque affirmation', 'All reading depths and evidence for individual claims'],
  ['Argumente klar zugeschrieben, Unsicherheit sichtbar', 'Arguments clairement attribués, incertitude visible', 'Clearly attributed arguments, visible uncertainty'],
  ['Öffentliche Quellenstatus- und Korrekturhinweise', 'État public des sources et avis de correction', 'Public source-status and correction notices'],
  ['Optional: kostenlose E-Mail-Übersicht nach Anbindung des Versands', 'En option : résumé gratuit par e-mail une fois l’envoi connecté', 'Optional: free email overview once delivery is connected'],
  ['Kostenlose Ausgabe öffnen', 'Ouvrir l’édition gratuite', 'Open the free edition'],
  ['Die erste freigegebene Ausgabe ist oben vollständig lesbar. Lesen ist und bleibt kostenlos.', 'La première édition approuvée est intégralement accessible ci-dessus. La lecture est et restera gratuite.', 'The first approved edition can be read in full above. Reading is and remains free.'],
  ['Geplante Mitgliedschaft', 'Adhésion prévue', 'Planned membership'],
  ['pro Jahr · alternativ CHF 6 pro Monat · Preise in CHF', 'par an · ou CHF 6 par mois · prix en CHF', 'per year · alternatively CHF 6 per month · prices in CHF'],
  ['Ein vertiefendes Dossier je Vorlage: Entscheidungslogik, hypothetische Szenarien und Evidenzlücken', 'Un dossier approfondi par objet : logique de décision, scénarios hypothétiques et lacunes dans les preuves', 'An in-depth dossier per proposal: decision logic, hypothetical scenarios and evidence gaps'],
  ['Die vollständige freigegebene Vertiefung direkt in Ihrer E-Mail, geplant sieben Tage vor der Abstimmung', 'L’approfondissement complet approuvé directement par e-mail, prévu sept jours avant la votation', 'The complete approved in-depth analysis delivered by email, planned seven days before the vote'],
  ['Eine zweite, kürzere Vorbereitung mit Prüffragen, geplant zwei Tage vorher', 'Une seconde préparation plus courte avec des questions à vérifier, prévue deux jours avant', 'A second, shorter preparation with questions to check, planned two days beforehand'],
  ['Dossier im persönlichen Zugang und als druckbares Paket mit Entscheidungsblättern', 'Dossier dans l’espace personnel et sous forme de paquet imprimable avec fiches de décision', 'Dossier in your account and as a printable package with decision worksheets'],
  ['Freigegebene Korrekturhinweise und überprüfte Nachwahl-Einordnung', 'Avis de correction approuvés et mise en contexte vérifiée après la votation', 'Approved correction notices and reviewed post-vote context'],
  ['Die monatliche Übersicht bleibt auch für kostenlose E-Mail-Abonnenten verfügbar', 'Le résumé mensuel reste aussi accessible aux abonnés e-mail gratuits', 'The monthly overview remains available to free email subscribers too'],
  ['Interesse an Civic Plus anmelden', 'Signaler son intérêt pour Civic Plus', 'Register interest in Civic Plus'],
  ['Noch kein Verkauf: Abrechnung und Versand müssen vor dem Start verbunden werden. Keine Zahlung, kein automatisches Abo durch eine Interessensmeldung.', 'Pas encore de vente : la facturation et l’envoi doivent être connectés avant le lancement. Un signalement d’intérêt ne déclenche aucun paiement ni abonnement automatique.', 'Not yet on sale: billing and delivery must be connected before launch. Registering interest triggers neither payment nor an automatic subscription.'],
  ['Die öffentliche Ausgabe bietet Deutsch sowie französische und englische Übersetzungen zur Prüfung. E-Mail-Angebot und Civic Plus sind zum Start auf Deutsch geplant; lokale Abdeckung ist nicht zugesichert. E-Mail-Präferenzen sind getrennt von der Kündigung einer bezahlten Mitgliedschaft.', 'L’édition publique propose l’allemand et des traductions française et anglaise à valider. L’offre e-mail et Civic Plus sont prévus en allemand au lancement ; la couverture locale n’est pas garantie. Les préférences e-mail sont distinctes de la résiliation d’une adhésion payante.', 'The public edition offers German and French and English translations for review. Email delivery and Civic Plus are planned in German at launch; local coverage is not guaranteed. Email preferences are separate from cancelling a paid membership.'],
  ['Was steht im Plus-Dossier, das im kostenlosen Brief nicht steht?', 'Que contient le dossier Plus en plus du guide gratuit ?', 'What does the Plus dossier add to the free brief?'],
  ['Der kostenlose Brief erklärt Ja und Nein, Positionen, Belege und Unsicherheit. Plus führt Sie durch die Abwägung: Welche Annahme trägt das Argument? Was würde sich unter einer anderen Umsetzung ändern? Welche Information fehlt noch, und welche Frage sollten Sie für sich beantworten?', 'Le guide gratuit explique le oui et le non, les positions, les sources et l’incertitude. Plus accompagne la réflexion : quelle hypothèse soutient l’argument ? Que changerait une autre mise en œuvre ? Quelle information manque encore et à quelle question devez-vous répondre pour vous-même ?', 'The free brief explains Yes and No, positions, evidence and uncertainty. Plus guides you through the trade-offs: which assumption supports the argument? What would change with different implementation? What information is missing, and what question should you answer for yourself?'],
  ['Vertiefte Ausgaben erscheinen erst nach redaktioneller Freigabe. Analysen und hypothetische Szenarien werden als solche gekennzeichnet und auf öffentliche Ausgangsaussagen zurückgeführt. Auch dieser Inhalt benötigt eine Freigabe der exakten Version. Sie erhalten keine persönliche Abstimmungsempfehlung.', 'Les éditions approfondies ne paraissent qu’après validation éditoriale. Les analyses et scénarios hypothétiques sont identifiés comme tels et reliés aux affirmations publiques de départ. Ce contenu nécessite aussi la validation de sa version exacte. Aucune recommandation de vote personnelle n’est fournie.', 'In-depth editions appear only after editorial approval. Analyses and hypothetical scenarios are labelled and linked to public starting claims. This content also needs approval of its exact version. You receive no personal voting recommendation.'],
  ['Frei lesen. Freiwillig mittragen.', 'Lire gratuitement. Soutenir librement.', 'Read freely. Support voluntarily.'],
  ['Hilfreich gefunden?', 'Cela vous a été utile ?', 'Found it helpful?'],
  ['Einmal unterstützen.', 'Apporter un soutien ponctuel.', 'Make a one-off contribution.'],
  ['Sie brauchen kein Abo, um das Projekt zu unterstützen. Ein freiwilliger einmaliger Beitrag hilft, die frei zugänglichen Entscheidungsbriefe und ihre Quellenprüfung mitzutragen.', 'Aucun abonnement n’est nécessaire pour soutenir le projet. Une contribution volontaire ponctuelle aide à financer les guides gratuits et la vérification de leurs sources.', 'You do not need a subscription to support the project. A voluntary one-off contribution helps sustain freely available decision briefs and their source checks.'],
  ['Ein Beitrag, kein Abonnement', 'Une contribution, pas un abonnement', 'A contribution, not a subscription'],
  ['Freiwillige Unterstützung aktiviert kein Civic Plus, kauft keine bevorzugte Darstellung und gibt keinen Einfluss auf die Redaktion. Der Betrag wird vor einer Zahlung angezeigt. Eine steuerliche Abzugsfähigkeit oder Spendenbescheinigung wird nicht zugesagt.', 'Un soutien volontaire n’active pas Civic Plus, n’achète aucun traitement privilégié et ne donne aucune influence sur la rédaction. Le montant est affiché avant le paiement. Aucune déductibilité fiscale ni attestation de don n’est promise.', 'Voluntary support does not activate Civic Plus, buy preferential coverage or give editorial influence. The amount is shown before payment. Tax deductibility or a donation certificate is not promised.'],
  ['Der direkte Zahlungslink wird geladen. Falls er nicht angezeigt wird, können Sie Unterstützung per E-Mail anfragen; die Nachricht startet keine Zahlung.', 'Le lien de paiement est en cours de chargement. S’il n’apparaît pas, vous pouvez demander des informations par e-mail ; ce message ne déclenche aucun paiement.', 'Loading the direct payment link. If it is not shown, you can ask about support by email; the message does not start a payment.'],
  ['Einmalig auf der sicheren Zahlungsseite unterstützen', 'Contribuer une fois sur la page de paiement sécurisée', 'Make a one-off contribution on the secure payment page'],
  ['Unterstützung per E-Mail anfragen', 'Demander des informations sur le soutien par e-mail', 'Ask about support by email'],
  ['Vertrauen durch Nachprüfbarkeit', 'La confiance par la vérifiabilité', 'Trust through verifiability'],
  ['Keine Wahlempfehlung.', 'Aucune recommandation de vote.', 'No voting recommendation.'],
  ['Keine unsichtbaren Änderungen.', 'Aucune modification invisible.', 'No invisible changes.'],
  ['Aussagen statt Quellenlisten', 'Des affirmations sourcées plutôt que des listes', 'Claims, not just source lists'],
  ['Eine Rechtsfolge, eine Zahl, eine Prognose und eine politische Position werden unterschiedlich gekennzeichnet. Jede Aussage verweist auf die Stelle, die sie stützt. Ein offizielles Argument ist eine zugeschriebene Position, kein unabhängiger Wirksamkeitsbeleg.', 'Une conséquence juridique, un chiffre, une prévision et une position politique sont identifiés différemment. Chaque affirmation renvoie au passage qui la soutient. Un argument officiel est une position attribuée, et non une preuve indépendante d’efficacité.', 'A legal consequence, a figure, a forecast and a political position are labelled differently. Every claim points to its supporting passage. An official argument is an attributed position, not independent evidence of effectiveness.'],
  ['Die ersten Entwürfe basieren auf amtlichen Erläuterungen. Zusätzliche Gesetzestexte, Originalpositionen und unabhängige Prüfung sollen die redaktionelle Quellenbasis erweitern. Wir behaupten keinen bereits abgeschlossenen Evidenzaudit.', 'Les premiers projets reposent sur les explications officielles. Des textes légaux supplémentaires, des positions originales et un examen indépendant doivent élargir les sources éditoriales. Nous ne prétendons pas qu’un audit des preuves est déjà achevé.', 'The first drafts are based on official explanations. Additional legal texts, original positions and independent scrutiny are intended to broaden the editorial source base. We do not claim a completed evidence audit.'],
  ['Automatisierung mit Freigabe', 'Automatisation avec validation', 'Automation with approval'],
  ['Ein Monitor prüft registrierte Quellen auf Änderungen und Ausfälle. Der Editor sieht Entwurf, Quellen und Unterschiede. Erst eine Freigabe der exakten Version erlaubt die Veröffentlichung. Schweigen bedeutet warten.', 'Un moniteur vérifie les changements et indisponibilités des sources enregistrées. L’éditeur voit le projet, les sources et les différences. Seule la validation de la version exacte autorise la publication. Le silence signifie attendre.', 'A monitor checks registered sources for changes and failures. The editor sees the draft, sources and differences. Only approval of the exact version permits publication. Silence means wait.'],
  ['«Zuletzt abgerufen» und «redaktionell geprüft» sind getrennte Angaben. Eine spätere Änderung erfordert eine neue Freigabe.', '« Dernière consultation » et « validation éditoriale » sont deux indications distinctes. Une modification ultérieure exige une nouvelle validation.', '“Last retrieved” and “editorially reviewed” are separate indications. A later change requires fresh approval.'],
  ['Was bedeutet unabhängig?', 'Que signifie indépendant ?', 'What does independent mean?'],
  ['errandom Civic ist ein nicht amtliches Projekt von errandom Fischer. Wir geben keine parteipolitische Abstimmungsempfehlung. Redaktionelle Kontrolle bleibt beim Herausgeber; eine Mitgliedschaft erkauft keine bevorzugte Darstellung. Eine künftige externe Finanzierung müsste offengelegt werden.', 'errandom Civic est un projet non officiel d’errandom Fischer. Nous ne donnons aucune recommandation de vote partisane. Le contrôle éditorial reste à l’éditeur ; une adhésion n’achète aucun traitement privilégié. Tout futur financement externe devrait être déclaré.', 'errandom Civic is an unofficial project by errandom Fischer. We give no party-political voting recommendation. Editorial control remains with the publisher; membership does not buy preferential coverage. Future external funding would need to be disclosed.'],
  ['Wie melde ich einen Fehler?', 'Comment signaler une erreur ?', 'How do I report an error?'],
  ['Schreiben Sie an', 'Écrivez à', 'Write to'],
  ['info@errandom.com mit einem Korrekturhinweis', 'info@errandom.com pour signaler une correction', 'info@errandom.com with a correction'],
  ['. Nennen Sie die Vorlage, die Aussage und möglichst einen Beleg. Wesentliche freigegebene Korrekturen werden öffentlich dokumentiert; sie verschwinden nicht still aus dem Text.', '. Indiquez l’objet, l’affirmation et, si possible, une source. Les corrections importantes approuvées sont documentées publiquement ; elles ne disparaissent pas silencieusement du texte.', '. Identify the proposal, claim and, if possible, supporting evidence. Significant approved corrections are documented publicly; they do not silently disappear from the text.'],
  ['Wie bleibe ich beim amtlichen Material?', 'Où trouver les documents officiels ?', 'Where can I find official material?'],
  ['Nutzen Sie die', 'Consultez les', 'Use the'],
  ['Erläuterungen der Bundeskanzlei', 'explications de la Chancellerie fédérale (allemand)', 'Federal Chancellery explanations (German)'],
  ['und', 'et', 'and'],
  ['. Für örtliche Fristen und Stimmabgabe bleiben Ihre Behörden und', '. Pour les délais locaux et les modalités de vote, vos autorités et', '. For local deadlines and casting your vote, your authorities and'],
  ['die massgeblichen Anlaufstellen.', 'restent les références.', 'remain the authoritative contacts.'],
  ['Zum Start dabei sein', 'Être informé du lancement', 'Be there at launch'],
  ['Erst kennenlernen.', 'D’abord découvrir.', 'Get to know us first.'],
  ['Dann bewusst entscheiden.', 'Puis décider en connaissance de cause.', 'Then make an informed choice.'],
  ['Automatische E-Mail-Anmeldung und Civic Plus-Abrechnung sind noch nicht verbunden. Sie können eine Interessensmeldung als E-Mail-Entwurf vorbereiten; gesendet wird erst in Ihrer E-Mail-App.', 'L’inscription automatique par e-mail et la facturation Civic Plus ne sont pas encore connectées. Vous pouvez préparer un brouillon pour signaler votre intérêt ; l’envoi se fait uniquement dans votre application e-mail.', 'Automatic email signup and Civic Plus billing are not yet connected. You can prepare an email draft registering interest; it is sent only from your email app.'],
  ['Was interessiert Sie?', 'Qu’est-ce qui vous intéresse ?', 'What interests you?'],
  ['Die kostenlose Ausgabe', 'L’édition gratuite', 'The free edition'],
  ['Civic Plus · CHF 60/Jahr', 'Civic Plus · CHF 60/an', 'Civic Plus · CHF 60/year'],
  ['Civic Plus · CHF 6/Monat', 'Civic Plus · CHF 6/mois', 'Civic Plus · CHF 6/month'],
  ['Interessensmeldung vorbereiten', 'Préparer un message d’intérêt', 'Prepare an interest message'],
  ['Kein Newsletter-Abo, keine Reservierung und keine Zahlung. Auf dieser Seite werden Ihre Angaben nicht gespeichert.', 'Aucun abonnement à une newsletter, aucune réservation et aucun paiement. Vos informations ne sont pas enregistrées sur cette page.', 'No newsletter subscription, reservation or payment. Your form information is not stored on this page.'],
  ['Entwurf vorbereitet. Es wurde keine E-Mail gesendet.', 'Brouillon préparé. Aucun e-mail n’a été envoyé.', 'Draft prepared. No email has been sent.'],
  ['In der E-Mail-App öffnen', 'Ouvrir dans l’application e-mail', 'Open in your email app'],
  ['Ihre E-Mail-Adresse', 'Votre adresse e-mail', 'Your email address'],
  ['Ich möchte die kostenlose E-Mail-Übersicht erhalten. Ich kann sie im persönlichen Zugang abbestellen.', 'Je souhaite recevoir le résumé gratuit par e-mail. Je peux me désinscrire dans mon espace personnel.', 'I want to receive the free email overview. I can unsubscribe in my account.'],
  ['Service und Datenschutz', 'Service et confidentialité (allemand)', 'Service and privacy (German)'],
  ['Kostenlose E-Mail-Anmeldung starten', 'Commencer l’inscription e-mail gratuite', 'Start free email signup'],
  ['Sie bestätigen Ihre Adresse über einen zeitlich begrenzten Link. Das startet keine bezahlte Mitgliedschaft.', 'Vous confirmez votre adresse par un lien à durée limitée. Cela ne déclenche aucune adhésion payante.', 'You confirm your address through a time-limited link. This does not start a paid membership.'],
  ['Ein nicht amtliches Projekt von errandom Fischer. Redaktionelle Verantwortung: Kenneth Fischer. Keine politische Präferenz wird auf dieser Website abgefragt.', 'Un projet non officiel d’errandom Fischer. Responsabilité éditoriale : Kenneth Fischer. Aucune préférence politique n’est demandée sur ce site.', 'An unofficial project by errandom Fischer. Editorial responsibility: Kenneth Fischer. No political preference is requested on this website.'],
  ['Impressum', 'Mentions légales (allemand)', 'Legal notice (German)'],
  ['Kontakt', 'Contact', 'Contact'],
  ['errandom Civic · Klarheit für Ihre Abstimmung', 'errandom Civic · Comprendre votre votation', 'errandom Civic · Clarity for your vote'],
  ['errandom Civic: Schweizer Abstimmungen verstehen, Belege prüfen und selbst entscheiden. Frei zugängliche Entscheidungsbriefe; Civic Plus für kuratierte Pakete und Zustellung.', 'errandom Civic : comprendre les votations suisses, vérifier les sources et décider soi-même. Guides de décision gratuits ; Civic Plus pour des dossiers préparés et leur envoi.', 'errandom Civic: understand Swiss votes, check evidence and decide for yourself. Free decision briefs; Civic Plus for curated packages and delivery.'],
  ['kostenlose Ausgabe', 'l’édition gratuite', 'the free edition'],
  ['Civic Plus für CHF 60/Jahr', 'Civic Plus à CHF 60/an', 'Civic Plus at CHF 60/year'],
  ['Civic Plus für CHF 6/Monat', 'Civic Plus à CHF 6/mois', 'Civic Plus at CHF 6/month'],
  ['errandom Civic: Interesse', 'errandom Civic : intérêt', 'errandom Civic: interest'],
  ['Civic: Einmalige Unterstützung', 'Civic : soutien ponctuel', 'Civic: one-off support'],
  ['Civic: Korrekturhinweis', 'Civic : signalement d’une correction', 'Civic: correction notice'],
  ['Guten Tag\n\nIch interessiere mich für %CHOICE%. Bitte informieren Sie mich, wenn das Angebot startet.\n\nMir ist bewusst: Dies ist nur eine Interessensmeldung, keine Newsletter-Anmeldung, keine bezahlte Mitgliedschaft und keine Zahlung.\n\nFreundliche Grüsse', 'Bonjour,\n\nJe m’intéresse à %CHOICE%. Merci de m’informer du lancement de l’offre.\n\nJe comprends qu’il s’agit uniquement d’un signalement d’intérêt, et non d’une inscription à une newsletter, d’une adhésion payante ou d’un paiement.\n\nMeilleures salutations', 'Hello,\n\nI am interested in %CHOICE%. Please let me know when the offer launches.\n\nI understand this is only an expression of interest, not a newsletter signup, paid membership or payment.\n\nKind regards'],
  ['Die Anmeldung konnte nicht gestartet werden.', 'L’inscription n’a pas pu être lancée.', 'Signup could not be started.'],
  ['Die Bestätigungs-E-Mail wurde vom Versanddienst angenommen. Öffnen Sie ihren Link; Ihre Anmeldung ist noch nicht bestätigt.', 'Le service d’envoi a accepté l’e-mail de confirmation. Ouvrez son lien ; votre inscription n’est pas encore confirmée.', 'The delivery service accepted the confirmation email. Open its link; your signup is not yet confirmed.'],
  ['Anmeldung nicht abgeschlossen. Bitte versuchen Sie es später erneut.', 'Inscription non terminée. Veuillez réessayer plus tard.', 'Signup not completed. Please try again later.'],
  ['Einmaliger Beitrag auf der externen Stripe-Zahlungsseite. Prüfen Sie Empfänger, Betrag und Zahlungsart vor dem Bestätigen. Kein Civic Plus-Abonnement.', 'Contribution ponctuelle sur la page de paiement externe Stripe. Vérifiez le destinataire, le montant et le moyen de paiement avant de confirmer. Aucun abonnement Civic Plus.', 'One-off contribution on the external Stripe payment page. Check the recipient, amount and payment method before confirming. Not a Civic Plus subscription.'],
  ['Die direkte Unterstützungsfunktion ist derzeit nicht verfügbar. Nutzen Sie die E-Mail-Anfrage; sie startet keine Zahlung.', 'Le soutien direct est actuellement indisponible. Utilisez la demande par e-mail ; elle ne déclenche aucun paiement.', 'Direct support is currently unavailable. Use the email enquiry; it does not start a payment.'],
  ['Kostenlos per E-Mail dabei sein oder im persönlichen Zugang bewusst Civic Plus wählen. Die kostenlose Anmeldung startet kein kostenpflichtiges Abo.', 'Recevez gratuitement les e-mails ou choisissez Civic Plus dans votre espace personnel en allemand. L’inscription gratuite ne déclenche aucun abonnement payant.', 'Join for free by email or choose Civic Plus in the German account area. Free signup does not start a paid subscription.'],
  ['Die kostenlose E-Mail-Anmeldung ist verbunden. Civic Plus ist noch nicht für Zahlungen freigeschaltet.', 'L’inscription e-mail gratuite est connectée. Les paiements Civic Plus ne sont pas encore activés.', 'Free email signup is connected. Civic Plus payments are not yet enabled.'],
  ['E-Mail-Versand ist noch nicht verbunden. Eine Interessensmeldung per E-Mail bleibt möglich.', 'L’envoi e-mail n’est pas encore connecté. Vous pouvez toujours signaler votre intérêt par e-mail.', 'Email delivery is not yet connected. You can still register interest by email.'],
  ['Civic Plus im persönlichen Zugang wählen', 'Choisir Civic Plus dans l’espace personnel (allemand)', 'Choose Civic Plus in your account (German)'],
  ['Der automatische Anmeldedienst ist derzeit nicht verfügbar. Nutzen Sie die Interessensmeldung; sie startet weder ein Abo noch eine Zahlung.', 'Le service d’inscription automatique est actuellement indisponible. Utilisez le message d’intérêt ; il ne déclenche ni abonnement ni paiement.', 'The automatic signup service is currently unavailable. Register interest instead; it starts neither a subscription nor a payment.'],
  ['Quellen zuletzt abgerufen: %STAMP%.', 'Dernière consultation des sources : %STAMP%.', 'Sources last retrieved: %STAMP%.'],
  ['Prüfung überfällig.', 'Vérification en retard.', 'Check overdue.'],
  ['%COUNT% Quelle(n) derzeit nicht abrufbar.', '%COUNT% source(s) actuellement inaccessible(s).', '%COUNT% source(s) currently unavailable.'],
  ['%COUNT% Quelle(n) seit der Freigabe geändert; eine erneute Prüfung ist nötig.', '%COUNT% source(s) modifiée(s) depuis la validation ; un nouvel examen est nécessaire.', '%COUNT% source(s) changed since approval; a new review is needed.'],
  ['Ein Quellenabruf ist keine redaktionelle Freigabe.', 'La consultation des sources ne constitue pas une validation éditoriale.', 'Retrieving sources is not editorial approval.'],
  ['Quellenstatus derzeit nicht prüfbar. Die amtlichen Links bleiben verfügbar; wir behaupten keine aktuelle redaktionelle Freigabe.', 'L’état des sources ne peut pas être vérifié actuellement. Les liens officiels restent disponibles ; nous ne prétendons pas disposer d’une validation éditoriale actuelle.', 'Source status cannot currently be verified. Official links remain available; we do not claim current editorial approval.']
];

const copy = new Map(rows.map(([de, fr, en]) => [de, { fr, en }]));
const shared = new Set(['errandom', 'Civic', 'Civic Free', 'Civic Plus', 'CHF 0', 'CHF 60', 'VoteInfo', 'ch.ch', 'info@errandom.com', 'Service']);

export function translate(value, language) {
  if (!languages.includes(language)) throw new Error(`Unsupported Civic language: ${language}`);
  if (language === 'de' || !value.trim()) return value;
  const source = value.trim();
  const translated = copy.get(source)?.[language];
  if (translated) return value.replace(source, translated);
  if (shared.has(source) || /^· Version \d+\.$/.test(source)) return value;
  if (source.includes(' · ')) return value.replace(source, source.split(' · ').map(part => translate(part, language)).join(' · '));
  throw new Error(`Missing ${language} translation: ${source}`);
}

export async function verifyTranslatedEdition(edition) {
  const { review, ...content } = edition;
  const bytes = new TextEncoder().encode(JSON.stringify(content));
  const hash = Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', bytes)), byte =>
    byte.toString(16).padStart(2, '0')).join('');
  if (hash !== translatedEditionHash || (review?.publicHash ?? review?.hash) !== hash) {
    throw new Error('Translations do not match the exact approved public edition');
  }
}

export function translatePage(document, language) {
  const changes = [];
  const walker = document.createTreeWalker(document.body, 4);
  while (walker.nextNode()) {
    const node = walker.currentNode;
    if (node.parentElement.closest('script, style, noscript, [data-language], #translation-status, .evidence a[lang="de"]')) continue;
    const time = node.parentElement.closest('time[datetime]');
    const value = time
      ? new Intl.DateTimeFormat(locales[language], { dateStyle: 'long', timeStyle: 'short', timeZone: 'Europe/Zurich' }).format(new Date(time.dateTime))
      : translate(node.nodeValue, language);
    changes.push(() => { node.nodeValue = value; });
  }
  for (const node of document.querySelectorAll('[aria-label]')) {
    const value = translate(node.getAttribute('aria-label'), language);
    changes.push(() => node.setAttribute('aria-label', value));
  }
  const title = translate(document.title, language);
  const description = document.querySelector('meta[name="description"]');
  const metadata = translate(description.content, language);
  // Validate the complete page before applying anything: never show a partially translated edition.
  changes.forEach(change => change());
  document.title = title;
  description.content = metadata;
  document.documentElement.lang = language;
}
