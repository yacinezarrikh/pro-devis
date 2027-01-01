/* i18n — fr / ar / en. Each entry: [fr, ar, en] */
(function(){
const D = {
'brand.tag':['Devis professionnels','عروض أسعار احترافية','Professional quotes'],
'nav.dashboard':['Tableau de bord','لوحة القيادة','Dashboard'],
'nav.dashboard.short':['Bord','الرئيسية','Home'],
'nav.quotes':['Devis','عروض الأسعار','Quotes'],
'nav.quotes.short':['Devis','عروض','Quotes'],
'nav.customers':['Clients','الزبناء','Customers'],
'nav.customers.short':['Clients','زبناء','Clients'],
'nav.products':['Produits & services','المنتجات و الخدمات','Products & services'],
'nav.products.short':['Articles','منتجات','Items'],
'nav.templates':['Modèles','القوالب','Templates'],
'nav.settings':['Paramètres','الإعدادات','Settings'],
'nav.settings.short':['Réglages','إعدادات','Setup'],
'action.newQuote':['Nouveau devis','عرض سعر جديد','New quote'],
'action.backup':['Sauvegarde','نسخة احتياطية','Backup'],
'action.save':['Enregistrer','حفظ','Save'],
'action.saved':['Enregistré','تم الحفظ','Saved'],
'action.cancel':['Annuler','إلغاء','Cancel'],
'action.delete':['Supprimer','حذف','Delete'],
'action.edit':['Modifier','تعديل','Edit'],
'set.connectFailed':['Connexion impossible — vérifiez l\'URL du projet et la clé anon.','تعذر الاتصال — تحقق من رابط المشروع و مفتاح anon.','Could not connect — check the project URL and the anon key.'],
'set.connectMissing':['Renseignez l\'URL et la clé pour synchroniser.','أدخل الرابط و المفتاح للمزامنة.','Enter the URL and the key to sync.'],
'ai.geminiFailed':['L\'assistant Gemini n\'a pas répondu — réponse du moteur local.','مساعد Gemini لم يجب — تم استعمال المحرك المحلي.','Gemini did not answer — the local engine answered instead.'],
'action.close':['Fermer','إغلاق','Close'],
'action.duplicate':['Dupliquer','نسخ','Duplicate'],
'action.archive':['Archiver','أرشفة','Archive'],
'action.unarchive':['Désarchiver','إلغاء الأرشفة','Unarchive'],
'action.preview':['Aperçu','معاينة','Preview'],
'action.download':['Télécharger le PDF','تحميل PDF','Download PDF'],
'action.print':['Imprimer','طباعة','Print'],
'action.share':['Partager','مشاركة','Share'],
'action.email':['Envoyer par e-mail','إرسال بالبريد','Send by email'],
'action.whatsapp':['WhatsApp','واتساب','WhatsApp'],
'action.invoice':['Convertir en facture','تحويل إلى فاتورة','Convert to invoice'],
'action.addLine':['+ Ligne','+ سطر','+ Line'],
'action.addSection':['+ Section','+ قسم','+ Section'],
'action.addCharge':['+ Frais','+ مصاريف','+ Charge'],
'action.choose':['Choisir','اختيار','Choose'],
'action.apply':['Appliquer','تطبيق','Apply'],
'action.reset':['Réinitialiser','إعادة تعيين','Reset'],
'action.import':['Importer','استيراد','Import'],
'action.export':['Exporter','تصدير','Export'],
'action.generate':['Générer','توليد','Generate'],
'action.insert':['Insérer','إدراج','Insert'],
'action.see':['Voir','عرض','View'],
'action.back':['Retour','رجوع','Back'],
'action.confirm':['Confirmer','تأكيد','Confirm'],
'action.open':['Ouvrir','فتح','Open'],
'common.search':['Rechercher…','بحث…','Search…'],
'common.all':['Tous','الكل','All'],
'common.none':['Aucun','لا شيء','None'],
'common.total':['Total','المجموع','Total'],
'common.status':['Statut','الحالة','Status'],
'common.customer':['Client','الزبون','Customer'],
'common.date':['Date','التاريخ','Date'],
'common.amount':['Montant','المبلغ','Amount'],
'common.number':['Numéro','الرقم','Number'],
'common.actions':['Actions','إجراءات','Actions'],
'common.optional':['facultatif','اختياري','optional'],
'common.required':['obligatoire','إلزامي','required'],
'common.yes':['Oui','نعم','Yes'],
'common.no':['Non','لا','No'],
'common.loading':['Chargement…','جار التحميل…','Loading…'],
'common.empty':['Rien pour le moment','لا شيء حاليا','Nothing yet'],
'common.today':['Aujourd\'hui','اليوم','Today'],
'common.currency':['Devise','العملة','Currency'],
'common.language':['Langue','اللغة','Language'],
'common.section':['Section','القسم','Section'],
'common.description':['Désignation','البيان','Description'],
'common.qty':['Qté','الكمية','Qty'],
'common.unit':['Unité','الوحدة','Unit'],
'common.price':['P.U. HT','الثمن الفردي','Unit price'],
'common.discount':['Remise %','التخفيض %','Disc. %'],
'common.vat':['TVA %','الضريبة %','VAT %'],
'common.lineTotal':['Total HT','المجموع','Line total'],
'common.ref':['Réf.','المرجع','Ref.'],
'status.draft':['Brouillon','مسودة','Draft'],
'action.close':['Fermer','إغلاق','Close'],
'edit.lineN':['ligne {n}','السطر {n}','line {n}'],
'edit.numberOnSave':['Le numéro sera attribué à l\'enregistrement','سيُمنح الرقم عند الحفظ','The number is assigned when you save'],
'status.sent':['Envoyé','مُرسل','Sent'],
'status.accepted':['Accepté','مقبول','Accepted'],
'status.rejected':['Refusé','مرفوض','Rejected'],
'status.expired':['Expiré','منتهي','Expired'],
'status.archived':['Archivé','مؤرشف','Archived'],
'dash.title':['Tableau de bord','لوحة القيادة','Dashboard'],
'dash.totalQuotes':['Devis au total','مجموع العروض','Total quotes'],
'dash.totalValue':['Valeur totale','القيمة الإجمالية','Total value'],
'dash.acceptedValue':['Valeur acceptée','القيمة المقبولة','Accepted value'],
'dash.conversion':['Taux d\'acceptation','نسبة القبول','Acceptance rate'],
'dash.monthly':['6 derniers mois','آخر 6 أشهر','Last 6 months'],
'dash.recent':['Activité récente','النشاط الأخير','Recent activity'],
'dash.byStatus':['Par statut','حسب الحالة','By status'],
'dash.emptyTitle':['Votre premier devis','أول عرض سعر لك','Your first quote'],
'dash.emptyText':['Créez un devis en 2 minutes, choisissez un modèle et envoyez-le au client.','أنشئ عرض سعر في دقيقتين، اختر قالبا و أرسله للزبون.','Create a quote in 2 minutes, pick a template and send it.'],
'dash.expiring':['Expire bientôt','ينتهي قريبا','Expiring soon'],
'dash.followUps':['À relancer','للمتابعة','To follow up'],
'dash.waiting':['{d} j sans réponse','{d} يوم بلا جواب','{d} days waiting'],
'action.followUp':['Relancer','متابعة','Follow up'],
'fu.title':['Relancer le devis {n}','متابعة عرض السعر {n}','Follow up quote {n}'],
'fu.hint':['Message prêt pour le client, dans la langue du devis. Modifiez-le si besoin, puis envoyez-le ou copiez-le.','الرسالة واجدة للزبون بلغة العرض. عدلها إلا بغيت، من بعد صيفطها ولا كوبيها.','Message ready for the customer, in the quote language. Edit it if you like, then send or copy it.'],
'fu.hello':['Bonjour {c},','مرحبا {c}،','Hello {c},'],
'fu.helloSir':['Bonjour,','مرحبا،','Hello,'],
'fu.body':['Je reviens vers vous au sujet du devis {n} du {d} d\'un montant de {t}, sans réponse pour le moment. Il reste valable jusqu\'au {v}.\n\nSouhaitez-vous que nous en parlions ? Je peux ajuster les quantités ou le budget.','كنرجع ليك بخصوص عرض السعر {n} بتاريخ {d} بمبلغ {t}، ما توصلت بجواب حتى دابا. باقي صالح حتى {v}.\n\nواش تحب نهدرو عليه؟ نقدر نعدل الكميات ولا الميزانية.','I am following up on quote {n} dated {d} for {t}, which I have not heard back on yet. It stays valid until {v}.\n\nWould you like to talk it over? I can adjust the quantities or the budget.'],
'fu.sign':['Cordialement,\n{s}','تحياتي،\n{s}','Best regards,\n{s}'],
'fu.copy':['Copier','نسخ','Copy'],
'fu.last':['Dernière relance : {d}','آخر متابعة: {d}','Last follow-up: {d}'],
'fu.none':['Jamais relancé','ما تدارت حتى متابعة','Never followed up'],
'fu.next':['Prochaine relance : {d}','المتابعة الجاية: {d}','Next follow-up: {d}'],
'fu.sent':['Relance enregistrée','تم تسجيل المتابعة','Follow-up recorded'],
'quotes.title':['Devis','عروض الأسعار','Quotes'],
'quotes.emptyTitle':['Aucun devis','لا يوجد عرض سعر','No quotes'],
'quotes.emptyText':['Créez votre premier devis.','أنشئ أول عرض سعر.','Create your first quote.'],
'quotes.searchPh':['N° devis, client, projet…','رقم العرض، الزبون، المشروع…','Quote no., customer, project…'],
'quotes.filterStatus':['Statut','الحالة','Status'],
'quotes.filterCustomer':['Client','الزبون','Customer'],
'quotes.filterFrom':['Du','من','From'],
'quotes.filterTo':['Au','إلى','To'],
'quotes.sortBy':['Trier','ترتيب','Sort'],
'quotes.sortDate':['Date (récent)','التاريخ (الأحدث)','Date (newest)'],
'quotes.sortAmount':['Montant (élevé)','المبلغ (الأعلى)','Amount (high)'],
'quotes.sortCustomer':['Client (A-Z)','الزبون (أ-ي)','Customer (A-Z)'],
'quotes.showArchived':['Voir les archivés','عرض المؤرشف','Show archived'],
'quotes.deleteConfirm':['Supprimer définitivement ce devis ?','حذف هذا العرض نهائيا؟','Delete this quote permanently?'],
'quotes.invoices':['Factures','الفواتير','Invoices'],
'quotes.devis':['Devis','عروض الأسعار','Quotes'],
'cust.title':['Clients','الزبناء','Customers'],
'cust.emptyTitle':['Aucun client','لا يوجد زبون','No customers'],
'cust.emptyText':['Ajoutez un client, ou créez un devis : le client sera enregistré automatiquement.','أضف زبونا، أو أنشئ عرض سعر: سيتم حفظ الزبون تلقائيا.','Add a customer, or create a quote: the customer is saved automatically.'],
'cust.add':['+ Nouveau client','+ زبون جديد','+ New customer'],
'cust.edit':['Modifier le client','تعديل الزبون','Edit customer'],
'cust.history':['Historique','السجل','History'],
'cust.quotesCount':['Devis','عروض','Quotes'],
'cust.value':['Volume','الحجم','Volume'],
'prod.title':['Produits & services','المنتجات و الخدمات','Products & services'],
'prod.emptyTitle':['Aucun article','لا توجد مادة','No items'],
'prod.emptyText':['Enregistrez vos produits et services pour les insérer en un clic dans un devis.','سجل منتجاتك و خدماتك لإدراجها بنقرة واحدة في العرض.','Save your products and services to insert them in one click.'],
'prod.add':['+ Nouvel article','+ مادة جديدة','+ New item'],
'prod.edit':['Modifier l\'article','تعديل المادة','Edit item'],
'prod.category':['Catégorie','الفئة','Category'],
'prod.type':['Type','النوع','Type'],
'prod.product':['Produit','منتج','Product'],
'prod.service':['Service','خدمة','Service'],
'prod.insert':['Insérer dans le devis','إدراج في العرض','Insert into quote'],
'prod.useCount':['Utilisé','مستعمل','Used'],
'edit.new':['Nouveau devis','عرض سعر جديد','New quote'],
'edit.edit':['Modifier le devis','تعديل العرض','Edit quote'],
'edit.company':['Votre entreprise','مقاولتك','Your company'],
'edit.client':['Client','الزبون','Customer'],
'edit.details':['Informations du devis','معلومات العرض','Quote details'],
'edit.items':['Lignes du devis','سطور العرض','Quote lines'],
'edit.details.invoice':['Informations de la facture','معلومات الفاتورة','Invoice details'],
'edit.details.deposit':['Informations de la facture d’acompte','معلومات فاتورة التسبيق','Deposit invoice details'],
'edit.items.invoice':['Lignes de la facture','سطور الفاتورة','Invoice lines'],
'edit.items.deposit':['Lignes de la facture d’acompte','سطور فاتورة التسبيق','Deposit invoice lines'],
'edit.template':['Modèle','القالب','Template'],
'edit.totals':['Totaux','المجاميع','Totals'],
'edit.notes':['Notes & conditions','ملاحظات و شروط','Notes & terms'],
'edit.ai':['Assistant','المساعد','Assistant'],
'edit.pickCustomer':['Choisir un client','اختيار زبون','Pick a customer'],
'edit.pickProduct':['Ajouter depuis mes articles','إضافة من موادّي','Add from my items'],
'edit.validity':['Validité','مدة الصلاحية','Validity'],
'edit.issueDate':['Date d\'émission','تاريخ الإصدار','Issue date'],
'edit.expiryDate':['Date d\'expiration','تاريخ الانتهاء','Expiry date'],
'edit.customerRef':['Réf. client','مرجع الزبون','Customer ref.'],
'edit.projectTitle':['Titre du projet','عنوان المشروع','Project title'],
'edit.projectDesc':['Description du projet','وصف المشروع','Project description'],
'edit.paymentTerms':['Conditions de paiement','شروط الدفع','Payment terms'],
'edit.deliveryTerms':['Conditions de livraison','شروط التسليم','Delivery terms'],
'edit.deposit':['Acompte (%)','التسبيق (%)','Deposit (%)'],
'edit.extraCharges':['Frais supplémentaires','مصاريف إضافية','Extra charges'],
'edit.globalDiscount':['Remise globale','تخفيض عام','Global discount'],
'edit.notesPh':['Conditions particulières, exclusions…','شروط خاصة، استثناءات…','Special conditions, exclusions…'],
'edit.subtotalHT':['Sous-total HT','المجموع قبل الضريبة','Subtotal ex. tax'],
'edit.vatTotal':['TVA','الضريبة','VAT'],
'edit.totalTTC':['Total TTC','المجموع مع الضريبة','Total incl. tax'],
'edit.depositAmount':['Acompte','التسبيق','Deposit'],
'edit.balance':['Solde à payer','الباقي','Balance'],
'edit.saveFirst':['Enregistrez le devis avant cette action.','احفظ العرض قبل هذا الإجراء.','Save the quote before this action.'],
'edit.documentLang':['Langue du document','لغة الوثيقة','Document language'],
'edit.untitled':['Devis sans titre','عرض بدون عنوان','Untitled quote'],
'edit.unsaved':['Modifications non enregistrées','تغييرات غير محفوظة','Unsaved changes'],
'edit.collapse':['Réduire ou déplier cette section','اطوِ أو افتح هذا القسم','Collapse or expand this section'],
'val.quoteCustomer':['Choisissez un client avant d\'enregistrer','حدد الزبون قبل الحفظ','Choose a client before saving'],
'val.quoteLines':['Ajoutez au moins une ligne avec un prix','أضف سطراً واحداً على الأقل بثمن','Add at least one line with a price'],
'ai.nothing':['Rien de chiffrable trouvé','لا يوجد ما يمكن تسعيره','Nothing priceable found'],
'edit.paidReceived':['Acompte reçu','المبلغ المستلم','Deposit received'],
'edit.remaining':['Reste à payer','الباقي للدفع','Remaining to pay'],
'quotes.filters':['Filtres','تصفية','Filters'],
'quotes.remaining':['Reste','الباقي','Due'],
'dash.due':['Reste à encaisser','الباقي للتحصيل','Outstanding'],
'edit.draftRestored':['Brouillon non enregistré restauré','مسودة غير محفوظة تم استرجاعها','Unsaved draft restored'],
'edit.draftDiscarded':['Brouillon ignoré','تم تجاهل المسودة','Draft discarded'],
'action.discard':['Ignorer','تجاهل','Discard'],
'edit.deleteLine':['Supprimer la ligne','حذف السطر','Delete line'],
'edit.moveUp':['Monter','رفع','Move up'],
'edit.moveDown':['Descendre','إنزال','Move down'],
'edit.sectionName':['Nom de la section','اسم القسم','Section name'],
'edit.chargeLabel':['Libellé','التسمية','Label'],
'edit.amount':['Montant','المبلغ','Amount'],
'edit.logo':['Logo','الشعار','Logo'],
'edit.logoUpload':['Changer le logo','تغيير الشعار','Change logo'],
'edit.brandColor':['Couleur de marque','لون العلامة','Brand colour'],
'edit.companyName':['Raison sociale','اسم الشركة','Company name'],
'edit.address':['Adresse','العنوان','Address'],
'edit.phone':['Téléphone','الهاتف','Phone'],
'edit.email':['E-mail','البريد الإلكتروني','Email'],
'edit.website':['Site web','الموقع','Website'],
'edit.ice':['ICE','ICE','ICE'],
'edit.if':['IF','IF','IF'],
'edit.rc':['RC','RC','RC'],
'edit.patente':['Patente','الضريبة المهنية','Patente'],
'edit.vatNumber':['N° TVA','رقم الضريبة','VAT number'],
'edit.siren':['SIREN / SIRET','SIREN / SIRET','SIREN / SIRET'],
'edit.bank':['Coordonnées bancaires','المعلومات البنكية','Bank details'],
'edit.taxId':['Identifiant fiscal','المعرف الضريبي','Tax ID'],
'edit.taxExempt':['Exonéré de TVA','معفى من الضريبة','VAT exempt'],
'tpl.title':['Modèles de devis','قوالب عروض الأسعار','Quote templates'],
'tpl.choose':['Choisir ce modèle','اختيار هذا القالب','Use this template'],
'tpl.preview':['Aperçu en direct','معاينة مباشرة','Live preview'],
'tpl.selected':['Modèle actif','القالب المستعمل','Active template'],
'tpl.hint':['Cliquez un modèle : l\'aperçu utilise les données de votre devis.','انقر على قالب: المعاينة تستعمل بيانات عرضك.','Click a template: the preview uses your quote data.'],
'set.title':['Paramètres','الإعدادات','Settings'],
'set.company':['Identité de l\'entreprise','هوية الشركة','Company identity'],
'set.defaults':['Valeurs par défaut','القيم الافتراضية','Defaults'],
'set.numbering':['Numérotation','الترقيم','Numbering'],
'set.data':['Données','البيانات','Data'],
'set.sync':['Compte & synchronisation','الحساب و المزامنة','Account & sync'],
'set.ai':['Assistant IA','المساعد الذكي','AI assistant'],
'set.defaultVat':['TVA par défaut','الضريبة الافتراضية','Default VAT rate'],
'set.defaultCurrency':['Devise par défaut','العملة الافتراضية','Default currency'],
'set.defaultLang':['Langue de l\'interface','لغة الواجهة','Interface language'],
'set.defaultDocLang':['Langue des documents','لغة الوثائق','Document language'],
'set.defaultTemplate':['Modèle par défaut','القالب الافتراضي','Default template'],
'set.numberFormat':['Format du numéro','صيغة الرقم','Number format'],
'set.numberHint':['Jetons : {YYYY} {YY} {MM} {0000}','الرموز: {YYYY} {YY} {MM} {0000}','Tokens: {YYYY} {YY} {MM} {0000}'],
'set.exportJson':['Exporter une sauvegarde','تصدير نسخة احتياطية','Export a backup'],
'set.importJson':['Restaurer une sauvegarde','استعادة نسخة','Restore a backup'],
'set.resetAll':['Effacer toutes les données','حذف جميع البيانات','Erase all data'],
'set.resetConfirm':['Effacer tous les devis, clients et articles de cet appareil ?','حذف جميع العروض و الزبناء و المواد من هذا الجهاز؟','Erase every quote, customer and item on this device?'],
'status.byManual':['Envoyé par vous le {d}','مُرسل من عندك ف {d}','Marked sent by you on {d}'],
'status.byShare':['Envoyé par partage le {d}','مُرسل بالمشاركة ف {d}','Sent by sharing on {d}'],
'set.numberNeedCounter':['La numérotation doit contenir un compteur, par exemple {0000}, sinon deux devis porteraient le même numéro.','الترقيم خاصو يكون فيه عداد، مثلا {0000}، وإلا جوج عروض ياخدو نفس الرقم.','The numbering must contain a counter such as {0000}, or two quotes would carry the same number.'],
'val.quoteLineDesc':['Donnez une description aux lignes qui ont un prix.','عطي وصف للسطور اللي فيهم الثمن.','Give a description to the lines that carry a price.'],
'val.cap':['Montant trop élevé : 10 000 000 DH est le maximum pour un seul montant.','المبلغ كبير بزاف: 10.000.000 درهم هو الحد الأقصى للمبلغ الواحد.','Amount too high: 10,000,000 DH is the ceiling for a single amount.'],
'val.phone':['Numéro de téléphone invalide (8 à 15 chiffres).','رقم الهاتف ماشي صحيح (من 8 إلى 15 رقم).','Invalid phone number (8 to 15 digits).'],
'val.ice':['ICE invalide : 15 chiffres attendus.','ICE ماشي صحيح: خاصو 15 رقم.','Invalid ICE: 15 digits expected.'],
'edit.logoRemove':['Retirer le logo','حذف الشعار','Remove logo'],
'backup.due':['Cela fait une semaine : pensez à sauvegarder vos données.','دازت سيمانة: فكر تأخذ نسخة احتياطية ديال البيانات.','It has been a week: remember to back up your data.'],
'backup.now':['Sauvegarder','خذ نسخة','Back up'],
'backup.done':['Sauvegarde téléchargée','تحميلات النسخة','Backup downloaded'],
'toast.sent':['Devis marqué comme envoyé','العرض تسجل كمُرسل','Quote marked as sent'],
'set.restoreAsk':['Remplacer vos {cq} devis, {cc} clients et {cp} articles par le contenu de ce fichier ({q} devis, {c} clients, {p} articles) ? Vos données actuelles seront gardées de côté.','تعويض {cq} عرض، {cc} زبون و {cp} مادة بالمحتوى ديال هاد الملف ({q} عرض، {c} زبون، {p} مادة)؟ البيانات الحالية غادي تتحفظ باش تقدر ترجع ليها.','Replace your {cq} quotes, {cc} customers and {cp} items with what this file holds ({q} quotes, {c} customers, {p} items)? Your current data is kept aside.'],
'set.restoreDo':['Remplacer','عوّض','Replace'],
'set.restorePrevious':['Rétablir mes données d’avant','رجّع البيانات السابقة','Bring back the previous data'],
'set.restorePreviousAsk':['Remettre les données telles qu’elles étaient avant la dernière restauration ?','ترجع البيانات كيف كانت قبل آخر استرجاع؟','Put the data back as it was before the last restore?'],
'set.saved':['Paramètres enregistrés','تم حفظ الإعدادات','Settings saved'],
'firstrun.title':['Votre entreprise','شركتك','Your company'],
'firstrun.intro':['Ces informations s\'impriment sur chaque devis. Vous pouvez les changer à tout moment dans Réglages.','هاد المعلومات كتطبع على كل عرض. تقدر تبدلها من الإعدادات.','These details print on every quote. You can change them any time in Settings.'],
'firstrun.name':['Nom de l\'entreprise','اسم الشركة','Company name'],
'firstrun.ice':['ICE ou SIREN','ICE أو SIREN','ICE or SIREN'],
'firstrun.phone':['Téléphone','الهاتف','Phone'],
'firstrun.city':['Ville','المدينة','Town'],
'firstrun.save':['Enregistrer','حفظ','Save'],
'firstrun.later':['Plus tard','من بعد','Later'],
'firstrun.needName':['Le nom de l\'entreprise est obligatoire.','اسم الشركة إلزامي.','The company name is required.'],
'firstrun.bar':['Votre entreprise n\'est pas encore renseignée : le devis sortira avec « Votre entreprise » et un tiret.','شركتك ما زال ما معمّرة: العرض غادي يخرج ب« مقاولتك » و شرطة.','Your company is not filled in yet: the quote will print with "Your company" and a dash.'],
'firstrun.fill':['Renseigner','عمّر','Fill in'],
'set.storage':['Stockage local','التخزين المحلي','Local storage'],
'set.storageText':['Vos données sont enregistrées sur cet appareil. Exportez une sauvegarde régulièrement.','بياناتك محفوظة على هذا الجهاز. صدّر نسخة احتياطية بانتظام.','Your data is stored on this device. Export a backup regularly.'],
'set.supabase':['Base de données hébergée (Supabase)','قاعدة بيانات مستضافة (Supabase)','Hosted database (Supabase)'],
'set.supabaseText':['L\'application fonctionne déjà en local. Pour synchroniser entre appareils, un projet Supabase gratuit suffit : URL du projet + clé anon, collées ici.','التطبيق يشتغل محليا. للمزامنة بين الأجهزة يكفي مشروع Supabase مجاني: رابط المشروع و مفتاح anon، تلصقهما هنا.','The app already works locally. To sync across devices, a free Supabase project is enough: project URL + anon key pasted here.'],
'set.supabaseUrl':['URL du projet','رابط المشروع','Project URL'],
'set.supabaseKey':['Clé anon','مفتاح anon','Anon key'],
'set.supabaseConnect':['Connecter','ربط','Connect'],

'privacy.title':['Confidentialité','الخصوصية','Privacy'],
'privacy.open':['Politique de confidentialité','سياسة الخصوصية','Privacy policy'],
'privacy.p1':['Pas de compte, pas d\'inscription : l\'application s\'ouvre et fonctionne directement.','بلا حساب و بلا تسجيل: التطبيق يشتغل مباشرة.','No account, no sign-up: the app opens and just works.'],
'privacy.p2':['Vos devis restent sur cet appareil, sauf si vous activez la synchronisation.','عروضك تبقى فـ هذا الجهاز، إلا إذا شغلت المزامنة.','Your quotes stay on this device unless you turn on cloud sync.'],
'privacy.p3':['L\'identifiant de synchronisation est la seule clé de vos données : gardez-le.','معرف المزامنة هو المفتاح الوحيد لبياناتك: حافظ عليه.','The sync ID is the only key to your data: keep it.'],
'privacy.p4':['Aucune statistique, aucune publicité, aucun script extérieur.','لا إحصائيات، لا إعلانات، لا سكريبتات خارجية.','No analytics, no ads, no third-party scripts.'],
'privacy.p5':['L\'assistant IA est facultatif : avec une clé Gemini le texte part chez Google, sans clé tout reste sur l\'appareil.','المساعد الذكي اختياري: بمفتاح Gemini النص كيمشي عند Google، وبلا مفتاح كلشي كيبقى فـ الجهاز.','The AI assistant is optional: with a Gemini key the text goes to Google, without one everything stays on the device.'],
'privacy.p6':['Vous pouvez exporter toutes vos données à tout moment : Paramètres puis Exporter tout.','يمكنك تصدير جميع بياناتك فـ أي وقت: الإعدادات ثم تصدير الكل.','You can export all your data at any time: Settings, then Export everything.'],
'set.exportAll':['Exporter tout','تصدير الكل','Export everything'],
'set.exportAllHint':['Un fichier JSON avec tous vos devis, clients et articles.','ملف JSON فيه جميع العروض و الزبناء و المنتجات.','One JSON file with all your quotes, customers and items.'],
'set.syncId':['Identifiant de synchronisation','معرف المزامنة','Sync ID'],
'set.syncIdHint':['Cet identifiant protège vos données: la base n\'accepte que la ligne qui lui correspond. Collez le même identifiant sur vos autres appareils pour retrouver vos devis.','هذا المعرف يحمي بياناتك: قاعدة البيانات لا تقبل إلا السطر المطابق له. الصقه في أجهزتك الأخرى لتجد عروضك.','This ID protects your data: the database only accepts the row that matches it. Paste the same ID on your other devices to get your quotes back.'],
'set.newSyncId':['Nouvel identifiant','معرف جديد','New ID'],
'set.newSyncIdAsk':['Générer un nouvel identifiant ? Les appareils qui gardent l\'ancien ne verront plus ces données.','توليد معرف جديد؟ الأجهزة التي تحتفظ بالقديم لن ترى هذه البيانات.','Generate a new ID? Devices keeping the old one will no longer see this data.'],
'set.newSyncIdDone':['Nouvel identifiant créé','تم إنشاء معرف جديد','New ID created'],
'set.syncNow':['Synchroniser','مزامنة','Sync now'],
'sample.section1':['MATÉRIAUX','مواد البناء','MATERIALS'],
'sample.section2':["MAIN D'ŒUVRE",'اليد العاملة','LABOUR'],
'sample.item1':['Carrelage 60x60 grès cérame','زليج 60×60 بورسلان','Porcelain tiles 60x60'],
'sample.item2':['Colle et joints haute performance','لصق و إسمنت للفواصل عالي الجودة','Adhesive and grout, high performance'],
'sample.item3':['Pose carrelage et finitions','تركيب الزليج و التشطيب','Tile laying and finishing'],
'sample.terms':['Acompte 30% à la commande, solde à la livraison.','تسبيق 30% عند الطلب، و الباقي عند التسليم.','30% deposit on order, balance on delivery.'],
'sample.delivery':['10 jours ouvrables','10 أيام عمل','10 working days'],
'share.compactNote':['Devis long : le détail des lignes est dans le PDF joint.','عرض طويل: تفاصيل السطور في ملف PDF المرفق.','Long quote: the itemised lines are in the attached PDF.'],
'sample.company':['Atelier Exemple','ورشة نموذجية','Sample Workshop'],
'sample.companyAddr':['12 rue des Artisans, Casablanca','12 زنقة الصناع، الدار البيضاء','12 rue des Artisans, Casablanca'],
'sample.customer':['Société Al Amal','مؤسسة الأمل','Al Amal Company'],
'sample.customerCo':['Al Amal SARL','الأمل ش.م.م','Al Amal LLC'],
'sample.address':['Bd Mohammed V, Kénitra','شارع محمد الخامس، القنيطرة','Bd Mohammed V, Kenitra'],
'sync.pending':['Non synchronisé — vos devis restent sur cet appareil','لم تتم المزامنة — عروضك محفوظة على هذا الجهاز','Not synced — your quotes are safe on this device'],
'sync.retry':['Réessayer','إعادة المحاولة','Retry'],
'sync.retrying':['Nouvel essai…','جار المحاولة…','Retrying…'],
'set.syncPulled':['Données récupérées depuis le cloud','تم استرجاع البيانات من السحابة','Data restored from the cloud'],
'set.syncDone':['Synchronisé','تمت المزامنة','Synced'],'set.supabaseConnected':['Connecté','مربوط','Connected'],
'set.geminiKey':['Clé API Gemini','مفتاح Gemini','Gemini API key'],
'set.geminiHint':['Sans clé, l\'assistant utilise le moteur local (gratuit, hors ligne). Avec une clé, il passe au modèle Google Gemini. La clé reste sur cet appareil.','بلا مفتاح، المساعد يستعمل المحرك المحلي (مجاني). مع مفتاح، ينتقل إلى نموذج Google Gemini. المفتاح يبقى على هذا الجهاز.','Without a key the assistant uses the local engine (free, offline). With a key it uses Google Gemini. The key stays on this device.'],
'ai.title':['Assistant devis','مساعد العرض','Quote assistant'],
'ai.desc':['Génère des lignes, améliore le libellé, traduit, vérifie les informations manquantes. Aucun prix n\'est inventé.','يولّد السطور، يحسّن الصياغة، يترجم، و يكشف المعلومات الناقصة. لا يختلق أي ثمن.','Generates lines, improves wording, translates, flags missing information. It never invents a price.'],
'ai.modeLocal':['Moteur local (gratuit)','المحرك المحلي (مجاني)','Local engine (free)'],
'ai.modeGemini':['Gemini','Gemini','Gemini'],
'ai.fromText':['Décrire les travaux','وصف الأشغال','Describe the work'],
'ai.fromTextPh':['Ex : fourniture et pose de 12 m² de carrelage, 3 portes à peindre, main d\'œuvre 2 jours…','مثال: توريد و تركيب 12 م² زليج، صباغة 3 أبواب، يد عاملة يومين…','e.g. supply and fit 12 m² of tiles, paint 3 doors, 2 days labour…'],
'ai.analyze':['Analyser','تحليل','Analyse'],
'ai.improve':['Améliorer le libellé','تحسين الصياغة','Improve wording'],
'ai.translate':['Traduire','ترجمة','Translate'],
'ai.missing':['Informations manquantes','معلومات ناقصة','Missing information'],
'ai.structure':['Suggérer une structure','اقتراح هيكلة','Suggest a structure'],
'ai.noMissing':['Tout est complet.','كل شيء مكتمل.','Everything is complete.'],
'ai.applyLines':['Ajouter ces lignes','إضافة هذه السطور','Add these lines'],
'ai.pricesNote':['Les prix restent vides : vous les saisissez.','الأسعار تبقى فارغة: أنت تدخلها.','Prices stay empty: you fill them in.'],
'ai.placeFound':['Ville lue dans la demande : {v}. Elle ira dans l\'adresse du client.','المدينة المقروءة في الطلب: {v}. ستضاف إلى عنوان الزبون.','Town read from the request: {v}. It will go into the client address.'],
'ai.analysis':['Lignes détectées','السطور المكتشفة','Detected lines'],
'ai.noLines':['Aucune ligne reconnue. Ajoutez une quantité et un mot-clé de métier.','لم يتم التعرف على أي سطر. أضف كمية و كلمة مهنية.','No line recognised. Add a quantity and a trade keyword.'],
'ai.alreadyThere':['Ces lignes sont déjà dans le devis.','هاد السطور كاينين من قبل فـ العرض.','Those lines are already in the quote.'],
'ai.needPrice':['à chiffrer','بلا ثمن','needs a price'],
'ai.pricesNoteCatalog':['Prix et TVA repris de vos articles. Les lignes sans prix sont marquées « à chiffrer ».','الثمن و الضريبة من المنتجات ديالك. السطور بلا ثمن مكتوب عليها «بلا ثمن».','Prices and VAT come from your articles. Lines without a price are marked.'],
'ai.catalogHint':['Le prix et la TVA viennent de vos articles enregistrés.','الثمن و الضريبة كيجيو من المنتجات المسجلة عندك.','The price and VAT come from your saved articles.'],
'edit.needsPrice':['à chiffrer','بلا ثمن','price?'],
'ai.improved':['Libellé proposé','الصياغة المقترحة','Proposed wording'],
'ai.translated':['Traduction proposée','الترجمة المقترحة','Proposed translation'],
'ai.structureText':['Structure suggérée','الهيكلة المقترحة','Suggested structure'],
'ai.needQuote':['Créez d\'abord un devis.','أنشئ عرضا أولا.','Create a quote first.'],
'ai.localNote':['Moteur local : glossaire métier + règles. Gratuit et hors ligne.','المحرك المحلي: معجم مهني + قواعد. مجاني و بلا إنترنت.','Local engine: trade glossary + rules. Free and offline.'],
'ai.error':['L\'assistant n\'a pas pu répondre.','لم يستطع المساعد الإجابة.','The assistant could not answer.'],
'pdf.generating':['Génération du PDF…','جار توليد PDF…','Generating PDF…'],
'pdf.done':['PDF téléchargé','تم تحميل PDF','PDF downloaded'],
'pdf.error':['Le PDF n\'a pas pu être généré. Utilisez Imprimer → Enregistrer en PDF.','تعذر توليد PDF. استعمل طباعة ← حفظ كـ PDF.','PDF could not be generated. Use Print → Save as PDF.'],
'share.copied':['Texte copié','تم نسخ النص','Text copied'],
'share.copiedLink':['Lien copié','تم نسخ الرابط','Link copied'],
'share.emailSubject':['Devis {n}','عرض سعر {n}','Quote {n}'],
'share.emailBody':['Bonjour,\n\nVeuillez trouver ci-joint notre devis {n} du {d} d\'un montant de {t}.\n\nCordialement,\n{c}','مرحبا،\n\nتجدون رفقته عرض السعر {n} بتاريخ {d} بمبلغ {t}.\n\nتحياتنا،\n{c}','Hello,\n\nPlease find attached our quote {n} dated {d} for {t}.\n\nBest regards,\n{c}'],
'toast.quoteSaved':['Devis enregistré','تم حفظ العرض','Quote saved'],
'toast.quoteDeleted':['Devis supprimé','تم حذف العرض','Quote deleted'],
'toast.duplicated':['Devis dupliqué','تم نسخ العرض','Quote duplicated'],
'toast.statusChanged':['Statut mis à jour','تم تحديث الحالة','Status updated'],
'toast.invoiceCreated':['Facture créée','تم إنشاء الفاتورة','Invoice created'],
'toast.customerSaved':['Client enregistré','تم حفظ الزبون','Customer saved'],
'toast.productSaved':['Article enregistré','تم حفظ المادة','Item saved'],
'toast.deleted':['Supprimé','تم الحذف','Deleted'],
'toast.imported':['Sauvegarde restaurée','تم استرجاع النسخة','Backup restored'],
'toast.importError':['Fichier de sauvegarde invalide','ملف النسخة غير صالح','Invalid backup file'],
'toast.noPrice':['Ajoutez au moins une ligne avec un prix.','أضف على الأقل سطرا بثمن.','Add at least one line with a price.'],
'val.required':['Ce champ est obligatoire','هذا الحقل إلزامي','This field is required'],
'val.amount':['Montant invalide','مبلغ غير صالح','Invalid amount'],
'doc.quote':['DEVIS','عرض سعر','QUOTATION'],
'doc.invoice':['FACTURE','فاتورة','INVOICE'],
'terms.deposit.pay':['Payable à réception de la facture d’acompte.','يُدفع عند استلام فاتورة التسبيق.','Payable on receipt of the deposit invoice.'],
'set.status':['Statut fiscal','الوضع الضريبي','Tax status'],
'set.status.vat':['Assujetti à la TVA','خاضع للضريبة على القيمة المضافة','Registered for VAT'],
'set.status.auto':['Auto-entrepreneur (مقاول ذاتي)','مقاول ذاتي','Self-employed (auto-entrepreneur)'],
'set.status.none':['Non assujetti','غير خاضع','Not registered'],
'set.statusHint':['Un auto-entrepreneur ne facture pas la TVA. Les documents déjà enregistrés gardent la TVA avec laquelle ils ont été émis.','المقاول الذاتي ما كيفوترش الضريبة على القيمة المضافة. الوثائق المسجلة كتحتفظ بالضريبة اللي خرجات بها.','A self-employed business does not charge VAT. Documents already saved keep the VAT they were issued with.'],
'set.activity':['Activité','النشاط','Activity'],
'set.activity.services':['Services (plafond 200 000 DH)','خدمات (سقف 200.000 درهم)','Services (ceiling 200,000 DH)'],
'set.activity.commercial':['Commercial / artisanal (plafond 500 000 DH)','تجاري / حرفي (سقف 500.000 درهم)','Commercial / artisanal (ceiling 500,000 DH)'],
'vat.notApplicable':['TVA non applicable','الضريبة ما كتطبقش','VAT does not apply'],
'vat.offBar':['Statut : pas de TVA. Les lignes de ce document ne portent pas de TVA et le papier porte la mention d’exonération.','الوضع: بلا ضريبة. السطور ديال هاد الوثيقة ما فيهاش الضريبة و الورقة فيها ذكر الإعفاء.','Status: no VAT. Lines on this document carry no VAT and the paper states the exemption.'],
'vat.ceiling':['Encaissé cette année / plafond','المحصل هاد العام / السقف','Collected this year / ceiling'],
'vat.ceilingHint':['Le plafond de l’auto-entrepreneur se mesure sur le chiffre d’affaires encaissé (loi 114-13, art. 1 ; CGI art. 42 bis) : 200 000 DH pour les services, 500 000 DH pour le commercial, l’industriel et l’artisanal. Le compteur additionne l’argent réellement reçu sur les factures et factures d’acompte émises cette année.','سقف المقاول الذاتي كيتقاس على رقم الأعمال المحصل (القانون 114.13، المادة 1؛ المدونة العامة للضرائب المادة 42 مكرر) : 200.000 درهم للخدمات و 500.000 درهم للتجاري و الصناعي و الحرفي. العداد كيجمع الفلوس اللي توصلو فعلا على الفواتير و فواتير التسبيق اللي خرجو هاد العام.','The self-employed ceiling is measured on turnover collected (law 114-13 art. 1; CGI art. 42 bis): 200,000 DH for services, 500,000 DH for commercial, industrial and artisanal. The counter adds the money actually received on invoices and deposit invoices issued this year.'],
'doc.exemptLabel':['TVA','الضريبة على القيمة المضافة','VAT'],
'doc.exemptAuto':['TVA non applicable — auto-entrepreneur.','الضريبة على القيمة المضافة غير قابلة للتطبيق — مقاول ذاتي.','VAT not applicable — self-employed business.'],
'doc.exemptNone':['TVA non applicable — non assujetti.','الضريبة على القيمة المضافة غير قابلة للتطبيق — غير خاضع.','VAT not applicable — not registered.'],
'doc.depositTitle':['FACTURE D’ACOMPTE','فاتورة تسبيق','DEPOSIT INVOICE'],
'doc.onQuote':['Sur devis','على العرض','On quotation'],
'doc.depositLine':['Acompte sur devis','تسبيق على العرض','Deposit on quotation'],
'action.deposit':['Facture d’acompte','فاتورة تسبيق','Deposit invoice'],
'action.depositAsk':['Montant de l’acompte à facturer','مبلغ التسبيق اللي غادي تفوتر','Amount to invoice as a deposit'],
'action.depositCreate':['Créer','أنشئ','Create'],
'toast.depositCreated':['Facture d’acompte créée','تخلقت فاتورة التسبيق','Deposit invoice created'],
'val.depositAmount':['Entrez un montant entre 0 et le reste à payer.','دخل مبلغ بين 0 و الباقي للدفع.','Enter an amount between 0 and the balance due.'],
'doc.no':['N°','رقم','No.'],
'doc.date':['Date','التاريخ','Date'],
'doc.validUntil':['Valable jusqu\'au','صالح حتى','Valid until'],
'doc.client':['Client','الزبون','Customer'],
'doc.billTo':['Adressé à','موجه إلى','Bill to'],
'doc.from':['Émetteur','المُصدر','From'],
'doc.to':['Adressé à','المرسل إليه','Billed to'],
'doc.project':['Objet','الموضوع','Subject'],
'doc.ref':['Réf.','المرجع','Ref.'],
'doc.designation':['Désignation','البيان','Description'],
'doc.qty':['Qté','الكمية','Qty'],
'doc.unit':['U.','و.','Unit'],
'doc.unitPrice':['P.U. HT','الثمن','Unit price'],
'doc.disc':['Rem.','تخفيض','Disc.'],
'doc.vat':['TVA','ض.ق.م','VAT'],
'doc.totalHT':['Total HT','المجموع د.ض','Total ex. tax'],
'doc.subtotal':['Sous-total HT','المجموع قبل الضريبة','Subtotal ex. tax'],
'doc.globalDiscount':['Remise','التخفيض','Discount'],
'doc.taxable':['Base imposable','الأساس الخاضع','Taxable amount'],
'doc.vatLine':['TVA {r}%','الضريبة {r}%','VAT {r}%'],
'doc.vatTotal':['Total TVA','مجموع الضريبة','Total VAT'],
'doc.totalTTC':['TOTAL TTC','المجموع مع الضريبة','TOTAL incl. tax'],
'doc.deposit':['Acompte à la commande','التسبيق عند الطلب','Deposit on order'],
'doc.paid':['Acompte reçu','المبلغ المستلم','Received'],
'doc.balance':['Solde à payer','الباقي للدفع','Balance due'],
'doc.words':['Arrêtée la présente {d} à la somme de : {w}','أُوقفت هذه الوثيقة على مبلغ: {w}','This quotation is established for the amount of: {w}'],
'doc.words.quote':['Arrêté le présent devis à la somme de : {w}','أُوقفت هذه الوثيقة على مبلغ: {w}','This quotation is established for the amount of: {w}'],
'doc.words.invoice':['Arrêtée la présente facture à la somme de : {w}','أُوقفت هذه الوثيقة على مبلغ: {w}','This invoice is established for the amount of: {w}'],
'doc.words.deposit':['Arrêtée la présente facture d’acompte à la somme de : {w}','أُوقفت هذه الوثيقة على مبلغ: {w}','This deposit invoice is established for the amount of: {w}'],
'doc.payment':['Conditions de paiement','شروط الدفع','Payment terms'],
'doc.delivery':['Délai d\'exécution','مدة التنفيذ','Delivery time'],
'doc.validity':['Validité','الصلاحية','Validity'],
'doc.notes':['Notes','ملاحظات','Notes'],
'doc.exclusions':['Exclusions','استثناءات','Exclusions'],
'doc.bank':['Coordonnées bancaires','المعلومات البنكية','Bank details'],
'doc.legal':['Mentions légales','معلومات قانونية','Legal mentions'],
'doc.signClient':['Bon pour accord — signature du client','موافقة الزبون — التوقيع','Approved — customer signature'],
'doc.signCompany':['Cachet et signature','الخاتم و التوقيع','Stamp and signature'],
'doc.stamp':['Cachet','خاتم','Stamp'],
'doc.page':['Page {p} / {t}','الصفحة {p} / {t}','Page {p} of {t}'],
'doc.continued':['Suite du devis','تابع العرض','Quote continued'],
'doc.conditions':['Conditions','الشروط','Terms'],
'doc.days':['{n} jours','{n} يوما','{n} days'],
'doc.tpl.modern':['Moderne Corporate','عصري مؤسسي','Modern Corporate'],
'doc.tpl.minimal':['Minimaliste','بسيط أنيق','Minimalist Business'],
'doc.tpl.luxury':['Premium Luxe','راقٍ فاخر','Premium Luxury'],
'doc.tpl.btp':['Construction & BTP','البناء و الأشغال','Construction & BTP'],
'doc.tpl.industrial':['Maintenance industrielle','الصيانة الصناعية','Industrial Maintenance'],
'doc.tpl.electric':['Électricité','الكهرباء','Electrical Services'],
'doc.tpl.plumbing':['Plomberie','السباكة','Plumbing Services'],
'doc.tpl.it':['IT & Technologie','تكنولوجيا المعلومات','IT & Technology'],
'doc.tpl.freelance':['Freelance & Conseil','مستقل و استشارات','Freelancers & Consulting'],
'doc.tpl.commercial':['Commercial général','تجاري عام','General Commercial'],
'terms.payment.default':['Acompte de 30 % à la commande, solde à la livraison.','تسبيق 30% عند الطلب، الباقي عند التسليم.','30% deposit on order, balance on delivery.'],
'terms.delivery.default':['Délai à convenir','المدة تحدد بالاتفاق','Lead time to be agreed'],
'unit.piece':['u','وحدة','pc'],
'unit.m2':['m²','م²','m²'],
'unit.ml':['ml','م.ط','lm'],
'unit.hour':['h','ساعة','h'],
'unit.day':['j','يوم','day'],
'unit.kg':['kg','كغ','kg'],
'unit.lot':['lot','حصة','lot'],
'unit.forfait':['forfait','مبلغ جزافي','flat'],
'unit.month':['mois','شهر','month']
};
const LANGS=['fr','ar','en'];
let cur='fr';
function setLang(l){ if(LANGS.includes(l)) cur=l; }
function getLang(){ return cur; }
function t(key, params){
  const e=D[key]; let s = e ? (e[LANGS.indexOf(cur)]||e[0]) : key;
  if(params) for(const k in params) s=s.split('{'+k+'}').join(params[k]);
  return s;
}
function tl(lang, key, params){
  const e=D[key]; let s = e ? (e[LANGS.indexOf(lang)]||e[0]) : key;
  if(params) for(const k in params) s=s.split('{'+k+'}').join(params[k]);
  return s;
}
window.I18N={t,tl,setLang,getLang,LANGS,D};
})();
/* store — state, persistence, calculations */
(function(){
const KEY='prodevis.v1';
const CUR=[['MAD','MAD','د.م.'],['EUR','EUR','€'],['USD','USD','$'],['GBP','GBP','£']];
const uid=()=> 'id'+Math.random().toString(36).slice(2,9)+Date.now().toString(36).slice(-4);
const todayISO=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');};
const addDays=(iso,n)=>{const d=new Date(iso+'T12:00:00');d.setDate(d.getDate()+n);return d.toISOString().slice(0,10);};
const round2=n=>Math.round((Number(n)||0)*100)/100;

function emptyState(){
  return {
    v:1,
    settings:{
      company:{name:'',logo:'',address:'',city:'',phone:'',email:'',website:'',ice:'',if:'',rc:'',patente:'',vatNumber:'',siren:'',bank:'',capital:'',status:'assujetti',activity:'services'},
      defaults:{lang:'fr',docLang:'fr',currency:'MAD',vat:20,template:'modern',validity:30,deposit:0,payment:'',delivery:'',notes:''},
      numbering:{quote:'DEV-{YYYY}-{0000}',invoice:'FAC-{YYYY}-{0000}',deposit:'ACO-{YYYY}-{0000}'},
      brand:{color:'#1d4ed8'},
      supabase:{url:'https://vnfvbsvcypfcscyckhjw.supabase.co',key:'sb_publishable_N_8j_qNWarqEJuKnqdm0rQ_VhlsfUbU',syncId:''},
      gemini:{key:'',model:'gemini-3.1-flash-lite'}
    },
    counters:{quote:1,invoice:1,deposit:1},
    customers:[], products:[], quotes:[], activity:[],
    ui:{lang:'fr'}
  };
}
let S=emptyState();
let remote=false, saveTimer=null;

function load(){
  try{
    const raw=localStorage.getItem(KEY);
    if(raw){
      const p=JSON.parse(raw); S=Object.assign(emptyState(),p); S.settings=deepMerge(emptyState().settings,p.settings||{});
      /* the built-in project is a default, not a lock: a device may point elsewhere */
      const sbDef=emptyState().settings.supabase;
      if(!S.settings.supabase.url) S.settings.supabase.url=sbDef.url;
      if(!S.settings.supabase.key) S.settings.supabase.key=sbDef.key;
    }
  }catch(e){ console.warn('load failed',e); }
  /* repair catalogues written by the old save path: every article needs its own id */
  let repaired=false;
  (S.products||[]).forEach(p=>{ if(!p.id){ p.id=uid(); repaired=true; } });
  if(repaired){ try{ localStorage.setItem(KEY,JSON.stringify(S)); }catch(e){} }
  return S;
}
function deepMerge(base,extra){
  const out=Object.assign({},base);
  for(const k in extra){ if(extra[k]&&typeof extra[k]==='object'&&!Array.isArray(extra[k])) out[k]=deepMerge(base[k]||{},extra[k]); else if(extra[k]!==undefined) out[k]=extra[k]; }
  return out;
}
function persist(){
  S.savedAt=new Date().toISOString();
  try{ localStorage.setItem(KEY,JSON.stringify(S)); }catch(e){ console.warn('save failed',e); }
  if(remoteReady()) pushRemote();
}
function save(){ clearTimeout(saveTimer); saveTimer=setTimeout(persist,150); }
function saveNow(){ clearTimeout(saveTimer); persist(); }

/* ---- optional Supabase sync (PostgREST, one state row per sync id) ----
   The publishable/anon key is public by design; row-level security on app_state only
   lets a request touch the row whose id equals its x-sync-key header. So the sync id
   (kept in this device's local settings) is what actually protects the data. */
function newSyncId(){
  const b=new Uint8Array(16);
  (window.crypto&&crypto.getRandomValues)?crypto.getRandomValues(b):b.forEach((_,i)=>b[i]=Math.floor(Math.random()*256));
  return Array.from(b).map(x=>x.toString(16).padStart(2,'0')).join('');
}
function remoteReady(){ const sb=S.settings.supabase; return !!(sb.url&&sb.key&&sb.syncId); }
function sbHeaders(extra){
  const sb=S.settings.supabase;
  return Object.assign({'apikey':sb.key,'Authorization':'Bearer '+sb.key,'x-sync-key':sb.syncId},extra||{});
}
function stateEmpty(st){
  const s=st||S;
  return !(((s.quotes||[]).length)||((s.customers||[]).length)||((s.products||[]).length));
}
const PENDING_KEY='prodevis.syncPending';
/* a failed read is not an empty remote: keep the two apart so a wrong URL or key is never reported as connected */
let pullFailed=false;
let syncRetryTimer=null;
function syncPending(){ try{ return localStorage.getItem(PENDING_KEY)==='1'; }catch(e){ return false; } }
function setPending(v){
  try{ v?localStorage.setItem(PENDING_KEY,'1'):localStorage.removeItem(PENDING_KEY); }catch(e){}
  renderSyncBar();
  if(v&&!syncRetryTimer) syncRetryTimer=setTimeout(function(){ syncRetryTimer=null; pushRemote(); },20000);
}
function renderSyncBar(){
  let bar=document.getElementById('sync-bar');
  const show=syncPending()&&remoteReady();
  if(!show){ if(bar&&bar.parentNode) bar.parentNode.removeChild(bar); return; }
  if(!bar){
    bar=document.createElement('div'); bar.id='sync-bar'; bar.className='sync-bar'; bar.setAttribute('role','status');
    bar.innerHTML='<span class="sync-bar-t"></span><button type="button" class="btn btn-sm" id="sync-retry"></button>';
    document.body.appendChild(bar);
    bar.querySelector('#sync-retry').addEventListener('click',function(){ setRetryBusy(true); pushRemote(); });
  }
  bar.querySelector('.sync-bar-t').textContent=I18N.t('sync.pending');
  const b=bar.querySelector('#sync-retry'); b.textContent=I18N.t('sync.retry');
}
function setRetryBusy(busy){ const b=document.getElementById('sync-retry'); if(b){ b.disabled=!!busy; b.textContent=I18N.t(busy?'sync.retrying':'sync.retry'); } }
async function pushRemote(){
  if(!remoteReady()) return false;
  /* a device that just connected has nothing yet: never overwrite a row that holds data */
  if(stateEmpty(S)){
    const row=await pullRemote();
    if(row&&row.state&&!stateEmpty(row.state)) return false;
  }
  const u=S.settings.supabase.url.replace(/\/$/,'');
  try{
    const r=await fetch(u+'/rest/v1/app_state',{method:'POST',headers:sbHeaders({'Content-Type':'application/json','Prefer':'resolution=merge-duplicates,return=minimal'}),body:JSON.stringify({id:S.settings.supabase.syncId,state:S,updated_at:new Date().toISOString()})});
    remote=r.ok; setPending(!r.ok); setRetryBusy(false); return r.ok;
  }catch(e){ remote=false; setPending(true); setRetryBusy(false); return false; }
}
async function pullRemote(){
  if(!remoteReady()) return null;
  const sb=S.settings.supabase, u=sb.url.replace(/\/$/,'');
  pullFailed=false;
  try{
    const r=await fetch(u+'/rest/v1/app_state?id=eq.'+encodeURIComponent(sb.syncId)+'&select=state,updated_at',{headers:sbHeaders()});
    if(!r.ok){ pullFailed=true; return null; }
    const j=await r.json();
    if(Array.isArray(j)&&j[0]&&j[0].state){ remote=true; return j[0]; }
    remote=true; return null;
  }catch(e){ remote=false; pullFailed=true; return null; }
}
async function syncWithCloud(){
  if(!remoteReady()) return {action:'none',reason:'not connected'};
  const row=await pullRemote();
  if(pullFailed) return {action:'error',reason:'pull failed'};
  const rs=row&&row.state?row.state:null;
  if(rs){
    const remoteHas=!stateEmpty(rs), localHas=!stateEmpty(S);
    const remoteNewer=String(row.updated_at||'')>String(S.savedAt||'');
    if(remoteHas&&!localHas){ applyRemote(rs); return {action:'pulled',reason:'local empty'}; }
    if(!remoteHas&&localHas){ return {action:(await pushRemote())?'pushed':'error',reason:'remote empty'}; }
    if(remoteHas&&localHas&&remoteNewer){ applyRemote(rs); return {action:'pulled',reason:'remote newer'}; }
    if(localHas){ return {action:(await pushRemote())?'pushed':'error',reason:'local newer'}; }
    return {action:'none',reason:'both empty'};
  }
  if(!stateEmpty(S)) return {action:(await pushRemote())?'pushed':'error',reason:'no remote row'};
  return {action:'none',reason:'nothing to sync yet'};
}
function applyRemote(remoteState){
  if(!remoteState||typeof remoteState!=='object') return false;
  const cur=S;
  const settings=deepMerge(emptyState().settings,remoteState.settings||{});
  settings.supabase=cur.settings.supabase;            /* device-local, never overwritten */
  settings.gemini=cur.settings.gemini;
  S=Object.assign(emptyState(),remoteState,{settings});
  S.savedAt=remoteState.savedAt||new Date().toISOString();
  try{ localStorage.setItem(KEY,JSON.stringify(S)); }catch(e){}
  return true;
}
function isRemote(){ return remote; }

/* ---- money / dates ---- */
function fmtMoney(n,cur,lang){
  const c=(cur||S.settings.defaults.currency||'MAD');
  const v=round2(n||0);
  try{ return new Intl.NumberFormat(lang==='ar'?'ar-MA':lang==='en'?'en-GB':'fr-MA',{style:'currency',currency:c,minimumFractionDigits:2,maximumFractionDigits:2}).format(v); }
  catch(e){ return v.toFixed(2)+' '+c; }
}
function fmtNum(n,dec){
  const v=Number(n)||0;
  return new Intl.NumberFormat('fr-FR',{minimumFractionDigits:dec===undefined?2:dec,maximumFractionDigits:dec===undefined?2:dec}).format(v);
}
function locale(l){ return l==='ar'?'ar-MA':l==='en'?'en-GB':'fr-FR'; }
function fmtDate(iso,lang){
  if(!iso) return '—';
  const d=new Date(iso+'T12:00:00'); if(isNaN(d)) return iso;
  const loc=lang==='ar'?'ar-MA':lang==='en'?'en-GB':'fr-FR';
  try{ return d.toLocaleDateString(loc,{day:'2-digit',month:'short',year:'numeric'}); }catch(e){ return iso; }
}
function monthKey(iso){ return (iso||'').slice(0,7); }

/* ---- numbering ---- */
const NUMBER_TOKEN=/\{0+\}/;
function buildNumber(tpl,n){
  const d=new Date();
  let out=tpl.replace(/\{YYYY\}/g,d.getFullYear()).replace(/\{YY\}/g,String(d.getFullYear()).slice(2)).replace(/\{MM\}/g,String(d.getMonth()+1).padStart(2,'0'));
  return out.replace(/\{(0+)\}/g,(m,zeros)=>String(n).padStart(zeros.length,'0'));
}
function nextNumber(type){
  const tpl=(S.settings.numbering[type]||'DEV-{0000}');
  let n=(S.counters[type]||1);
  const taken=x=>(S.quotes||[]).some(q=>q&&q.number===x);
  let out=buildNumber(tpl,n), guard=0;
  /* a counter that fell behind imported data must not hand out a number that already exists */
  while(taken(out)&&guard++<500){ n++; out=buildNumber(tpl,n); }
  if(taken(out)) out=out+'-'+String(Date.now()).slice(-4);
  return out;
}
function bumpCounter(type){ S.counters[type]=(S.counters[type]||1)+1; }
/* the counter a document draws from: a deposit invoice has its own series */
function numType(q){ return q&&q.type==='deposit'?'deposit':(q&&q.type==='invoice'?'invoice':'quote'); }

/* ---- calculations ---- */
function computeTotals(q){
  const lines=[];
  (q.sections||[]).forEach(sec=>(sec.items||[]).forEach(it=>lines.push(it)));
  let subtotal=0;
  lines.forEach(it=>{
    const qty=Number(it.qty)||0, price=Number(it.price)||0, disc=Number(it.discount)||0;
    it._net=round2(qty*price*(1-disc/100));
    subtotal+=it._net;
  });
  subtotal=round2(subtotal);
  const gd=q.globalDiscount||{type:'percent',value:0};
  let discount=0;
  if(gd.type==='percent') discount=round2(subtotal*(Number(gd.value)||0)/100);
  else discount=round2(Number(gd.value)||0);
  discount=Math.min(discount,subtotal);
  const ratio=subtotal>0?(subtotal-discount)/subtotal:0;
  const charges=(q.charges||[]).filter(c=>Number(c.amount));
  let chargesTotal=0; charges.forEach(c=>chargesTotal+=round2(Number(c.amount)||0));
  const vatMap={};
  /* the document's own tax status decides: a document issued by a business that does not charge
     VAT carries no VAT at all, whatever a line still remembers */
  const vatAllowed=((q&&q.company&&q.company.status)?q.company.status==='assujetti':true);
  const addVat=(base,rate)=>{
    if(!rate||!vatAllowed) return;
    vatMap[rate]=(vatMap[rate]||0)+base*rate/100;
  };
  lines.forEach(it=>{ addVat(it._net*ratio, Number(it.vat)||0); });
  charges.forEach(c=>{ chargesTotal=chargesTotal; addVat(round2(Number(c.amount)||0), Number(c.vat!==undefined?c.vat:S.settings.defaults.vat)||0); });
  const vatGroups=Object.keys(vatMap).map(r=>({rate:Number(r),base:round2((vatMap[r]/(Number(r)/100))),amount:round2(vatMap[r])})).sort((a,b)=>a.rate-b.rate);
  const vatTotal=round2(vatGroups.reduce((s,g)=>s+g.amount,0));
  const taxable=round2(subtotal-discount+chargesTotal);
  const ttc=round2(taxable+vatTotal);
  const depPct=Number(q.depositPct)||0;
  const deposit=round2(ttc*depPct/100);
  /* money received against this document, plus whatever its own deposit invoices collected */
  const depositPaid=round2((((S.quotes)||[]).filter(x=>x&&x.type==='deposit'&&x.parentId===q.id)).reduce((sum,x)=>sum+(Number(x.paidAmount)||0),0));
  const paid=round2((Number(q.paidAmount)||0)+depositPaid);
  return {subtotal,discount,chargesTotal,taxable,vatGroups,vatTotal,ttc,deposit,balance:round2(ttc-deposit),paid,remaining:round2(Math.max(0,ttc-paid)),lineCount:lines.length};
}

/* ---- status / expiry ---- */
function effectiveStatus(q){
  if(q.status==='archived') return 'archived';
  if((q.status==='draft'||q.status==='sent') && q.validUntil && q.validUntil<todayISO()) return 'expired';
  return q.status||'draft';
}

/* ---- CRUD ---- */
function newQuote(){
  const d=S.settings.defaults;
  return {
    id:uid(), type:'quote', number:'', status:'draft', lang:d.docLang||'fr', template:d.template||'modern',
    currency:d.currency||'MAD', issueDate:todayISO(), validUntil:addDays(todayISO(),Number(d.validity)||30),
    customerRef:'', projectTitle:'', projectDescription:'',
    company:Object.assign({},S.settings.company),
    customer:{name:'',company:'',address:'',phone:'',email:'',taxId:'',ice:''},
    sections:[{id:uid(),name:'',items:[defaultItem()]}],
    charges:[], globalDiscount:{type:'percent',value:0}, depositPct:Number(d.deposit)||0, paidAmount:0,
    paymentTerms:defaultTerms('payment',d.docLang||'fr',d.payment), deliveryTerms:defaultTerms('delivery',d.docLang||'fr',d.delivery), notes:'', exclusions:'',
    createdAt:new Date().toISOString(), updatedAt:new Date().toISOString(), history:[]
  };
}
const LEGACY_TERMS={'payment':['Paiement à 30 jours. Acompte de 30% à la commande, solde à la livraison.'],'delivery':[]};
function defaultTerms(kind,lang,custom){
  const known=['fr','ar','en'].map(l=>I18N.tl(l,'terms.'+kind+'.default')).concat(LEGACY_TERMS[kind]||[]);
  if(custom&&custom.trim()&&known.indexOf(custom.trim())<0) return custom;
  return I18N.tl(lang||'fr','terms.'+kind+'.default');
}
/* 0 is a real choice (a business that is not registered for VAT), so it must not fall back to 20 */
/* the company's tax status decides whether VAT exists at all */
function companyStatus(){ const c=(S.settings&&S.settings.company)||{}; const v=c.status; return (v==='auto'||v==='non')?v:'assujetti'; }
function vatApplies(){ return companyStatus()==='assujetti'; }
function newLineVat(){ return vatApplies()?defaultVat():0; }
function ceilingAmount(){ const c=S.settings.company||{}; return (c.activity==='commercial')?500000:200000; }
function turnoverThisYear(){
  /* loi 114-13 art. 1 and CGI art. 42 bis: the ceiling is on the chiffre d'affaires ENCAISSÉ,
     so this adds the money actually received on invoices and deposit invoices issued this year */
  const y=todayISO().slice(0,4);
  return round2((S.quotes||[]).filter(q=>q&&(q.type==='invoice'||q.type==='deposit')&&String(q.issueDate||'').slice(0,4)===y)
    .reduce((sum,q)=>sum+(computeTotals(q).paid||0),0));
}
function defaultVat(){ const v=S.settings.defaults.vat; if(v===''||v==null) return 20; const n=Number(v); return isFinite(n)?n:20; }
function defaultItem(){ return {id:uid(),ref:'',description:'',qty:1,unit:'u',price:0,discount:0,vat:newLineVat()}; }

function logActivity(kind,text,meta){
  S.activity.unshift({id:uid(),kind,text,meta:meta||null,at:new Date().toISOString()});
  S.activity=S.activity.slice(0,80);
}
function upsertQuote(q){
  q.updatedAt=new Date().toISOString();
  const i=S.quotes.findIndex(x=>x.id===q.id);
  if(i>=0) S.quotes[i]=q; else S.quotes.unshift(q);
  save(); return q;
}
function getQuote(id){ return S.quotes.find(q=>q.id===id); }
function deleteQuote(id){ S.quotes=S.quotes.filter(q=>q.id!==id); save(); }
function setStatus(q,status,by){
  q.history=q.history||[];
  q.history.unshift({at:new Date().toISOString(),status,by:by||'manual'});
  q.status=status; q.updatedAt=new Date().toISOString(); save();
}
function duplicateQuote(q){
  const c=JSON.parse(JSON.stringify(q));
  c.id=uid(); c.number=nextNumber(numType(c)); c.status='draft';
  c.issueDate=todayISO(); c.validUntil=addDays(todayISO(),Number(S.settings.defaults.validity)||30);
  c.paidAmount=0;   /* the copy has not been paid: money received belongs to the original */
  c.createdAt=new Date().toISOString(); c.updatedAt=c.createdAt; c.history=[];
  c.sections=c.sections.map(s=>({id:uid(),name:s.name,items:s.items.map(i=>({id:uid(),ref:i.ref,description:i.description,qty:i.qty,unit:i.unit,price:i.price,discount:i.discount,vat:i.vat}))}));
  bumpCounter(numType(c));
  S.quotes.unshift(c); save(); return c;
}
function saveCustomer(data){
  const i=S.customers.findIndex(c=>c.id===data.id);
  if(i>=0) S.customers[i]=Object.assign(S.customers[i],data);
  else S.customers.unshift(Object.assign({id:uid(),createdAt:new Date().toISOString()},data));
  save();
}
function findCustomerByName(name){
  if(!name) return null;
  const n=name.trim().toLowerCase();
  return S.customers.find(c=>(c.name||'').trim().toLowerCase()===n)||null;
}
function touchCustomerFromQuote(q){
  if(!q.customer||!q.customer.name) return;
  const ex=findCustomerByName(q.customer.name);
  const rec={name:q.customer.name,company:q.customer.company||'',address:q.customer.address||'',phone:q.customer.phone||'',email:q.customer.email||'',taxId:q.customer.taxId||'',ice:q.customer.ice||''};
  if(ex) saveCustomer(Object.assign({id:ex.id},rec)); else saveCustomer(rec);
}
function saveProduct(data){
  const d=Object.assign({},data);
  if(!d.id) delete d.id;                       /* a new article never inherits another id */
  const i=d.id?S.products.findIndex(p=>p.id===d.id):-1;
  if(i>=0) S.products[i]=Object.assign(S.products[i],d);
  else S.products.unshift(Object.assign({id:uid(),createdAt:new Date().toISOString(),uses:0},d));
  save();
}
function bumpProductUse(ref){
  const p=S.products.find(x=>x.ref===ref||x.name===ref);
  if(p){ p.uses=(p.uses||0)+1; save(); }
}
/* ---- follow-ups: which sent quotes have been waiting too long ---- */
const FOLLOW_DAYS=5;
function daysSince(iso){
  if(!iso) return 0;
  const a=new Date(String(iso).slice(0,10)+'T12:00:00'), b=new Date(todayISO()+'T12:00:00');
  if(isNaN(a.getTime())) return 0;
  return Math.max(0,Math.round((b-a)/86400000));
}
function lastTouch(q){
  const f=(q&&q.followUps)||[];
  if(f.length) return String(f[f.length-1].at||'').slice(0,10);
  /* the follow-up counter starts when the quote was really sent, not when it was written */
  const sent=((q&&q.history)||[]).find(x=>x&&x.status==='sent');
  if(sent&&sent.at) return String(sent.at).slice(0,10);
  return (q&&q.issueDate)||'';
}
function needsFollowUp(q){
  if(!q||(q.type||'quote')!=='quote') return false;
  if(effectiveStatus(q)!=='sent') return false;
  if(q.nextFollowUp) return todayISO()>=q.nextFollowUp;
  return daysSince(lastTouch(q))>=FOLLOW_DAYS;
}

function stats(){
  const all=S.quotes.filter(q=>q.type!=='invoice');
  const by={draft:0,sent:0,accepted:0,rejected:0,expired:0,archived:0};
  let total=0,acceptedValue=0,openValue=0;
  all.forEach(q=>{
    const st=effectiveStatus(q); by[st]=(by[st]||0)+1;
    const t=computeTotals(q).ttc;
    if(st!=='archived'){ total+=t; if(st==='accepted') acceptedValue+=t; if(st==='draft'||st==='sent') openValue+=t; }
  });
  let due=0;
  S.quotes.forEach(q=>{
    const st=effectiveStatus(q);
    if(st==='archived'||st==='rejected') return;
    if(st==='accepted'||(q.type==='invoice'&&st!=='draft')) due+=Math.max(0,computeTotals(q).ttc-(Number(q.paidAmount)||0));
  });
  const decided=by.accepted+by.rejected;
  const conv=decided>0?Math.round(by.accepted/decided*100):0;
  const months=[];
  for(let i=5;i>=0;i--){ const d=new Date(); d.setDate(1); d.setMonth(d.getMonth()-i); const k=d.toISOString().slice(0,7); months.push({key:k,label:d.toLocaleDateString(locale(I18N.getLang()),{month:'short'}),count:0,value:0}); }
  S.quotes.forEach(q=>{ const m=months.find(x=>x.key===monthKey(q.issueDate)); if(m){ m.count++; m.value+=computeTotals(q).ttc; } });
  return {by,total,acceptedValue,openValue,due,conv,months,count:all.length};
}
/* the house ceiling: no single amount above this ever reaches a document */
const MAX_AMOUNT=10000000;
const digitsOf=v=>String(v==null?'':v).replace(/[^0-9]/g,'');
function phoneOk(v){ const d=digitsOf(v); return d.length>=8&&d.length<=15; }
function iceOk(v){ return /^[0-9]{15}$/.test(String(v==null?'':v).trim()); }
function overCap(v){ const n=Number(v); return isFinite(n)&&Math.abs(n)>MAX_AMOUNT; }
function capViolation(q){
  let hit='';
  ((q&&q.sections)||[]).forEach(sec=>(sec.items||[]).forEach(it=>{
    if(!hit&&overCap(it.price)) hit='price';
    if(!hit&&overCap((Number(it.qty)||0)*(Number(it.price)||0))) hit='line';
  }));
  ((q&&q.charges)||[]).forEach(c=>{ if(!hit&&overCap(c.amount)) hit='charge'; });
  if(!hit&&overCap(q&&q.paidAmount)) hit='paid';
  const gd=(q&&q.globalDiscount)||{};
  if(!hit&&gd.type!=='percent'&&overCap(gd.value)) hit='discount';
  return hit;
}
const BACKUP_KEY='prodevis.lastBackup', BACKUP_SNOOZE='prodevis.backupSnooze';
function backupDue(){
  try{
    if(stateEmpty(S)) return false;
    const ref=localStorage.getItem(BACKUP_KEY)||localStorage.getItem(BACKUP_SNOOZE)||'';
    if(!ref) return true;
    return daysSince(String(ref).slice(0,10))>=7;
  }catch(e){ return false; }
}
function markBackup(){ try{ localStorage.setItem(BACKUP_KEY,new Date().toISOString()); localStorage.removeItem(BACKUP_SNOOZE); }catch(e){} }
function exportBackup(){
  const blob=new Blob([exportJSON()],{type:'application/json'});
  const a=document.createElement('a'); a.href=URL.createObjectURL(blob);
  a.download='pro-devis-sauvegarde-'+todayISO()+'.json'; a.click();
  setTimeout(()=>URL.revokeObjectURL(a.href),3000);
  markBackup(); renderBackupBar();
}
function renderBackupBar(){
  let bar=document.getElementById('backup-bar');
  if(!backupDue()){ if(bar&&bar.parentNode) bar.parentNode.removeChild(bar); return; }
  if(!bar){
    bar=document.createElement('div'); bar.id='backup-bar'; bar.className='sync-bar backup-bar'; bar.setAttribute('role','status');
    bar.innerHTML='<span class="sync-bar-t"></span><button type="button" class="btn btn-sm" id="backup-now"></button><button type="button" class="btn btn-sm btn-ghost" id="backup-later" aria-label="later">✕</button>';
    document.body.appendChild(bar);
    bar.querySelector('#backup-now').addEventListener('click',()=>{ exportBackup(); const T=window.UI&&UI.toast; if(T) T(I18N.t('backup.done'),'ok'); });
    bar.querySelector('#backup-later').addEventListener('click',()=>{ try{ localStorage.setItem(BACKUP_SNOOZE,new Date().toISOString()); }catch(e){} renderBackupBar(); });
  }
  bar.querySelector('.sync-bar-t').textContent=I18N.t('backup.due');
  bar.querySelector('#backup-now').textContent=I18N.t('backup.now');
}
function resetAll(){ S=emptyState(); localStorage.removeItem(KEY); saveNow(); }
function exportJSON(){ return JSON.stringify({app:'pro-devis',v:1,exportedAt:new Date().toISOString(),state:S},null,2); }
const PRE_RESTORE='prodevis.preRestore.v1';
function snapshotBeforeRestore(){ try{ localStorage.setItem(PRE_RESTORE,JSON.stringify({at:new Date().toISOString(),state:S})); }catch(e){} }
function hasPreRestore(){ try{ return !!localStorage.getItem(PRE_RESTORE); }catch(e){ return false; } }
function restorePreRestore(){ try{ const raw=localStorage.getItem(PRE_RESTORE); if(!raw) return false; const p=JSON.parse(raw); importJSON(JSON.stringify({state:p.state})); localStorage.removeItem(PRE_RESTORE); return true; }catch(e){ return false; } }
function importJSON(text){
  const p=JSON.parse(text);
  const st=p.state||p;
  if(!st||!Array.isArray(st.quotes)) throw new Error('invalid');
  S=Object.assign(emptyState(),st); S.settings=deepMerge(emptyState().settings,st.settings||{});
  saveNow(); return true;
}

window.Store={
  get state(){return S;}, load, save, saveNow, persist, uid, todayISO, addDays, round2,
  fmtMoney, fmtNum, fmtDate, monthKey, nextNumber, bumpCounter, computeTotals, effectiveStatus,
  newQuote, defaultItem, upsertQuote, getQuote, deleteQuote, setStatus, duplicateQuote,
  daysSince, lastTouch, needsFollowUp, FOLLOW_DAYS, locale,
  saveCustomer, findCustomerByName, touchCustomerFromQuote, saveProduct, bumpProductUse,
  stats, defaultTerms, logActivity, resetAll, exportJSON, MAX_AMOUNT, numType, companyStatus, vatApplies, newLineVat, ceilingAmount, turnoverThisYear, NUMBER_TOKEN, buildNumber, phoneOk, iceOk, overCap, capViolation, backupDue, markBackup, exportBackup, renderBackupBar, importJSON, snapshotBeforeRestore, hasPreRestore, restorePreRestore, defaultVat, pullRemote, pushRemotePublic:pushRemote, pushRemote, newSyncId, applyRemote, remoteReady, isRemote, emptyState, stateEmpty, syncWithCloud, syncPending, renderSyncBar, setPending,
  get settings(){return S.settings;}, CUR
};
})();
/* doc — templates, document renderer, pagination, amount in words */
(function(){
const {fmtMoney,fmtDate,computeTotals,round2,todayISO}=Store;
const TPL=[
  {id:'modern',accent:'#1d4ed8',soft:'#eef4ff',dot:'#1d4ed8'},
  {id:'minimal',accent:'#111827',soft:'#f4f5f7',dot:'#111827'},
  {id:'luxury',accent:'#8a6d3b',soft:'#faf6ee',dot:'#8a6d3b'},
  {id:'btp',accent:'#c2410c',soft:'#fff1e8',dot:'#c2410c'},
  {id:'industrial',accent:'#0e7490',soft:'#e8f4f7',dot:'#0e7490'},
  {id:'electric',accent:'#b45309',soft:'#fff8e6',dot:'#b45309'},
  {id:'plumbing',accent:'#0e7490',soft:'#e6f6fa',dot:'#0e7490'},
  {id:'it',accent:'#6d28d9',soft:'#f2edff',dot:'#6d28d9'},
  {id:'freelance',accent:'#0f766e',soft:'#ecf7f5',dot:'#0f766e'},
  {id:'commercial',accent:'#15803d',soft:'#eef7f0',dot:'#15803d'}
];
const tplById=id=>TPL.find(t=>t.id===id)||TPL[0];
const money=(v,cur,L)=>'<bdi>'+esc(fmtMoney(v,cur,L))+'</bdi>';
const num=(v,dec)=>'<bdi>'+esc(Store.fmtNum(v,dec))+'</bdi>';

/* ---------- amount in words ---------- */
const FR_U=['zéro','un','deux','trois','quatre','cinq','six','sept','huit','neuf','dix','onze','douze','treize','quatorze','quinze','seize','dix-sept','dix-huit','dix-neuf'];
const FR_T=['','','vingt','trente','quarante','cinquante','soixante','soixante-dix','quatre-vingt','quatre-vingt-dix'];
function frBelow100(n){
  if(n<20) return FR_U[n];
  const t=Math.floor(n/10),u=n%10;
  if(t===7||t===9){
    const base=(t===7?'soixante':'quatre-vingt');
    if(u===0) return base+'-dix';
    if(t===7&&u===1) return 'soixante-et-onze';
    return base+'-'+FR_U[10+u];
  }
  if(u===0) return FR_T[t]+(t===8?'s':'');
  if(u===1&&(t===2||t===3||t===4||t===5||t===6)) return FR_T[t]+'-et-un';
  return FR_T[t]+'-'+FR_U[u];
}
function frBelow1000(n){
  if(n<100) return frBelow100(n);
  const h=Math.floor(n/100),r=n%100;
  let s=h===1?'cent':FR_U[h]+' cent'+(r===0?'s':'');
  return r? s+' '+frBelow100(r): s;
}
function frWords(n){
  n=Math.round(n);
  if(n===0) return 'zéro';
  const parts=[];
  const scales=[[1000000000,'milliard'],[1000000,'million'],[1000,'mille']];
  for(const [val,name] of scales){
    if(n>=val){ const c=Math.floor(n/val); n=n%val;
      if(name==='mille') parts.push(c===1?'mille':frBelow1000(c)+' mille');
      else parts.push(c===1?'un '+name:frBelow1000(c)+' '+name+(c>1?'s':''));
    }
  }
  if(n>0) parts.push(frBelow1000(n));
  return parts.join(' ').replace(/\s+/g,' ').trim();
}
const EN_U=['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen'];
const EN_T=['','','twenty','thirty','forty','fifty','sixty','seventy','eighty','ninety'];
function enBelow100(n){ if(n<20) return EN_U[n]; const t=Math.floor(n/10),u=n%10; return EN_T[t]+(u?'-'+EN_U[u]:''); }
function enBelow1000(n){ if(n<100) return enBelow100(n); const h=Math.floor(n/100),r=n%100; return EN_U[h]+' hundred'+(r?' and '+enBelow100(r):''); }
function enWords(n){
  n=Math.round(n); if(n===0) return 'zero';
  const parts=[]; const scales=[[1000000000,'billion'],[1000000,'million'],[1000,'thousand']];
  for(const [val,name] of scales){ if(n>=val){ const c=Math.floor(n/val); n=n%val; parts.push(enBelow1000(c)+' '+name); } }
  if(n>0) parts.push(enBelow1000(n));
  return parts.join(' ');
}
const AR_U=['صفر','واحد','اثنان','ثلاثة','أربعة','خمسة','ستة','سبعة','ثمانية','تسعة','عشرة','أحد عشر','اثنا عشر','ثلاثة عشر','أربعة عشر','خمسة عشر','ستة عشر','سبعة عشر','ثمانية عشر','تسعة عشر'];
const AR_T=['','','عشرون','ثلاثون','أربعون','خمسون','ستون','سبعون','ثمانون','تسعون'];
const AR_H=['','مئة','مئتان','ثلاثمئة','أربعمئة','خمسمئة','ستمئة','سبعمئة','ثمانمئة','تسعمئة'];
function arBelow100(n){ if(n<20) return AR_U[n]; const t=Math.floor(n/10),u=n%10; return (u? AR_U[u]+' و':'')+AR_T[t]; }
function arBelow1000(n){
  if(n<100) return arBelow100(n);
  const h=Math.floor(n/100),r=n%100;
  return AR_H[h]+(r?' و'+arBelow100(r):'');
}
function arScale(c,name){
  if(c===1) return name;
  if(c===2) return name==='ألف'?'ألفان':'مليونان';
  if(c<=10) return arBelow1000(c)+' '+(name==='ألف'?'آلاف':'ملايين');
  return arBelow1000(c)+' '+name;
}
function arWords(n){
  n=Math.round(n); if(n===0) return 'صفر';
  const parts=[]; const scales=[[1000000,'مليون'],[1000,'ألف']];
  for(const [val,name] of scales){ if(n>=val){ const c=Math.floor(n/val); n=n%val; parts.push(arScale(c,name)); } }
  if(n>0) parts.push(arBelow1000(n));
  return parts.join(' و');
}
function amountWords(amount,currency,lang){
  const whole=Math.floor(Math.abs(amount)), cents=Math.round((Math.abs(amount)-whole)*100);
  const names={MAD:['dirhams','درهما','dirhams'],EUR:['euros','يورو','euros'],USD:['dollars','دولارا','dollars'],GBP:['livres','جنيهات','pounds']};
  const nm=(names[currency]||names.MAD);
  let w;
  if(lang==='ar') w=arWords(whole)+' '+nm[1];
  else if(lang==='en') w=enWords(whole)+' '+nm[2];
  else w=frWords(whole)+' '+nm[0];
  if(cents) w+= lang==='ar'?' و'+arWords(cents)+' سنتيما' : lang==='en'?' and '+enWords(cents)+' cents':' et '+frWords(cents)+' centimes';
  return w;
}

/* ---------- element helpers ---------- */
function el(tag,cls,html){ const e=document.createElement(tag); if(cls) e.className=cls; if(html!==undefined) e.innerHTML=html; return e; }
function esc(s){ return String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
function nl2br(s){ return esc(s).replace(/\n/g,'<br>'); }

const PAGE_W=794, PAGE_H=1123, PAD_TOP=40, PAD_BOT=62;
const BODY_H=PAGE_H-PAD_TOP-PAD_BOT;

function docCss(q){
  const tpl=tplById(q.template);
  const accent=q.accent|| (Store.settings.brand&&Store.settings.brand.color) || tpl.accent;
  let css='';
  if(accent && accent!==tpl.accent){
    css+='--d-accent:'+accent+';--d-soft:'+hexTint(accent,.92)+';';
  }
  return css;
}
function hexTint(hex,p){
  const h=hex.replace('#',''); const n=h.length===3?h.split('').map(c=>c+c).join(''):h;
  const r=parseInt(n.slice(0,2),16),g=parseInt(n.slice(2,4),16),b=parseInt(n.slice(4,6),16);
  const mix=(c)=>Math.round(c+(255-c)*p);
  return 'rgb('+mix(r)+','+mix(g)+','+mix(b)+')';
}

/* ---------- page construction ---------- */
function newPage(q,opts){
  const L=q.lang||'fr';
  const page=el('div','doc');
  page.setAttribute('data-tpl',q.template||'modern');
  page.setAttribute('dir',L==='ar'?'rtl':'ltr');
  page.style.cssText=docCss(q);
  const body=el('div','d-body');
  page.appendChild(body);
  const foot=el('div','d-foot');
  page.appendChild(foot);
  return {page,body,foot};
}
const ltr=s=>'<bdi dir="ltr">'+esc(s)+'</bdi>';
function coLines(co,L){
  const out=[];
  if(co.address) out.push(esc(co.address).replace(/\n/g,' · '));
  const c=[co.phone?ltr(co.phone):'',co.email?ltr(co.email):'',co.website?ltr(co.website):''].filter(Boolean).join(' · ');
  if(c) out.push(c);
  const legal=[];
  if(co.ice) legal.push('ICE : '+esc(co.ice));
  if(co.if) legal.push('IF : '+esc(co.if));
  if(co.rc) legal.push('RC : '+esc(co.rc));
  if(co.patente) legal.push('Patente : '+esc(co.patente));
  if(co.vatNumber) legal.push('TVA : '+esc(co.vatNumber));
  if(co.siren) legal.push('SIREN : '+esc(co.siren));
  if(legal.length) out.push(legal.join(' · '));
  if(co.bank) out.push(esc(co.bank));
  return out;
}
function headBlock(q,L,compact){
  const co=q.company||{};
  const wrap=el('div','d-head');
  const left=el('div','d-co');
  if(co.logo) left.appendChild(el('img','d-logo')).src=co.logo;
  else left.appendChild(el('div','d-logo-fallback',esc((co.name||'P').trim().slice(0,2).toUpperCase())));
  const info=el('div');
  info.appendChild(el('div','d-co-name',esc(co.name||'Votre entreprise')));
  const lines=coLines(co,L);
  if(lines.length) info.appendChild(el('div','d-co-lines',lines.map(x=>'<div>'+x+'</div>').join('')));
  left.appendChild(info);
  wrap.appendChild(left);
  const right=el('div','d-doc-title');
  const isInv=q.type==='invoice'||q.type==='deposit';
  right.appendChild(el('div','t',esc(I18N.tl(L,q.type==='deposit'?'doc.depositTitle':(isInv?'doc.invoice':'doc.quote')))));
  right.appendChild(el('div','n',esc(I18N.tl(L,'doc.no'))+' '+esc(q.number||'—')));
  const meta=[];
  meta.push(I18N.tl(L,'doc.date')+' : '+fmtDate(q.issueDate,L));
  if(!isInv && q.validUntil) meta.push(I18N.tl(L,'doc.validUntil')+' : '+fmtDate(q.validUntil,L));
  if(q.parentNumber) meta.push(I18N.tl(L,'doc.onQuote')+' : <bdi dir="auto">'+esc(q.parentNumber)+'</bdi>');
  if(q.customerRef) meta.push(I18N.tl(L,'doc.ref')+' : '+'<bdi dir="auto">'+esc(q.customerRef)+'</bdi>');
  right.appendChild(el('div','m',meta.join('<br>')));
  wrap.appendChild(right);
  return wrap;
}
function partiesBlock(q,L){
  const wrap=el('div','d-parties');
  const c=q.customer||{};
  const b1=el('div','d-box');
  b1.appendChild(el('div','k',I18N.tl(L,'doc.billTo')));
  const nm1=el('div','nm',esc(c.name||'—')); nm1.setAttribute('dir','auto'); b1.appendChild(nm1);
  const lines=[];
  if(c.company) lines.push(esc(c.company));
  if(c.address) lines.push(esc(c.address).replace(/\n/g,'<br>'));
  const ct=[c.phone?ltr(c.phone):'',c.email?ltr(c.email):''].filter(Boolean).join(' · ');
  if(ct) lines.push(ct);
  const ids=[];
  if(c.taxId) ids.push(I18N.tl(L,'edit.taxId')+' : '+'<bdi dir="auto">'+esc(c.taxId)+'</bdi>');
  if(c.ice) ids.push('ICE : '+esc(c.ice));
  if(ids.length) lines.push(ids.join(' · '));
  b1.appendChild(el('div','ln',lines.join('<br>')));
  wrap.appendChild(b1);
  const b2=el('div','d-box');
  b2.appendChild(el('div','k',I18N.tl(L,'doc.from')));
  const nm2=el('div','nm',esc((q.company||{}).name||'—')); nm2.setAttribute('dir','auto'); b2.appendChild(nm2);
  const l2=[];
  if(q.company&&q.company.phone) l2.push(ltr(q.company.phone));
  if(q.company&&q.company.email) l2.push(esc(q.company.email));
  if(q.paymentTerms && !(paymentRecorded(q) && termsAreDefault(q))) l2.push(I18N.tl(L,'doc.payment')+' : '+'<bdi dir="auto">'+esc(q.type==='deposit'&&termsAreDefault(q)?I18N.tl(L,'terms.deposit.pay'):q.paymentTerms)+'</bdi>');
  if(q.deliveryTerms) l2.push(I18N.tl(L,'doc.delivery')+' : '+'<bdi dir="auto">'+esc(q.deliveryTerms)+'</bdi>');
  b2.appendChild(el('div','ln',l2.join('<br>')));
  wrap.appendChild(b2);
  return wrap;
}
function projectBlock(q,L){
  if(!q.projectTitle&&!q.projectDescription) return null;
  const d=el('div','d-proj');
  if(q.projectTitle) d.appendChild(el('div','ttl',esc(q.projectTitle)));
  if(q.projectDescription) d.appendChild(el('div',null,nl2br(q.projectDescription)));
  return d;
}
function tableEl(L,cur){
  const t=el('table','d-tbl');
  t.innerHTML='<colgroup><col style="width:11%"><col style="width:39%"><col style="width:8%"><col style="width:8%"><col style="width:14%"><col style="width:8%"><col style="width:12%"></colgroup>'+
    '<thead><tr>'+
    '<th>'+esc(I18N.tl(L,'doc.ref'))+'</th>'+
    '<th>'+esc(I18N.tl(L,'doc.designation'))+'</th>'+
    '<th class="num">'+esc(I18N.tl(L,'doc.qty'))+'</th>'+
    '<th>'+esc(I18N.tl(L,'doc.unit'))+'</th>'+
    '<th class="num">'+esc(I18N.tl(L,'doc.unitPrice'))+'</th>'+
    '<th class="num">'+esc(I18N.tl(L,'doc.disc'))+'</th>'+
    '<th class="num">'+esc(I18N.tl(L,'doc.totalHT'))+'</th>'+
    '</tr></thead><tbody></tbody>';
  return t;
}
function rowEl(L,it,cur){
  const tr=el('tr');
  tr.innerHTML='<td class="c-ref" dir="auto">'+esc(it.ref||'')+'</td>'+
    '<td dir="auto">'+nl2br(it.description||'')+(Number(it.vat)&&Number(it.vat)!==Number(Store.settings.defaults.vat)?'<div style="font-size:8px;color:#98a2b3">TVA '+esc(it.vat)+'%</div>':'')+'</td>'+
    '<td class="num">'+num(it.qty,it.qty%1?2:0)+'</td>'+
    '<td dir="auto">'+esc(it.unit||'')+'</td>'+
    '<td class="num">'+money(it.price,cur,L)+'</td>'+
    '<td class="num">'+(Number(it.discount)?'<bdi>'+esc(it.discount)+'%</bdi>':'—')+'</td>'+
    '<td class="num">'+money(it._net,cur,L)+'</td>';
  return tr;
}
function secRow(L,name){
  const tr=el('tr','sec');
  tr.innerHTML='<td colspan="7">'+esc(name)+'</td>';
  return tr;
}
function secSubRow(L,name,amount,cur){
  const tr=el('tr','sec-sub');
  tr.innerHTML='<td colspan="6" style="text-align:end" dir="auto">'+esc(name)+'</td><td class="num">'+money(amount,cur,L)+'</td>';
  return tr;
}
/* a document keeps the VAT it was issued with: only a document with no VAT groups can show the exemption */
function vatAppliesFor(q){
  if(q&&q.company&&q.company.status) return q.company.status==='assujetti';
  return Store.vatApplies();
}
function exemptText(L){
  const c=(Store.state.settings.company||{});
  if(c.exemptText&&String(c.exemptText).trim()) return String(c.exemptText).trim();
  const st=Store.companyStatus();
  if(st==='auto') return I18N.tl(L,'doc.exemptAuto');
  return I18N.tl(L,'doc.exemptNone');
}
function totalsBlock(q,L,tot){
  const cur=q.currency, wrap=el('div','d-totals');
  const t=el('table'); const rows=[];
  const add=(l,v,cls)=>{ rows.push('<tr'+(cls?' class="'+cls+'"':'')+'><td class="l">'+esc(l)+'</td><td class="v"><bdi>'+esc(v)+'</bdi></td></tr>'); };
  add(I18N.tl(L,'doc.subtotal'),fmtMoney(tot.subtotal,cur,L));
  if(tot.discount>0) add(I18N.tl(L,'doc.globalDiscount'),'− '+fmtMoney(tot.discount,cur,L));
  if(tot.chargesTotal>0) add(I18N.tl(L,'edit.extraCharges'),fmtMoney(tot.chargesTotal,cur,L));
  if(tot.discount>0||tot.chargesTotal>0) add(I18N.tl(L,'doc.taxable'),fmtMoney(tot.taxable,cur,L));
  tot.vatGroups.forEach(g=>add(I18N.tl(L,'doc.vatLine',{r:g.rate}),fmtMoney(g.amount,cur,L)));
  if(!tot.vatGroups.length){
    /* a self-employed or non-registered business states the exemption, it does not print a 0 VAT row */
    if(!vatAppliesFor(q)){ const ex=el('div','d-exempt'); ex.textContent=exemptText(L); wrap.appendChild(ex); }
    else add(I18N.tl(L,'doc.vatTotal'),fmtMoney(0,cur,L));
  }
  add(I18N.tl(L,'doc.totalTTC'),fmtMoney(tot.ttc,cur,L),'grand');
  /* money already received must appear on the paper, or the client is asked for it twice */
  if(tot.paid>0){
    add(I18N.tl(L,'doc.paid'),fmtMoney(tot.paid,cur,L),'deposit');
    add(I18N.tl(L,'doc.balance'),fmtMoney(tot.remaining,cur,L),'deposit');
  } else if(tot.deposit>0){
    add(I18N.tl(L,'doc.deposit')+' ('+Store.fmtNum(q.depositPct,0)+'%)',fmtMoney(tot.deposit,cur,L),'deposit');
    add(I18N.tl(L,'doc.balance'),fmtMoney(tot.balance,cur,L),'deposit');
  }
  t.innerHTML=rows.join('');
  wrap.appendChild(t);
  return wrap;
}
/* a default «acompte 30 %» sentence next to a recorded 18.5 % payment reads as carelessness:
   when money is already received, the paper states the schedule from the numbers instead */
/* has any money been recorded against this document or its deposit invoices? */
function paymentRecorded(q){
  if((Number(q.paidAmount)||0)>0) return true;
  return (((Store.state.quotes)||[]).some(x=>x&&x.type==='deposit'&&x.parentId===q.id&&(Number(x.paidAmount)||0)>0));
}
function termsAreDefault(q){
  const t=String(q.paymentTerms||'').trim();
  if(!t) return true;
  return ['fr','ar','en'].some(l=>I18N.tl(l,'terms.payment.default').trim()===t);
}
function termsBlock(q,L){
  const items=[];
  const paidAlready=paymentRecorded(q);
  if(q.paymentTerms && !(paidAlready && termsAreDefault(q))) items.push([I18N.tl(L,'doc.payment'),esc(q.type==='deposit'&&termsAreDefault(q)?I18N.tl(L,'terms.deposit.pay'):q.paymentTerms)]);
  if(q.deliveryTerms) items.push([I18N.tl(L,'doc.delivery'),esc(q.deliveryTerms)]);
  if(q.validUntil&&q.type!=='invoice') items.push([I18N.tl(L,'doc.validity'),fmtDate(q.validUntil,L)]);
  if(q.exclusions) items.push([I18N.tl(L,'doc.exclusions'),nl2br(q.exclusions)]);
  if(q.notes) items.push([I18N.tl(L,'doc.notes'),nl2br(q.notes)]);
  if(!items.length) return null;
  const g=el('div','d-terms');
  items.forEach(([k,v])=>{ const d=el('div'); d.innerHTML='<h4>'+k+'</h4><div>'+v+'</div>'; g.appendChild(d); });
  return g;
}
function signBlock(q,L){
  const s=el('div','d-sign');
  const b1=el('div','box'); b1.innerHTML='<b>'+esc(I18N.tl(L,'doc.signClient'))+'</b><div style="margin-top:26px">'+esc(I18N.tl(L,'doc.date'))+' : ______________</div>';
  const b2=el('div','box'); b2.innerHTML='<b>'+esc(I18N.tl(L,'doc.signCompany'))+'</b>';
  const st=el('div','stamp',esc(I18N.tl(L,'doc.stamp')));
  s.appendChild(b1); s.appendChild(b2); s.appendChild(st);
  return s;
}
function wordsBlock(q,L,tot){
  if(!tot.ttc) return null;
  const w=amountWords(tot.ttc,q.currency,L);
  const d=el('div','d-words');
  const wKey=q.type==='deposit'?'doc.words.deposit':(q.type==='invoice'?'doc.words.invoice':'doc.words.quote');
  d.textContent=I18N.tl(L,wKey,{w:''}).replace(/:\s*$/,'')+' '+w;
  return d;
}

/* ---------- paginate ---------- */
function buildPages(q,opts){
  opts=opts||{};
  const L=q.lang||'fr', cur=q.currency||'MAD';
  const tot=computeTotals(q);
  const pages=[];
  /* measuring stage: pages must be attached to the document or scrollHeight is 0
     and every row "fits" (long quotes then overflow a single page) */
  const stage=el('div');
  stage.style.cssText='position:fixed;left:-20000px;top:0;width:'+PAGE_W+'px;visibility:hidden;pointer-events:none';
  document.body.appendChild(stage);
  const mk=()=>{ const p=newPage(q,opts); stage.appendChild(p.page); pages.push(p); return p; };
  let cur_p=mk();

  const foot=()=>{
    pages.forEach((p,i)=>{
      p.foot.innerHTML='<div>'+esc((q.company&&q.company.name)||'')+(q.company&&q.company.ice?' · ICE '+esc(q.company.ice):'')+'</div>'+
        '<div>'+esc(q.number||'')+' · '+esc(I18N.tl(L,'doc.page',{p:i+1,t:pages.length}))+'</div>';
    });
  };
  /* .d-body is a flex column with a fixed height, so its children shrink instead of
     overflowing: scrollHeight never grows. Measure the natural content height instead. */
  const contentH=(body)=>{
    const h0=body.style.height, f0=body.style.flex;
    body.style.height='auto'; body.style.flex='none';
    const h=body.scrollHeight;
    body.style.height=h0; body.style.flex=f0;
    return h-(PAD_TOP+PAD_BOT);
  };
  const fits=(node,parent)=>{
    const host=parent||cur_p.body;
    host.appendChild(node);
    if(contentH(cur_p.body)>BODY_H+1){ host.removeChild(node); return false; }
    return true;
  };
  const push=(node,allowEmptyPage)=>{
    if(fits(node)) return true;
    if(!allowEmptyPage) return false;
    cur_p=mk();
    return fits(node);
  };

  // page 1 fixed header blocks
  cur_p.body.appendChild(headBlock(q,L));
  cur_p.body.appendChild(partiesBlock(q,L));
  const pj=projectBlock(q,L); if(pj) cur_p.body.appendChild(pj);

  // table
  let table=tableEl(L,cur), tbody=table.querySelector('tbody');
  cur_p.body.appendChild(table);
  const newTableOn=(page)=>{ const t=tableEl(L,cur); page.body.appendChild(t); table=t; tbody=t.querySelector('tbody'); };

  const addRow=(r)=>{
    if(!fits(r,tbody)){ cur_p=mk(); newTableOn(cur_p); tbody.appendChild(r); }
  };
  (q.sections||[]).forEach((sec,si)=>{
    const items=(sec.items||[]).filter(it=>(it.description||'').trim()||Number(it.price));
    if(!items.length&&!(sec.name||'').trim()) return;
    if((sec.name||'').trim()){
      const head=secRow(L,sec.name);
      if(!fits(head,tbody)){ cur_p=mk(); newTableOn(cur_p); tbody.appendChild(head); }
      /* never leave a section title alone at the bottom of a page */
      if(items.length){
        const probe=rowEl(L,items[0],cur);
        if(!fits(probe,tbody)){
          tbody.removeChild(head);
          cur_p=mk(); newTableOn(cur_p); tbody.appendChild(head);
        } else { tbody.removeChild(probe); }
      }
    }
    items.forEach(it=>{ addRow(rowEl(L,it,cur)); });
    if((sec.name||'').trim() && items.length){
      const sub=round2(items.reduce((s,i)=>s+(i._net||0),0));
      addRow(secSubRow(L,sec.name,sub,cur));
    }
  });

  // totals + words + terms + signature
  const tb=totalsBlock(q,L,tot);
  if(!fits(tb)){ cur_p=mk(); cur_p.body.appendChild(tb); }
  const wb=wordsBlock(q,L,tot); if(wb) push(wb,true);
  const terms=termsBlock(q,L); if(terms) push(terms,true);
  const sign=signBlock(q,L);
  if(!fits(sign)){ cur_p=mk(); cur_p.body.appendChild(sign); }
  foot();
  stage.parentNode&&stage.parentNode.removeChild(stage);
  return pages;
}

/* ---------- render into a host ---------- */
function renderPages(q,opts){
  opts=opts||{};
  const scale=opts.scale||1;
  const host=el('div','doc-stage');
  host.style.cssText='position:absolute;left:-20000px;top:0;visibility:hidden;width:'+PAGE_W+'px';
  document.body.appendChild(host);
  const pages=buildPages(q,opts);
  pages.forEach(p=>host.appendChild(p.page));
  // move into visible wrappers
  const out=el('div','doc-stage');
  pages.forEach(p=>{
    const wrap=el('div','doc-scale');
    wrap.style.width=Math.round(PAGE_W*scale)+'px';
    wrap.style.height=Math.round(PAGE_H*scale)+'px';
    p.page.style.transform='scale('+scale+')';
    p.page.style.transformOrigin='top left';
    wrap.appendChild(p.page);
    out.appendChild(wrap);
  });
  document.body.removeChild(host);
  return out;
}
/* full-size pages kept in DOM (for html2canvas) */
function renderFull(q){
  const host=el('div','print-stage');
  host.style.cssText='position:fixed;left:-20000px;top:0;width:'+PAGE_W+'px;background:#fff';
  document.body.appendChild(host);
  const pages=buildPages(q);
  pages.forEach(p=>host.appendChild(p.page));
  return {host,pages:pages.map(p=>p.page)};
}
function previewHTML(q,scale){ return renderPages(q,{scale:scale||0.55}); }

window.Doc={TPL,tplById,buildPages,renderPages,renderFull,previewHTML,amountWords,esc,PAGE_W,PAGE_H,vatAppliesFor,exemptText,termsAreDefault,paymentRecorded};
})();
/* pdf — print pipeline + direct PDF download */
(function(){
const {esc}=Doc;
function fileName(q){
  const n=(q.number||'devis').replace(/[^\w\-]+/g,'-');
  const c=((q.customer&&q.customer.name)||'').replace(/[^\w\-]+/g,'-').replace(/^-+|-+$/g,'');
  return (n+(c?'-'+c:'')).replace(/-+/g,'-').toLowerCase()+'.pdf';
}
async function inlineStyles(){
  if(document.getElementById('pd-inline-css')) return;
  try{
    const r=await fetch('app.css',{cache:'force-cache'});
    if(!r||!r.ok) return;
    const t=await r.text();
    const st=document.createElement('style'); st.id='pd-inline-css'; st.textContent=t; document.head.appendChild(st);
  }catch(e){}
}
let libP=null;
function loadLibs(){
  if(typeof html2canvas==='function'&&window.jspdf) return Promise.resolve();
  if(libP) return libP;
  libP=new Promise(function(res,rej){
    const tag=document.querySelector('script[src*="app.js"]');
    const m=(tag&&tag.src||'').match(/[?&]v=([\w.]+)/);
    const s=document.createElement('script');
    s.src='vendor.js'+(m?'?v='+m[1]:'');
    s.async=true;
    s.onload=function(){ (typeof html2canvas==='function'&&window.jspdf)?res():rej(new Error('lib')); };
    s.onerror=function(){ libP=null; if(s.parentNode) s.parentNode.removeChild(s); rej(new Error('net')); };
    document.head.appendChild(s);
  });
  return libP;
}
/* ---- text PDF: real text, not a picture of a page ---- */
let amiriB64=null, amiriLoading=null;
function hex2rgb(h){ h=String(h||'#1d4ed8').replace('#',''); if(h.length===3) h=h.split('').map(c=>c+c).join(''); const n=parseInt(h,16); return [(n>>16)&255,(n>>8)&255,n&255]; }
function assetUrl(name){
  const tag=document.querySelector('script[src*="app.js"]');
  const m=(tag&&tag.src||'').match(/[?&]v=([\w.]+)/);
  return name+(m?'?v='+m[1]:'');
}
/* the Arabic font is 431 KB: it loads the first time an Arabic PDF is made, then stays cached */
function loadAmiri(){
  if(amiriB64) return Promise.resolve(amiriB64);
  if(amiriLoading) return amiriLoading;
  amiriLoading=fetch(assetUrl('Amiri-Regular.ttf')).then(r=>{
    if(!r.ok) throw new Error('font');
    return r.arrayBuffer();
  }).then(buf=>{
    const u8=new Uint8Array(buf); let bin=''; const CH=0x8000;
    for(let i=0;i<u8.length;i+=CH) bin+=String.fromCharCode.apply(null,u8.subarray(i,i+CH));
    amiriB64=btoa(bin); return amiriB64;
  }).catch(e=>{ amiriLoading=null; throw e; });
  return amiriLoading;
}
async function downloadText(q){
  await loadLibs();
  if(!window.jspdf) throw new Error('lib');
  const L=q.lang||'fr', isAR=L==='ar';
  const {jsPDF}=window.jspdf;
  const pdf=new jsPDF({unit:'mm',format:'a4',orientation:'portrait',compress:true});
  if(isAR){ pdf.addFileToVFS('Amiri.ttf', await loadAmiri()); pdf.addFont('Amiri.ttf','Amiri','normal'); pdf.addFont('Amiri.ttf','Amiri','bold'); }
  const F=isAR?'Amiri':'helvetica';
  const t=(k,p)=>I18N.tl(L,k,p);
  const tot=Store.computeTotals(q);
  const cur=q.currency||'MAD';
  const M=12, W=210-M*2, RIGHT=210-M;
  const accent=hex2rgb((Doc.tplById(q.template)||{}).accent);
  const isInv=q.type==='invoice', isDep=q.type==='deposit';
  const title=t(isDep?'doc.depositTitle':(isInv?'doc.invoice':'doc.quote'));
  /* money keeps Latin digits and the ISO code in every language: the Arabic shaper would reverse
     a mixed Arabic/number string, and Moroccan invoices use Latin digits anyway */
  const money=v=>Store.fmtMoney(v,cur,'fr');
  let y=16;
  let fst={size:9,bold:false,color:[17,24,39]};
  const setFont=(size,bold,color)=>{ fst={size:size,bold:!!bold,color:color||[17,24,39]}; };
  /* Arabic runs use Amiri (shaped by jsPDF); Latin runs and every number keep Helvetica, or the
     Arabic shaper would reverse the digits and the money with them */
  const put=(s,x,yy,opt)=>{
    if(s==null||s==='') return;
    const str=String(s);
    const ar=/[\u0600-\u06FF]/.test(str);
    pdf.setFont(ar?'Amiri':'helvetica',(!ar&&fst.bold)?'bold':'normal');
    pdf.setFontSize(fst.size);
    pdf.setTextColor(fst.color[0],fst.color[1],fst.color[2]);
    pdf.text(str,x,yy,opt||{});
  };
  const line=(x1,y1,x2,y2,col,w)=>{ const c=col||[226,232,240]; pdf.setDrawColor(c[0],c[1],c[2]); pdf.setLineWidth(w||0.2); pdf.line(x1,y1,x2,y2); };
  const wrap=(s,w)=>{ const out=pdf.splitTextToSize(String(s||''),w); return Array.isArray(out)?out:[out]; };

  /* header: company on the left, document identity on the right */
  const co=q.company||{};
  const coLines=[co.address,co.city,co.phone,co.email,co.website,
    (co.ice?('ICE '+co.ice):''),(co.if?('IF '+co.if):''),(co.rc?('RC '+co.rc):'')].filter(x=>x&&String(x).trim());
  setFont(13,true); put(co.name||'Votre entreprise',M,y);
  let yl=y+5;
  setFont(7.6,false,[71,85,105]);
  coLines.slice(0,5).forEach(l=>{ put(l,M,yl); yl+=3.6; });
  const meta=[t('doc.no')+' '+(q.number||'—'), t('doc.date')+' : '+Store.fmtDate(q.issueDate,L)];
  if(!isInv&&!isDep&&q.validUntil) meta.push(t('doc.validUntil')+' : '+Store.fmtDate(q.validUntil,L));
  if(q.parentNumber) meta.push(t('doc.onQuote')+' : '+q.parentNumber);
  let ym=y;
  setFont(17,true,accent); put(title,RIGHT,ym,{align:'right'});
  ym+=5.5; setFont(8,false,[71,85,105]);
  meta.forEach(m2=>{ put(m2,RIGHT,ym,{align:'right'}); ym+=3.8; });
  y=Math.max(yl,ym)+5;
  line(M,y,RIGHT,y,[accent[0],accent[1],accent[2]],0.7); y+=6;

  /* parties */
  const cust=q.customer||{};
  const boxW=(W-6)/2;
  const custLines=[cust.company,cust.address,cust.phone,cust.email,cust.ice?('ICE '+cust.ice):''].filter(x=>x&&String(x).trim());
  setFont(6.8,true,[100,116,139]); put(t('doc.to').toUpperCase(),M,y);
  put(t('doc.from').toUpperCase(),M+boxW+6,y);
  let yc=y+4.6, yf=y+4.6;
  setFont(9.4,true); put(cust.name||'—',M,yc); yc+=4.4;
  setFont(8,false,[51,65,85]); custLines.slice(0,4).forEach(l=>{ wrap(l,boxW-2).forEach(x=>{ put(x,M,yc); yc+=3.7; }); });
  setFont(9.4,true); put(co.name||'—',M+boxW+6,yf); yf+=4.4;
  setFont(8,false,[51,65,85]);
  [co.phone,co.email].filter(Boolean).slice(0,2).forEach(l=>{ put(l,M+boxW+6,yf); yf+=3.7; });
  y=Math.max(yc,yf)+4;

  /* line table */
  const cols=[0,86,98,112,134,148,186];
  const head=[t('common.description'),t('common.qty'),t('common.unit'),t('common.price'),t('common.discount'),t('common.lineTotal')];
  const drawHead=()=>{
    pdf.setFillColor(244,246,250); pdf.rect(M,y,W,7,'F');
    setFont(6.8,true,[100,116,139]);
    head.forEach((h,i)=>{ if(i===0) put(h,M+2,y+4.6); else put(h,M+cols[i+1]-(i===5?2:0),y+4.6,{align:'right'}); });
    y+=7; setFont(8.2,false,[17,24,39]);
  };
  const needRow=h=>{ if(y+h>297-28){ pdf.addPage(); y=16; drawHead(); } };
  drawHead();
  (q.sections||[]).forEach(sec=>{
    if(sec.name){ needRow(6); setFont(8.6,true); put(sec.name,M+2,y+4); setFont(8.2,false,[17,24,39]); y+=6; line(M,y,RIGHT,y,[241,245,249],0.2); }
    (sec.items||[]).forEach(it=>{
      const lines=wrap(it.description||'',cols[1]-6);
      const h=Math.max(6,lines.length*3.9+2.4);
      needRow(h);
      let yy=y+4.2;
      lines.forEach(l=>{ put(l,M+2,yy); yy+=3.9; });
      setFont(8.2,false,[51,65,85]);
      put(String(Number(it.qty)||0).replace('.',','),M+cols[2],y+4.2,{align:'right'});
      put(String(it.unit||'u'),M+cols[3]-2,y+4.2,{align:'right'});
      put(money(Number(it.price)||0),M+cols[4],y+4.2,{align:'right'});
      put((Number(it.discount)||0)?(Store.fmtNum(it.discount,1)+'%'):'—',M+cols[5],y+4.2,{align:'right'});
      setFont(8.2,true,[17,24,39]);
      put(money(Store.round2((Number(it.qty)||0)*(Number(it.price)||0)*(1-(Number(it.discount)||0)/100))),RIGHT-2,y+4.2,{align:'right'});
      y+=h; line(M,y,RIGHT,y,[241,245,249],0.2);
    });
  });

  /* totals */
  y+=4;
  const tRow=(label,value,opt)=>{
    const o=opt||{}; needRow(6);
    setFont(o.big?9.6:8.4,o.big?true:false,o.muted?[100,116,139]:[17,24,39]);
    put(label,M+100,y+4);
    put(value,RIGHT-2,y+4,{align:'right'});
    if(o.big){ line(M+100,y+6,RIGHT,y+6,[accent[0],accent[1],accent[2]],0.4); }
    y+=o.big?7.4:5.2;
  };
  tRow(t('doc.subtotal'),money(tot.subtotal));
  if(tot.discount>0) tRow(t('doc.globalDiscount'),'− '+money(tot.discount),{muted:true});
  if(tot.chargesTotal>0) tRow(t('edit.extraCharges'),money(tot.chargesTotal),{muted:true});
  tot.vatGroups.forEach(g=>tRow(t('doc.vatLine',{r:g.rate}),money(g.amount),{muted:true}));
  if(!tot.vatGroups.length){
    const paidAlready=Doc.paymentRecorded?Doc.paymentRecorded(q):false;
    if(!Doc.vatAppliesFor(q)){
      setFont(8,false,[71,85,105]); wrap(Doc.exemptText(L),W-100).forEach(l=>{ put(l,M+100,y+3.6); y+=3.8; });
    } else tRow(t('doc.vatTotal'),money(0),{muted:true});
  }
  tRow(t('doc.totalTTC'),money(tot.ttc),{big:true});
  if(tot.paid>0){
    tRow(t('doc.paid'),money(tot.paid),{muted:true});
    tRow(t('doc.balance'),money(tot.remaining),{muted:true});
  } else if(tot.deposit>0){
    tRow(t('doc.deposit')+' ('+Store.fmtNum(q.depositPct,0)+'%)',money(tot.deposit),{muted:true});
    tRow(t('doc.balance'),money(tot.balance),{muted:true});
  }

  /* amount in words */
  y+=3;
  setFont(8.6,false,[51,65,85]);
  const words=Doc.amountWords(tot.ttc,cur,L);
  const wKey2=q.type==='deposit'?'doc.words.deposit':(q.type==='invoice'?'doc.words.invoice':'doc.words.quote');
  const wordsLine=t(wKey2,{w:words}).replace(/:\s*$/,'');
  wrap(wordsLine,W).forEach(l=>{ needRow(4.4); put(l,M,y+3.8); y+=4.1; });

  /* terms */
  const blocks=[];
  const paidAlready2=Doc.paymentRecorded?Doc.paymentRecorded(q):false;
  if(q.paymentTerms && !(paidAlready2 && Doc.termsAreDefault(q))) blocks.push([t('doc.payment'), q.type==='deposit'&&Doc.termsAreDefault(q)?t('terms.deposit.pay'):q.paymentTerms]);
  if(q.deliveryTerms) blocks.push([t('doc.delivery'),q.deliveryTerms]);
  if(q.exclusions) blocks.push([t('doc.exclusions'),q.exclusions]);
  if(q.notes) blocks.push([t('doc.notes'),q.notes]);
  if(blocks.length){
    y+=2;
    blocks.forEach(([k,v])=>{
      needRow(10);
      setFont(6.8,true,[100,116,139]); put(String(k).toUpperCase(),M,y+3.6); y+=4.4;
      setFont(8,false,[51,65,85]); wrap(v,W/1.4).forEach(l=>{ needRow(4); put(l,M,y+3.4); y+=3.8; });
      y+=1.4;
    });
  }

  /* signature */
  const sigY=Math.min(297-24,y+8);
  if(sigY>y+4){
    setFont(6.8,false,[100,116,139]);
    const bw=(W-8)/3;
    [t('doc.signClient'),t('doc.signCompany'),t('doc.stamp')].forEach((lb,i)=>{
      const x=M+i*(bw+4);
      pdf.setDrawColor(203,213,225); pdf.setLineWidth(0.2); pdf.rect(x,sigY,bw,14);
      put(lb,x+2,sigY+4);
    });
  }

  /* footer on every page */
  const pages=pdf.getNumberOfPages();
  for(let p=1;p<=pages;p++){
    pdf.setPage(p);
    setFont(7,false,[148,163,184]);
    put((q.number||'')+' · '+t('doc.page',{p:p,t:pages}),105,297-8,{align:'center'});
  }
  pdf.save(fileName(q));
  return {pages};
}

async function download(q){
  try{ return await downloadText(q); }
  catch(e){ console.warn('text pdf failed, falling back to the image pdf', e); return downloadRaster(q); }
}
async function downloadRaster(q){
  await loadLibs();
  if(typeof html2canvas!=='function'||!window.jspdf) throw new Error('lib');
  await inlineStyles();
  const {host,pages}=Doc.renderFull(q);
  try{
    const {jsPDF}=window.jspdf;
    const pdf=new jsPDF({unit:'mm',format:'a4',orientation:'portrait',compress:true});
    for(let i=0;i<pages.length;i++){
      const canvas=await html2canvas(pages[i],{scale:2,backgroundColor:'#ffffff',useCORS:true,logging:false,windowWidth:Doc.PAGE_W,windowHeight:Doc.PAGE_H});
      const img=canvas.toDataURL('image/jpeg',0.94);
      if(i>0) pdf.addPage('a4','portrait');
      pdf.addImage(img,'JPEG',0,0,210,297,undefined,'FAST');
    }
    pdf.save(fileName(q));
  } finally {
    if(host&&host.parentNode) host.parentNode.removeChild(host);
  }
}
function print(q){
  const root=document.getElementById('print-root');
  root.innerHTML='';
  const {host,pages}=Doc.renderFull(q);
  pages.forEach(p=>{ p.style.position='static'; root.appendChild(p); });
  if(host&&host.parentNode) host.parentNode.removeChild(host);
  const done=()=>{ root.innerHTML=''; window.removeEventListener('afterprint',done); };
  window.addEventListener('afterprint',done);
  setTimeout(()=>window.print(),80);
  setTimeout(done,60000);
}
function printHTML(html){ /* reserved */ }
window.Pdf={download,print,fileName,loadLibs};
})();
/* ai — local engine (glossary + rules) with optional Gemini */
(function(){
const G=[
 {k:['carrelage','zellige','faience','faïence','tile','بلاط','زليج'],fr:'Fourniture et pose de carrelage',ar:'توريد و تركيب الزليج',en:'Supply and fitting of tiling',unit:'m2',trade:'btp'},
 {k:['peinture','peindre','paint','صباغة','دهن'],fr:'Travaux de peinture',ar:'أشغال الصباغة',en:'Painting works',unit:'m2',trade:'btp'},
 {k:['platre','plâtre','placo','faux plafond','gypsum','جبص','سقف'],fr:'Plâtrerie et faux plafond',ar:'الجبص و السقف المستعار',en:'Plastering and suspended ceiling',unit:'m2',trade:'btp'},
 {k:['maconnerie','maçonnerie','beton','béton','mur','brique','بناء','خرسانة'],fr:'Maçonnerie',ar:'البناء',en:'Masonry',unit:'m2',trade:'btp'},
 {k:['electricite','électricité','electrique','électrique','cablage','câblage','electric','كهرباء'],fr:'Installation électrique',ar:'التركيب الكهربائي',en:'Electrical installation',unit:'forfait',trade:'electric'},
 {k:['plomberie','plomb','tuyau','robinet','sanitaire','سباكة','أنابيب'],fr:'Travaux de plomberie',ar:'أشغال السباكة',en:'Plumbing works',unit:'forfait',trade:'plumbing'},
 {k:['menuiserie','bois','porte','fenetre','fenêtre','placard','نجارة','باب','نافذة'],fr:'Menuiserie bois',ar:'النجارة الخشبية',en:'Wood carpentry',unit:'u',trade:'btp'},
 {k:['aluminium','alu','vitrage','verre','الومنيوم','زجاج'],fr:'Menuiserie aluminium et vitrage',ar:'الألمنيوم و الزجاج',en:'Aluminium and glazing',unit:'m2',trade:'btp'},
 {k:['etancheite','étanchéité','isolation','عزل'],fr:'Étanchéité et isolation',ar:'العزل و الصد',en:'Waterproofing and insulation',unit:'m2',trade:'btp'},
 {k:['climatisation','clim','climatiseur','تكييف'],fr:'Installation de climatisation',ar:'تركيب المكيفات',en:'Air conditioning installation',unit:'u',trade:'industrial'},
 {k:['chauffage','chauffe-eau','تسخين'],fr:'Installation de chauffage',ar:'تركيب التدفئة',en:'Heating installation',unit:'u',trade:'plumbing'},
 {k:['demolition','démolition','cassage','هدم'],fr:'Démolition et évacuation',ar:'الهدم و الإخلاء',en:'Demolition and removal',unit:'forfait',trade:'btp'},
 {k:['nettoyage','menage','ménage','تنظيف'],fr:'Nettoyage de fin de chantier',ar:'التنظيف بعد الأشغال',en:'Post-construction cleaning',unit:'forfait',trade:'commercial'},
 {k:['demenagement','déménagement','نقل'],fr:'Déménagement',ar:'النقل',en:'Moving service',unit:'forfait',trade:'commercial'},
 {k:['jardin','espaces verts','gazon','حديقة'],fr:'Aménagement d\'espaces verts',ar:'تهيئة المساحات الخضراء',en:'Landscaping',unit:'forfait',trade:'commercial'},
 {k:['soudure','metal','métal','ferronnerie','حدادة'],fr:'Ferronnerie et soudure',ar:'الحدادة و اللحام',en:'Metalwork and welding',unit:'ml',trade:'industrial'},
 {k:['main d\'oeuvre','main dœuvre','mo','يد عاملة','labour','labor'],fr:'Main d\'œuvre',ar:'يد عاملة',en:'Labour',unit:'day',trade:'generic'},
 {k:['deplacement','déplacement','transport','تنقل'],fr:'Frais de déplacement',ar:'مصاريف التنقل',en:'Travel expenses',unit:'forfait',trade:'generic'},
 {k:['etude','étude','conseil','استشارة'],fr:'Étude et conseil',ar:'الدراسة و الاستشارة',en:'Study and consulting',unit:'forfait',trade:'freelance'},
 {k:['formation','تكوين'],fr:'Formation',ar:'التكوين',en:'Training',unit:'day',trade:'freelance'},
 {k:['maintenance','entretien','صيانة'],fr:'Maintenance préventive',ar:'الصيانة الوقائية',en:'Preventive maintenance',unit:'forfait',trade:'industrial'},
 {k:['reparation','réparation','إصلاح'],fr:'Réparation',ar:'الإصلاح',en:'Repair',unit:'forfait',trade:'industrial'},
 {k:['site web','website','application','تطبيق','موقع'],fr:'Création de site web',ar:'إنشاء موقع إلكتروني',en:'Website development',unit:'forfait',trade:'it'},
 {k:['reseau','réseau','network','wifi','شبكة'],fr:'Installation réseau',ar:'تركيب الشبكة',en:'Network installation',unit:'forfait',trade:'it'},
 {k:['logiciel','software','برنامج'],fr:'Développement logiciel',ar:'تطوير برمجيات',en:'Software development',unit:'forfait',trade:'it'},
 {k:['serveur','server','خادم'],fr:'Configuration serveur',ar:'إعداد الخادم',en:'Server configuration',unit:'forfait',trade:'it'},
 {k:['camera','caméra','surveillance','كاميرا'],fr:'Vidéosurveillance',ar:'كاميرات المراقبة',en:'CCTV installation',unit:'u',trade:'electric'},
 {k:['porte','باب'],fr:'Fourniture et pose de porte',ar:'توريد و تركيب باب',en:'Supply and fitting of door',unit:'u',trade:'btp'},
 {k:['fenetre','fenêtre','نافذة'],fr:'Fourniture et pose de fenêtre',ar:'توريد و تركيب نافذة',en:'Supply and fitting of window',unit:'u',trade:'btp'}
];
/* one table decides the unit. A length word can never become m2 or forfait, and the
   spelled-out and plural forms are here so "24 mètres" reads like "24 m" does. */
const UNITS={'m2':'m2','m²':'m2','metre carre':'m2','metres carres':'m2','mètre carré':'m2','mètres carrés':'m2',
 'ml':'ml','m':'ml','metre':'ml','metres':'ml','mètre':'ml','mètres':'ml','metre lineaire':'ml','metres lineaires':'ml','mètre linéaire':'ml','mètres linéaires':'ml',
 'u':'u','unite':'u','unité':'u','unites':'u','unités':'u','piece':'u','pièce':'u','pieces':'u','pièces':'u','pcs':'u',
 'h':'hour','heure':'hour','heures':'hour','hrs':'hour','j':'day','jour':'day','jours':'day','journee':'day','journée':'day','journees':'day','journées':'day',
 'kg':'kg','kgs':'kg','kilo':'kg','kilos':'kg','lot':'lot','lots':'lot','forfait':'forfait','forfaits':'forfait','mois':'month',
 'متر مربع':'m2','متر طولي':'ml','متر':'ml','وحدة':'u','وحدات':'u','قطعة':'u','قطع':'u','غرفة':'u','غرف':'u','ساعة':'hour','ساعات':'hour','يوم':'day','أيام':'day','كيلو':'kg','كغ':'kg','مبلغ جزافي':'forfait','جزافي':'forfait','شهر':'month'};
/* longest token first: "mètres carrés" must win over "mètres", and "ml" over "m" */
const UNIT_TOKENS=['mètres carrés','metres carres','mètre carré','metre carre','mètres linéaires','metres lineaires','mètre linéaire','metre lineaire',
 'mètres','metres','mètre','metre','pièces','pieces','pièce','piece','unités','unites','unité','unite','journées','journees','journée','journee',
 'heures','heure','jours','jour','forfaits','forfait','kilos','kilo','lots','lot','pcs','hrs','kgs','kg','mois','m2','m²','ml','m','u','h','j',
 'مبلغ جزافي','متر مربع','متر طولي','متر','وحدات','وحدة','قطع','قطعة','غرفة','غرف','ساعات','ساعة','أيام','يوم','كغ','كيلو','جزافي','شهر'];
const UNIT_ALT=UNIT_TOKENS.map(x=>x.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|');
const UNIT_RE=new RegExp('(\\d+(?:[.,]\\d+)?)\\s*('+UNIT_ALT+')(?![a-zà-ÿ0-9])','i');
/* a unit word with no number in front of it still belongs to the unit, not the designation */
const UNIT_ONLY=new RegExp('(^|[\\s(])('+UNIT_ALT+')(?![a-zà-ÿ0-9])','i');
/* "trois pièces" is a quantity too */
const WORD_NUM={'un':1,'une':1,'deux':2,'trois':3,'quatre':4,'cinq':5,'six':6,'sept':7,'huit':8,'neuf':9,'dix':10,'onze':11,'douze':12,
 'one':1,'two':2,'three':3,'four':4,'five':5,'seven':7,'eight':8,'nine':9,'ten':10,'eleven':11,'twelve':12,
 'واحد':1,'اثنان':2,'اثنين':2,'ثلاث':3,'ثلاثة':3,'أربع':4,'أربعة':4,'خمس':5,'خمسة':5,'ست':6,'ستة':6,'سبع':7,'سبعة':7,'ثماني':8,'ثمانية':8,'تسع':9,'تسعة':9,'عشر':10,'عشرة':10};
const WORD_NUM_RE=new RegExp('(^|[\\s(])('+Object.keys(WORD_NUM).join('|')+')(?=\\s*(?:'+UNIT_ALT+')(?![a-zà-ÿ0-9]))','i');
/* a place named after "à" is the client's town, not part of the designation */
const PLACE_RE=/(?:^|[\s,])(?:à|a|au|aux)\s+([A-ZÀ-Ý][^\s,;.]{2,})/;
/* Arabic names its town after "في", but "في السقف" is a place in the work, not the client's town */
const AR_STOP=['السقف','سقف','الجدران','جدران','الجدار','جدار','المنزل','منزل','البيت','بيت','الخارج','الداخل','المطبخ','الحمام','العمل','الأشغال','المشروع','المبلغ','السعر','الأسعار','المجموع','الوقت','التاريخ','المكان','الطابق','الغرفة','الغرف','الشقة','المحل','الورشة','الورش','الموقع'];
const AR_PLACE_RE=/(?:^|[\s,])في\s+((?:[\u0600-\u06FF]+)(?:\s+[\u0600-\u06FF]+){0,2})/;
function tidyDesc(s){
  let d=String(s||'').replace(/\s+/g,' ').trim();
  const LEAD=/^(?:[\s\-–—:;.,]+|(?:pour|de|du|des|en|avec|et|sur|dans)\s+)/i;
  const TAIL=/(?:[\s\-–—:;.,]+|(?:pour|de|du|des|en|avec|et|sur|dans|à|a))$/i;
  let prev;
  do{ prev=d; d=d.replace(LEAD,'').replace(TAIL,'').trim(); }while(d!==prev&&d);
  return d;
}
const QTY_RE=/(\d+(?:[.,]\d+)?)/;
const SPLIT_RE=/[\n\r;•·]+|\s*\/\s*|\s+(?:et|and)\s+|,|\s+و\s+/i;
const AR_DIGITS=/[\u0660-\u0669\u06F0-\u06F9]/g;
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
function matchTerm(text){
  const n=norm(text);
  let best=null,bestLen=0;
  const wordish=kn=>new RegExp('(^|[^a-z0-9])'+kn+'([^a-z0-9]|$)');
  G.forEach(g=>{
    g.k.forEach(k=>{
      const kn=norm(k);
      /* a two-letter key ("mo") must be its own word, or "monsieur" reads as labour */
      const hit=(kn.length<=2&&/^[a-z]+$/.test(kn))?wordish(kn).test(n):n.includes(kn);
      if(hit&&kn.length>bestLen){ best=g; bestLen=kn.length; }
    });
  });
  return best;
}
function parseText(text,lang){
  const L=lang||I18N.getLang()||'fr';
  const out=[], seen={};
  const latin=String(text||'').replace(AR_DIGITS,d=>String(d.charCodeAt(0)&0xF)).replace(WORD_NUM_RE,(m,pre,w)=>pre+WORD_NUM[norm(w)]);
  const NUM_RE=/(^|[\s(])\d+(?:[.,]\d+)?(?=$|[\s)])/;
  const UNIT_WORD=/\b(m2|m²|ml|kg|jour|jours|heure|heures|lot|forfait|mois|unité|unite|pièce|piece)\b|(ساعة|يوم|كيلو|متر|وحدة|قطعة)/i;
  latin.split(SPLIT_RE).map(s=>s.trim()).filter(Boolean).forEach(chunk=>{
    let place='';
    const pm=chunk.match(PLACE_RE);
    if(pm){ place=pm[1]; chunk=(chunk.slice(0,pm.index)+' '+chunk.slice(pm.index+pm[0].length)).trim(); }
    if(!place){
      const am=chunk.match(AR_PLACE_RE);
      if(am&&AR_STOP.indexOf(am[1].trim())<0){
        const restOfLine=(chunk.slice(0,am.index)+' '+chunk.slice(am.index+am[0].length)).replace(/\s+/g,' ').trim();
        /* only lift it when a real designation is left behind */
        if(restOfLine.replace(/[\s\-–—:;.,]/g,'').length>=2){ place=am[1].trim(); chunk=restOfLine; }
      }
    }
    const g=matchTerm(chunk);
    /* refuse what cannot be priced instead of inventing a line out of noise */
    if(!g && !findCatalog(chunk) && !(NUM_RE.test(chunk)||UNIT_WORD.test(chunk))) return;
    let qty=1, unit=g?g.unit:'u', rest=chunk, unitTyped=false;
    const um=chunk.match(UNIT_RE);
    if(um){
      qty=parseFloat(um[1].replace(',','.'))||1;
      unit=UNITS[norm(um[2])]||unit;
      unitTyped=true;
      rest=chunk.slice(0,um.index)+' '+chunk.slice(um.index+um[0].length);
    }else{
      const qm=chunk.match(QTY_RE);
      if(qm){ qty=parseFloat(qm[1].replace(',','.'))||1; rest=chunk.slice(0,qm.index)+' '+chunk.slice(qm.index+qm[1].length); }
      /* a unit word with no number: take it out of the designation and use it */
      const uo=rest.match(UNIT_ONLY);
      if(uo){ unit=UNITS[norm(uo[2])]||unit; unitTyped=true; rest=rest.slice(0,uo.index)+' '+rest.slice(uo.index+uo[0].length); }
    }
    /* the designation is the user's own words for this item; the glossary name is only a fallback */
    let desc=tidyDesc(rest);
    if(!desc){
      if(!g) return;
      desc=(L==='ar'?g.ar:L==='en'?g.en:g.fr);
    }else if(/^[a-zà-ÿ]/.test(desc)){
      desc=/^[^aeiouy]{2,5}$/.test(desc)?desc.toUpperCase():desc.charAt(0).toUpperCase()+desc.slice(1);
    }
    const key=norm(desc)+'|'+qty+'|'+unit;
    if(seen[key]) return;
    seen[key]=1;
    out.push({ref:'',description:desc,qty:qty,unit:unit,unitTyped:unitTyped,place:place||'',price:null,needsPrice:true,discount:0,vat:Number(Store.settings.defaults.vat)||20});
  });
  return out;
}
function improve(desc,lang){
  let s=String(desc||'').trim().replace(/\s+/g,' ');
  if(!s) return '';
  const g=matchTerm(s);
  const base=g?(lang==='ar'?g.ar:lang==='en'?g.en:g.fr):s;
  const qm=s.match(/(\d+(?:[.,]\d+)?)\s*(m2|m²|ml|u|unité|pièce|h|jour|j|kg|lot|forfait)/i);
  const qty=qm?qm[1]+' '+qm[2]:'';
  if(lang==='ar') return base+(qty?' ('+qty+')':'')+' — توريد و تنفيذ حسب المواصفات المتفق عليها';
  if(lang==='en') return base+(qty?' ('+qty+')':'')+' — supply and installation to agreed specifications';
  return base+(qty?' ('+qty+')':'')+' — fourniture et mise en œuvre selon spécifications convenues';
}
function translate(desc,target){
  const g=matchTerm(desc);
  if(g) return target==='ar'?g.ar:target==='en'?g.en:g.fr;
  let s=String(desc||'');
  const dict=[['fourniture et pose','توريد و تركيب','supply and fitting'],['main d\'œuvre','يد عاملة','labour'],['travaux de','أشغال','works of'],['fourniture','توريد','supply'],['pose','تركيب','fitting'],['installation','تركيب','installation'],['réparation','إصلاح','repair'],['peinture','صباغة','painting'],['nettoyage','تنظيف','cleaning'],['déplacement','تنقل','travel'],['forfait','مبلغ جزافي','flat rate'],['selon spécifications convenues','حسب المواصفات المتفق عليها','to agreed specifications']];
  dict.forEach(([fr,ar,en])=>{
    const from=target==='ar'?fr:target==='en'?fr:fr;
    const to=target==='ar'?ar:en;
    const re=new RegExp(from,'gi');
    s=s.replace(re,to);
  });
  return s;
}
function missing(q){
  const out=[];
  const co=q.company||{}, c=q.customer||{};
  if(!co.name) out.push({field:'company.name',msg:{fr:'Nom de votre entreprise manquant',ar:'اسم شركتك ناقص',en:'Your company name is missing'}});
  if(!co.ice&&!co.siren) out.push({field:'company.ice',msg:{fr:'ICE (ou SIREN) manquant sur l\'entreprise',ar:'ICE (أو SIREN) ناقص',en:'ICE (or SIREN) missing on the company'}});
  if(!co.phone&&!co.email) out.push({field:'company.phone',msg:{fr:'Aucun contact de l\'entreprise (téléphone ou e-mail)',ar:'لا يوجد اتصال للشركة (هاتف أو بريد)',en:'No company contact (phone or email)'}});
  if(!c.name) out.push({field:'customer.name',msg:{fr:'Nom du client manquant',ar:'اسم الزبون ناقص',en:'Customer name missing'}});
  if(!c.phone&&!c.email) out.push({field:'customer.phone',msg:{fr:'Aucun contact du client',ar:'لا يوجد اتصال للزبون',en:'No customer contact'}});
  if(!q.validUntil) out.push({field:'validUntil',msg:{fr:'Date de validité manquante',ar:'تاريخ الصلاحية ناقص',en:'Validity date missing'}});
  if(!q.paymentTerms) out.push({field:'paymentTerms',msg:{fr:'Conditions de paiement manquantes',ar:'شروط الدفع ناقصة',en:'Payment terms missing'}});
  const tot=Store.computeTotals(q);
  if(tot.lineCount===0) out.push({field:'lines',msg:{fr:'Aucune ligne dans le devis',ar:'لا يوجد أي سطر في العرض',en:'No line in the quote'}});
  (q.sections||[]).forEach(s=>(s.items||[]).forEach(it=>{
    if((it.description||'').trim()&&!Number(it.price)) out.push({field:'price',msg:{fr:'Ligne sans prix : '+it.description.slice(0,40),ar:'سطر بدون ثمن: '+it.description.slice(0,40),en:'Line without a price: '+it.description.slice(0,40)}});
    if(!(it.description||'').trim()&&Number(it.price)) out.push({field:'desc',msg:{fr:'Ligne avec un prix mais sans désignation',ar:'سطر بثمن بدون بيان',en:'Line with a price but no description'}});
  }));
  return out;
}
function structure(trade){
  const map={
    btp:[['Matériaux','Matériaux'],['Main d\'œuvre','Main d\'œuvre'],['Location matériel','Location de matériel']],
    electric:[['Fournitures électriques','Fournitures'],['Installation','Main d\'œuvre'],['Mise en service','Mise en service']],
    plumbing:[['Fournitures','Fournitures'],['Pose','Main d\'œuvre'],['Essais','Essais et réglages']],
    it:[['Analyse','Analyse et cadrage'],['Développement','Développement'],['Déploiement','Déploiement et formation']],
    industrial:[['Pièces','Pièces et consommables'],['Intervention','Intervention technique']],
    freelance:[['Prestation','Prestation'],['Suivi','Suivi et disponibilité']],
    commercial:[['Produits','Produits'],['Services','Services']]
  };
  return map[trade]||[['Fournitures','Fournitures'],['Main d\'œuvre','Main d\'œuvre']];
}
const DEFAULT_MODEL='gemini-3.1-flash-lite';
/* optional Gemini */
let aiNoticeAt=0;
function aiFallbackNotice(){
  const now=Date.now();
  if(now-aiNoticeAt<20000) return;   /* one message per burst, not one per line */
  aiNoticeAt=now;
  /* this module has no access to the UI helpers by name: go through the globals */
  try{ if(window.UI&&window.UI.toast&&window.I18N) window.UI.toast(window.I18N.t('ai.geminiFailed'),'err'); }catch(e){}
}
async function gemini(prompt){
  const s=Store.settings.gemini;
  if(!s.key) return null;
  /* older saved settings may still name a retired model */
  const model=(function(){const m=(s.model||'').trim(); return (!m||/^gemini-(1|2)\./.test(m))?DEFAULT_MODEL:m;})();
  const url='https://generativelanguage.googleapis.com/v1beta/models/'+model+':generateContent';
  const r=await fetch(url,{method:'POST',headers:{'Content-Type':'application/json','x-goog-api-key':s.key},body:JSON.stringify({contents:[{parts:[{text:prompt}]}],generationConfig:{temperature:0.3,maxOutputTokens:800}})});
  if(!r.ok) throw new Error('gemini '+r.status);
  const j=await r.json();
  return (j.candidates&&j.candidates[0]&&j.candidates[0].content&&j.candidates[0].content.parts||[]).map(p=>p.text).join('')||null;
}
async function aiParse(text,lang){
  if(Store.settings.gemini.key){
    try{
      const sys='You turn a short work description into quote line items. Reply ONLY with JSON array of objects {description,qty,unit,ref}. Never invent prices. Language: '+lang+'.';
      const out=await gemini(sys+'\n\nDescription:\n'+text);
      if(out){
        const m=out.match(/\[[\s\S]*\]/);
        if(m){
          const arr=JSON.parse(m[0]);
          return arr.map(x=>{
            const u=String(x.unit||'').trim();
            const it={ref:x.ref||'',description:x.description||'',qty:Number(x.qty)||1,
              unit:UNITS[norm(u)]||u||'u',unitTyped:!!u,price:null,needsPrice:true,discount:0,
              vat:Number(Store.settings.defaults.vat)||20};
            /* the model does not know his catalogue: fill the price here, like the local engine */
            const p=findCatalog(it.description);
            if(p){
              const price=Number(p.price);
              it.ref=p.ref||it.ref; it.catalog=p.name;
              it.price=(isFinite(price)&&price>0)?price:null;
              it.needsPrice=!(isFinite(price)&&price>0);
              if(p.vat!==undefined&&p.vat!==null&&p.vat!=='') it.vat=Number(p.vat);
              if(p.unit&&!it.unitTyped) it.unit=p.unit;
            }
            return it;
          });
        }
      }
    }catch(e){ console.warn('gemini fallback',e); aiFallbackNotice(); }
  }
  return parseText(text,lang);
}
async function aiImprove(text,lang){
  if(Store.settings.gemini.key){
    try{
      const out=await gemini('Rewrite this quote line as professional commercial wording, same language ('+lang+'), no prices, max 180 chars. Reply with the text only.\n\n'+text);
      if(out) return out.trim();
    }catch(e){ aiFallbackNotice(); }
  }
  return improve(text,lang);
}
async function aiTranslate(text,target){
  if(Store.settings.gemini.key){
    try{
      const out=await gemini('Translate this quote line into '+(target==='ar'?'Arabic':target==='en'?'English':'French')+'. Keep technical terms. Reply with the translation only.\n\n'+text);
      if(out) return out.trim();
    }catch(e){ aiFallbackNotice(); }
  }
  return translate(text,target);
}
/* ---- match a parsed line against the Articles catalogue ---- */
const AR_DIAC=/[\u064B-\u0652\u0670\u0640]/g;
function keyText(s){
  return String(s||'')
    .replace(AR_DIAC,'')
    .replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه')
    .toLowerCase()
    .normalize('NFD').replace(/[\u0300-\u036f]/g,'')
    .replace(/[^a-z0-9\u0600-\u06FF ]+/g,' ')
    .replace(/\s+/g,' ').trim();
}
const STOP={'de':1,'du':1,'des':1,'la':1,'le':1,'les':1,'l':1,'d':1,'et':1,'pour':1,'avec':1,'au':1,'aux':1,'en':1,'un':1,'une':1,'من':1,'في':1,'و':1,'مع':1,'ال':1};
function tokens(s){ return keyText(s).split(' ').filter(w=>w&&!STOP[w]&&!/^\d+$/.test(w)); }
function tokMatch(a,b){
  if(a===b) return true;
  const s=a.length<=b.length?a:b, l=a.length<=b.length?b:a;
  return s.length>=4&&l.indexOf(s)===0;
}
const ALIAS={'كابل':'cable','كوابل':'cable','سلك':'cable','كاميرا':'camera','كاميرات':'camera','انفر':'nvr','شاشة':'ecran','شاشه':'ecran','راوتر':'router','سويتش':'switch'};
function expand(text){
  return keyText(text).split(' ').map(w=>ALIAS[w]||w).join(' ');
}
function matchProduct(desc,products){
  const list=(products||[]).filter(p=>(p.name||'').trim());
  if(!list.length) return null;
  const dk=expand(desc), dt=tokens(expand(desc)), gd=matchTerm(desc);
  let best=null,bestScore=0;
  list.forEach(p=>{
    const pk=expand(p.name), pt=tokens(expand(p.name));
    let score=0;
    if(p.ref&&keyText(p.ref)===keyText(desc)) score=95;
    else if(pk&&pk===dk) score=100;
    else if(pk&&dk&&(dk.indexOf(pk)>=0||pk.indexOf(dk)>=0)) score=70+Math.min(20,pk.length);
    if(pt.length){
      let hit=0; pt.forEach(t=>{ if(dt.some(w=>tokMatch(w,t))) hit++; });
      const ratio=hit/pt.length;
      if(ratio>=0.5) score=Math.max(score,40+Math.round(ratio*30));
    }
    if(gd){ const gp=matchTerm(p.name); if(gp&&gp===gd) score=Math.max(score,85); }
    if(score>bestScore){ bestScore=score; best=p; }
  });
  return bestScore>=55?best:null;
}
function findCatalog(desc){
  const list=(Store.state.products||[]).filter(p=>(p.name||'').trim());
  if(!list.length) return null;
  let p=matchProduct(desc,list);
  if(p) return p;
  for(const l of ['fr','ar','en']){
    const tr=translate(desc,l);
    if(tr&&tr!==desc){ p=matchProduct(tr,list); if(p) return p; }
  }
  return null;
}
window.AI={parseText,improve,translate,missing,structure,aiParse,aiImprove,aiTranslate,keyText,matchProduct,findCatalog,hasGemini:()=>!!Store.settings.gemini.key};
})();
/* ui — shell, router, dashboard, quote list */
(function(){
const t=I18N.t, lang=()=>I18N.getLang();
const S=()=>Store.state;
const esc=Doc.esc;
const m=(n,cur)=>Store.fmtMoney(n,cur||S().settings.defaults.currency,lang());
const $=(s,r)=> (r||document).querySelector(s);
const $$=(s,r)=> Array.from((r||document).querySelectorAll(s));

function toast(msg,type){
  const root=$('#toast-root');
  const d=document.createElement('div');
  d.className='toast'+(type?' '+type:'');
  d.textContent=msg;
  root.appendChild(d);
  setTimeout(()=>{ d.style.opacity='0'; d.style.transform='translateY(6px)'; d.style.transition='all .3s'; setTimeout(()=>d.remove(),320); },2600);
}
let modalSeq=0;
function modal(opts){
  const root=$('#modal-root');
  const back=document.createElement('div');
  back.className='modal-backdrop';
  const maxW=opts.wide?'960px':'640px';
  const titleId='modal-title-'+(++modalSeq);
  const opener=document.activeElement;
  back.innerHTML='<div class="modal" role="dialog" aria-modal="true" aria-labelledby="'+titleId+'" style="max-width:'+maxW+'"><div class="modal-head"><h3 id="'+titleId+'">'+esc(opts.title||'')+'</h3><div class="spacer"></div><button class="icon-btn" data-close aria-label="'+esc(t('action.close'))+'">✕</button></div>'+
    '<div class="modal-body">'+(opts.bodyHTML||'')+'</div>'+
    (opts.footHTML?'<div class="modal-foot">'+opts.footHTML+'</div>':'')+'</div>';
  root.appendChild(back);
  const box=back.querySelector('.modal');
  const focusables=()=>Array.from(box.querySelectorAll('button, a[href], input, select, textarea, [tabindex]:not([tabindex="-1"])')).filter(e=>e.offsetParent!==null&&!e.disabled);
  const close=()=>{
    document.removeEventListener('keydown',onKey,true);
    back.remove();
    if(opener&&opener.focus) try{ opener.focus(); }catch(e){}
    if(opts.onClose) opts.onClose();
  };
  function onKey(ev){
    if(ev.key==='Escape'){ ev.preventDefault(); close(); return; }
    if(ev.key!=='Tab') return;
    const list=focusables(); if(!list.length) return;
    const first=list[0], last=list[list.length-1];
    if(ev.shiftKey&&document.activeElement===first){ ev.preventDefault(); last.focus(); }
    else if(!ev.shiftKey&&document.activeElement===last){ ev.preventDefault(); first.focus(); }
    else if(!box.contains(document.activeElement)){ ev.preventDefault(); first.focus(); }
  }
  back.addEventListener('click',e=>{ if(e.target===back||e.target.hasAttribute('data-close')) close(); });
  document.addEventListener('keydown',onKey,true);
  if(opts.onMount) opts.onMount(back,close);
  const firstFocus=focusables()[0];
  if(firstFocus) setTimeout(()=>{ try{ firstFocus.focus(); }catch(e){} },0);
  return close;
}
function confirmBox(msg,okLabel){
  return new Promise(res=>{
    const close=modal({title:t('action.confirm'),bodyHTML:'<p style="margin:0">'+esc(msg)+'</p>',
      footHTML:'<button class="btn" data-x="no">'+esc(t('action.cancel'))+'</button><button class="btn btn-danger" data-x="yes">'+esc(okLabel||t('action.delete'))+'</button>',
      onMount:(root,c)=>{ root.addEventListener('click',e=>{ const b=e.target.closest('[data-x]'); if(!b) return; res(b.dataset.x==='yes'); c(); }); },
      onClose:()=>res(false)});
  });
}
/* first run: the identity that prints on every quote, asked before the first quote exists */
function firstRunIdentity(force){
  const co=S().settings.company||{};
  if(!force&&String(co.name||'').trim()) return;
  const f=(id,label,val,opts)=>{
    opts=opts||{};
    return '<div class="field"'+(opts.full?' style="grid-column:1/-1"':'')+'><label for="'+id+'">'+esc(label)+(opts.req?' *':'')+'</label><input id="'+id+'" type="text"'+(opts.ltr?' dir="ltr" style="text-align:end"':'')+' value="'+esc(val||'')+'"></div>';
  };
  const markAsked=()=>{ try{ localStorage.setItem('prodevis.identityAsked','1'); }catch(e){} };
  modal({title:t('firstrun.title'),
    bodyHTML:'<p class="muted small" style="margin:0 0 10px">'+esc(t('firstrun.intro'))+'</p><div class="grid g2">'+
      f('fr_name',t('firstrun.name'),co.name,{req:true,full:true})+
      f('fr_ice',t('firstrun.ice'),co.ice||co.siren||'')+
      f('fr_phone',t('firstrun.phone'),co.phone,{ltr:true})+
      f('fr_city',t('firstrun.city'),co.city||'',{full:true})+
      '</div>',
    footHTML:'<button class="btn" data-x="later">'+esc(t('firstrun.later'))+'</button><button class="btn btn-primary" data-x="save">'+esc(t('firstrun.save'))+'</button>',
    onMount:(root,c)=>{
      root.addEventListener('click',e=>{
        const b=e.target.closest('[data-x]'); if(!b) return;
        if(b.dataset.x==='later'){ markAsked(); c(); return; }
        const g=id=>{ const el=root.querySelector('#'+id); return el?el.value.trim():''; };
        const name=g('fr_name');
        if(!name){ toast(t('firstrun.needName'),'err'); const el=root.querySelector('#fr_name'); if(el) el.focus(); return; }
        const st=S();
        const next=Object.assign({},st.settings.company,{name:name});
        const ice=g('fr_ice'), ph=g('fr_phone');
        if(ph&&!Store.phoneOk(ph)){ toast(t('val.phone'),'err'); const el=root.querySelector('#fr_phone'); if(el) el.focus(); return; }
        if(ice&&!Store.iceOk(ice)){ toast(t('val.ice'),'err'); const el=root.querySelector('#fr_ice'); if(el) el.focus(); return; }
        if(ice) next.ice=ice;
        if(ph) next.phone=ph;
        const ci=g('fr_city'); if(ci) next.city=ci;
        st.settings.company=next;
        /* a quote already open carries its own copy of the identity: fill that too, or the page keeps the placeholder */
        try{
          const w=window.Editor&&Editor.q&&Editor.q();
          if(w&&w.company&&!String(w.company.name||'').trim()){
            w.company.name=name;
            if(ice) w.company.ice=ice;
            if(ph) w.company.phone=ph;
            if(ci) w.company.city=ci;
            if(Editor.markDirty) Editor.markDirty();
          }
        }catch(e){}
        Store.saveNow(); markAsked(); c(); UI.render(); toast(t('set.saved'),'ok');
      });
    },
    onClose:markAsked});
}
function pill(st){
  const map={draft:'draft',sent:'sent',accepted:'accepted',rejected:'rejected',expired:'expired',archived:'archived'};
  return '<span class="pill '+(map[st]||'draft')+'">'+esc(t('status.'+st))+'</span>';
}
function statusSelect(q,onChange){
  const opts=['draft','sent','accepted','rejected'].map(s=>'<option value="'+s+'"'+(q.status===s?' selected':'')+'>'+esc(t('status.'+s))+'</option>').join('');
  return '<select data-status-for="'+q.id+'" aria-label="'+esc(t('common.status'))+'" style="max-width:140px;padding:6px 9px;font-size:12.5px">'+opts+'</select>';
}

/* ---------------- router ---------------- */
const ROUTES={
  '': 'dashboard', 'dashboard':'dashboard', 'quotes':'quotes', 'quote':'editor', 'customers':'customers',
  'products':'products', 'templates':'templates', 'settings':'settings', 'privacy':'privacy'
};
let current={view:'dashboard',param:null};
function route(){
  const h=(location.hash||'#/dashboard').replace(/^#\/?/,'');
  const [view,param]=h.split('/');
  const v=ROUTES[view]||'dashboard';
  current={view:v,param:param||null};
  render();
  $$('[data-nav]').forEach(a=>a.classList.toggle('active',a.dataset.nav===(view||'dashboard')));
  $('#sidebar').classList.remove('open');
  window.scrollTo(0,0);
}
function setTitle(txt){ $('#page-title').textContent=txt; }
const TITLES={dashboard:'nav.dashboard',quotes:'nav.quotes',customers:'nav.customers',products:'nav.products',templates:'nav.templates',settings:'nav.settings',privacy:'privacy.title'};
function render(){
  const root=$('#view');
  root.innerHTML='';
  root.classList.toggle('wide',current.view==='editor');
  setTitle(current.view==='editor'?(current.param&&current.param!=='new'?t('edit.edit'):t('edit.new')):t(TITLES[current.view]||'nav.dashboard'));
  const fn=(window.Views||{})[current.view];
  if(fn) root.appendChild(fn(current.param)); else root.appendChild(document.createElement('div'));
  applyDir();
}
function applyI18n(){
  $$('[data-i18n]').forEach(el=>{ const k=el.dataset.i18n; const s=I18N.t(k); if(s&&s!==k) el.textContent=s; });
}
function applyDir(){
  const l=lang();
  document.documentElement.lang=Store.locale(l);
  document.documentElement.dir=l==='ar'?'rtl':'ltr';
  $$('.lang-switch button').forEach(b=>b.classList.toggle('active',b.dataset.lang===l));
  applyI18n();
}
function setLang(l){
  const prev=I18N.getLang();
  I18N.setLang(l); S().ui.lang=l;
  // the document language follows the interface language unless it was set to something else on purpose
  if(S().settings.defaults.docLang===prev) S().settings.defaults.docLang=l;
  if(window.Editor&&Editor.q&&Editor.q()&&Editor.q().lang===prev){
    Editor.q().lang=l;
    if(window.EditorActions&&EditorActions.syncTermsToLang) EditorActions.syncTermsToLang(prev,l);
  }
  Store.save();
  render();
  /* the two bars live outside #view: they must follow the language too */
  try{ if(Store.renderBackupBar) Store.renderBackupBar(); if(Store.renderSyncBar) Store.renderSyncBar(); }catch(e){}
}
function go(hash){ location.hash=hash; }

/* ---------------- dashboard ---------------- */
function kpi(label,value,cls){
  return '<div class="kpi '+(cls||'')+'"><div class="label">'+esc(label)+'</div><div class="value">'+value+'</div></div>';
}
function viewDashboard(){
  const st=Store.stats();
  const wrap=document.createElement('div');
  const max=Math.max(1,...st.months.map(x=>x.value));
  const bars=st.months.map(x=>'<div class="bar"><div class="val">'+(x.value?m(x.value).replace(/\s/g,' '):'')+'</div><div class="fill" style="height:'+Math.round(x.value/max*100)+'%"></div><div class="cap">'+esc(x.label)+'</div></div>').join('');
  const recent=S().activity.slice(0,8).map(a=>'<div class="item"><div class="dot"></div><div><div>'+esc(a.text)+'</div><div class="muted small">'+esc(new Date(a.at).toLocaleString(Store.locale(lang()),{day:'2-digit',month:'short',hour:'2-digit',minute:'2-digit'}))+'</div></div></div>').join('');
  const expiring=S().quotes.filter(q=>{ const s=Store.effectiveStatus(q); return (s==='sent'||s==='draft')&&q.validUntil&&q.validUntil>=Store.todayISO()&&q.validUntil<=Store.addDays(Store.todayISO(),7); }).slice(0,5);
  const follow=S().quotes.filter(Store.needsFollowUp).sort((a,b)=>Store.daysSince(Store.lastTouch(b))-Store.daysSince(Store.lastTouch(a))).slice(0,4);
  const followCard=follow.length?('<div class="card" style="margin-bottom:16px"><div class="card-head"><h3>'+esc(t('dash.followUps'))+'</h3><div class="spacer"></div><a href="#/quotes" class="small">'+esc(t('action.see'))+'</a></div><div class="card-body" style="padding-top:2px">'+
    follow.map(q=>'<div class="row" style="justify-content:space-between;align-items:flex-start;gap:10px;padding:10px 0;border-bottom:1px solid var(--line-2)">'+
      '<div style="min-width:0;flex:1"><a href="#/quote/'+q.id+'" style="font-weight:650">'+esc(q.number||'—')+'</a><div class="muted small" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis"><bdi>'+esc((q.customer||{}).name||'—')+'</bdi> · <bdi>'+esc(m(Store.computeTotals(q).ttc,q.currency))+'</bdi></div></div>'+
      '<div style="flex:none;text-align:end"><div class="muted small">'+esc(t('dash.waiting',{d:Store.daysSince(Store.lastTouch(q))}))+'</div><button class="btn btn-sm btn-primary" data-act="followup" data-id="'+q.id+'" style="margin-top:5px">'+esc(t('action.followUp'))+'</button></div></div>').join('')+
    '</div></div>'):'';
  wrap.innerHTML=
  '<div class="brand-lock only-mobile"><div class="brand-mark brand-mark-sm" aria-hidden="true">PD</div><div class="brand-lock-t"><strong>PRO DEVIS</strong><span>'+esc(t('brand.tag'))+'</span></div></div>'+
  '<div class="row" style="margin-bottom:16px"><div><h1 style="font-size:22px">'+esc(t('dash.title'))+'</h1><div class="muted">'+esc(new Date().toLocaleDateString(Store.locale(lang()),{weekday:'long',day:'numeric',month:'long',year:'numeric'}))+'</div></div><div class="spacer"></div>'+
    '<button class="btn" data-act="new">'+esc(t('action.newQuote'))+'</button></div>'+
  '<div class="kpi-grid" style="margin-bottom:16px">'+
    kpi(t('dash.totalQuotes'),st.count,'accent')+
    kpi(t('dash.totalValue'),'<span class="sm">'+m(st.total)+'</span>')+
    kpi(t('dash.acceptedValue'),'<span class="sm">'+m(st.acceptedValue)+'</span>')+
    kpi(t('dash.due'),'<span class="sm">'+m(st.due)+'</span>')+
    kpi(t('dash.conversion'),st.conv+'%')+
    (Store.companyStatus()==='auto'?kpi(t('vat.ceiling'),'<span class="sm">'+m(Store.turnoverThisYear())+' / '+m(Store.ceilingAmount())+'</span>',(Store.turnoverThisYear()>=Store.ceilingAmount()?'warn':'')):'' )+
  '</div>'+
  followCard+
  '<div class="grid g2" style="margin-bottom:16px">'+
    '<div class="card"><div class="card-head"><h3>'+esc(t('dash.monthly'))+'</h3></div><div class="card-body"><div class="bar-chart">'+bars+'</div></div></div>'+
    '<div class="card"><div class="card-head"><h3>'+esc(t('dash.byStatus'))+'</h3></div><div class="card-body" style="display:flex;flex-direction:column;gap:8px">'+
      ['draft','sent','accepted','rejected','expired','archived'].map(s=>'<div class="row" style="justify-content:space-between"><div>'+pill(s)+'</div><div class="num" style="font-weight:700">'+(st.by[s]||0)+'</div></div>').join('')+
    '</div></div>'+
  '</div>'+
  '<div class="grid g2">'+
    '<div class="card"><div class="card-head"><h3>'+esc(t('dash.recent'))+'</h3></div><div class="card-body">'+(recent?'<div class="list-activity">'+recent+'</div>':'<div class="muted">'+esc(t('common.empty'))+'</div>')+'</div></div>'+
    '<div class="card"><div class="card-head"><h3>'+esc(t('dash.expiring'))+'</h3></div><div class="card-body">'+
      (expiring.length?expiring.map(q=>'<div class="row" style="justify-content:space-between;padding:8px 0;border-bottom:1px solid var(--line-2)"><div><a href="#/quote/'+q.id+'">'+esc(q.number||'—')+'</a><div class="muted small">'+esc((q.customer||{}).name||'')+'</div></div><div class="small">'+esc(Store.fmtDate(q.validUntil,lang()))+'</div></div>').join('')
        :'<div class="muted">'+esc(t('common.empty'))+'</div>')+
    '</div></div>'+
  '</div>';
  if(st.count===0){
    const c=document.createElement('div');
    c.className='card'; c.style.marginBottom='16px';
    c.innerHTML='<div class="empty"><div class="big">▦</div><h3>'+esc(t('dash.emptyTitle'))+'</h3><p>'+esc(t('dash.emptyText'))+'</p><button class="btn btn-primary" data-act="new">'+esc(t('action.newQuote'))+'</button></div>';
    const anchor=wrap.querySelector('.kpi-grid');
    if(anchor) wrap.insertBefore(c,anchor); else wrap.appendChild(c);
  }
  return wrap;
}

/* ---------------- quotes list ---------------- */
let qf={q:'',status:'',customer:'',from:'',to:'',sort:'date',archived:false,type:'quote',open:false};
function viewQuotes(){
  const wrap=document.createElement('div');
  const all=S().quotes.filter(q=>qf.type==='invoice'?(q.type==='invoice'||q.type==='deposit'):(q.type||'quote')==='quote');
  let list=all.filter(q=>{
    if(qf.archived){ if(q.status!=='archived') return false; } else if(q.status==='archived') return false;
    if(qf.q){ const s=(q.number+' '+(q.customer||{}).name+' '+((q.customer||{}).company||'')+' '+q.projectTitle).toLowerCase(); if(!s.includes(qf.q.toLowerCase())) return false; }
    if(qf.status&&Store.effectiveStatus(q)!==qf.status) return false;
    if(qf.customer&&(q.customer||{}).name!==qf.customer) return false;
    if(qf.from&&q.issueDate<qf.from) return false;
    if(qf.to&&q.issueDate>qf.to) return false;
    return true;
  });
  list.sort((a,b)=>{
    if(qf.sort==='amount') return Store.computeTotals(b).ttc-Store.computeTotals(a).ttc;
    if(qf.sort==='customer') return ((a.customer||{}).name||'').localeCompare((b.customer||{}).name||'');
    return (b.issueDate||'').localeCompare(a.issueDate||'')||((b.createdAt||'')>((a.createdAt||''))?1:-1);
  });
  const customers=[...new Set(all.map(q=>(q.customer||{}).name).filter(Boolean))].sort();
  const rows=list.map(q=>{
    const tot=Store.computeTotals(q);
    return '<tr><td><a href="#/quote/'+q.id+'" style="font-weight:650">'+esc(q.number||'—')+'</a><div class="muted small">'+esc(Store.fmtDate(q.issueDate,lang()))+'</div></td>'+
      '<td>'+esc((q.customer||{}).name||'—')+((q.customer||{}).company?'<div class="muted small">'+esc(q.customer.company)+'</div>':'')+'</td>'+
      '<td class="nowrap hide-sm">'+esc(q.projectTitle||'—')+'</td>'+
      '<td class="num nowrap" style="font-weight:700">'+esc(m(tot.ttc,q.currency))+'</td>'+
      '<td class="num nowrap">'+(Store.effectiveStatus(q)==='accepted'?esc(m(Math.max(0,tot.ttc-(Number(q.paidAmount)||0)),q.currency)):'')+'</td>'+
      '<td>'+pill(Store.effectiveStatus(q))+'</td>'+
      '<td class="nowrap hide-sm"><a class="btn btn-sm" href="#/quote/'+q.id+'">'+esc(t('action.open'))+'</a></td></tr>';
  }).join('');
  const cards=list.map(q=>{
    const tot=Store.computeTotals(q);
    const st=Store.effectiveStatus(q);
    const rest=st==='accepted'?Math.max(0,tot.ttc-(Number(q.paidAmount)||0)):null;
    return '<a class="qcard" href="#/quote/'+q.id+'">'+
      '<div class="qcard-top"><span class="qcard-num">'+esc(q.number||'—')+'</span>'+
        '<span class="qcard-client">'+esc((q.customer||{}).name||'—')+'</span></div>'+
      '<div class="qcard-bottom"><span class="qcard-date">'+esc(Store.fmtDate(q.issueDate,lang()))+'</span>'+
        '<span class="qcard-total">'+esc(m(tot.ttc,q.currency))+'</span>'+
        (rest!==null?'<span class="qcard-rest">'+esc(t('quotes.remaining'))+' <strong>'+esc(m(rest,q.currency))+'</strong></span>':'')+
        pill(st)+
      '</div></a>';
  }).join('');
  wrap.innerHTML=
  '<div class="row" style="margin-bottom:14px"><h1 style="font-size:22px">'+esc(t('quotes.title'))+'</h1><div class="spacer"></div><button class="btn btn-primary" data-act="new">'+esc(t('action.newQuote'))+'</button></div>'+
  '<div class="tabs"><button data-act="tab" data-type="quote" class="'+(qf.type==='quote'?'active':'')+'">'+esc(t('quotes.devis'))+' ('+S().quotes.filter(q=>(q.type||'quote')==='quote').length+')</button>'+
  '<button data-act="tab" data-type="invoice" class="'+(qf.type==='invoice'?'active':'')+'">'+esc(t('quotes.invoices'))+' ('+S().quotes.filter(q=>q.type==='invoice'||q.type==='deposit').length+')</button></div>'+
  '<div class="toolbar'+(qf.open?' open':'')+'">'+
    '<div class="search"><input id="f-q" type="text" aria-label="'+esc(t('quotes.searchPh'))+'" placeholder="'+esc(t('quotes.searchPh'))+'" value="'+esc(qf.q)+'"></div>'+
    '<button class="btn btn-sm filters-toggle" data-act="filters-toggle">'+esc(t('quotes.filters'))+(activeFilters()?' ('+activeFilters()+')':'')+' ▾</button>'+
    '<div class="toolbar-more">'+
    '<select id="f-status" aria-label="'+esc(t('quotes.filterStatus'))+'" style="max-width:150px"><option value="">'+esc(t('quotes.filterStatus'))+'</option>'+['draft','sent','accepted','rejected','expired'].map(s=>'<option value="'+s+'"'+(qf.status===s?' selected':'')+'>'+esc(t('status.'+s))+'</option>').join('')+'</select>'+
    '<select id="f-customer" aria-label="'+esc(t('quotes.filterCustomer'))+'" style="max-width:170px"><option value="">'+esc(t('quotes.filterCustomer'))+'</option>'+customers.map(c=>'<option '+(qf.customer===c?'selected':'')+'>'+esc(c)+'</option>').join('')+'</select>'+
    '<input id="f-from" type="date" aria-label="'+esc(t('quotes.filterFrom'))+'" value="'+esc(qf.from)+'" style="max-width:150px" title="'+esc(t('quotes.filterFrom'))+'">'+
    '<input id="f-to" type="date" aria-label="'+esc(t('quotes.filterTo'))+'" value="'+esc(qf.to)+'" style="max-width:150px" title="'+esc(t('quotes.filterTo'))+'">'+
    '<select id="f-sort" aria-label="'+esc(t('quotes.sortDate'))+'" style="max-width:170px"><option value="date"'+(qf.sort==='date'?' selected':'')+'>'+esc(t('quotes.sortDate'))+'</option><option value="amount"'+(qf.sort==='amount'?' selected':'')+'>'+esc(t('quotes.sortAmount'))+'</option><option value="customer"'+(qf.sort==='customer'?' selected':'')+'>'+esc(t('quotes.sortCustomer'))+'</option></select>'+
    '<label class="check"><input type="checkbox" id="f-archived" '+(qf.archived?'checked':'')+'>'+esc(t('quotes.showArchived'))+'</label>'+
    '</div>'+
  '</div>'+
  (list.length? '<div class="qcards">'+cards+'</div><div class="card tbl-wrap qtable"><table class="tbl"><thead><tr><th>'+esc(t('common.number'))+'</th><th>'+esc(t('common.customer'))+'</th><th class="hide-sm">'+esc(t('edit.projectTitle'))+'</th><th class="right">'+esc(t('common.total'))+'</th><th class="right">'+esc(t('quotes.remaining'))+'</th><th>'+esc(t('common.status'))+'</th><th class="hide-sm"></th></tr></thead><tbody>'+rows+'</tbody></table></div>'
   : '<div class="card"><div class="empty"><div class="big">▦</div><h3>'+esc(t('quotes.emptyTitle'))+'</h3><p>'+esc(t('quotes.emptyText'))+'</p><button class="btn btn-primary" data-act="new">'+esc(t('action.newQuote'))+'</button></div></div>');
  setTimeout(()=>{
    const q=$('#f-q'); if(q) q.addEventListener('input',e=>{ qf.q=e.target.value; refreshList(); });
    const mapSel={'f-status':'status','f-customer':'customer','f-sort':'sort'};
    Object.keys(mapSel).forEach(id=>{ const e=$('#'+id); if(e) e.addEventListener('change',ev=>{ qf[mapSel[id]]=ev.target.value; refreshList(); }); });
    ['f-from','f-to'].forEach(id=>{ const e=$('#'+id); if(e) e.addEventListener('change',ev=>{ qf[id==='f-from'?'from':'to']=ev.target.value; refreshList(); }); });
    const a=$('#f-archived'); if(a) a.addEventListener('change',ev=>{ qf.archived=ev.target.checked; refreshList(); });
  },0);
  return wrap;
}
function activeFilters(){
  let n=0;
  if(qf.status)n++; if(qf.customer)n++; if(qf.from)n++; if(qf.to)n++; if(qf.sort&&qf.sort!=='date')n++; if(qf.archived)n++;
  return n;
}
function refreshList(){
  const root=$('#view');
  const scroll=window.scrollY;
  root.innerHTML=''; root.appendChild(viewQuotes()); window.scrollTo(0,scroll);
  const q=$('#f-q'); if(q&&qf.q){ q.focus(); q.setSelectionRange(q.value.length,q.value.length); }
}

window.Views=window.Views||{};
Views.dashboard=viewDashboard; Views.quotes=viewQuotes;
window.UI={toast,modal,confirmBox,firstRunIdentity,pill,statusSelect,route,render,setLang,go,viewQuotes,refreshList,setTitle,applyDir,esc,m,$,$$,lang,S,
  get current(){return current;}, get qf(){return qf;}};
})();
/* ui2 — customers, products, templates, settings */
(function(){
const {toast,modal,confirmBox,pill,esc,m,$,$$,lang,S}=UI;
const t=I18N.t;

/* ---------------- customers ---------------- */
function customerStats(id,name){
  const qs=S().quotes.filter(q=>(q.customer||{}).name===name);
  return {count:qs.length,value:qs.reduce((s,q)=>s+Store.computeTotals(q).ttc,0)};
}
function viewCustomers(){
  const wrap=document.createElement('div');
  const list=S().customers.slice().sort((a,b)=>(a.name||'').localeCompare(b.name||''));
  const rows=list.map(c=>{
    const st=customerStats(c.id,c.name);
    return '<tr><td><strong>'+esc(c.name||'—')+'</strong>'+(c.company?'<div class="muted small">'+esc(c.company)+'</div>':'')+'</td>'+
      '<td class="nowrap">'+esc(c.phone||'—')+(c.email?'<div class="muted small">'+esc(c.email)+'</div>':'')+'</td>'+
      '<td class="nowrap">'+esc(c.address||'—')+'</td>'+
      '<td class="num">'+st.count+'</td><td class="num nowrap">'+esc(m(st.value))+'</td>'+
      '<td class="nowrap"><button class="btn btn-sm" data-act="cust-edit" data-id="'+c.id+'">'+esc(t('action.edit'))+'</button> <button class="btn btn-sm" data-act="cust-history" data-id="'+c.id+'">'+esc(t('cust.history'))+'</button></td></tr>';
  }).join('');
  wrap.innerHTML='<div class="row" style="margin-bottom:14px"><h1 style="font-size:22px">'+esc(t('cust.title'))+'</h1><div class="spacer"></div><button class="btn btn-primary" data-act="cust-new">'+esc(t('cust.add'))+'</button></div>'+
    (list.length?'<div class="card tbl-wrap"><table class="tbl"><thead><tr><th>'+esc(t('common.customer'))+'</th><th>'+esc(t('edit.phone'))+'</th><th>'+esc(t('edit.address'))+'</th><th class="right">'+esc(t('cust.quotesCount'))+'</th><th class="right">'+esc(t('cust.value'))+'</th><th></th></tr></thead><tbody>'+rows+'</tbody></table></div>'
    :'<div class="card"><div class="empty"><div class="big">◉</div><h3>'+esc(t('cust.emptyTitle'))+'</h3><p>'+esc(t('cust.emptyText'))+'</p></div></div>');
  return wrap;
}
function customerModal(cust){
  const c=cust||{name:'',company:'',address:'',phone:'',email:'',taxId:'',ice:''};
  modal({title:cust?t('cust.edit'):t('cust.add'),
    bodyHTML:'<div class="grid g2">'+
      field('name',t('common.customer'),c.name,true)+field('company',t('edit.companyName'),c.company)+
      field('phone',t('edit.phone'),c.phone)+field('email',t('edit.email'),c.email)+
      field('taxId',t('edit.taxId'),c.taxId)+field('ice','ICE',c.ice)+
      '<div style="grid-column:1/-1" class="field"><label>'+esc(t('edit.address'))+'</label><textarea id="f_address">'+esc(c.address||'')+'</textarea></div></div>',
    footHTML:'<button class="btn" data-close>'+esc(t('action.cancel'))+'</button><button class="btn btn-primary" data-save>'+esc(t('action.save'))+'</button>',
    onMount:(root,close)=>{
      root.querySelector('[data-save]').addEventListener('click',()=>{
        const g=id=>{ const e=root.querySelector('#f_'+id); return e?e.value.trim():''; };
        if(!g('name')){ toast(t('val.required'),'err'); return; }
        if(g('phone')&&!Store.phoneOk(g('phone'))){ toast(t('val.phone'),'err'); const e=root.querySelector('#f_phone'); if(e) e.focus(); return; }
        if(g('ice')&&!Store.iceOk(g('ice'))){ toast(t('val.ice'),'err'); const e=root.querySelector('#f_ice'); if(e) e.focus(); return; }
        Store.saveCustomer({id:cust?cust.id:undefined,name:g('name'),company:g('company'),phone:g('phone'),email:g('email'),taxId:g('taxId'),ice:g('ice'),address:g('address')});
        close(); UI.render(); toast(t('toast.customerSaved'),'ok');
      });
    }});
}
function field(id,label,val,req){
  return '<div class="field"><label>'+esc(label)+(req?' *':'')+'</label><input id="f_'+id+'" type="text" value="'+esc(val||'')+'"></div>';
}
function customerHistory(cust){
  const qs=S().quotes.filter(q=>(q.customer||{}).name===cust.name);
  modal({title:t('cust.history')+' — '+cust.name,wide:true,
    bodyHTML:qs.length?'<table class="tbl"><thead><tr><th>'+esc(t('common.number'))+'</th><th>'+esc(t('common.date'))+'</th><th class="right">'+esc(t('common.total'))+'</th><th>'+esc(t('common.status'))+'</th></tr></thead><tbody>'+
      qs.map(q=>'<tr><td><a href="#/quote/'+q.id+'" onclick="document.querySelectorAll(\'.modal-backdrop\').forEach(e=>e.remove())">'+esc(q.number)+'</a></td><td>'+esc(Store.fmtDate(q.issueDate,lang()))+'</td><td class="num">'+esc(m(Store.computeTotals(q).ttc,q.currency))+'</td><td>'+pill(Store.effectiveStatus(q))+'</td></tr>').join('')+'</tbody></table>'
      :'<div class="muted">'+esc(t('common.empty'))+'</div>'});
}

/* ---------------- products ---------------- */
let pf={q:'',cat:''};
function viewProducts(){
  const wrap=document.createElement('div');
  const cats=[...new Set(S().products.map(p=>p.category).filter(Boolean))].sort();
  const list=S().products.filter(p=>{
    if(pf.q&&!((p.name+' '+(p.ref||'')+' '+(p.description||'')).toLowerCase().includes(pf.q.toLowerCase()))) return false;
    if(pf.cat&&p.category!==pf.cat) return false;
    return true;
  });
  const rows=list.map(p=>'<tr><td class="mono">'+esc(p.ref||'—')+'</td><td><strong>'+esc(p.name)+'</strong>'+(p.description?'<div class="muted small">'+esc(p.description.slice(0,70))+'</div>':'')+'</td>'+
    '<td>'+esc(p.category||'—')+'</td><td>'+esc(t('prod.'+(p.type||'service')))+'</td><td class="num nowrap">'+esc(m(p.price))+'</td><td class="num">'+esc(p.vat||0)+'%</td>'+
    '<td class="num">'+(p.uses||0)+'</td>'+
    '<td class="nowrap"><button class="btn btn-sm" data-act="prod-edit" data-id="'+p.id+'">'+esc(t('action.edit'))+'</button> <button class="btn btn-sm btn-danger" data-act="prod-del" data-id="'+p.id+'">✕</button></td></tr>').join('');
  wrap.innerHTML='<div class="row" style="margin-bottom:14px"><h1 style="font-size:22px">'+esc(t('prod.title'))+'</h1><div class="spacer"></div><button class="btn btn-primary" data-act="prod-new">'+esc(t('prod.add'))+'</button></div>'+
    '<div class="toolbar"><div class="search"><input id="pf-q" placeholder="'+esc(t('common.search'))+'" value="'+esc(pf.q)+'"></div>'+
    '<select id="pf-cat" style="max-width:200px"><option value="">'+esc(t('prod.category'))+'</option>'+cats.map(c=>'<option '+(pf.cat===c?'selected':'')+'>'+esc(c)+'</option>').join('')+'</select></div>'+
    (list.length?'<div class="card tbl-wrap"><table class="tbl"><thead><tr><th>'+esc(t('common.ref'))+'</th><th>'+esc(t('common.description'))+'</th><th>'+esc(t('prod.category'))+'</th><th>'+esc(t('prod.type'))+'</th><th class="right">'+esc(t('common.price'))+'</th><th class="right">'+esc(t('common.vat'))+'</th><th class="right">'+esc(t('prod.useCount'))+'</th><th></th></tr></thead><tbody>'+rows+'</tbody></table></div>'
    :'<div class="card"><div class="empty"><div class="big">▣</div><h3>'+esc(t('prod.emptyTitle'))+'</h3><p>'+esc(t('prod.emptyText'))+'</p><button class="btn btn-primary" data-act="prod-new">'+esc(t('prod.add'))+'</button></div></div>');
  setTimeout(()=>{
    const q=$('#pf-q'); if(q) q.addEventListener('input',e=>{ pf.q=e.target.value; UI.render(); setTimeout(()=>{ const n=$('#pf-q'); if(n){n.focus();n.setSelectionRange(n.value.length,n.value.length);} },0); });
    const c=$('#pf-cat'); if(c) c.addEventListener('change',e=>{ pf.cat=e.target.value; UI.render(); });
  },0);
  return wrap;
}
function productModal(prod){
  const p=prod||{ref:'',name:'',description:'',category:'',type:'service',price:0,vat:Store.defaultVat()};
  modal({title:prod?t('prod.edit'):t('prod.add'),
    bodyHTML:'<div class="grid g2">'+
      '<div class="field"><label>'+esc(t('common.ref'))+'</label><input id="f_ref" value="'+esc(p.ref||'')+'"></div>'+
      '<div class="field"><label>'+esc(t('prod.type'))+'</label><select id="f_type"><option value="service"'+(p.type==='service'?' selected':'')+'>'+esc(t('prod.service'))+'</option><option value="product"'+(p.type==='product'?' selected':'')+'>'+esc(t('prod.product'))+'</option></select></div>'+
      '<div style="grid-column:1/-1" class="field"><label>'+esc(t('common.description'))+' *</label><input id="f_name" value="'+esc(p.name||'')+'"></div>'+
      '<div style="grid-column:1/-1" class="field"><label>'+esc(t('edit.projectDesc'))+'</label><textarea id="f_description">'+esc(p.description||'')+'</textarea></div>'+
      '<div class="field"><label>'+esc(t('prod.category'))+'</label><input id="f_category" value="'+esc(p.category||'')+'"></div>'+
      '<div class="field"><label>'+esc(t('common.unit'))+'</label><input id="f_unit" value="'+esc(p.unit||'u')+'"></div>'+
      '<div class="field"><label>'+esc(t('common.price'))+'</label><input id="f_price" type="number" step="0.01" value="'+(Number(p.price)||0)+'"></div>'+
      '<div class="field"><label>'+esc(t('common.vat'))+'</label><input id="f_vat" type="number" step="0.1" value="'+(Number(p.vat)||0)+'"></div></div>',
    footHTML:'<button class="btn" data-close>'+esc(t('action.cancel'))+'</button><button class="btn btn-primary" data-save>'+esc(t('action.save'))+'</button>',
    onMount:(root,close)=>{
      root.querySelector('[data-save]').addEventListener('click',()=>{
        const g=id=>{ const e=root.querySelector('#f_'+id); return e?e.value.trim():''; };
        if(!g('name')){ toast(t('val.required'),'err'); return; }
        if(Store.overCap(Number(g('price'))||0)){ toast(t('val.cap'),'err'); const e=root.querySelector('#f_price'); if(e) e.focus(); return; }
        Store.saveProduct({id:prod?prod.id:undefined,ref:g('ref'),name:g('name'),description:g('description'),category:g('category'),unit:g('unit')||'u',type:g('type'),price:Number(g('price'))||0,vat:Number(g('vat'))||0});
        close(); UI.render(); toast(t('toast.productSaved'),'ok');
      });
    }});
}

/* ---------------- templates ---------------- */
function sampleQuote(tpl){
  const q=Store.newQuote();
  q.template=tpl;
  q.number='DEV-2026-0042'; q.company=S().settings.company.name?S().settings.company:{name:t('sample.company'),address:t('sample.companyAddr'),phone:'+212 6 60 66 37 09',email:'contact@exemple.ma',ice:'0023456789012',rc:'123456',if:'45678901'};
  const SL=I18N.getLang();
  q.lang=SL;
  q.customer={name:t('sample.customer'),company:t('sample.customerCo'),address:t('sample.address'),phone:'+212 6 12 34 56 78',email:'contact@alamal.ma',taxId:'',ice:'0012345678901'};
  q.projectTitle=t('doc.tpl.'+tpl);
  q.projectDescription='';
  q.sections=[
    {id:'s1',name:t('sample.section1'),items:[
      {id:'i1',ref:'MAT-01',description:t('sample.item1'),qty:45,unit:'m2',price:95,discount:0,vat:20},
      {id:'i2',ref:'MAT-02',description:t('sample.item2'),qty:8,unit:'u',price:75,discount:0,vat:20}
    ]},
    {id:'s2',name:t('sample.section2'),items:[
      {id:'i3',ref:'MO-01',description:t('sample.item3'),qty:45,unit:'m2',price:60,discount:0,vat:20}
    ]}
  ];
  q.paymentTerms=S().settings.defaults.payment||t('sample.terms');
  q.deliveryTerms=t('sample.delivery');
  q.depositPct=30;
  return q;
}
function viewTemplates(){
  const wrap=document.createElement('div');
  const cur=S().settings.defaults.template||'modern';
  wrap.innerHTML='<div class="row" style="margin-bottom:6px"><h1 style="font-size:22px">'+esc(t('tpl.title'))+'</h1></div><p class="muted" style="margin-top:0">'+esc(t('tpl.hint'))+'</p><div class="tpl-grid" id="tpl-grid"></div>';
  setTimeout(()=>{
    const grid=$('#tpl-grid');
    Doc.TPL.forEach(tpl=>{
      const card=document.createElement('button');
      card.className='tpl-card'+(cur===tpl.id?' active':'');
      card.dataset.act='tpl-open'; card.dataset.tpl=tpl.id;
      card.innerHTML='<div class="tpl-thumb" data-thumb="'+tpl.id+'"></div><div class="tpl-meta"><span>'+esc(t('doc.tpl.'+tpl.id))+'</span><span class="tpl-dot" style="background:'+tpl.dot+'"></span></div>';
      grid.appendChild(card);
      try{
        const q=sampleQuote(tpl.id);
        const pages=Doc.renderPages(q,{scale:0.185});
        if(pages.firstChild) card.querySelector('[data-thumb]').appendChild(pages.firstChild);
      }catch(e){ console.warn(e); }
    });
  },0);
  return wrap;
}
function templatePreview(tplId){
  const q=sampleQuote(tplId);
  const body=document.createElement('div');
  modal({title:t('doc.tpl.'+tplId),wide:true,
    bodyHTML:'<div class="preview-bar"><span class="muted small">'+esc(t('tpl.preview'))+'</span><div class="spacer"></div><button class="btn btn-sm btn-primary" data-apply-tpl="'+tplId+'">'+esc(t('tpl.choose'))+'</button></div><div class="preview-body" id="tpl-preview-body"></div>',
    onMount:(root,close)=>{
      const host=root.querySelector('#tpl-preview-body');
      const scale=Math.min(0.85,Math.max(0.3,(Math.min(window.innerWidth-80,900))/Doc.PAGE_W));
      host.appendChild(Doc.renderPages(q,{scale:scale}));
      root.querySelector('[data-apply-tpl]').addEventListener('click',()=>{
        S().settings.defaults.template=tplId; Store.save(); close(); UI.render(); toast(t('set.saved'),'ok');
      });
    }});
}

/* ---------------- settings ---------------- */
function viewSettings(){
  const st=S().settings, co=st.company, d=st.defaults;
  const wrap=document.createElement('div');
  const f=(id,label,val,type)=>'<div class="field"><label>'+esc(label)+'</label><input id="s_'+id+'" type="'+(type||'text')+'" value="'+esc(val==null?'':val)+'"></div>';
  wrap.innerHTML=
  '<div class="row" style="margin-bottom:14px"><h1 style="font-size:22px">'+esc(t('set.title'))+'</h1><div class="spacer"></div><button class="btn btn-primary" data-act="settings-save">'+esc(t('action.save'))+'</button></div>'+
  '<div class="grid g2">'+
    '<div class="panel"><div class="panel-head"><h3>'+esc(t('set.company'))+'</h3></div><div class="panel-body grid g2">'+
      '<div class="field"><label for="s_status">'+esc(t('set.status'))+'</label><select id="s_status">'+[['assujetti',t('set.status.vat')],['auto',t('set.status.auto')],['non',t('set.status.none')]].map(o=>'<option value="'+o[0]+'"'+(Store.companyStatus()===o[0]?' selected':'')+'>'+esc(o[1])+'</option>').join('')+'</select><div class="hint">'+esc(t('set.statusHint'))+'</div></div>'+
      '<div class="field"><label for="s_activity">'+esc(t('set.activity'))+'</label><select id="s_activity">'+[['services',t('set.activity.services')],['commercial',t('set.activity.commercial')]].map(o=>'<option value="'+o[0]+'"'+(co.activity===o[0]?' selected':'')+'>'+esc(o[1])+'</option>').join('')+'</select></div>'+
      (Store.companyStatus()==='auto'?'<div style="grid-column:1/-1" class="hint">'+esc(t('vat.ceilingHint'))+' — '+esc(t('vat.ceiling'))+' : '+esc(m(Store.turnoverThisYear()))+' / '+esc(m(Store.ceilingAmount()))+'</div>':'')+
      f('name',t('edit.companyName'),co.name)+f('phone',t('edit.phone'),co.phone)+
      '<div style="grid-column:1/-1">'+f('address',t('edit.address'),co.address)+'</div>'+
      f('email',t('edit.email'),co.email)+f('website',t('edit.website'),co.website)+
      f('ice','ICE',co.ice)+f('if','IF',co.if)+f('rc','RC',co.rc)+f('patente',t('edit.patente'),co.patente)+
      f('vatNumber',t('edit.vatNumber'),co.vatNumber)+f('siren','SIREN / SIRET',co.siren)+
      '<div style="grid-column:1/-1">'+f('bank',t('edit.bank'),co.bank)+'</div>'+
      '<div style="grid-column:1/-1"><div class="field"><label>'+esc(t('edit.logo'))+'</label><div class="row"><input id="s_logo" type="file" accept="image/*" style="max-width:230px"><span id="logo-preview">'+(co.logo?'<img src="'+co.logo+'" style="max-height:38px">':'')+'</span>'+(co.logo?'<button class="btn btn-sm" data-act="logo-remove">'+esc(t('edit.logoRemove'))+'</button>':'')+'</div></div></div>'+
    '</div></div>'+
    '<div>'+
    '<div class="panel" style="margin-bottom:14px"><div class="panel-head"><h3>'+esc(t('set.defaults'))+'</h3></div><div class="panel-body grid g2">'+
      '<div class="field"><label>'+esc(t('set.defaultLang'))+'</label><select id="s_lang">'+['fr','ar','en'].map(l=>'<option value="'+l+'"'+(S().ui.lang===l?' selected':'')+'>'+l.toUpperCase()+'</option>').join('')+'</select></div>'+
      '<div class="field"><label>'+esc(t('set.defaultDocLang'))+'</label><select id="s_docLang">'+['fr','ar','en'].map(l=>'<option value="'+l+'"'+(d.docLang===l?' selected':'')+'>'+l.toUpperCase()+'</option>').join('')+'</select></div>'+
      '<div class="field"><label>'+esc(t('set.defaultCurrency'))+'</label><select id="s_currency">'+Store.CUR.map(c=>'<option value="'+c[0]+'"'+(d.currency===c[0]?' selected':'')+'>'+c[0]+'</option>').join('')+'</select></div>'+
      f('vat',t('set.defaultVat'),d.vat,'number')+
      f('validity',t('edit.validity'),d.validity,'number')+
      f('deposit',t('edit.deposit'),d.deposit,'number')+
      '<div class="field"><label>'+esc(t('set.defaultTemplate'))+'</label><select id="s_template">'+Doc.TPL.map(x=>'<option value="'+x.id+'"'+(d.template===x.id?' selected':'')+'>'+esc(t('doc.tpl.'+x.id))+'</option>').join('')+'</select></div>'+
      '<div class="field"><label>'+esc(t('edit.brandColor'))+'</label><input id="s_color" type="color" value="'+(st.brand.color||'#1d4ed8')+'" style="padding:3px;height:38px"></div>'+
      '<div style="grid-column:1/-1">'+f('payment',t('edit.paymentTerms'),d.payment)+'</div>'+
      '<div style="grid-column:1/-1">'+f('delivery',t('edit.deliveryTerms'),d.delivery)+'</div>'+
    '</div></div>'+
    '<div class="panel" style="margin-bottom:14px"><div class="panel-head"><h3>'+esc(t('set.numbering'))+'</h3></div><div class="panel-body grid g2">'+
      f('numQuote',t('quotes.devis'),st.numbering.quote)+f('numInvoice',t('quotes.invoices'),st.numbering.invoice)+
      '<div style="grid-column:1/-1" class="hint muted small">'+esc(t('set.numberHint'))+'</div>'+
    '</div></div>'+
    '</div>'+
  '</div>'+
  '<div class="grid g2" style="margin-top:14px">'+
    '<div class="panel"><div class="panel-head"><h3>'+esc(t('set.data'))+'</h3></div><div class="panel-body">'+
      '<p class="muted small">'+esc(t('set.storageText'))+'</p>'+
      '<div class="row" style="margin-bottom:8px"><button class="btn btn-primary" data-act="export">'+esc(t('set.exportAll'))+'</button></div>'+
      '<div class="hint" style="margin-bottom:12px">'+esc(t('set.exportAllHint'))+'</div>'+
      '<div class="row"><button class="btn" data-act="import">'+esc(t('set.importJson'))+'</button><button class="btn btn-danger" data-act="reset">'+esc(t('set.resetAll'))+'</button><a class="btn" href="#/privacy">'+esc(t('privacy.open'))+'</a></div>'+
      (Store.hasPreRestore()?'<div class="row" style="margin-top:10px"><button class="btn" data-act="restore-previous">'+esc(t('set.restorePrevious'))+'</button></div>':'')+
      '<input id="import-file" type="file" accept="application/json" style="display:none">'+
    '</div></div>'+
    '<div class="panel"><div class="panel-head"><h3>'+esc(t('set.ai'))+'</h3></div><div class="panel-body">'+
      '<div class="field"><label>'+esc(t('set.geminiKey'))+'</label><input id="s_gemini" type="password" value="'+esc(st.gemini.key||'')+'" placeholder="AIza…"><div class="hint">'+esc(t('set.geminiHint'))+'</div></div>'+
      '<div class="row" style="margin-top:10px"><span class="pill '+(st.gemini.key?'accepted':'draft')+'">'+esc(st.gemini.key?t('ai.modeGemini'):t('ai.modeLocal'))+'</span></div>'+
    '</div></div>'+
  '</div>'+
  '<div class="panel" style="margin-top:14px"><div class="panel-head"><h3>'+esc(t('set.supabase'))+'</h3></div><div class="panel-body">'+
    '<p class="muted small">'+esc(t('set.supabaseText'))+'</p><div class="grid g2">'+
    f('sbUrl',t('set.supabaseUrl'),st.supabase.url)+f('sbKey',t('set.supabaseKey'),st.supabase.key)+
    f('sbSync',t('set.syncId'),st.supabase.syncId)+
    '</div><div class="hint" style="margin-top:6px">'+esc(t('set.syncIdHint'))+'</div>'+
    '<div class="row" style="margin-top:10px"><button class="btn" data-act="sb-connect">'+esc(t('set.supabaseConnect'))+'</button>'+
    '<button class="btn" data-act="sb-newsync">'+esc(t('set.newSyncId'))+'</button>'+
    '<button class="btn btn-primary" data-act="sb-sync">'+esc(t('set.syncNow'))+'</button>'+
    '<span class="pill '+(Store.isRemote()?'accepted':'draft')+'">'+esc(Store.isRemote()?t('set.supabaseConnected'):t('set.storage'))+'</span></div>'+
  '</div></div>';
  setTimeout(()=>{
    const logo=$('#s_logo');
    if(logo) logo.addEventListener('change',e=>{
      const f=e.target.files[0]; if(!f) return;
      const r=new FileReader();
      r.onload=()=>{ const img=new Image(); img.onload=()=>{
        const cv=document.createElement('canvas'); const max=360;
        const sc=Math.min(1,max/Math.max(img.width,img.height));
        cv.width=Math.round(img.width*sc); cv.height=Math.round(img.height*sc);
        cv.getContext('2d').drawImage(img,0,0,cv.width,cv.height);
        const data=cv.toDataURL('image/png');
        S().settings.company.logo=data; Store.save();
        $('#logo-preview').innerHTML='<img src="'+data+'" style="max-height:38px">';
        toast(t('action.saved'),'ok');
      }; img.src=r.result; };
      r.readAsDataURL(f);
    });
    const imp=$('#import-file');
    if(imp) imp.addEventListener('change',e=>{
      const f=e.target.files[0]; if(!f) return;
      const r=new FileReader();
      r.onload=async()=>{
        let incoming=null;
        try{ const p=JSON.parse(r.result); const st=p.state||p; if(!st||!Array.isArray(st.quotes)) throw new Error('invalid'); incoming=st; }
        catch(err){ toast(t('toast.importError'),'err'); imp.value=''; return; }
        const cur=S();
        const n=o=>(o||[]).length;
        const ask=t('set.restoreAsk',{q:n(incoming.quotes),c:n(incoming.customers),p:n(incoming.products),cq:n(cur.quotes),cc:n(cur.customers),cp:n(cur.products)});
        const ok=await confirmBox(ask, t('set.restoreDo'));
        if(!ok){ imp.value=''; return; }
        try{
          Store.snapshotBeforeRestore();
          Store.importJSON(r.result);
          toast(t('toast.imported'),'ok'); UI.render();
        }catch(err){ toast(t('toast.importError'),'err'); }
        imp.value='';
      };
      r.readAsText(f);
    });
  },0);
  return wrap;
}
function saveSettings(){
  const g=id=>{ const e=document.querySelector('#s_'+id); return e?e.value.trim():undefined; };
  const st=S().settings;
  /* a template with no counter token would give every document the same number */
  const nq0=g('numQuote'), ni0=g('numInvoice');
  if(nq0!==undefined&&nq0!==''&&!Store.NUMBER_TOKEN.test(nq0)){ toast(t('set.numberNeedCounter'),'err'); const e=document.querySelector('#s_numQuote'); if(e) e.focus(); return; }
  if(ni0!==undefined&&ni0!==''&&!Store.NUMBER_TOKEN.test(ni0)){ toast(t('set.numberNeedCounter'),'err'); const e=document.querySelector('#s_numInvoice'); if(e) e.focus(); return; }
  /* a wrong phone or ICE is refused, not saved with a warning */
  const ph0=g('phone'), ic0=g('ice');
  if(ph0&&!Store.phoneOk(ph0)){ toast(t('val.phone'),'err'); const e=document.querySelector('#s_phone'); if(e){ e.focus(); } return; }
  if(ic0&&!Store.iceOk(ic0)){ toast(t('val.ice'),'err'); const e=document.querySelector('#s_ice'); if(e){ e.focus(); } return; }
  ['name','phone','address','email','website','ice','if','rc','patente','vatNumber','siren','bank'].forEach(k=>{ const v=g(k); if(v!==undefined) st.company[k]=v; });
  const gst=g('status'), gac=g('activity');
  if(gst!==undefined&&gst) st.company.status=gst;
  if(gac!==undefined&&gac) st.company.activity=gac;
  st.defaults.lang=g('lang')||st.defaults.lang;
  st.defaults.docLang=g('docLang')||st.defaults.docLang;
  st.defaults.currency=g('currency')||st.defaults.currency;
  const gv=g('vat'); if(gv!==undefined&&gv!==''){ const n=Number(gv); st.defaults.vat=isFinite(n)&&n>=0?n:st.defaults.vat; }
  const gval=g('validity'); if(gval!==undefined&&gval!==''){ const n=Number(gval); if(isFinite(n)&&n>0) st.defaults.validity=n; }
  const gdep=g('deposit'); if(gdep!==undefined&&gdep!==''){ const n=Number(gdep); if(isFinite(n)&&n>=0) st.defaults.deposit=n; }
  st.defaults.template=g('template')||st.defaults.template;
  st.defaults.payment=g('payment')||'';
  st.defaults.delivery=g('delivery')||'';
  st.brand.color=g('color')||'';
  st.numbering.quote=g('numQuote')||st.numbering.quote;
  st.numbering.invoice=g('numInvoice')||st.numbering.invoice;
  st.gemini.key=g('gemini')||'';
  st.supabase.url=g('sbUrl')||'';
  st.supabase.key=g('sbKey')||'';
  st.supabase.syncId=g('sbSync')||'';
  Store.saveNow();
  if(Store.renderSyncBar) Store.renderSyncBar();
  toast(t('set.saved'),'ok');
  UI.render();
}
async function sbConnect(){
  const st=S().settings;
  const u=document.querySelector('#s_sbUrl'), k=document.querySelector('#s_sbKey'), y=document.querySelector('#s_sbSync');
  st.supabase.url=(u.value||'').trim().replace(/\/$/,''); st.supabase.key=(k.value||'').trim();
  st.supabase.syncId=((y&&y.value)||'').trim();
  if(st.supabase.url&&st.supabase.key&&!st.supabase.syncId){ st.supabase.syncId=Store.newSyncId(); }
  Store.saveNow();
  if(!st.supabase.url||!st.supabase.key){ toast(t('set.connectMissing'),'err'); return; }
  const res=await Store.syncWithCloud();
  const ok=res.action!=='error'&&res.reason!=='not connected';
  toast(ok?(res.action==='pulled'?t('set.syncPulled'):t('set.supabaseConnected')):t('set.connectFailed'),ok?'ok':'err');
  UI.render();
}
async function sbNewSyncId(){
  const st=S().settings;
  if(!confirm(t('set.newSyncIdAsk'))) return;
  st.supabase.syncId=Store.newSyncId(); Store.saveNow(); UI.render();
  toast(t('set.newSyncIdDone'),'ok');
}
async function sbSyncNow(){
  const st=S().settings;
  if(!Store.remoteReady()){ toast(t('set.storage'),''); return; }
  const res=await Store.syncWithCloud();
  const ok=res.action!=='error';
  toast(ok?(res.action==='pulled'?t('set.syncPulled'):t('set.syncDone')):t('set.storage'),ok?'ok':'err');
  UI.render();
}

window.Views=window.Views||{};

/* ---------- privacy ---------- */
function viewPrivacy(){
  const wrap=document.createElement('div');
  const lines=['privacy.p1','privacy.p2','privacy.p3','privacy.p4','privacy.p5','privacy.p6'];
  wrap.innerHTML='<div class="panel" style="max-width:760px"><div class="panel-head"><h3>'+esc(t('privacy.title'))+'</h3></div>'+
    '<div class="panel-body"><ul class="privacy-list">'+lines.map(k=>'<li>'+esc(t(k))+'</li>').join('')+'</ul>'+
    '<div class="row" style="margin-top:16px"><a class="btn btn-primary" href="#/settings">'+esc(t('set.exportAll'))+'</a>'+
    '<a class="btn" href="#/dashboard">'+esc(t('nav.dashboard'))+'</a></div></div></div>';
  return wrap;
}

Views.customers=viewCustomers; Views.products=viewProducts; Views.templates=viewTemplates; Views.settings=viewSettings; Views.privacy=viewPrivacy;
window.UI2={customerModal,productModal,templatePreview,saveSettings,sbConnect,sbNewSyncId,sbSyncNow,sampleQuote,field};
})();
/* editor — quote editor */
(function(){
const {toast,modal,esc,m,$,lang,S}=UI;
const t=I18N.t;
let W=null;      // working copy
let dirty=false;
let miniTimer=null;
let draftTimer=null;
let restored=false;
const DRAFT_KEY='prodevis.drafts.v1';
/* a draft is the working copy kept in localStorage so a reload or a closed tab
   never costs the artisan the quote he was typing */
function draftsAll(){ try{ const o=JSON.parse(localStorage.getItem(DRAFT_KEY)||'{}'); return o&&typeof o==='object'?o:{}; }catch(e){ return {}; } }
function draftsWrite(all){ try{ localStorage.setItem(DRAFT_KEY,JSON.stringify(all)); }catch(e){} }
function draftKeyFor(q){ return (q&&q.id&&Store.getQuote(q.id))?q.id:'new'; }
function saveDraft(){
  if(!W) return;
  try{
    const all=draftsAll();
    all[draftKeyFor(W)]={at:new Date().toISOString(),data:clone(W)};
    const keys=Object.keys(all).sort((a,b)=>String((all[b]||{}).at||'').localeCompare(String((all[a]||{}).at||'')));
    keys.slice(4).forEach(k=>{ delete all[k]; });
    draftsWrite(all);
  }catch(e){}
}
function scheduleDraft(){ clearTimeout(draftTimer); draftTimer=setTimeout(saveDraft,700); }
function clearDraft(id){
  try{
    const all=draftsAll();
    Object.keys(all).forEach(k=>{
      const d=all[k]||{};
      if(!id||k==='new'||k===id||(d.data&&d.data.id===id)) delete all[k];
    });
    draftsWrite(all);
  }catch(e){}
}
function draftFor(id){ const d=draftsAll()[id||'new']; return (d&&d.data)?d:null; }
function draftHasContent(q){
  if(!q) return false;
  if(String((q.customer||{}).name||'').trim()) return true;
  if(String(q.projectTitle||'').trim()) return true;
  if(String(q.notes||'').trim()) return true;
  return (q.sections||[]).some(s=>(s.items||[]).some(i=>String(i.description||'').trim()||Number(i.price)>0));
}

function clone(o){ return JSON.parse(JSON.stringify(o)); }
function getPath(o,p){ return p.split('.').reduce((a,k)=>a==null?a:a[k],o); }
function setPath(o,p,v){ const ks=p.split('.'); let a=o; for(let i=0;i<ks.length-1;i++){ const k=ks[i]; if(a[k]==null) a[k]=/^\d+$/.test(ks[i+1])?[]:{}; a=a[k]; } a[ks[ks.length-1]]=v; }

function load(param){
  if(W){
    if(param==='new' && !Store.getQuote(W.id)) return;
    if(param && param===W.id) return;
  }
  restored=false;
  if(param&&param!=='new'){
    const q=Store.getQuote(param);
    if(q){
      W=clone(q);
      const d=draftFor(W.id);
      if(d&&d.at&&(!q.updatedAt||d.at>q.updatedAt)){ W=d.data; restored=true; dirty=true; }
      return;
    }
  }
  W=Store.newQuote();
  if(!W.number) W.number=Store.nextNumber('quote');
  const d=draftFor('new');
  if(d&&d.data&&draftHasContent(d.data)){ W=d.data; restored=true; dirty=true; }
}
function q(){ return W; }
function markDirty(){ dirty=true; const el=document.querySelector('#ed-dirty'); if(el) el.style.display='inline'; scheduleDraft(); }
function isDirty(){ return dirty; }
function totals(){ return Store.computeTotals(W); }

/* ---------- field builders ---------- */
function fld(path,label,opts){
  opts=opts||{};
  const v=getPath(W,path);
  const type=opts.type||'text';
  const cls=opts.full?' style="grid-column:1/-1"':'';
  const id='f_'+path.replace(/\./g,'_');
  if(type==='textarea') return '<div class="field"'+cls+'><label for="'+id+'">'+esc(label)+'</label><textarea id="'+id+'" data-bind="'+path+'" rows="'+(opts.rows||3)+'" placeholder="'+esc(opts.ph||'')+'">'+esc(v||'')+'</textarea></div>';
  if(type==='date') return '<div class="field"'+cls+'><label for="'+id+'">'+esc(label)+'</label><input id="'+id+'" data-bind="'+path+'" type="date" lang="'+esc(Store.locale(I18N.getLang()))+'" value="'+esc(v==null?'':v)+'"></div>';
  if(type==='select') return '<div class="field"'+cls+'><label for="'+id+'">'+esc(label)+'</label><select id="'+id+'" data-bind="'+path+'">'+opts.options.map(o=>'<option value="'+esc(o[0])+'"'+(String(v)===String(o[0])?' selected':'')+'>'+esc(o[1])+'</option>').join('')+'</select></div>';
  const ltr=opts.ltr?' dir="ltr" style="text-align:end"':'';
  return '<div class="field"'+cls+'><label for="'+id+'">'+esc(label)+'</label><input id="'+id+'" data-bind="'+path+'" type="'+type+'"'+ltr+(opts.step?' step="'+opts.step+'"':'')+' value="'+esc(v==null?'':v)+'" placeholder="'+esc(opts.ph||'')+'"></div>';
}
const UNIT_OPTS=[['u',t('unit.piece')],['m2',t('unit.m2')],['ml',t('unit.ml')],['hour',t('unit.hour')],['day',t('unit.day')],['kg',t('unit.kg')],['lot',t('unit.lot')],['forfait',t('unit.forfait')],['month',t('unit.month')]];
const CURR_OPTS=Store.CUR.map(c=>[c[0],c[0]]);
const LANG_OPTS=[['fr','Français'],['ar','العربية'],['en','English']];

/* ---------- lines ---------- */
function lineRow(secIdx,itIdx,it){
  const tot=Store.round2((Number(it.qty)||0)*(Number(it.price)||0)*(1-(Number(it.discount)||0)/100));
  const lb=k=>'<span class="lbl only-mobile">'+esc(k)+'</span>';
  return '<div class="line-row" data-sec="'+secIdx+'" data-item="'+itIdx+'">'+
    '<div class="c-desc"><input data-bind="sections.'+secIdx+'.items.'+itIdx+'.description" aria-label="'+esc(t('common.description'))+' '+esc(t('edit.lineN',{n:itIdx+1}))+'" value="'+esc(it.description||'')+'" placeholder="'+esc(t('common.description'))+'">'+(it.needsPrice?'<span class="pill rejected need-price" style="margin-inline-start:6px;white-space:nowrap">'+esc(t('edit.needsPrice'))+'</span>':'')+'</div>'+
    '<div class="c-qty">'+lb(t('common.qty'))+'<input data-bind="sections.'+secIdx+'.items.'+itIdx+'.qty" data-type="num" type="number" step="0.01" value="'+(Number(it.qty)||0)+'" aria-label="'+esc(t('common.qty'))+' '+esc(t('edit.lineN',{n:itIdx+1}))+'"></div>'+
    '<div class="c-unit">'+lb(t('common.unit'))+'<select data-bind="sections.'+secIdx+'.items.'+itIdx+'.unit" aria-label="'+esc(t('common.unit'))+' '+esc(t('edit.lineN',{n:itIdx+1}))+'">'+UNIT_OPTS.map(u=>'<option value="'+u[0]+'"'+(it.unit===u[0]?' selected':'')+'>'+esc(u[1])+'</option>').join('')+'</select></div>'+
    '<div class="c-price">'+lb(t('common.price'))+'<input data-bind="sections.'+secIdx+'.items.'+itIdx+'.price" data-type="num" type="number" step="0.01" value="'+(it.needsPrice?'':(Number(it.price)||0))+'" aria-label="'+esc(t('common.price'))+' '+esc(t('edit.lineN',{n:itIdx+1}))+'"></div>'+
    '<div class="c-disc">'+lb(t('common.discount'))+'<input data-bind="sections.'+secIdx+'.items.'+itIdx+'.discount" data-type="num" type="number" step="0.1" value="'+(Number(it.discount)||0)+'" aria-label="'+esc(t('common.discount'))+' '+esc(t('edit.lineN',{n:itIdx+1}))+'"></div>'+
    '<div class="c-vat">'+lb(t('common.vat'))+(Store.vatApplies()?'<input data-bind="sections.'+secIdx+'.items.'+itIdx+'.vat" data-type="num" type="number" step="0.1" value="'+(Number(it.vat)||0)+'" aria-label="'+esc(t('common.vat'))+' '+esc(t('edit.lineN',{n:itIdx+1}))+'">':'<span class="muted" title="'+esc(t('vat.notApplicable'))+'">—</span>')+'</div>'+
    '<div class="c-tot"><span class="muted small only-mobile">'+esc(t('common.lineTotal'))+'</span><span class="tot">'+esc(m(tot,W.currency))+'</span></div>'+
    '<div class="c-acts" style="display:flex;gap:2px;justify-content:flex-end">'+
      '<button class="del" data-act="ai-improve" data-sec="'+secIdx+'" data-item="'+itIdx+'" title="'+esc(t('ai.improve'))+'" aria-label="'+esc(t('ai.improve'))+' '+esc(t('edit.lineN',{n:itIdx+1}))+'">✦</button>'+
      '<button class="del" data-act="line-up" data-sec="'+secIdx+'" data-item="'+itIdx+'" title="'+esc(t('edit.moveUp'))+'" aria-label="'+esc(t('edit.moveUp'))+' '+esc(t('edit.lineN',{n:itIdx+1}))+'">▲</button>'+
      '<button class="del" data-act="line-down" data-sec="'+secIdx+'" data-item="'+itIdx+'" title="'+esc(t('edit.moveDown'))+'" aria-label="'+esc(t('edit.moveDown'))+' '+esc(t('edit.lineN',{n:itIdx+1}))+'">▼</button>'+
      '<button class="del" data-act="line-del" data-sec="'+secIdx+'" data-item="'+itIdx+'" title="'+esc(t('edit.deleteLine'))+'" aria-label="'+esc(t('edit.deleteLine'))+' '+esc(t('edit.lineN',{n:itIdx+1}))+'" style="font-size:14px">✕</button>'+
    '</div></div>';
}
function linesHTML(){
  return (W.sections||[]).map((sec,si)=>{
    const secTot=Store.round2((sec.items||[]).reduce((s,it)=>s+(Number(it.qty)||0)*(Number(it.price)||0)*(1-(Number(it.discount)||0)/100),0));
    return '<div class="line-block"><div class="line-block-head">'+
      '<input data-bind="sections.'+si+'.name" aria-label="'+esc(t('edit.sectionName'))+'" value="'+esc(sec.name||'')+'" placeholder="'+esc(t('edit.sectionName'))+'" style="flex:1">'+
      '<span class="muted small nowrap">'+esc(m(secTot,W.currency))+'</span>'+
      '<button class="btn btn-sm" data-act="sec-del" data-sec="'+si+'" title="'+esc(t('action.delete'))+'">✕</button></div>'+
      '<div class="line-block-body">'+
      '<div class="line-row head"><div>'+esc(t('common.description'))+'</div><div>'+esc(t('common.qty'))+'</div><div>'+esc(t('common.unit'))+'</div><div>'+esc(t('common.price'))+'</div><div>'+esc(t('common.discount'))+'</div><div>'+esc(t('common.vat'))+'</div><div class="right">'+esc(t('common.lineTotal'))+'</div><div></div></div>'+
      (sec.items||[]).map((it,ii)=>lineRow(si,ii,it)).join('')+
      '</div><div class="line-foot"><button class="btn btn-sm" data-act="line-add" data-sec="'+si+'">'+esc(t('action.addLine'))+'</button>'+
      '<div class="spacer"></div><span>'+esc(t('common.total'))+' HT: <strong>'+esc(m(secTot,W.currency))+'</strong></span></div></div>';
  }).join('');
}

/* ---------- panels ---------- */
function statusBy(q){
  const e=((q&&q.history)||[]).find(x=>x&&x.status==='sent');
  if(!e||!e.at) return '';
  const d=Store.fmtDate(String(e.at).slice(0,10),I18N.getLang());
  return e.by==='share' ? t('status.byShare',{d}) : t('status.byManual',{d});
}
function editorHTML(){
  const savedQ=Store.getQuote(W.id);
  const tot=totals();
  const cur=W.currency;
  const charges=(W.charges||[]).map((c,i)=>'<div class="line-row" style="grid-template-columns:2fr .8fr .5fr 32px;padding:6px 10px" data-charge="'+i+'">'+
    '<input data-bind="charges.'+i+'.label" aria-label="'+esc(t('edit.chargeLabel'))+'" value="'+esc(c.label||'')+'" placeholder="'+esc(t('edit.chargeLabel'))+'">'+
    '<input data-bind="charges.'+i+'.amount" data-type="num" type="number" step="0.01" value="'+(Number(c.amount)||0)+'">'+
    (Store.vatApplies()?'<input data-bind="charges.'+i+'.vat" data-type="num" type="number" step="0.1" value="'+(c.vat!=null?c.vat:S().settings.defaults.vat)+'">':'<span class="muted">—</span>')+
    '<button class="del" data-act="charge-del" data-idx="'+i+'">✕</button></div>').join('');
  const tplList=Doc.TPL.map(x=>'<button class="tpl-card'+(W.template===x.id?' active':'')+'" data-act="tpl-set" data-tpl="'+x.id+'" style="padding:0"><div class="tpl-meta" style="padding:7px 9px;font-size:11.5px"><span>'+esc(t('doc.tpl.'+x.id))+'</span><span class="tpl-dot" style="background:'+x.dot+'"></span></div></button>').join('');
  return decoratePanels(''+
  '<div class="row" style="margin-bottom:14px;gap:8px">'+
    '<button class="btn btn-sm" data-act="back">← '+esc(t('action.back'))+'</button>'+
    '<div style="min-width:0"><div id="ed-head-num" style="font-weight:700;font-size:16px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">'+esc(savedQ?(W.number||t('edit.untitled')):t('status.draft'))+'</div>'+'<div class="muted small" id="ed-head-hint" style="font-size:11px">'+esc(savedQ?'':'— '+t('edit.numberOnSave'))+'</div>'+
    '<div class="muted small" id="ed-dirty" style="display:'+(dirty?'inline':'none')+'">'+esc(t('edit.unsaved'))+'</div></div>'+
    '<div class="spacer"></div>'+
    UI.statusSelect(W)+
    '<span class="muted small" id="ed-status-by" style="font-size:11px;max-width:170px">'+esc(statusBy(W))+'</span>'+
    (savedQ&&W.type!=='deposit'?'<button class="btn btn-sm" data-act="deposit">'+esc(t('action.deposit'))+'</button>':'')+
    '<button class="btn btn-primary" data-act="save">'+esc(t('action.save'))+'</button>'+
  '</div>'+
  (!String((W.company||{}).name||'').trim()?'<div class="card" style="margin-bottom:12px;padding:10px 12px;border-inline-start:3px solid var(--warn)"><div class="row" style="gap:10px;align-items:center"><div style="flex:1;min-width:0">'+esc(t('firstrun.bar'))+'</div><button class="btn btn-sm" data-act="first-run-identity">'+esc(t('firstrun.fill'))+'</button></div></div>':'')+
  (!Store.vatApplies()?'<div class="card" id="vat-off-bar" style="margin-bottom:12px;padding:10px 12px;border-inline-start:3px solid var(--accent)"><div class="muted small">'+esc(t('vat.offBar'))+'</div></div>':'')+
  (restored?'<div class="card" style="margin-bottom:12px;padding:10px 12px;border-inline-start:3px solid var(--accent)"><div class="row" style="gap:10px;align-items:center"><div style="flex:1;min-width:0">'+esc(t('edit.draftRestored'))+'</div><button class="btn btn-sm" data-act="draft-discard">'+esc(t('action.discard'))+'</button></div></div>':'')+
  '<div class="editor">'+
  '<div class="editor-main">'+
    '<div class="panel"><div class="panel-head"><span class="step">1</span><h3>'+esc(t('edit.company'))+'</h3><div class="spacer"></div><span class="muted small">'+esc(t('set.company'))+'</span></div>'+
      '<div class="panel-body grid g3">'+
        fld('company.name',t('edit.companyName'),{})+
        fld('company.phone',t('edit.phone'),{ltr:true})+
        fld('company.email',t('edit.email'),{ltr:true})+
        fld('company.address',t('edit.address'),{full:true})+
        fld('company.ice','ICE',{ltr:true})+fld('company.if','IF',{ltr:true})+fld('company.rc','RC',{ltr:true})+
        fld('company.patente',t('edit.patente'),{ltr:true})+fld('company.vatNumber',t('edit.vatNumber'),{ltr:true})+fld('company.website',t('edit.website'),{ltr:true})+
      '</div></div>'+
    '<div class="panel"><div class="panel-head"><span class="step">2</span><h3>'+esc(t('edit.client'))+'</h3><div class="spacer"></div><button class="btn btn-sm" data-act="pick-customer">'+esc(t('edit.pickCustomer'))+'</button></div>'+
      '<div class="panel-body grid g3">'+
        fld('customer.name',t('common.customer'),{})+
        fld('customer.company',t('edit.companyName'),{})+
        fld('customer.phone',t('edit.phone'),{ltr:true})+
        fld('customer.address',t('edit.address'),{full:true})+
        fld('customer.email',t('edit.email'),{ltr:true})+
        fld('customer.taxId',t('edit.taxId'),{ltr:true})+
        fld('customer.ice','ICE',{ltr:true})+
      '</div></div>'+
    '<div class="panel"><div class="panel-head"><span class="step">3</span><h3>'+esc(t(W.type==='deposit'?'edit.details.deposit':(W.type==='invoice'?'edit.details.invoice':'edit.details')))+'</h3></div>'+
      '<div class="panel-body grid g3">'+
        fld('number',t('common.number'),{ltr:true})+
        fld('issueDate',t('edit.issueDate'),{type:'date'})+
        fld('validUntil',t('edit.expiryDate'),{type:'date'})+
        fld('customerRef',t('edit.customerRef'),{ltr:true})+
        fld('currency',t('common.currency'),{type:'select',options:CURR_OPTS})+
        fld('lang',t('edit.documentLang'),{type:'select',options:LANG_OPTS})+
        fld('projectTitle',t('edit.projectTitle'),{full:true})+
        fld('projectDescription',t('edit.projectDesc'),{type:'textarea',full:true,rows:2})+
      '</div></div>'+
    '<div class="panel"><div class="panel-head"><span class="step">4</span><h3>'+esc(t(W.type==='deposit'?'edit.items.deposit':(W.type==='invoice'?'edit.items.invoice':'edit.items')))+'</h3><div class="spacer"></div><button class="btn btn-sm" data-act="pick-product">'+esc(t('edit.pickProduct'))+'</button></div>'+
      '<div class="panel-body" id="lines-body">'+linesHTML()+
        '<div class="row" style="margin-top:8px"><button class="btn btn-sm" data-act="sec-add">'+esc(t('action.addSection'))+'</button></div>'+
      '</div></div>'+
    '<div class="panel"><div class="panel-head"><span class="step">5</span><h3>'+esc(t('edit.extraCharges'))+' · '+esc(t('edit.globalDiscount'))+' · '+esc(t('edit.deposit'))+'</h3></div>'+
      '<div class="panel-body">'+
        '<div id="charges-body">'+charges+'</div>'+
        '<div class="row" style="margin:8px 0 14px"><button class="btn btn-sm" data-act="charge-add">'+esc(t('action.addCharge'))+'</button></div>'+
        '<div class="grid g3">'+
          '<div class="field"><label>'+esc(t('edit.globalDiscount'))+'</label><div class="row" style="gap:6px"><select data-bind="globalDiscount.type" aria-label="'+esc(t('edit.globalDiscount'))+'" style="max-width:90px"><option value="percent"'+(W.globalDiscount.type==='percent'?' selected':'')+'>%</option><option value="amount"'+(W.globalDiscount.type==='amount'?' selected':'')+'>'+esc(cur)+'</option></select>'+
            '<input data-bind="globalDiscount.value" aria-label="'+esc(t('edit.globalDiscount'))+'" data-type="num" type="number" step="0.01" value="'+(Number(W.globalDiscount.value)||0)+'"></div></div>'+
          fld('depositPct',t('edit.deposit'),{type:'number',step:'1'})+
          fld('paidAmount',t('edit.paidReceived'),{type:'number',step:'0.01'})+
        '</div>'+
      '</div></div>'+
    '<div class="panel"><div class="panel-head"><span class="step">6</span><h3>'+esc(t('edit.notes'))+'</h3></div>'+
      '<div class="panel-body grid g2">'+
        fld('paymentTerms',t('edit.paymentTerms'),{type:'textarea',full:true,rows:2})+
        fld('deliveryTerms',t('edit.deliveryTerms'),{full:true,rows:2})+
        fld('notes',t('doc.notes'),{type:'textarea',full:true,rows:3,ph:t('edit.notesPh')})+
        fld('exclusions',t('doc.exclusions'),{type:'textarea',full:true,rows:2})+
      '</div></div>'+
  '</div>'+
  '<div class="editor-side">'+
    '<div class="panel"><div class="panel-head"><h3>'+esc(t('edit.totals'))+'</h3></div>'+
      '<div class="totals-panel" id="totals-body">'+totalsHTML(tot)+'</div>'+
      '<div class="panel-body tot-actions" style="padding-top:0">'+
        '<span class="tot-sum">'+esc(t('edit.totalTTC'))+'<strong id="tot-compact">'+esc(m(tot.ttc,cur))+'</strong></span>'+
        '<button class="btn btn-primary btn-block" data-act="preview">'+esc(t('action.preview'))+'</button>'+
        '<button class="btn tot-toggle" data-act="tot-toggle" aria-label="'+esc(t('edit.collapse'))+'" aria-expanded="false">▾</button>'+
        '<div class="tot-extra">'+
        '<div class="row" style="margin-top:8px;gap:6px"><button class="btn btn-sm" data-act="pdf" style="flex:1">PDF</button><button class="btn btn-sm" data-act="print" style="flex:1">'+esc(t('action.print'))+'</button></div>'+
        '<div class="row" style="margin-top:6px;gap:6px"><button class="btn btn-sm" data-act="whatsapp" style="flex:1">WhatsApp</button><button class="btn btn-sm" data-act="email" style="flex:1">E-mail</button></div>'+
        '<div class="row" style="margin-top:6px;gap:6px"><button class="btn btn-sm btn-accent" data-act="followup" style="flex:1">'+esc(t('action.followUp'))+'</button><button class="btn btn-sm" data-act="share" style="flex:1">'+esc(t('action.share'))+'</button></div>'+
        '<div class="row" style="margin-top:6px;gap:6px"><button class="btn btn-sm" data-act="duplicate" style="flex:1">'+esc(t('action.duplicate'))+'</button><button class="btn btn-sm" data-act="to-invoice" style="flex:1">'+esc(t('action.invoice'))+'</button><button class="btn btn-sm btn-danger" data-act="delete">✕</button></div>'+
        '</div>'+
      '</div></div>'+
    '<div class="panel"><div class="panel-head"><h3>'+esc(t('edit.template'))+'</h3><div class="spacer"></div><a href="#/templates" class="small">'+esc(t('action.see'))+'</a></div>'+
      '<div class="panel-body" style="display:grid;grid-template-columns:1fr 1fr;gap:6px">'+tplList+'</div></div>'+
    '<div class="panel"><div class="panel-head"><h3>'+esc(t('ai.title'))+'</h3><div class="spacer"></div><span class="pill '+(AI.hasGemini()?'accepted':'draft')+'">'+esc(AI.hasGemini()?t('ai.modeGemini'):t('ai.modeLocal'))+'</span></div>'+
      '<div class="panel-body">'+
        '<div class="muted small" style="margin-bottom:8px">'+esc(t('ai.catalogHint'))+' <a href="#/products">'+esc(t('nav.products'))+'</a></div>'+
        '<div class="field"><label for="ai-text">'+esc(t('ai.fromText'))+'</label><textarea id="ai-text" rows="3" aria-label="'+esc(t('ai.fromText'))+'" placeholder="'+esc(t('ai.fromTextPh'))+'"></textarea></div>'+
        '<div class="row" style="margin-top:8px"><button class="btn btn-sm btn-accent" data-act="ai-parse">'+esc(t('ai.analyze'))+'</button>'+
        '<button class="btn btn-sm" data-act="ai-missing">'+esc(t('ai.missing'))+'</button>'+
        '<button class="btn btn-sm" data-act="ai-structure">'+esc(t('ai.structure'))+'</button></div>'+
        '<div class="row" style="margin-top:6px"><button class="btn btn-sm" data-act="ai-translate">'+esc(t('ai.translate'))+' → '+esc(W.lang.toUpperCase())+'</button></div>'+
        '<div id="ai-out" style="margin-top:10px"></div>'+
      '</div></div>'+
    '<div class="panel"><div class="panel-head"><h3>'+esc(t('tpl.preview'))+'</h3></div><div class="panel-body" style="padding:8px"><div id="mini-preview" class="doc-wrap" style="padding:6px;max-height:330px;overflow:hidden"></div></div></div>'+
  '</div></div>');
}
/* panel ids, a collapse toggle on each, and the phone order: items, assistant, totals */
const PANEL_IDS=['company','client','details','items','extras','notes','totals','template','ai','preview'];
function panelsState(){ try{ return JSON.parse(localStorage.getItem('prodevis.panels')||'{}')||{}; }catch(e){ return {}; } }
function panelsSave(st){ try{ localStorage.setItem('prodevis.panels',JSON.stringify(st)); }catch(e){} }
function decoratePanels(html){
  let i=0;
  html=html.replace(/<div class="panel">/g,()=>'<div class="panel" data-panel="'+(PANEL_IDS[i++]||'x')+'">');
  html=html.replace(/<div class="panel-head">/g,'<div class="panel-head"><button class="panel-toggle" data-act="panel-toggle" aria-label="'+esc(t('edit.collapse'))+'" aria-expanded="true">▾</button>');
  const st=panelsState();
  if(!('company' in st)&&!Store.getQuote(W.id)) st.company=true;
  html=html.replace(/<div class="panel" data-panel="([a-z]+)">/g,(m,id)=>'<div class="panel'+(st[id]?' collapsed':'')+(id==='totals'&&st.totalsOpen?' tot-open':'')+'" data-panel="'+id+'">');
  return html;
}
function totalsHTML(tot){
  const cur=W.currency;
  const rows=[];
  rows.push('<div class="tr"><span>'+esc(t('edit.subtotalHT'))+'</span><strong class="num">'+esc(m(tot.subtotal,cur))+'</strong></div>');
  if(tot.discount>0) rows.push('<div class="tr"><span>'+esc(t('edit.globalDiscount'))+'</span><strong class="num">− '+esc(m(tot.discount,cur))+'</strong></div>');
  if(tot.chargesTotal>0) rows.push('<div class="tr"><span>'+esc(t('edit.extraCharges'))+'</span><strong class="num">'+esc(m(tot.chargesTotal,cur))+'</strong></div>');
  tot.vatGroups.forEach(g=>rows.push('<div class="tr muted"><span>'+esc(t('doc.vatLine',{r:g.rate}))+' ('+esc(m(g.base,cur))+')</span><span class="num">'+esc(m(g.amount,cur))+'</span></div>'));
  rows.push('<div class="tr big"><span>'+esc(t('edit.totalTTC'))+'</span><span class="num">'+esc(m(tot.ttc,cur))+'</span></div>');
  const paid=Number(tot.paid)||0;
  if(paid>0){
    rows.push('<div class="tr"><span>'+esc(t('edit.paidReceived'))+'</span><strong class="num">'+esc(m(paid,cur))+'</strong></div>');
    rows.push('<div class="tr big"><span>'+esc(t('edit.remaining'))+'</span><span class="num">'+esc(m(tot.remaining,cur))+'</span></div>');
  } else if(tot.deposit>0){
    rows.push('<div class="tr muted"><span>'+esc(t('edit.depositAmount'))+' '+esc(Store.fmtNum(W.depositPct,0))+'%</span><span class="num">'+esc(m(tot.deposit,cur))+'</span></div>');
    rows.push('<div class="tr"><span>'+esc(t('edit.balance'))+'</span><strong class="num">'+esc(m(tot.balance,cur))+'</strong></div>');
  }

  return rows.join('');
}
function refreshTotals(){
  const el=$('#totals-body'); if(el) el.innerHTML=totalsHTML(totals());
  const c=$('#tot-compact'); if(c) c.textContent=m(totals().ttc,W.currency);
  const lines=$('#lines-body');
  if(lines){
    // update per-row totals without rebuilding inputs
    Array.from(lines.querySelectorAll('.line-row[data-sec]')).forEach(row=>{
      const si=+row.dataset.sec, ii=+row.dataset.item;
      const it=((W.sections[si]||{}).items||[])[ii]; if(!it) return;
      const tot=Store.round2((Number(it.qty)||0)*(Number(it.price)||0)*(1-(Number(it.discount)||0)/100));
      const span=row.querySelector('.c-tot .tot'); if(span) span.textContent=m(tot,W.currency);
    });
    Array.from(lines.querySelectorAll('.line-block')).forEach((blk,i)=>{
      const sec=W.sections[i]; if(!sec) return;
      const s=Store.round2((sec.items||[]).reduce((a,it)=>a+(Number(it.qty)||0)*(Number(it.price)||0)*(1-(Number(it.discount)||0)/100),0));
      const sp=blk.querySelector('.line-block-head .muted'); if(sp) sp.textContent=m(s,W.currency);
    });
  }
  scheduleMini();
}
function scheduleMini(){
  clearTimeout(miniTimer);
  miniTimer=setTimeout(()=>{
    const host=$('#mini-preview'); if(!host) return;
    try{ host.innerHTML=''; host.appendChild(Doc.renderPages(W,{scale:0.36})); }catch(e){}
  },500);
}
function rerenderLines(){
  const body=$('#lines-body'); if(body) body.innerHTML=linesHTML()+'<div class="row" style="margin-top:8px"><button class="btn btn-sm" data-act="sec-add">'+esc(t('action.addSection'))+'</button></div>';
  refreshTotals();
}
function rerenderCharges(){
  const body=$('#charges-body'); if(!body) return;
  body.innerHTML=(W.charges||[]).map((c,i)=>'<div class="line-row" style="grid-template-columns:2fr .8fr .5fr 32px;padding:6px 10px">'+
    '<input data-bind="charges.'+i+'.label" value="'+esc(c.label||'')+'" placeholder="'+esc(t('edit.chargeLabel'))+'">'+
    '<input data-bind="charges.'+i+'.amount" data-type="num" type="number" step="0.01" value="'+(Number(c.amount)||0)+'">'+
    '<input data-bind="charges.'+i+'.vat" data-type="num" type="number" step="0.1" value="'+(c.vat!=null?c.vat:S().settings.defaults.vat)+'">'+
    '<button class="del" data-act="charge-del" data-idx="'+i+'">✕</button></div>').join('');
  refreshTotals();
}

/* ---------- render ---------- */
function render(param){
  load(param);
  const wrap=document.createElement('div');
  wrap.innerHTML=editorHTML();
  setTimeout(()=>{
    bindInputs(wrap);
    scheduleMini();
  },0);
  return wrap;
}
function bindInputs(root){
  root.addEventListener('input',e=>{
    const el=e.target.closest('[data-bind]'); if(!el) return;
    const path=el.dataset.bind;
    let v=el.value;
    if(el.dataset.type==='num') v=v===''?0:parseFloat(v);
    setPath(W,path,v);
    if(/\.price$/.test(path)&&v>0){
      const m2=path.match(/^sections\.(\d+)\.items\.(\d+)\.price$/);
      if(m2){ const it=((W.sections[+m2[1]]||{}).items||[])[+m2[2]]; if(it) it.needsPrice=false; }
      const row=el.closest('.line-row'); const b=row&&row.querySelector('.need-price'); if(b) b.remove();
    }
    markDirty();
    refreshTotals();
  });
  root.addEventListener('change',e=>{
    const el=e.target.closest('[data-bind]'); if(!el) return;
    const path=el.dataset.bind;
    const prevLang=path==='lang'?W.lang:null;
    setPath(W,path,el.value);
    markDirty();
    if(path==='lang'&&prevLang&&prevLang!==el.value&&window.EditorActions&&EditorActions.syncTermsToLang) EditorActions.syncTermsToLang(prevLang,el.value);
    if(path==='lang'||path==='currency'||path==='template'){ /* re-render totals + preview */ refreshTotals(); }
  });
}

window.Editor={panelsState,panelsSave,render,load,q,statusBy,get W(){return W;},setW(v){W=v;},totals,refreshTotals,rerenderLines,rerenderCharges,markDirty,isDirty,bindInputs,
  setDirty(v){dirty=v;},setRestored(v){restored=!!v;},saveDraft,scheduleDraft,clearDraft,getRestored(){return restored;},scheduleMini,getPath,setPath,clone,UNIT_OPTS,editorHTML,linesHTML,totalsHTML};
/* the tab going to the background is how a phone loses a half-typed quote */
window.addEventListener('pagehide',()=>{ if(dirty&&W) saveDraft(); });
document.addEventListener('visibilitychange',()=>{ if(document.visibilityState==='hidden'&&dirty&&W) saveDraft(); });
})();
/* editor2 — editor actions, preview, sharing, AI */
(function(){
const {toast,modal,confirmBox,pill,esc,m,$,$$,lang,S}=UI;
const t=I18N.t;
const E=()=>window.Editor;

function renderFromW(){
  const view=$('#view');
  view.innerHTML='';
  const wrap=document.createElement('div');
  wrap.innerHTML=Editor.editorHTML();
  view.appendChild(wrap);
  Editor.bindInputs(wrap);
  Editor.scheduleMini();
  return wrap;
}
function quoteProblem(q){
  if(Store.capViolation(q)) return 'val.cap';
  if(!String(((q||{}).customer||{}).name||'').trim()) return 'val.quoteCustomer';
  const items=[];
  ((q||{}).sections||[]).forEach(sec=>(sec.items||[]).forEach(it=>items.push(it||{})));
  const priced=items.filter(it=>Number(it.price)>0);
  /* say which thing is missing: a price with no description is a different fix from no priced line */
  if(!priced.length) return 'val.quoteLines';
  if(priced.some(it=>!String(it.description||'').trim())) return 'val.quoteLineDesc';
  const tot=Store.computeTotals(q);
  if(!(tot.ttc>0)) return 'val.quoteLines';
  return '';
}
function save(silent){
  const q=Editor.q();
  const problem=quoteProblem(q);
  if(problem){ toast(t(problem),'err'); return null; }
  const existing=Store.getQuote(q.id);
  if(!q.number) q.number=Store.nextNumber('quote');
  Store.upsertQuote(Editor.clone(q));
  if(!existing) Store.bumpCounter(Store.numType(q));
  Store.touchCustomerFromQuote(q);
  Store.logActivity('quote',(existing?t('edit.edit'):t('action.newQuote'))+' · '+(q.number||'')+' · '+((q.customer||{}).name||''),{id:q.id});
  Editor.clearDraft(q.id); Editor.setRestored(false);
  Editor.setDirty(false);
  const d=$('#ed-dirty'); if(d) d.style.display='none';
  /* the number becomes visible the moment the quote is actually saved */
  const hn=$('#ed-head-num'); if(hn) hn.textContent=q.number;
  const hh=$('#ed-head-hint'); if(hh) hh.textContent='';
  /* the address bar now names the saved quote, so "+ Nouveau devis" opens a NEW one
     instead of silently reopening this one and overwriting it on the next save */
  try{ if(location.hash!=='#/quote/'+q.id) history.replaceState(null,'','#/quote/'+q.id); }catch(e){}
  if(!silent) toast(t('toast.quoteSaved'),'ok');
  return q;
}
function requireSaved(){
  const q=Editor.q();
  const problem=quoteProblem(q);
  if(problem){ toast(t(problem),'err'); return null; }
  if(!Store.getQuote(q.id)||Editor.isDirty()){ if(!save(true)) return null; }
  return Editor.q();
}
function preview(){
  const q=Editor.clone(Editor.q());
  let tplId=q.template||'modern';
  const bodyHTML='<div class="preview-bar">'+
    '<select id="pv-tpl" style="max-width:210px">'+Doc.TPL.map(x=>'<option value="'+x.id+'"'+(tplId===x.id?' selected':'')+'>'+esc(t('doc.tpl.'+x.id))+'</option>').join('')+'</select>'+
    '<select id="pv-lang" style="max-width:120px">'+['fr','ar','en'].map(l=>'<option value="'+l+'"'+(q.lang===l?' selected':'')+'>'+l.toUpperCase()+'</option>').join('')+'</select>'+
    '<div class="spacer"></div>'+
    '<button class="btn btn-sm" id="pv-print">'+esc(t('action.print'))+'</button>'+
    '<button class="btn btn-sm btn-primary" id="pv-pdf">'+esc(t('action.download'))+'</button></div>'+
    '<div class="preview-body" id="pv-body"></div>';
  modal({title:t('action.preview')+' — '+esc(q.number||''),wide:true,bodyHTML,
    onMount:(root,close)=>{
      const host=root.querySelector('#pv-body');
      const draw=()=>{
        host.innerHTML='';
        const scale=Math.min(1,Math.max(0.28,(Math.min(window.innerWidth-90,940))/Doc.PAGE_W));
        host.appendChild(Doc.renderPages(q,{scale}));
      };
      draw();
      root.querySelector('#pv-tpl').addEventListener('change',e=>{ q.template=e.target.value; draw(); });
      root.querySelector('#pv-lang').addEventListener('change',e=>{ q.lang=e.target.value; draw(); });
      root.querySelector('#pv-print').addEventListener('click',()=>Pdf.print(q));
      root.querySelector('#pv-pdf').addEventListener('click',async ev=>{
        const b=ev.target; b.disabled=true; b.textContent=t('pdf.generating');
        try{ await Pdf.download(q); toast(t('pdf.done'),'ok'); }
        catch(err){ console.warn(err); toast(t('pdf.error'),'err'); }
        b.disabled=false; b.textContent=t('action.download');
      });
    }});
}
let pdfBusy=false;
async function downloadPDF(){
  const q=requireSaved(); if(!q) return;
  if(pdfBusy) return;
  pdfBusy=true;
  try{ toast(t('pdf.generating')); await Pdf.download(Editor.clone(q)); toast(t('pdf.done'),'ok'); }
  catch(err){ console.warn(err); toast(t('pdf.error'),'err'); }
  finally{ pdfBusy=false; }
}
function printQ(){ const q=requireSaved(); if(!q) return; Pdf.print(Editor.clone(q)); }
function summaryText(q){
  const tot=Store.computeTotals(q);
  const L=q.lang||'fr';
  const lines=[];
  lines.push(I18N.tl(L,q.type==='invoice'?'doc.invoice':'doc.quote')+' '+(q.number||''));
  if((q.customer||{}).name) lines.push(I18N.tl(L,'common.customer')+' : '+q.customer.name);
  if(q.projectTitle) lines.push(I18N.tl(L,'doc.project')+' : '+q.projectTitle);
  (q.sections||[]).forEach(s=>{
    const items=(s.items||[]).filter(i=>(i.description||'').trim());
    if(!items.length) return;
    if((s.name||'').trim()) lines.push('— '+s.name+' —');
    items.forEach(i=>lines.push('• '+i.description+' : '+Store.fmtNum(i.qty,0)+' × '+Store.fmtMoney(i.price,q.currency,L)+' = '+Store.fmtMoney(Store.round2((Number(i.qty)||0)*(Number(i.price)||0)*(1-(Number(i.discount)||0)/100)),q.currency,L)));
  });
  lines.push('');
  lines.push(I18N.tl(L,'edit.totalTTC')+' : '+Store.fmtMoney(tot.ttc,q.currency,L));
  if(tot.deposit>0) lines.push(I18N.tl(L,'doc.deposit')+' : '+Store.fmtMoney(tot.deposit,q.currency,L));
  if(q.validUntil) lines.push(I18N.tl(L,'doc.validUntil')+' : '+Store.fmtDate(q.validUntil,L));
  if((q.company||{}).name) lines.push('',q.company.name);
  return lines.join('\n');
}
function waNumber(raw){
  let d=String(raw||'').replace(/[^\d+]/g,'');
  if(!d) return '';
  if(d.charAt(0)==='+') return d.slice(1);
  if(d.indexOf('00')===0) return d.slice(2);
  /* local Moroccan habit: 06 61 23 45 67 -> 212661234567 */
  if(d.charAt(0)==='0') return '212'+d.slice(1);
  return d;
}
function shareText(q){
  const full=summaryText(q);
  if(full.length<=1200) return full;
  /* mailto and wa.me both cut long URLs: past this size send the totals and point at the PDF */
  const tot=Store.computeTotals(q);
  const L=q.lang||'fr';
  const lines=[];
  lines.push(I18N.tl(L,q.type==='invoice'?'doc.invoice':'doc.quote')+' '+(q.number||''));
  if((q.customer||{}).name) lines.push(I18N.tl(L,'common.customer')+' : '+q.customer.name);
  lines.push(I18N.tl(L,'edit.totalTTC')+' : '+Store.fmtMoney(tot.ttc,q.currency,L));
  if(tot.deposit>0) lines.push(I18N.tl(L,'doc.deposit')+' : '+Store.fmtMoney(tot.deposit,q.currency,L));
  if(q.validUntil) lines.push(I18N.tl(L,'doc.validUntil')+' : '+Store.fmtDate(q.validUntil,L));
  lines.push('',I18N.tl(L,'share.compactNote'));
  if((q.company||{}).name) lines.push('',q.company.name);
  return lines.join('\n');
}
/* a quote leaves «brouillon» only when it is really sent */
function markAsSent(q){
  if(!q||!q.id) return false;
  const saved=Store.getQuote(q.id);
  if(!saved||(saved.status||'draft')!=='draft') return false;
  Store.setStatus(saved,'sent','share');
  q.status='sent';
  q.history=q.history||[];
  q.history.unshift({at:new Date().toISOString(),status:'sent',by:'share'});
  const sel=document.querySelector('[data-status-for="'+q.id+'"]');
  if(sel) sel.value='sent';
  const sb=document.getElementById('ed-status-by'); if(sb&&window.Editor&&Editor.statusBy) sb.textContent=Editor.statusBy(Editor.q());
  Store.logActivity('quote',t('toast.sent')+' · '+(q.number||''),{id:q.id});
  return true;
}
function whatsapp(){
  const q=requireSaved(); if(!q) return;
  const txt=shareText(q);
  const phone=waNumber((q.customer||{}).phone||'');
  const url='https://wa.me/'+(phone?phone:'')+'?text='+encodeURIComponent(txt);
  markAsSent(q);
  window.open(url,'_blank');
}
function email(){
  const q=requireSaved(); if(!q) return;
  const txt=shareText(q);
  const subject=I18N.tl(q.lang||'fr','share.emailSubject',{n:q.number||''});
  const body=txt;
  const to=(q.customer||{}).email||'';
  markAsSent(q);
  window.location.href='mailto:'+encodeURIComponent(to)+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);
}
async function share(){
  const q=requireSaved(); if(!q) return;
  const txt=summaryText(q);
  if(navigator.share){
    try{ await navigator.share({title:(q.number||'Devis'),text:txt}); return; }catch(e){ if(e.name==='AbortError') return; }
  }
  try{ await navigator.clipboard.writeText(txt); toast(t('share.copied'),'ok'); }catch(e){ toast(t('pdf.error'),'err'); }
}
function duplicate(){
  const q=requireSaved(); if(!q) return;
  const c=Store.duplicateQuote(Store.getQuote(q.id));
  Store.logActivity('quote',t('action.duplicate')+' · '+(c.number||''),{id:c.id});
  toast(t('toast.duplicated'),'ok');
  UI.go('#/quote/'+c.id);
  Editor.setW(null);
}
async function del(){
  const q=Editor.q();
  if(!Store.getQuote(q.id)){ UI.go('#/quotes'); return; }
  const ok=await confirmBox(t('quotes.deleteConfirm'));
  if(!ok) return;
  Editor.clearDraft(q.id);
  Store.deleteQuote(q.id); Store.logActivity('quote',t('toast.quoteDeleted')+' · '+(q.number||''));
  toast(t('toast.quoteDeleted'),'ok'); UI.go('#/quotes');
}
function draftDiscard(){
  const q=Editor.q();
  Editor.clearDraft(q&&q.id);
  const saved=q?Store.getQuote(q.id):null;
  if(saved){ Editor.setW(Editor.clone(saved)); }
  else { const n=Store.newQuote(); n.number=Store.nextNumber('quote'); Editor.setW(n); }
  Editor.setRestored(false); Editor.setDirty(false);
  renderFromW();
  toast(t('edit.draftDiscarded'),'ok');
}
function depositAsk(){
  const q=requireSaved(); if(!q) return;
  const tot=Store.computeTotals(q);
  const left=Math.max(0, Store.round2(tot.ttc - (Number(tot.paid)||0)));
  if(!(left>0)){ toast(t('val.depositAmount'),'err'); return; }
  const pct=Number(q.depositPct)||0;
  const sugg=pct>0? Store.round2(Math.min(left, tot.ttc*pct/100)) : left;
  modal({title:t('action.deposit'),
    bodyHTML:'<div class="field"><label for="dep-amt">'+esc(t('action.depositAsk'))+'</label><input id="dep-amt" type="number" step="0.01" min="0" max="'+left+'" value="'+sugg+'"><div class="hint">'+esc(t('edit.remaining'))+' : '+esc(m(left,q.currency))+'</div></div>',
    footHTML:'<button class="btn" data-close>'+esc(t('action.cancel'))+'</button><button class="btn btn-primary" data-ok>'+esc(t('action.depositCreate'))+'</button>',
    onMount:(root,close)=>{
      const go=()=>{
        const v=Number((root.querySelector('#dep-amt')||{}).value)||0;
        if(!(v>0)||v>left){ toast(t('val.depositAmount'),'err'); return; }
        const rate=dominantRate(q);
        const d=Editor.clone(q);
        d.id=Store.uid(); d.type='deposit'; d.status='draft';
        d.number=Store.nextNumber('deposit');
        d.parentId=q.id; d.parentNumber=q.number||'';
        d.issueDate=Store.todayISO(); d.validUntil=''; d.paidAmount=0; d.depositPct=0;
        d.history=[]; d.createdAt=new Date().toISOString(); d.updatedAt=d.createdAt;
        d.projectTitle=t('doc.depositLine')+' '+(q.number||'');
        d.sections=[{id:Store.uid(),name:'',items:[{id:Store.uid(),ref:'',description:t('doc.depositLine')+' '+(q.number||''),qty:1,unit:'forfait',price:Store.round2(v/(1+rate/100)),discount:0,vat:rate}]}];
        d.charges=[]; d.globalDiscount={type:'percent',value:0};
        Store.upsertQuote(d); Store.bumpCounter('deposit');
        Store.logActivity('quote',t('toast.depositCreated')+' · '+d.number,{id:d.id});
        close();
        toast(t('toast.depositCreated'),'ok');
        Editor.setW(null); UI.go('#/quote/'+d.id);
      };
      root.querySelector('[data-ok]').addEventListener('click',go);
    }});
}
/* the VAT rate that carries most of the parent document */
function dominantRate(q){
  const tot=Store.computeTotals(q);
  const groups=(tot.vatGroups||[]).slice().sort((a,b)=>b.base-a.base);
  if(groups.length) return Number(groups[0].rate)||0;
  return Number(S().settings.defaults.vat)||0;
}
function toInvoice(){
  const q=requireSaved(); if(!q) return;
  const inv=Editor.clone(Store.getQuote(q.id));
  inv.id=Store.uid(); inv.type='invoice'; inv.status='draft'; inv.number=Store.nextNumber('invoice');
  inv.issueDate=Store.todayISO(); inv.validUntil=''; inv.history=[];
  inv.createdAt=new Date().toISOString(); inv.updatedAt=inv.createdAt;
  Store.upsertQuote(inv); Store.bumpCounter('invoice');
  Store.logActivity('quote',t('toast.invoiceCreated')+' · '+inv.number,{id:inv.id});
  toast(t('toast.invoiceCreated'),'ok');
  Editor.setW(null); UI.go('#/quote/'+inv.id);
}
function syncTermsToLang(prevLang,newLang){
  const q=Editor.q(); if(!q) return;
  ['payment','delivery'].forEach(kind=>{
    const key=kind==='payment'?'paymentTerms':'deliveryTerms';
    const cur=(q[key]||'').trim();
    const known=['fr','ar','en'].map(l=>I18N.tl(l,'terms.'+kind+'.default')).concat(kind==='payment'?['Paiement à 30 jours. Acompte de 30% à la commande, solde à la livraison.']:[]);
    const isDefault=cur===''||known.indexOf(cur)>=0;
    if(isDefault) q[key]=I18N.tl(newLang,'terms.'+kind+'.default');
  });
}
function setStatus(v){
  const q=Editor.q();
  const at=new Date().toISOString();
  q.status=v; q.history=q.history||[]; q.history.unshift({at,status:v,by:'manual'});
  if(Store.getQuote(q.id)){ Store.setStatus(Store.getQuote(q.id),v,'manual'); }
  else save(true);
  const sb=document.getElementById('ed-status-by'); if(sb&&window.Editor&&Editor.statusBy) sb.textContent=Editor.statusBy(q);
  Editor.markDirty();
  toast(t('toast.statusChanged'),'ok');
}
/* lines / sections */
function lineAdd(si){
  const q=Editor.q();
  q.sections[si].items.push(Store.defaultItem());
  Editor.rerenderLines(); Editor.markDirty();
}
async function lineDel(si,ii){
  const q=Editor.q();
  const it=((q.sections[si]||{}).items||[])[ii];
  if(it&&(String(it.description||'').trim()||Number(it.price)>0)){
    const ok=await confirmBox(t('edit.deleteLine')+' ?');
    if(!ok) return;
  }
  q.sections[si].items.splice(ii,1);
  if(!q.sections[si].items.length) q.sections[si].items.push(Store.defaultItem());
  Editor.rerenderLines(); Editor.markDirty();
}
function lineMove(si,ii,dir){
  const q=Editor.q(); const arr=q.sections[si].items;
  const j=ii+dir; if(j<0||j>=arr.length) return;
  const tmp=arr[ii]; arr[ii]=arr[j]; arr[j]=tmp;
  Editor.rerenderLines(); Editor.markDirty();
}
function secAdd(){
  const q=Editor.q();
  q.sections.push({id:Store.uid(),name:'',items:[Store.defaultItem()]});
  Editor.rerenderLines(); Editor.markDirty();
}
function secDel(si){
  const q=Editor.q();
  if(q.sections.length<=1){ q.sections[0].items=[Store.defaultItem()]; }
  else q.sections.splice(si,1);
  Editor.rerenderLines(); Editor.markDirty();
}
function chargeAdd(){
  const q=Editor.q();
  q.charges=q.charges||[];
  q.charges.push({label:'',amount:0,vat:Number(S().settings.defaults.vat)||20});
  Editor.rerenderCharges(); Editor.markDirty();
}
function chargeDel(i){
  const q=Editor.q();
  q.charges.splice(i,1); Editor.rerenderCharges(); Editor.markDirty();
}
function tplSet(id){
  const q=Editor.q(); q.template=id;
  $$('.tpl-card[data-act="tpl-set"]').forEach(b=>b.classList.toggle('active',b.dataset.tpl===id));
  Editor.markDirty(); Editor.scheduleMini();
  toast(t('tpl.selected')+': '+t('doc.tpl.'+id));
}
/* pickers */
function pickCustomer(){
  const list=S().customers;
  if(!list.length){ toast(t('cust.emptyText')); return; }
  const rows=list.map(c=>'<tr><td><strong>'+esc(c.name)+'</strong>'+(c.company?'<div class="muted small">'+esc(c.company)+'</div>':'')+'</td><td>'+esc(c.phone||'')+'</td><td><button class="btn btn-sm btn-primary" data-pick="'+c.id+'">'+esc(t('action.choose'))+'</button></td></tr>').join('');
  modal({title:t('edit.pickCustomer'),wide:true,bodyHTML:'<div class="tbl-wrap"><table class="tbl"><tbody>'+rows+'</tbody></table></div>',
    onMount:(root,close)=>{
      root.addEventListener('click',e=>{
        const b=e.target.closest('[data-pick]'); if(!b) return;
        const c=S().customers.find(x=>x.id===b.dataset.pick);
        const q=Editor.q();
        q.customer={name:c.name||'',company:c.company||'',address:c.address||'',phone:c.phone||'',email:c.email||'',taxId:c.taxId||'',ice:c.ice||''};
        close(); renderFromW(); Editor.markDirty();
      });
    }});
}
function pickProduct(){
  const list=S().products;
  if(!list.length){ toast(t('prod.emptyText')); return; }
  const rows=list.map(p=>'<tr><td class="mono">'+esc(p.ref||'')+'</td><td><strong>'+esc(p.name)+'</strong></td><td class="num">'+esc(m(p.price))+'</td><td><button class="btn btn-sm btn-primary" data-pick="'+p.id+'">'+esc(t('action.insert'))+'</button></td></tr>').join('');
  modal({title:t('edit.pickProduct'),wide:true,bodyHTML:'<div class="tbl-wrap"><table class="tbl"><tbody>'+rows+'</tbody></table></div>',
    onMount:(root,close)=>{
      root.addEventListener('click',e=>{
        const b=e.target.closest('[data-pick]'); if(!b) return;
        const p=S().products.find(x=>x.id===b.dataset.pick);
        if(!p) return;
        const q=Editor.q();
        const item={id:Store.uid(),ref:p.ref||'',description:p.description||p.name,qty:1,unit:p.unit||'u',price:Number(p.price)||0,discount:0,vat:Number(p.vat)||0};
        const sec=(q.sections||[])[0]||{items:[]};
        q.sections[0].items.push(item);
        Store.bumpProductUse(p.ref||p.name);
        close(); Editor.rerenderLines(); Editor.markDirty();
      });
    }});
}
/* AI */
function aiOut(html){ const el=$('#ai-out'); if(el) el.innerHTML=html; }
async function aiParse(){
  const txt=($('#ai-text')||{}).value||'';
  if(!txt.trim()){ toast(t('ai.noLines')); return; }
  aiOut('<div class="muted small">'+esc(t('common.loading'))+'</div>');
  let items=[];
  try{ items=await AI.aiParse(txt,Editor.q().lang||'fr'); }catch(e){ items=AI.parseText(txt); }
  if(!items.length){ aiOut('<div class="muted small">'+esc(t('ai.nothing'))+'</div>'); toast(t('ai.nothing')); return; }
  const prods=S().products||[];
  const places=[...new Set(items.map(it=>it.place).filter(Boolean))];
  items=items.map(it=>{
    const p=AI.findCatalog(it.description);
    const price=p?Number(p.price):NaN;
    const hasPrice=isFinite(price)&&price>0;
    return Object.assign({},it,{
      ref:p&&p.ref?p.ref:(it.ref||''),
      catalog:p?p.name:'',
      price:hasPrice?price:null,
      needsPrice:!hasPrice,
      vat:(p&&p.vat!==undefined&&p.vat!==null&&p.vat!=='')?Number(p.vat):it.vat,
      unit:(p&&p.unit&&!it.unitTyped)?p.unit:it.unit
    });
  });
  aiOut('<div class="section-title">'+esc(t('ai.analysis'))+'</div>'+items.map(it=>'<div class="row" style="justify-content:space-between;padding:5px 0;border-bottom:1px solid var(--line-2);gap:10px"><div class="small" style="min-width:0"><strong>'+esc(it.description)+'</strong> <span class="muted">×'+esc(it.qty)+' '+esc(it.unit)+'</span>'+(it.catalog?'<div class="muted small">'+esc(it.catalog)+'</div>':'')+'</div><div class="small" style="flex:none;text-align:end">'+(it.needsPrice?'<span class="pill rejected">'+esc(t('ai.needPrice'))+'</span>':'<strong>'+esc(m(it.price,Editor.q().currency))+'</strong>')+'</div></div>').join('')+
    '<div class="muted small" style="margin:6px 0">'+esc(t(items.some(x=>x.catalog)?'ai.pricesNoteCatalog':'ai.pricesNote'))+'</div>'+
    (places.length?'<div class="muted small" style="margin:0 0 6px">'+esc(t('ai.placeFound',{v:places.join(', ')}))+'</div>':'')+
    '<button class="btn btn-sm btn-primary" id="ai-apply">'+esc(t('ai.applyLines'))+'</button>');
  const btn=$('#ai-apply');
  if(btn) btn.addEventListener('click',()=>{
    const q=Editor.q();
    const secIdx=Math.max(0,q.sections.length-1);
    const sec=q.sections[secIdx];
    const key=it=>AI.keyText(it.description);
    const have={};
    (sec.items||[]).forEach(it=>{ const k=key(it); if(k) have[k]=1; });
    if((sec.items||[]).length===1&&!String(sec.items[0].description||'').trim()&&!Number(sec.items[0].price)) sec.items.length=0;
    let added=0;
    items.forEach(it=>{
      const k=key(it);
      if(k&&have[k]) return;   /* already in the quote: his price and edits stay */
      if(k) have[k]=1;
      added++;
      sec.items.push(Object.assign({},it,{id:Store.uid()}));
    });
    /* the town named in the request belongs to the client, not to a line */
    if(places.length&&!String(q.customer.address||'').trim()){
      q.customer.address=places[0];
      const f=document.getElementById('f_customer_address');
      if(f) f.value=places[0];
    }
    Editor.rerenderLines(); Editor.markDirty(); aiOut('');
    if(!added) toast(t('ai.alreadyThere'));
  });
}
async function aiImprove(si,ii){
  const q=Editor.q();
  const it=q.sections[si]&&q.sections[si].items[ii]; if(!it) return;
  if(!(it.description||'').trim()){ toast(t('ai.noLines')); return; }
  const out=await AI.aiImprove(it.description,q.lang||'fr');
  it.description=out;
  const inp=document.querySelector('[data-bind="sections.'+si+'.items.'+ii+'.description"]');
  if(inp) inp.value=out;
  Editor.markDirty(); Editor.refreshTotals();
}
function aiMissing(){
  const list=AI.missing(Editor.q());
  if(!list.length){ aiOut('<div class="pill accepted">'+esc(t('ai.noMissing'))+'</div>'); return; }
  aiOut('<div class="section-title">'+esc(t('ai.missing'))+'</div>'+list.map(x=>'<div class="small" style="padding:4px 0;border-bottom:1px solid var(--line-2)">• '+esc(x.msg[I18N.getLang()]||x.msg.fr)+'</div>').join(''));
}
function aiStructure(){
  const q=Editor.q();
  const first=((q.sections[0]||{}).items||[]).map(i=>i.description).join(' ');
  const g=AI.parseText(first)[0];
  const trade=g? (AI.structure((g.unit==='m2'?'btp':'commercial'))):AI.structure('btp');
  aiOut('<div class="section-title">'+esc(t('ai.structureText'))+'</div>'+trade.map(s=>'<div class="small" style="padding:4px 0">• '+esc(s[1])+'</div>').join('')+
    '<button class="btn btn-sm" id="ai-apply-struct" style="margin-top:6px">'+esc(t('action.apply'))+'</button>');
  const b=$('#ai-apply-struct');
  if(b) b.addEventListener('click',()=>{
    const cur=q.sections.filter(s=>(s.name||'').trim());
    if(cur.length<2){
      q.sections=trade.map((s,i)=>({id:Store.uid(),name:s[1],items:i===0?((q.sections[0]||{}).items||[Store.defaultItem()]):[Store.defaultItem()]}));
      Editor.rerenderLines(); Editor.markDirty();
    } else toast(t('ai.structureText'));
    aiOut('');
  });
}
async function aiTranslate(){
  const q=Editor.q();
  const target=q.lang||'fr';
  aiOut('<div class="muted small">'+esc(t('common.loading'))+'</div>');
  for(const sec of q.sections){
    for(const it of sec.items){
      if((it.description||'').trim()) it.description=await AI.aiTranslate(it.description,target);
    }
    if((sec.name||'').trim()) sec.name=await AI.aiTranslate(sec.name,target);
  }
  renderFromW(); Editor.markDirty();
  aiOut('<div class="pill accepted">'+esc(t('ai.translated'))+'</div>');
}
window.EditorActions={syncTermsToLang,save,preview,downloadPDF,printQ,whatsapp,email,share,shareText,duplicate,del,toInvoice,depositAsk,setStatus,draftDiscard,
  lineAdd,lineDel,lineMove,secAdd,secDel,chargeAdd,chargeDel,tplSet,pickCustomer,pickProduct,
  aiParse,aiImprove,aiMissing,aiStructure,aiTranslate,renderFromW,summaryText,requireSaved};
})();
/* main — boot, routing, global actions */
(function(){
const {toast,modal,confirmBox,esc,m,$,$$,lang,S}=UI;
const t=I18N.t;
const A=()=>window.EditorActions;

/* ---- follow-up (relance): a ready message in the quote's own language ---- */
function followUpText(q){
  const L=q.lang||'fr';
  const c=q.customer||{};
  const tot=Store.computeTotals(q);
  const name=String(c.name||'').trim();
  const hello=name?I18N.tl(L,'fu.hello',{c:name}):I18N.tl(L,'fu.helloSir');
  const body=I18N.tl(L,'fu.body',{
    n:q.number||'',
    d:Store.fmtDate(q.issueDate,L),
    t:Store.fmtMoney(tot.ttc,q.currency,L),
    v:Store.fmtDate(q.validUntil||Store.addDays(q.issueDate,30),L)
  });
  const signName=String((q.company||{}).name||'').trim();
  const sign=signName?I18N.tl(L,'fu.sign',{s:signName}):'';
  return (hello+'\n\n'+body+(sign?'\n\n'+sign:'')).replace(/\s+$/,'');
}
function recordFollowUp(q,ch){
  q.followUps=(q.followUps||[]).concat([{at:new Date().toISOString(),ch:ch}]);
  q.nextFollowUp=Store.addDays(Store.todayISO(),Store.FOLLOW_DAYS);   /* the next chase has a date */
  q.updatedAt=new Date().toISOString();
  Store.save();
  Store.logActivity('followup',t('action.followUp')+' · '+(q.number||''),{id:q.id});
  if(location.hash.indexOf('#/quote/')!==0) UI.render();
}
function followUpModal(q){
  const txt=followUpText(q);
  const hist=(q.followUps||[]);
  const lastTxt=hist.length?t('fu.last',{d:Store.fmtDate(String(hist[hist.length-1].at||'').slice(0,10),lang())}):t('fu.none');
  const nextTxt=q.nextFollowUp?(' · '+t('fu.next',{d:Store.fmtDate(q.nextFollowUp,lang())})):'';
  const phone=String((q.customer||{}).phone||'').replace(/[^\d+]/g,'').replace(/^\+/,'');
  modal({
    title:t('fu.title',{n:q.number||''}),
    bodyHTML:'<div class="field"><label>'+esc(t('fu.hint'))+'</label><textarea id="fu-text" rows="11" dir="auto" style="font-size:13.5px;line-height:1.55">'+esc(txt)+'</textarea></div>'+
      '<div class="muted small" style="margin-top:8px">'+esc(lastTxt+nextTxt)+'</div>',
    footHTML:'<button class="btn" data-fu="close">'+esc(t('action.close'))+'</button><button class="btn" data-fu="copy">'+esc(t('fu.copy'))+'</button><button class="btn btn-primary" data-fu="wa">WhatsApp</button>',
    onMount:(root,close)=>{
      const ta=root.querySelector('#fu-text');
      root.addEventListener('click',async e=>{
        const b=e.target.closest('[data-fu]'); if(!b) return;
        const act=b.dataset.fu, text=(ta&&ta.value)||txt;
        if(act==='close'){ close(); return; }
        if(act==='copy'){ try{ await navigator.clipboard.writeText(text); }catch(err){} recordFollowUp(q,'copy'); close(); toast(t('fu.sent'),'ok'); return; }
        if(act==='wa'){ window.open('https://wa.me/'+(phone?phone:'')+'?text='+encodeURIComponent(text),'_blank'); recordFollowUp(q,'whatsapp'); close(); toast(t('fu.sent'),'ok'); }
      });
    }
  });
}

function bindShell(){
  $$('#lang-switch button, #lang-switch-m button').forEach(b=>b.addEventListener('click',()=>UI.setLang(b.dataset.lang)));
  $('#btn-menu').addEventListener('click',()=>$('#sidebar').classList.toggle('open'));
  $('#btn-new-quote').addEventListener('click',()=>UI.go('#/quote/new'));
  $('#btn-new-quote-2').addEventListener('click',()=>UI.go('#/quote/new'));
  $('#btn-backup').addEventListener('click',()=>UI.go('#/settings'));
  window.addEventListener('hashchange',UI.route);
  window.addEventListener('beforeunload',e=>{ if(window.Editor&&Editor.isDirty()){ e.preventDefault(); e.returnValue=''; } });
}

document.addEventListener('click',e=>{
  const el=e.target.closest('[data-act]');
  if(!el) return;
  const act=el.dataset.act;
  const ed=window.EditorActions;
  const map={
    'new':()=>UI.go('#/quote/new'),
    'back':()=>UI.go('#/quotes'),
    'tab':()=>{ UI.qf.type=el.dataset.type; UI.render(); },
    'filters-toggle':()=>{ UI.qf.open=!UI.qf.open; const bar=el.closest('.toolbar'); if(bar){ bar.classList.toggle('open',UI.qf.open); el.textContent=el.textContent.replace(/[▾▴]/,'')+(UI.qf.open?'▴':'▾'); } },
    'save':()=>ed.save(),
    'preview':()=>ed.preview(),
    'pdf':()=>ed.downloadPDF(),
    'print':()=>ed.printQ(),
    'whatsapp':()=>ed.whatsapp(),
    'email':()=>ed.email(),
    'share':()=>ed.share(),
    'followup':()=>{
      let id=el.dataset.id;
      if(!id){ if(window.EditorActions) EditorActions.save(true); const w=window.Editor&&Editor.q(); id=w&&w.id; }
      const q=id?Store.getQuote(id):null;
      if(q) followUpModal(q);
    },
    'duplicate':()=>ed.duplicate(),
    'delete':()=>ed.del(),
    'first-run-identity':()=>UI.firstRunIdentity(true),
    'draft-discard':()=>ed.draftDiscard(),
    'tot-toggle':()=>{
      const panel=el.closest('.panel'); if(!panel) return;
      const open=!panel.classList.contains('tot-open');
      panel.classList.toggle('tot-open',open);
      el.setAttribute('aria-expanded',String(open));
      const st=Editor.panelsState(); st.totalsOpen=open; Editor.panelsSave(st);
    },
    'panel-toggle':()=>{
      const panel=el.closest('.panel'); if(!panel) return;
      const id=panel.dataset.panel||'x';
      const st=Editor.panelsState();
      const now=!panel.classList.contains('collapsed');
      panel.classList.toggle('collapsed',now);
      st[id]=now; Editor.panelsSave(st);
      const b=panel.querySelector('.panel-toggle'); if(b) b.setAttribute('aria-expanded',String(!now));
    },
    'to-invoice':()=>ed.toInvoice(),
    'deposit':()=>ed.depositAsk(),
    'line-add':()=>ed.lineAdd(+el.dataset.sec),
    'line-del':()=>ed.lineDel(+el.dataset.sec,+el.dataset.item),
    'line-up':()=>ed.lineMove(+el.dataset.sec,+el.dataset.item,-1),
    'line-down':()=>ed.lineMove(+el.dataset.sec,+el.dataset.item,1),
    'sec-add':()=>ed.secAdd(),
    'sec-del':()=>ed.secDel(+el.dataset.sec),
    'charge-add':()=>ed.chargeAdd(),
    'charge-del':()=>ed.chargeDel(+el.dataset.idx),
    'tpl-set':()=>ed.tplSet(el.dataset.tpl),
    'tpl-open':()=>UI2.templatePreview(el.dataset.tpl),
    'pick-customer':()=>ed.pickCustomer(),
    'pick-product':()=>ed.pickProduct(),
    'ai-parse':()=>ed.aiParse(),
    'ai-improve':()=>ed.aiImprove(+el.dataset.sec,+el.dataset.item),
    'ai-missing':()=>ed.aiMissing(),
    'ai-structure':()=>ed.aiStructure(),
    'ai-translate':()=>ed.aiTranslate(),
    'cust-new':()=>UI2.customerModal(null),
    'cust-edit':()=>UI2.customerModal(S().customers.find(c=>c.id===el.dataset.id)),
    'cust-history':()=>UI2.customerHistory(S().customers.find(c=>c.id===el.dataset.id)),
    'prod-new':()=>UI2.productModal(null),
    'prod-edit':()=>UI2.productModal(S().products.find(p=>p.id===el.dataset.id)),
    'prod-del':async()=>{ const p=S().products.find(x=>x.id===el.dataset.id); if(!p) return; if(await confirmBox(t('action.delete')+' ?')){ S().products=S().products.filter(x=>x.id!==p.id); Store.save(); UI.render(); toast(t('toast.deleted'),'ok'); } },
    'settings-save':()=>UI2.saveSettings(),
    'export':()=>{ Store.exportBackup(); toast(t('backup.done'),'ok'); },
    'import':()=>$('#import-file').click(),
    'logo-remove':()=>{ S().settings.company.logo=''; Store.saveNow(); UI.render(); toast(t('action.saved'),'ok'); },
    'restore-previous':async()=>{ if(await confirmBox(t('set.restorePreviousAsk'),t('set.restoreDo'))){ if(Store.restorePreRestore()){ toast(t('toast.imported'),'ok'); UI.render(); } } },
    'reset':async()=>{ if(await confirmBox(t('set.resetConfirm'))){ Store.resetAll(); UI.render(); toast(t('toast.deleted'),'ok'); } },
    'sb-connect':()=>UI2.sbConnect(),
    'sb-newsync':()=>UI2.sbNewSyncId(),
    'sb-sync':()=>UI2.sbSyncNow()
  };
  if(map[act]){ e.preventDefault(); map[act](); }
});

document.addEventListener('change',e=>{
  const sel=e.target.closest('[data-status-for]');
  if(sel){
    const id=sel.dataset.statusFor;
    if(window.EditorActions&&window.Editor&&Editor.q()&&Editor.q().id===id){ EditorActions.setStatus(sel.value); return; }
    const q=Store.getQuote(id);
    if(q){ Store.setStatus(q,sel.value,'manual'); toast(t('toast.statusChanged'),'ok'); UI.render(); }
  }
});

function boot(){
  Store.load();
  I18N.setLang((S().ui&&S().ui.lang)||'fr');
  /* default payment terms stay empty in settings so they resolve in the document's own language */
  bindShell();
  if(!location.hash) location.hash='#/dashboard';
  window.Views=window.Views||{};
  Views.editor=function(param){ return Editor.render(param); };
  UI.route();
  /* first run: ask for the identity that prints on every quote, once, before the first quote */
  try{
    const asked=localStorage.getItem('prodevis.identityAsked')==='1';
    if(!asked&&!(S().settings.company&&String(S().settings.company.name||'').trim())){
      /* never stack over another dialog: wait until the screen is clear */
      let tries=0;
      const askWhenClear=()=>{
        const busy=document.querySelector('#modal-root .modal, #modal-root .modal-backdrop');
        if(busy){ if(tries++<20) setTimeout(askWhenClear,700); return; }
        if(UI.firstRunIdentity) UI.firstRunIdentity();
      };
      setTimeout(askWhenClear,400);
    }
  }catch(e){}
  // when the network comes back, push whatever was written offline
  window.addEventListener('online',()=>{ if(Store.remoteReady&&Store.remoteReady()) Store.pushRemote(); });
  Store.renderSyncBar();
  try{ Store.renderBackupBar(); }catch(e){}
  // pull before any push: a device that just connected must not overwrite the cloud row
  if(Store.remoteReady&&Store.remoteReady()){
    Store.syncWithCloud().then(res=>{
      if(res&&res.action==='pulled') UI.render();
      else if(location.hash.indexOf('settings')>=0) UI.render();   /* refresh the connected pill */
    });
  }
}
if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',boot); else boot();
})();
