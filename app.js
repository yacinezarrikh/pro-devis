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
'set.saved':['Paramètres enregistrés','تم حفظ الإعدادات','Settings saved'],
'set.storage':['Stockage local','التخزين المحلي','Local storage'],
'set.storageText':['Vos données sont enregistrées sur cet appareil. Exportez une sauvegarde régulièrement.','بياناتك محفوظة على هذا الجهاز. صدّر نسخة احتياطية بانتظام.','Your data is stored on this device. Export a backup regularly.'],
'set.supabase':['Base de données hébergée (Supabase)','قاعدة بيانات مستضافة (Supabase)','Hosted database (Supabase)'],
'set.supabaseText':['L\'application fonctionne déjà en local. Pour synchroniser entre appareils, un projet Supabase gratuit suffit : URL du projet + clé anon, collées ici.','التطبيق يشتغل محليا. للمزامنة بين الأجهزة يكفي مشروع Supabase مجاني: رابط المشروع و مفتاح anon، تلصقهما هنا.','The app already works locally. To sync across devices, a free Supabase project is enough: project URL + anon key pasted here.'],
'set.supabaseUrl':['URL du projet','رابط المشروع','Project URL'],
'set.supabaseKey':['Clé anon','مفتاح anon','Anon key'],
'set.supabaseConnect':['Connecter','ربط','Connect'],

'set.syncId':['Identifiant de synchronisation','معرف المزامنة','Sync ID'],
'set.syncIdHint':['Cet identifiant protège vos données: la base n\'accepte que la ligne qui lui correspond. Collez le même identifiant sur vos autres appareils pour retrouver vos devis.','هذا المعرف يحمي بياناتك: قاعدة البيانات لا تقبل إلا السطر المطابق له. الصقه في أجهزتك الأخرى لتجد عروضك.','This ID protects your data: the database only accepts the row that matches it. Paste the same ID on your other devices to get your quotes back.'],
'set.newSyncId':['Nouvel identifiant','معرف جديد','New ID'],
'set.newSyncIdAsk':['Générer un nouvel identifiant ? Les appareils qui gardent l\'ancien ne verront plus ces données.','توليد معرف جديد؟ الأجهزة التي تحتفظ بالقديم لن ترى هذه البيانات.','Generate a new ID? Devices keeping the old one will no longer see this data.'],
'set.newSyncIdDone':['Nouvel identifiant créé','تم إنشاء معرف جديد','New ID created'],
'set.syncNow':['Synchroniser','مزامنة','Sync now'],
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
'ai.analysis':['Lignes détectées','السطور المكتشفة','Detected lines'],
'ai.noLines':['Aucune ligne reconnue. Ajoutez une quantité et un mot-clé de métier.','لم يتم التعرف على أي سطر. أضف كمية و كلمة مهنية.','No line recognised. Add a quantity and a trade keyword.'],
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
'doc.no':['N°','رقم','No.'],
'doc.date':['Date','التاريخ','Date'],
'doc.validUntil':['Valable jusqu\'au','صالح حتى','Valid until'],
'doc.client':['Client','الزبون','Customer'],
'doc.billTo':['Adressé à','موجه إلى','Bill to'],
'doc.from':['Émetteur','المُصدر','From'],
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
'doc.balance':['Solde à payer','الباقي للدفع','Balance due'],
'doc.words':['Arrêtée la présente {d} à la somme de : {w}','أُوقفت هذه الوثيقة على مبلغ: {w}','This quotation is established for the amount of: {w}'],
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
      company:{name:'',logo:'',address:'',city:'',phone:'',email:'',website:'',ice:'',if:'',rc:'',patente:'',vatNumber:'',siren:'',bank:'',capital:''},
      defaults:{lang:'fr',docLang:'fr',currency:'MAD',vat:20,template:'modern',validity:30,deposit:0,payment:'Paiement à 30 jours. Acompte de 30% à la commande, solde à la livraison.',delivery:'',notes:''},
      numbering:{quote:'DEV-{YYYY}-{0000}',invoice:'FAC-{YYYY}-{0000}'},
      brand:{color:'#1d4ed8'},
      supabase:{url:'https://vnfvbsvcypfcscyckhjw.supabase.co',key:'sb_publishable_N_8j_qNWarqEJuKnqdm0rQ_VhlsfUbU',syncId:''},
      gemini:{key:'',model:'gemini-3.1-flash-lite'}
    },
    counters:{quote:1,invoice:1},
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
async function pushRemote(){
  if(!remoteReady()) return false;
  const u=S.settings.supabase.url.replace(/\/$/,'');
  try{
    const r=await fetch(u+'/rest/v1/app_state',{method:'POST',headers:sbHeaders({'Content-Type':'application/json','Prefer':'resolution=merge-duplicates,return=minimal'}),body:JSON.stringify({id:S.settings.supabase.syncId,state:S,updated_at:new Date().toISOString()})});
    remote=r.ok; return r.ok;
  }catch(e){ remote=false; return false; }
}
async function pullRemote(){
  if(!remoteReady()) return null;
  const sb=S.settings.supabase, u=sb.url.replace(/\/$/,'');
  try{
    const r=await fetch(u+'/rest/v1/app_state?id=eq.'+encodeURIComponent(sb.syncId)+'&select=state,updated_at',{headers:sbHeaders()});
    if(!r.ok) return null;
    const j=await r.json();
    if(Array.isArray(j)&&j[0]&&j[0].state){ remote=true; return j[0]; }
    remote=true; return null;
  }catch(e){ remote=false; return null; }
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
function fmtDate(iso,lang){
  if(!iso) return '—';
  const d=new Date(iso+'T12:00:00'); if(isNaN(d)) return iso;
  const loc=lang==='ar'?'ar-MA':lang==='en'?'en-GB':'fr-FR';
  try{ return d.toLocaleDateString(loc,{day:'2-digit',month:'short',year:'numeric'}); }catch(e){ return iso; }
}
function monthKey(iso){ return (iso||'').slice(0,7); }

/* ---- numbering ---- */
function nextNumber(type){
  const tpl=(S.settings.numbering[type]||'DEV-{0000}');
  const n=(S.counters[type]||1);
  const d=new Date();
  let out=tpl.replace(/\{YYYY\}/g,d.getFullYear()).replace(/\{YY\}/g,String(d.getFullYear()).slice(2)).replace(/\{MM\}/g,String(d.getMonth()+1).padStart(2,'0'));
  out=out.replace(/\{(0+)\}/g,(m,zeros)=>String(n).padStart(zeros.length,'0'));
  return out;
}
function bumpCounter(type){ S.counters[type]=(S.counters[type]||1)+1; }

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
  const addVat=(base,rate)=>{
    if(!rate) return;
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
  return {subtotal,discount,chargesTotal,taxable,vatGroups,vatTotal,ttc,deposit,balance:round2(ttc-deposit),lineCount:lines.length};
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
    charges:[], globalDiscount:{type:'percent',value:0}, depositPct:Number(d.deposit)||0,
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
function defaultItem(){ return {id:uid(),ref:'',description:'',qty:1,unit:'u',price:0,discount:0,vat:Number(S.settings.defaults.vat)||20}; }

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
function setStatus(q,status){
  q.history=q.history||[];
  q.history.unshift({at:new Date().toISOString(),status});
  q.status=status; q.updatedAt=new Date().toISOString(); save();
}
function duplicateQuote(q){
  const c=JSON.parse(JSON.stringify(q));
  c.id=uid(); c.number=nextNumber(c.type==='invoice'?'invoice':'quote'); c.status='draft';
  c.issueDate=todayISO(); c.validUntil=addDays(todayISO(),Number(S.settings.defaults.validity)||30);
  c.createdAt=new Date().toISOString(); c.updatedAt=c.createdAt; c.history=[];
  c.sections=c.sections.map(s=>({id:uid(),name:s.name,items:s.items.map(i=>({id:uid(),ref:i.ref,description:i.description,qty:i.qty,unit:i.unit,price:i.price,discount:i.discount,vat:i.vat}))}));
  bumpCounter(c.type==='invoice'?'invoice':'quote');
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
  const i=S.products.findIndex(p=>p.id===data.id);
  if(i>=0) S.products[i]=Object.assign(S.products[i],data);
  else S.products.unshift(Object.assign({id:uid(),createdAt:new Date().toISOString(),uses:0},data));
  save();
}
function bumpProductUse(ref){
  const p=S.products.find(x=>x.ref===ref||x.name===ref);
  if(p){ p.uses=(p.uses||0)+1; save(); }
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
  const decided=by.accepted+by.rejected;
  const conv=decided>0?Math.round(by.accepted/decided*100):0;
  const months=[];
  for(let i=5;i>=0;i--){ const d=new Date(); d.setDate(1); d.setMonth(d.getMonth()-i); const k=d.toISOString().slice(0,7); months.push({key:k,label:d.toLocaleDateString('fr-FR',{month:'short'}),count:0,value:0}); }
  S.quotes.forEach(q=>{ const m=months.find(x=>x.key===monthKey(q.issueDate)); if(m){ m.count++; m.value+=computeTotals(q).ttc; } });
  return {by,total,acceptedValue,openValue,conv,months,count:all.length};
}
function resetAll(){ S=emptyState(); localStorage.removeItem(KEY); saveNow(); }
function exportJSON(){ return JSON.stringify({app:'pro-devis',v:1,exportedAt:new Date().toISOString(),state:S},null,2); }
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
  saveCustomer, findCustomerByName, touchCustomerFromQuote, saveProduct, bumpProductUse,
  stats, defaultTerms, logActivity, resetAll, exportJSON, importJSON, pullRemote, pushRemotePublic:pushRemote, pushRemote, newSyncId, applyRemote, remoteReady, isRemote, emptyState,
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
  if(t===7||t===9){ return FR_T[t]+(u===1&&t===7?'-et-onze':'-'+FR_U[10+u]); }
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
function arWords(n){
  n=Math.round(n); if(n===0) return 'صفر';
  const parts=[]; const scales=[[1000000,'مليون'],[1000,'ألف']];
  for(const [val,name] of scales){ if(n>=val){ const c=Math.floor(n/val); n=n%val; parts.push(arBelow1000(c)+' '+name); } }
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
function coLines(co,L){
  const out=[];
  if(co.address) out.push(esc(co.address).replace(/\n/g,' · '));
  const c=[co.phone,co.email,co.website].filter(Boolean).map(esc).join(' · ');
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
  const isInv=q.type==='invoice';
  right.appendChild(el('div','t',esc(I18N.tl(L,isInv?'doc.invoice':'doc.quote'))));
  right.appendChild(el('div','n',esc(I18N.tl(L,'doc.no'))+' '+esc(q.number||'—')));
  const meta=[];
  meta.push(I18N.tl(L,'doc.date')+' : '+fmtDate(q.issueDate,L));
  if(!isInv && q.validUntil) meta.push(I18N.tl(L,'doc.validUntil')+' : '+fmtDate(q.validUntil,L));
  if(q.customerRef) meta.push(I18N.tl(L,'doc.ref')+' : '+esc(q.customerRef));
  right.appendChild(el('div','m',meta.join('<br>')));
  wrap.appendChild(right);
  return wrap;
}
function partiesBlock(q,L){
  const wrap=el('div','d-parties');
  const c=q.customer||{};
  const b1=el('div','d-box');
  b1.appendChild(el('div','k',I18N.tl(L,'doc.billTo')));
  b1.appendChild(el('div','nm',esc(c.name||'—')));
  const lines=[];
  if(c.company) lines.push(esc(c.company));
  if(c.address) lines.push(esc(c.address).replace(/\n/g,'<br>'));
  const ct=[c.phone,c.email].filter(Boolean).map(esc).join(' · ');
  if(ct) lines.push(ct);
  const ids=[];
  if(c.taxId) ids.push(I18N.tl(L,'edit.taxId')+' : '+esc(c.taxId));
  if(c.ice) ids.push('ICE : '+esc(c.ice));
  if(ids.length) lines.push(ids.join(' · '));
  b1.setAttribute('dir','auto');
  b1.appendChild(el('div','ln',lines.join('<br>')));
  wrap.appendChild(b1);
  const b2=el('div','d-box');
  b2.appendChild(el('div','k',I18N.tl(L,'doc.from')));
  b2.appendChild(el('div','nm',esc((q.company||{}).name||'—')));
  const l2=[];
  if(q.company&&q.company.phone) l2.push(esc(q.company.phone));
  if(q.company&&q.company.email) l2.push(esc(q.company.email));
  if(q.paymentTerms) l2.push(I18N.tl(L,'doc.payment')+' : '+esc(q.paymentTerms));
  if(q.deliveryTerms) l2.push(I18N.tl(L,'doc.delivery')+' : '+esc(q.deliveryTerms));
  b2.setAttribute('dir','auto');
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
function totalsBlock(q,L,tot){
  const cur=q.currency, wrap=el('div','d-totals');
  const t=el('table'); const rows=[];
  const add=(l,v,cls)=>{ rows.push('<tr'+(cls?' class="'+cls+'"':'')+'><td class="l">'+esc(l)+'</td><td class="v"><bdi>'+esc(v)+'</bdi></td></tr>'); };
  add(I18N.tl(L,'doc.subtotal'),fmtMoney(tot.subtotal,cur,L));
  if(tot.discount>0) add(I18N.tl(L,'doc.globalDiscount'),'− '+fmtMoney(tot.discount,cur,L));
  if(tot.chargesTotal>0) add(I18N.tl(L,'edit.extraCharges'),fmtMoney(tot.chargesTotal,cur,L));
  if(tot.discount>0||tot.chargesTotal>0) add(I18N.tl(L,'doc.taxable'),fmtMoney(tot.taxable,cur,L));
  tot.vatGroups.forEach(g=>add(I18N.tl(L,'doc.vatLine',{r:g.rate}),fmtMoney(g.amount,cur,L)));
  if(!tot.vatGroups.length) add(I18N.tl(L,'doc.vatTotal'),fmtMoney(0,cur,L));
  add(I18N.tl(L,'doc.totalTTC'),fmtMoney(tot.ttc,cur,L),'grand');
  if(tot.deposit>0){
    add(I18N.tl(L,'doc.deposit')+' ('+Store.fmtNum(q.depositPct,0)+'%)',fmtMoney(tot.deposit,cur,L),'deposit');
    add(I18N.tl(L,'doc.balance'),fmtMoney(tot.balance,cur,L),'deposit');
  }
  t.innerHTML=rows.join('');
  wrap.appendChild(t);
  return wrap;
}
function termsBlock(q,L){
  const items=[];
  if(q.paymentTerms) items.push([I18N.tl(L,'doc.payment'),esc(q.paymentTerms)]);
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
  d.textContent=I18N.tl(L,'doc.words',{d:q.type==='invoice'?I18N.tl(L,'doc.invoice').toLowerCase():I18N.tl(L,'doc.quote').toLowerCase(),w:''}).replace(/:\s*$/,'')+' '+w;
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

window.Doc={TPL,tplById,buildPages,renderPages,renderFull,previewHTML,amountWords,esc,PAGE_W,PAGE_H};
})();
/* pdf — print pipeline + direct PDF download */
(function(){
const {esc}=Doc;
function fileName(q){
  const n=(q.number||'devis').replace(/[^\w\-]+/g,'-');
  const c=((q.customer&&q.customer.name)||'').replace(/[^\w\-]+/g,'-').replace(/^-+|-+$/g,'');
  return (n+(c?'-'+c:'')).replace(/-+/g,'-').toLowerCase()+'.pdf';
}
async function download(q){
  if(typeof html2canvas!=='function'||!window.jspdf) throw new Error('lib');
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
window.Pdf={download,print,fileName};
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
const UNITS={'m2':'m2','m²':'m2','ml':'ml','m':'ml','u':'u','unite':'u','unité':'u','piece':'u','pièce':'u','h':'hour','heure':'hour','j':'day','jour':'day','journee':'day','kg':'kg','lot':'lot','forfait':'forfait','mois':'month'};
const QRE=/(\d+(?:[.,]\d+)?)\s*(m2|m²|ml|m|u|unité|unite|pièce|piece|pcs|h|heure|heures|j|jour|jours|kg|lot|forfait|mois)?/gi;
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
function matchTerm(text){
  const n=norm(text);
  let best=null,bestLen=0;
  G.forEach(g=>{
    g.k.forEach(k=>{ const kn=norm(k); if(n.includes(kn)&&kn.length>bestLen){ best=g; bestLen=kn.length; } });
  });
  return best;
}
function parseText(text){
  const out=[];
  const chunks=String(text||'').split(/[\n;•·]+|(?:\s+et\s+)|,/i).map(s=>s.trim()).filter(Boolean);
  chunks.forEach(ch=>{
    const g=matchTerm(ch);
    QRE.lastIndex=0;
    const m=QRE.exec(ch);
    let qty=1,unit=g?g.unit:'u';
    if(m){ qty=parseFloat(m[1].replace(',','.'))||1; if(m[2]) unit=UNITS[norm(m[2])]||unit; }
    if(!g&&!m) return;
    const desc=g? g.fr : ch.charAt(0).toUpperCase()+ch.slice(1);
    out.push({ref:'',description:desc,qty:qty,unit:unit,price:0,discount:0,vat:Number(Store.settings.defaults.vat)||20});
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
'set.saved':['Paramètres enregistrés','تم حفظ الإعدادات','Settings saved'],
'set.storage':['Stockage local','التخزين المحلي','Local storage'],
'set.storageText':['Vos données sont enregistrées sur cet appareil. Exportez une sauvegarde régulièrement.','بياناتك محفوظة على هذا الجهاز. صدّر نسخة احتياطية بانتظام.','Your data is stored on this device. Export a backup regularly.'],
'set.supabase':['Base de données hébergée (Supabase)','قاعدة بيانات مستضافة (Supabase)','Hosted database (Supabase)'],
'set.supabaseText':['L\'application fonctionne déjà en local. Pour synchroniser entre appareils, un projet Supabase gratuit suffit : URL du projet + clé anon, collées ici.','التطبيق يشتغل محليا. للمزامنة بين الأجهزة يكفي مشروع Supabase مجاني: رابط المشروع و مفتاح anon، تلصقهما هنا.','The app already works locally. To sync across devices, a free Supabase project is enough: project URL + anon key pasted here.'],
'set.supabaseUrl':['URL du projet','رابط المشروع','Project URL'],
'set.supabaseKey':['Clé anon','مفتاح anon','Anon key'],
'set.supabaseConnect':['Connecter','ربط','Connect'],

'set.syncId':['Identifiant de synchronisation','معرف المزامنة','Sync ID'],
'set.syncIdHint':['Cet identifiant protège vos données: la base n\'accepte que la ligne qui lui correspond. Collez le même identifiant sur vos autres appareils pour retrouver vos devis.','هذا المعرف يحمي بياناتك: قاعدة البيانات لا تقبل إلا السطر المطابق له. الصقه في أجهزتك الأخرى لتجد عروضك.','This ID protects your data: the database only accepts the row that matches it. Paste the same ID on your other devices to get your quotes back.'],
'set.newSyncId':['Nouvel identifiant','معرف جديد','New ID'],
'set.newSyncIdAsk':['Générer un nouvel identifiant ? Les appareils qui gardent l\'ancien ne verront plus ces données.','توليد معرف جديد؟ الأجهزة التي تحتفظ بالقديم لن ترى هذه البيانات.','Generate a new ID? Devices keeping the old one will no longer see this data.'],
'set.newSyncIdDone':['Nouvel identifiant créé','تم إنشاء معرف جديد','New ID created'],
'set.syncNow':['Synchroniser','مزامنة','Sync now'],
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
'ai.analysis':['Lignes détectées','السطور المكتشفة','Detected lines'],
'ai.noLines':['Aucune ligne reconnue. Ajoutez une quantité et un mot-clé de métier.','لم يتم التعرف على أي سطر. أضف كمية و كلمة مهنية.','No line recognised. Add a quantity and a trade keyword.'],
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
'doc.no':['N°','رقم','No.'],
'doc.date':['Date','التاريخ','Date'],
'doc.validUntil':['Valable jusqu\'au','صالح حتى','Valid until'],
'doc.client':['Client','الزبون','Customer'],
'doc.billTo':['Adressé à','موجه إلى','Bill to'],
'doc.from':['Émetteur','المُصدر','From'],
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
'doc.balance':['Solde à payer','الباقي للدفع','Balance due'],
'doc.words':['Arrêtée la présente {d} à la somme de : {w}','أُوقفت هذه الوثيقة على مبلغ: {w}','This quotation is established for the amount of: {w}'],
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
      company:{name:'',logo:'',address:'',city:'',phone:'',email:'',website:'',ice:'',if:'',rc:'',patente:'',vatNumber:'',siren:'',bank:'',capital:''},
      defaults:{lang:'fr',docLang:'fr',currency:'MAD',vat:20,template:'modern',validity:30,deposit:0,payment:'Paiement à 30 jours. Acompte de 30% à la commande, solde à la livraison.',delivery:'',notes:''},
      numbering:{quote:'DEV-{YYYY}-{0000}',invoice:'FAC-{YYYY}-{0000}'},
      brand:{color:'#1d4ed8'},
      supabase:{url:'https://vnfvbsvcypfcscyckhjw.supabase.co',key:'sb_publishable_N_8j_qNWarqEJuKnqdm0rQ_VhlsfUbU',syncId:''},
      gemini:{key:'',model:'gemini-3.1-flash-lite'}
    },
    counters:{quote:1,invoice:1},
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
async function pushRemote(){
  if(!remoteReady()) return false;
  const u=S.settings.supabase.url.replace(/\/$/,'');
  try{
    const r=await fetch(u+'/rest/v1/app_state',{method:'POST',headers:sbHeaders({'Content-Type':'application/json','Prefer':'resolution=merge-duplicates,return=minimal'}),body:JSON.stringify({id:S.settings.supabase.syncId,state:S,updated_at:new Date().toISOString()})});
    remote=r.ok; return r.ok;
  }catch(e){ remote=false; return false; }
}
async function pullRemote(){
  if(!remoteReady()) return null;
  const sb=S.settings.supabase, u=sb.url.replace(/\/$/,'');
  try{
    const r=await fetch(u+'/rest/v1/app_state?id=eq.'+encodeURIComponent(sb.syncId)+'&select=state,updated_at',{headers:sbHeaders()});
    if(!r.ok) return null;
    const j=await r.json();
    if(Array.isArray(j)&&j[0]&&j[0].state){ remote=true; return j[0]; }
    remote=true; return null;
  }catch(e){ remote=false; return null; }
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
function fmtDate(iso,lang){
  if(!iso) return '—';
  const d=new Date(iso+'T12:00:00'); if(isNaN(d)) return iso;
  const loc=lang==='ar'?'ar-MA':lang==='en'?'en-GB':'fr-FR';
  try{ return d.toLocaleDateString(loc,{day:'2-digit',month:'short',year:'numeric'}); }catch(e){ return iso; }
}
function monthKey(iso){ return (iso||'').slice(0,7); }

/* ---- numbering ---- */
function nextNumber(type){
  const tpl=(S.settings.numbering[type]||'DEV-{0000}');
  const n=(S.counters[type]||1);
  const d=new Date();
  let out=tpl.replace(/\{YYYY\}/g,d.getFullYear()).replace(/\{YY\}/g,String(d.getFullYear()).slice(2)).replace(/\{MM\}/g,String(d.getMonth()+1).padStart(2,'0'));
  out=out.replace(/\{(0+)\}/g,(m,zeros)=>String(n).padStart(zeros.length,'0'));
  return out;
}
function bumpCounter(type){ S.counters[type]=(S.counters[type]||1)+1; }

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
  const addVat=(base,rate)=>{
    if(!rate) return;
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
  return {subtotal,discount,chargesTotal,taxable,vatGroups,vatTotal,ttc,deposit,balance:round2(ttc-deposit),lineCount:lines.length};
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
    charges:[], globalDiscount:{type:'percent',value:0}, depositPct:Number(d.deposit)||0,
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
function defaultItem(){ return {id:uid(),ref:'',description:'',qty:1,unit:'u',price:0,discount:0,vat:Number(S.settings.defaults.vat)||20}; }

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
function setStatus(q,status){
  q.history=q.history||[];
  q.history.unshift({at:new Date().toISOString(),status});
  q.status=status; q.updatedAt=new Date().toISOString(); save();
}
function duplicateQuote(q){
  const c=JSON.parse(JSON.stringify(q));
  c.id=uid(); c.number=nextNumber(c.type==='invoice'?'invoice':'quote'); c.status='draft';
  c.issueDate=todayISO(); c.validUntil=addDays(todayISO(),Number(S.settings.defaults.validity)||30);
  c.createdAt=new Date().toISOString(); c.updatedAt=c.createdAt; c.history=[];
  c.sections=c.sections.map(s=>({id:uid(),name:s.name,items:s.items.map(i=>({id:uid(),ref:i.ref,description:i.description,qty:i.qty,unit:i.unit,price:i.price,discount:i.discount,vat:i.vat}))}));
  bumpCounter(c.type==='invoice'?'invoice':'quote');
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
  const i=S.products.findIndex(p=>p.id===data.id);
  if(i>=0) S.products[i]=Object.assign(S.products[i],data);
  else S.products.unshift(Object.assign({id:uid(),createdAt:new Date().toISOString(),uses:0},data));
  save();
}
function bumpProductUse(ref){
  const p=S.products.find(x=>x.ref===ref||x.name===ref);
  if(p){ p.uses=(p.uses||0)+1; save(); }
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
  const decided=by.accepted+by.rejected;
  const conv=decided>0?Math.round(by.accepted/decided*100):0;
  const months=[];
  for(let i=5;i>=0;i--){ const d=new Date(); d.setDate(1); d.setMonth(d.getMonth()-i); const k=d.toISOString().slice(0,7); months.push({key:k,label:d.toLocaleDateString('fr-FR',{month:'short'}),count:0,value:0}); }
  S.quotes.forEach(q=>{ const m=months.find(x=>x.key===monthKey(q.issueDate)); if(m){ m.count++; m.value+=computeTotals(q).ttc; } });
  return {by,total,acceptedValue,openValue,conv,months,count:all.length};
}
function resetAll(){ S=emptyState(); localStorage.removeItem(KEY); saveNow(); }
function exportJSON(){ return JSON.stringify({app:'pro-devis',v:1,exportedAt:new Date().toISOString(),state:S},null,2); }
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
  saveCustomer, findCustomerByName, touchCustomerFromQuote, saveProduct, bumpProductUse,
  stats, defaultTerms, logActivity, resetAll, exportJSON, importJSON, pullRemote, pushRemotePublic:pushRemote, pushRemote, newSyncId, applyRemote, remoteReady, isRemote, emptyState,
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
  if(t===7||t===9){ return FR_T[t]+(u===1&&t===7?'-et-onze':'-'+FR_U[10+u]); }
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
function arWords(n){
  n=Math.round(n); if(n===0) return 'صفر';
  const parts=[]; const scales=[[1000000,'مليون'],[1000,'ألف']];
  for(const [val,name] of scales){ if(n>=val){ const c=Math.floor(n/val); n=n%val; parts.push(arBelow1000(c)+' '+name); } }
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
function coLines(co,L){
  const out=[];
  if(co.address) out.push(esc(co.address).replace(/\n/g,' · '));
  const c=[co.phone,co.email,co.website].filter(Boolean).map(esc).join(' · ');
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
  const isInv=q.type==='invoice';
  right.appendChild(el('div','t',esc(I18N.tl(L,isInv?'doc.invoice':'doc.quote'))));
  right.appendChild(el('div','n',esc(I18N.tl(L,'doc.no'))+' '+esc(q.number||'—')));
  const meta=[];
  meta.push(I18N.tl(L,'doc.date')+' : '+fmtDate(q.issueDate,L));
  if(!isInv && q.validUntil) meta.push(I18N.tl(L,'doc.validUntil')+' : '+fmtDate(q.validUntil,L));
  if(q.customerRef) meta.push(I18N.tl(L,'doc.ref')+' : '+esc(q.customerRef));
  right.appendChild(el('div','m',meta.join('<br>')));
  wrap.appendChild(right);
  return wrap;
}
function partiesBlock(q,L){
  const wrap=el('div','d-parties');
  const c=q.customer||{};
  const b1=el('div','d-box');
  b1.appendChild(el('div','k',I18N.tl(L,'doc.billTo')));
  b1.appendChild(el('div','nm',esc(c.name||'—')));
  const lines=[];
  if(c.company) lines.push(esc(c.company));
  if(c.address) lines.push(esc(c.address).replace(/\n/g,'<br>'));
  const ct=[c.phone,c.email].filter(Boolean).map(esc).join(' · ');
  if(ct) lines.push(ct);
  const ids=[];
  if(c.taxId) ids.push(I18N.tl(L,'edit.taxId')+' : '+esc(c.taxId));
  if(c.ice) ids.push('ICE : '+esc(c.ice));
  if(ids.length) lines.push(ids.join(' · '));
  b1.setAttribute('dir','auto');
  b1.appendChild(el('div','ln',lines.join('<br>')));
  wrap.appendChild(b1);
  const b2=el('div','d-box');
  b2.appendChild(el('div','k',I18N.tl(L,'doc.from')));
  b2.appendChild(el('div','nm',esc((q.company||{}).name||'—')));
  const l2=[];
  if(q.company&&q.company.phone) l2.push(esc(q.company.phone));
  if(q.company&&q.company.email) l2.push(esc(q.company.email));
  if(q.paymentTerms) l2.push(I18N.tl(L,'doc.payment')+' : '+esc(q.paymentTerms));
  if(q.deliveryTerms) l2.push(I18N.tl(L,'doc.delivery')+' : '+esc(q.deliveryTerms));
  b2.setAttribute('dir','auto');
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
function totalsBlock(q,L,tot){
  const cur=q.currency, wrap=el('div','d-totals');
  const t=el('table'); const rows=[];
  const add=(l,v,cls)=>{ rows.push('<tr'+(cls?' class="'+cls+'"':'')+'><td class="l">'+esc(l)+'</td><td class="v"><bdi>'+esc(v)+'</bdi></td></tr>'); };
  add(I18N.tl(L,'doc.subtotal'),fmtMoney(tot.subtotal,cur,L));
  if(tot.discount>0) add(I18N.tl(L,'doc.globalDiscount'),'− '+fmtMoney(tot.discount,cur,L));
  if(tot.chargesTotal>0) add(I18N.tl(L,'edit.extraCharges'),fmtMoney(tot.chargesTotal,cur,L));
  if(tot.discount>0||tot.chargesTotal>0) add(I18N.tl(L,'doc.taxable'),fmtMoney(tot.taxable,cur,L));
  tot.vatGroups.forEach(g=>add(I18N.tl(L,'doc.vatLine',{r:g.rate}),fmtMoney(g.amount,cur,L)));
  if(!tot.vatGroups.length) add(I18N.tl(L,'doc.vatTotal'),fmtMoney(0,cur,L));
  add(I18N.tl(L,'doc.totalTTC'),fmtMoney(tot.ttc,cur,L),'grand');
  if(tot.deposit>0){
    add(I18N.tl(L,'doc.deposit')+' ('+Store.fmtNum(q.depositPct,0)+'%)',fmtMoney(tot.deposit,cur,L),'deposit');
    add(I18N.tl(L,'doc.balance'),fmtMoney(tot.balance,cur,L),'deposit');
  }
  t.innerHTML=rows.join('');
  wrap.appendChild(t);
  return wrap;
}
function termsBlock(q,L){
  const items=[];
  if(q.paymentTerms) items.push([I18N.tl(L,'doc.payment'),esc(q.paymentTerms)]);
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
  d.textContent=I18N.tl(L,'doc.words',{d:q.type==='invoice'?I18N.tl(L,'doc.invoice').toLowerCase():I18N.tl(L,'doc.quote').toLowerCase(),w:''}).replace(/:\s*$/,'')+' '+w;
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

window.Doc={TPL,tplById,buildPages,renderPages,renderFull,previewHTML,amountWords,esc,PAGE_W,PAGE_H};
})();
/* pdf — print pipeline + direct PDF download */
(function(){
const {esc}=Doc;
function fileName(q){
  const n=(q.number||'devis').replace(/[^\w\-]+/g,'-');
  const c=((q.customer&&q.customer.name)||'').replace(/[^\w\-]+/g,'-').replace(/^-+|-+$/g,'');
  return (n+(c?'-'+c:'')).replace(/-+/g,'-').toLowerCase()+'.pdf';
}
async function download(q){
  if(typeof html2canvas!=='function'||!window.jspdf) throw new Error('lib');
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
window.Pdf={download,print,fileName};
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
const UNITS={'m2':'m2','m²':'m2','ml':'ml','m':'ml','u':'u','unite':'u','unité':'u','piece':'u','pièce':'u','h':'hour','heure':'hour','j':'day','jour':'day','journee':'day','kg':'kg','lot':'lot','forfait':'forfait','mois':'month'};
const QRE=/(\d+(?:[.,]\d+)?)\s*(m2|m²|ml|m|u|unité|unite|pièce|piece|pcs|h|heure|heures|j|jour|jours|kg|lot|forfait|mois)?/gi;
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
function matchTerm(text){
  const n=norm(text);
  let best=null,bestLen=0;
  G.forEach(g=>{
    g.k.forEach(k=>{ const kn=norm(k); if(n.includes(kn)&&kn.length>bestLen){ best=g; bestLen=kn.length; } });
  });
  return best;
}
function parseText(text){
  const out=[];
  const chunks=String(text||'').split(/[\n;•·]+|(?:\s+et\s+)|,/i).map(s=>s.trim()).filter(Boolean);
  chunks.forEach(ch=>{
    const g=matchTerm(ch);
    QRE.lastIndex=0;
    const m=QRE.exec(ch);
    let qty=1,unit=g?g.unit:'u';
    if(m){ qty=parseFloat(m[1].replace(',','.'))||1; if(m[2]) unit=UNITS[norm(m[2])]||unit; }
    if(!g&&!m) return;
    const desc=g? g.fr : ch.charAt(0).toUpperCase()+ch.slice(1);
    out.push({ref:'',description:desc,qty:qty,unit:unit,price:0,discount:0,vat:Number(Store.settings.defaults.vat)||20});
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
        if(m){ const arr=JSON.parse(m[0]); return arr.map(x=>({ref:x.ref||'',description:x.description||'',qty:Number(x.qty)||1,unit:x.unit||'u',price:0,discount:0,vat:Number(Store.settings.defaults.vat)||20})); }
      }
    }catch(e){ console.warn('gemini fallback',e); }
  }
  return parseText(text);
}
async function aiImprove(text,lang){
  if(Store.settings.gemini.key){
    try{
      const out=await gemini('Rewrite this quote line as professional commercial wording, same language ('+lang+'), no prices, max 180 chars. Reply with the text only.\n\n'+text);
      if(out) return out.trim();
    }catch(e){}
  }
  return improve(text,lang);
}
async function aiTranslate(text,target){
  if(Store.settings.gemini.key){
    try{
      const out=await gemini('Translate this quote line into '+(target==='ar'?'Arabic':target==='en'?'English':'French')+'. Keep technical terms. Reply with the translation only.\n\n'+text);
      if(out) return out.trim();
    }catch(e){}
  }
  return translate(text,target);
}
window.AI={parseText,improve,translate,missing,structure,aiParse,aiImprove,aiTranslate,hasGemini:()=>!!Store.settings.gemini.key};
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
function modal(opts){
  const root=$('#modal-root');
  const back=document.createElement('div');
  back.className='modal-backdrop';
  const maxW=opts.wide?'960px':'640px';
  back.innerHTML='<div class="modal" style="max-width:'+maxW+'"><div class="modal-head"><h3>'+esc(opts.title||'')+'</h3><div class="spacer"></div><button class="icon-btn" data-close>✕</button></div>'+
    '<div class="modal-body">'+(opts.bodyHTML||'')+'</div>'+
    (opts.footHTML?'<div class="modal-foot">'+opts.footHTML+'</div>':'')+'</div>';
  root.appendChild(back);
  const close=()=>{ back.remove(); if(opts.onClose) opts.onClose(); };
  back.addEventListener('click',e=>{ if(e.target===back||e.target.hasAttribute('data-close')) close(); });
  if(opts.onMount) opts.onMount(back,close);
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
function pill(st){
  const map={draft:'draft',sent:'sent',accepted:'accepted',rejected:'rejected',expired:'expired',archived:'archived'};
  return '<span class="pill '+(map[st]||'draft')+'">'+esc(t('status.'+st))+'</span>';
}
function statusSelect(q,onChange){
  const opts=['draft','sent','accepted','rejected'].map(s=>'<option value="'+s+'"'+(q.status===s?' selected':'')+'>'+esc(t('status.'+s))+'</option>').join('');
  return '<select data-status-for="'+q.id+'" style="max-width:140px;padding:6px 9px;font-size:12.5px">'+opts+'</select>';
}

/* ---------------- router ---------------- */
const ROUTES={
  '': 'dashboard', 'dashboard':'dashboard', 'quotes':'quotes', 'quote':'editor', 'customers':'customers',
  'products':'products', 'templates':'templates', 'settings':'settings'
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
const TITLES={dashboard:'nav.dashboard',quotes:'nav.quotes',customers:'nav.customers',products:'nav.products',templates:'nav.templates',settings:'nav.settings'};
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
  document.documentElement.lang=l;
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
  const recent=S().activity.slice(0,8).map(a=>'<div class="item"><div class="dot"></div><div><div>'+esc(a.text)+'</div><div class="muted small">'+esc(new Date(a.at).toLocaleString(lang()==='ar'?'ar-MA':'fr-FR',{day:'2-digit',month:'short',hour:'2-digit',minute:'2-digit'}))+'</div></div></div>').join('');
  const expiring=S().quotes.filter(q=>{ const s=Store.effectiveStatus(q); return (s==='sent'||s==='draft')&&q.validUntil&&q.validUntil>=Store.todayISO()&&q.validUntil<=Store.addDays(Store.todayISO(),7); }).slice(0,5);
  wrap.innerHTML=
  '<div class="row" style="margin-bottom:16px"><div><h1 style="font-size:22px">'+esc(t('dash.title'))+'</h1><div class="muted">'+esc(new Date().toLocaleDateString(lang()==='ar'?'ar-MA':'fr-FR',{weekday:'long',day:'numeric',month:'long',year:'numeric'}))+'</div></div><div class="spacer"></div>'+
    '<button class="btn" data-act="new">'+esc(t('action.newQuote'))+'</button></div>'+
  '<div class="kpi-grid" style="margin-bottom:16px">'+
    kpi(t('dash.totalQuotes'),st.count,'accent')+
    kpi(t('dash.totalValue'),'<span class="sm">'+m(st.total)+'</span>')+
    kpi(t('dash.acceptedValue'),'<span class="sm">'+m(st.acceptedValue)+'</span>')+
    kpi(t('dash.conversion'),st.conv+'%')+
  '</div>'+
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
let qf={q:'',status:'',customer:'',from:'',to:'',sort:'date',archived:false,type:'quote'};
function viewQuotes(){
  const wrap=document.createElement('div');
  const all=S().quotes.filter(q=>(q.type||'quote')===qf.type);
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
      '<td class="nowrap">'+esc(q.projectTitle||'—')+'</td>'+
      '<td class="num nowrap" style="font-weight:700">'+esc(m(tot.ttc,q.currency))+'</td>'+
      '<td>'+pill(Store.effectiveStatus(q))+'</td>'+
      '<td class="nowrap"><a class="btn btn-sm" href="#/quote/'+q.id+'">'+esc(t('action.open'))+'</a></td></tr>';
  }).join('');
  wrap.innerHTML=
  '<div class="row" style="margin-bottom:14px"><h1 style="font-size:22px">'+esc(t('quotes.title'))+'</h1><div class="spacer"></div><button class="btn btn-primary" data-act="new">'+esc(t('action.newQuote'))+'</button></div>'+
  '<div class="tabs"><button data-act="tab" data-type="quote" class="'+(qf.type==='quote'?'active':'')+'">'+esc(t('quotes.devis'))+' ('+S().quotes.filter(q=>(q.type||'quote')==='quote').length+')</button>'+
  '<button data-act="tab" data-type="invoice" class="'+(qf.type==='invoice'?'active':'')+'">'+esc(t('quotes.invoices'))+' ('+S().quotes.filter(q=>q.type==='invoice').length+')</button></div>'+
  '<div class="toolbar">'+
    '<div class="search"><input id="f-q" type="text" placeholder="'+esc(t('quotes.searchPh'))+'" value="'+esc(qf.q)+'"></div>'+
    '<select id="f-status" style="max-width:150px"><option value="">'+esc(t('quotes.filterStatus'))+'</option>'+['draft','sent','accepted','rejected','expired'].map(s=>'<option value="'+s+'"'+(qf.status===s?' selected':'')+'>'+esc(t('status.'+s))+'</option>').join('')+'</select>'+
    '<select id="f-customer" style="max-width:170px"><option value="">'+esc(t('quotes.filterCustomer'))+'</option>'+customers.map(c=>'<option '+(qf.customer===c?'selected':'')+'>'+esc(c)+'</option>').join('')+'</select>'+
    '<input id="f-from" type="date" value="'+esc(qf.from)+'" style="max-width:150px" title="'+esc(t('quotes.filterFrom'))+'">'+
    '<input id="f-to" type="date" value="'+esc(qf.to)+'" style="max-width:150px" title="'+esc(t('quotes.filterTo'))+'">'+
    '<select id="f-sort" style="max-width:170px"><option value="date"'+(qf.sort==='date'?' selected':'')+'>'+esc(t('quotes.sortDate'))+'</option><option value="amount"'+(qf.sort==='amount'?' selected':'')+'>'+esc(t('quotes.sortAmount'))+'</option><option value="customer"'+(qf.sort==='customer'?' selected':'')+'>'+esc(t('quotes.sortCustomer'))+'</option></select>'+
    '<label class="check"><input type="checkbox" id="f-archived" '+(qf.archived?'checked':'')+'>'+esc(t('quotes.showArchived'))+'</label>'+
  '</div>'+
  (list.length? '<div class="card tbl-wrap"><table class="tbl"><thead><tr><th>'+esc(t('common.number'))+'</th><th>'+esc(t('common.customer'))+'</th><th>'+esc(t('edit.projectTitle'))+'</th><th class="right">'+esc(t('common.total'))+'</th><th>'+esc(t('common.status'))+'</th><th></th></tr></thead><tbody>'+rows+'</tbody></table></div>'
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
function refreshList(){
  const root=$('#view');
  const scroll=window.scrollY;
  root.innerHTML=''; root.appendChild(viewQuotes()); window.scrollTo(0,scroll);
  const q=$('#f-q'); if(q&&qf.q){ q.focus(); q.setSelectionRange(q.value.length,q.value.length); }
}

window.Views=window.Views||{};
Views.dashboard=viewDashboard; Views.quotes=viewQuotes;
window.UI={toast,modal,confirmBox,pill,statusSelect,route,render,setLang,go,viewQuotes,refreshList,setTitle,applyDir,esc,m,$,$$,lang,S,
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
  const p=prod||{ref:'',name:'',description:'',category:'',type:'service',price:0,vat:Number(S().settings.defaults.vat)||20};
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
        Store.saveProduct({id:prod?prod.id:undefined,ref:g('ref'),name:g('name'),description:g('description'),category:g('category'),unit:g('unit')||'u',type:g('type'),price:Number(g('price'))||0,vat:Number(g('vat'))||0});
        close(); UI.render(); toast(t('toast.productSaved'),'ok');
      });
    }});
}

/* ---------------- templates ---------------- */
function sampleQuote(tpl){
  const q=Store.newQuote();
  q.template=tpl;
  q.number='DEV-2026-0042'; q.company=S().settings.company.name?S().settings.company:{name:'ZY Tech Solutions',address:'Hay al Azhar N°13, Casablanca',phone:'+212 6 60 66 37 09',email:'contact@zytech.ma',ice:'0023456789012',rc:'123456',if:'45678901'};
  q.customer={name:'Société Al Amal',company:'Al Amal SARL',address:'Bd Mohammed V, Kénitra',phone:'+212 6 12 34 56 78',email:'contact@alamal.ma',taxId:'',ice:'0012345678901'};
  q.projectTitle=t('doc.tpl.'+tpl);
  q.projectDescription='';
  q.sections=[
    {id:'s1',name:'MATÉRIAUX',items:[
      {id:'i1',ref:'MAT-01',description:'Carrelage 60x60 grès cérame',qty:45,unit:'m2',price:95,discount:0,vat:20},
      {id:'i2',ref:'MAT-02',description:'Colle et joints haute performance',qty:8,unit:'u',price:75,discount:0,vat:20}
    ]},
    {id:'s2',name:"MAIN D'ŒUVRE",items:[
      {id:'i3',ref:'MO-01',description:'Pose carrelage et finitions',qty:45,unit:'m2',price:60,discount:0,vat:20}
    ]}
  ];
  q.paymentTerms=S().settings.defaults.payment||'Acompte 30% à la commande, solde à la livraison.';
  q.deliveryTerms='10 jours ouvrables';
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
      f('name',t('edit.companyName'),co.name)+f('phone',t('edit.phone'),co.phone)+
      '<div style="grid-column:1/-1">'+f('address',t('edit.address'),co.address)+'</div>'+
      f('email',t('edit.email'),co.email)+f('website',t('edit.website'),co.website)+
      f('ice','ICE',co.ice)+f('if','IF',co.if)+f('rc','RC',co.rc)+f('patente',t('edit.patente'),co.patente)+
      f('vatNumber',t('edit.vatNumber'),co.vatNumber)+f('siren','SIREN / SIRET',co.siren)+
      '<div style="grid-column:1/-1">'+f('bank',t('edit.bank'),co.bank)+'</div>'+
      '<div style="grid-column:1/-1"><div class="field"><label>'+esc(t('edit.logo'))+'</label><div class="row"><input id="s_logo" type="file" accept="image/*" style="max-width:230px"><span id="logo-preview">'+(co.logo?'<img src="'+co.logo+'" style="max-height:38px">':'')+'</span></div></div></div>'+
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
      '<div class="row"><button class="btn" data-act="export">'+esc(t('set.exportJson'))+'</button><button class="btn" data-act="import">'+esc(t('set.importJson'))+'</button><button class="btn btn-danger" data-act="reset">'+esc(t('set.resetAll'))+'</button></div>'+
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
      r.onload=()=>{ try{ Store.importJSON(r.result); toast(t('toast.imported'),'ok'); UI.render(); }catch(err){ toast(t('toast.importError'),'err'); } };
      r.readAsText(f);
    });
  },0);
  return wrap;
}
function saveSettings(){
  const g=id=>{ const e=document.querySelector('#s_'+id); return e?e.value.trim():undefined; };
  const st=S().settings;
  ['name','phone','address','email','website','ice','if','rc','patente','vatNumber','siren','bank'].forEach(k=>{ const v=g(k); if(v!==undefined) st.company[k]=v; });
  st.defaults.lang=g('lang')||st.defaults.lang;
  st.defaults.docLang=g('docLang')||st.defaults.docLang;
  st.defaults.currency=g('currency')||st.defaults.currency;
  st.defaults.vat=Number(g('vat'))||0;
  st.defaults.validity=Number(g('validity'))||30;
  st.defaults.deposit=Number(g('deposit'))||0;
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
  if(!st.supabase.url||!st.supabase.key){ toast(t('set.storage'),''); return; }
  const row=await Store.pullRemote();
  if(row&&row.state&&(row.updated_at||'')>(S().savedAt||'')) Store.applyRemote(row.state);
  const ok=await Store.pushRemote();
  toast(ok?t('set.supabaseConnected'):t('set.storage'),ok?'ok':'err');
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
  const row=await Store.pullRemote();
  if(row&&row.state&&(row.updated_at||'')>(S().savedAt||'')) Store.applyRemote(row.state);
  const ok=await Store.pushRemote();
  toast(ok?t('set.syncDone'):t('set.storage'),ok?'ok':'err');
  UI.render();
}

window.Views=window.Views||{};
Views.customers=viewCustomers; Views.products=viewProducts; Views.templates=viewTemplates; Views.settings=viewSettings;
window.UI2={customerModal,productModal,templatePreview,saveSettings,sbConnect,sbNewSyncId,sbSyncNow,sampleQuote,field};
})();
/* editor — quote editor */
(function(){
const {toast,modal,esc,m,$,lang,S}=UI;
const t=I18N.t;
let W=null;      // working copy
let dirty=false;
let miniTimer=null;

function clone(o){ return JSON.parse(JSON.stringify(o)); }
function getPath(o,p){ return p.split('.').reduce((a,k)=>a==null?a:a[k],o); }
function setPath(o,p,v){ const ks=p.split('.'); let a=o; for(let i=0;i<ks.length-1;i++){ const k=ks[i]; if(a[k]==null) a[k]=/^\d+$/.test(ks[i+1])?[]:{}; a=a[k]; } a[ks[ks.length-1]]=v; }

function load(param){
  if(W){
    if(param==='new' && !Store.getQuote(W.id)) return;
    if(param && param===W.id) return;
  }
  if(param&&param!=='new'){
    const q=Store.getQuote(param);
    if(q){ W=clone(q); return; }
  }
  W=Store.newQuote();
  if(!W.number) W.number=Store.nextNumber('quote');
}
function q(){ return W; }
function markDirty(){ dirty=true; const el=document.querySelector('#ed-dirty'); if(el) el.style.display='inline'; }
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
    '<div class="c-desc"><input data-bind="sections.'+secIdx+'.items.'+itIdx+'.description" value="'+esc(it.description||'')+'" placeholder="'+esc(t('common.description'))+'"></div>'+
    '<div class="c-qty">'+lb(t('common.qty'))+'<input data-bind="sections.'+secIdx+'.items.'+itIdx+'.qty" data-type="num" type="number" step="0.01" value="'+(Number(it.qty)||0)+'" aria-label="'+esc(t('common.qty'))+'"></div>'+
    '<div class="c-unit">'+lb(t('common.unit'))+'<select data-bind="sections.'+secIdx+'.items.'+itIdx+'.unit">'+UNIT_OPTS.map(u=>'<option value="'+u[0]+'"'+(it.unit===u[0]?' selected':'')+'>'+esc(u[1])+'</option>').join('')+'</select></div>'+
    '<div class="c-price">'+lb(t('common.price'))+'<input data-bind="sections.'+secIdx+'.items.'+itIdx+'.price" data-type="num" type="number" step="0.01" value="'+(Number(it.price)||0)+'" aria-label="'+esc(t('common.price'))+'"></div>'+
    '<div class="c-disc">'+lb(t('common.discount'))+'<input data-bind="sections.'+secIdx+'.items.'+itIdx+'.discount" data-type="num" type="number" step="0.1" value="'+(Number(it.discount)||0)+'" aria-label="'+esc(t('common.discount'))+'"></div>'+
    '<div class="c-vat">'+lb(t('common.vat'))+'<input data-bind="sections.'+secIdx+'.items.'+itIdx+'.vat" data-type="num" type="number" step="0.1" value="'+(Number(it.vat)||0)+'" aria-label="'+esc(t('common.vat'))+'"></div>'+
    '<div class="c-tot"><span class="muted small only-mobile">'+esc(t('common.lineTotal'))+'</span><span class="tot">'+esc(m(tot,W.currency))+'</span></div>'+
    '<div class="c-acts" style="display:flex;gap:2px;justify-content:flex-end">'+
      '<button class="del" data-act="ai-improve" data-sec="'+secIdx+'" data-item="'+itIdx+'" title="'+esc(t('ai.improve'))+'">✦</button>'+
      '<button class="del" data-act="line-up" data-sec="'+secIdx+'" data-item="'+itIdx+'" title="'+esc(t('edit.moveUp'))+'">▲</button>'+
      '<button class="del" data-act="line-down" data-sec="'+secIdx+'" data-item="'+itIdx+'" title="'+esc(t('edit.moveDown'))+'">▼</button>'+
      '<button class="del" data-act="line-del" data-sec="'+secIdx+'" data-item="'+itIdx+'" title="'+esc(t('edit.deleteLine'))+'">✕</button>'+
    '</div></div>';
}
function linesHTML(){
  return (W.sections||[]).map((sec,si)=>{
    const secTot=Store.round2((sec.items||[]).reduce((s,it)=>s+(Number(it.qty)||0)*(Number(it.price)||0)*(1-(Number(it.discount)||0)/100),0));
    return '<div class="line-block"><div class="line-block-head">'+
      '<input data-bind="sections.'+si+'.name" value="'+esc(sec.name||'')+'" placeholder="'+esc(t('edit.sectionName'))+'" style="flex:1">'+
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
function editorHTML(){
  const tot=totals();
  const cur=W.currency;
  const charges=(W.charges||[]).map((c,i)=>'<div class="line-row" style="grid-template-columns:2fr .8fr .5fr 32px;padding:6px 10px" data-charge="'+i+'">'+
    '<input data-bind="charges.'+i+'.label" value="'+esc(c.label||'')+'" placeholder="'+esc(t('edit.chargeLabel'))+'">'+
    '<input data-bind="charges.'+i+'.amount" data-type="num" type="number" step="0.01" value="'+(Number(c.amount)||0)+'">'+
    '<input data-bind="charges.'+i+'.vat" data-type="num" type="number" step="0.1" value="'+(c.vat!=null?c.vat:S().settings.defaults.vat)+'">'+
    '<button class="del" data-act="charge-del" data-idx="'+i+'">✕</button></div>').join('');
  const tplList=Doc.TPL.map(x=>'<button class="tpl-card'+(W.template===x.id?' active':'')+'" data-act="tpl-set" data-tpl="'+x.id+'" style="padding:0"><div class="tpl-meta" style="padding:7px 9px;font-size:11.5px"><span>'+esc(t('doc.tpl.'+x.id))+'</span><span class="tpl-dot" style="background:'+x.dot+'"></span></div></button>').join('');
  return ''+
  '<div class="row" style="margin-bottom:14px;gap:8px">'+
    '<button class="btn btn-sm" data-act="back">← '+esc(t('action.back'))+'</button>'+
    '<div style="min-width:0"><div style="font-weight:700;font-size:16px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">'+esc(W.number||t('edit.untitled'))+'</div>'+
    '<div class="muted small" id="ed-dirty" style="display:none">'+esc(t('edit.unsaved'))+'</div></div>'+
    '<div class="spacer"></div>'+
    UI.statusSelect(W)+
    '<button class="btn btn-primary" data-act="save">'+esc(t('action.save'))+'</button>'+
  '</div>'+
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
    '<div class="panel"><div class="panel-head"><span class="step">3</span><h3>'+esc(t('edit.details'))+'</h3></div>'+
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
    '<div class="panel"><div class="panel-head"><span class="step">4</span><h3>'+esc(t('edit.items'))+'</h3><div class="spacer"></div><button class="btn btn-sm" data-act="pick-product">'+esc(t('edit.pickProduct'))+'</button></div>'+
      '<div class="panel-body" id="lines-body">'+linesHTML()+
        '<div class="row" style="margin-top:8px"><button class="btn btn-sm" data-act="sec-add">'+esc(t('action.addSection'))+'</button></div>'+
      '</div></div>'+
    '<div class="panel"><div class="panel-head"><span class="step">5</span><h3>'+esc(t('edit.extraCharges'))+' · '+esc(t('edit.globalDiscount'))+' · '+esc(t('edit.deposit'))+'</h3></div>'+
      '<div class="panel-body">'+
        '<div id="charges-body">'+charges+'</div>'+
        '<div class="row" style="margin:8px 0 14px"><button class="btn btn-sm" data-act="charge-add">'+esc(t('action.addCharge'))+'</button></div>'+
        '<div class="grid g3">'+
          '<div class="field"><label>'+esc(t('edit.globalDiscount'))+'</label><div class="row" style="gap:6px"><select data-bind="globalDiscount.type" style="max-width:90px"><option value="percent"'+(W.globalDiscount.type==='percent'?' selected':'')+'>%</option><option value="amount"'+(W.globalDiscount.type==='amount'?' selected':'')+'>'+esc(cur)+'</option></select>'+
            '<input data-bind="globalDiscount.value" data-type="num" type="number" step="0.01" value="'+(Number(W.globalDiscount.value)||0)+'"></div></div>'+
          fld('depositPct',t('edit.deposit'),{type:'number',step:'1'})+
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
    '<div class="panel"><div class="panel-head"><h3>'+esc(t('edit.totals'))+'</h3></div><div class="totals-panel" id="totals-body">'+totalsHTML(tot)+'</div>'+
      '<div class="panel-body" style="padding-top:0"><button class="btn btn-primary btn-block" data-act="preview">'+esc(t('action.preview'))+'</button>'+
      '<div class="row" style="margin-top:8px;gap:6px"><button class="btn btn-sm" data-act="pdf" style="flex:1">PDF</button><button class="btn btn-sm" data-act="print" style="flex:1">'+esc(t('action.print'))+'</button></div>'+
      '<div class="row" style="margin-top:6px;gap:6px"><button class="btn btn-sm" data-act="whatsapp" style="flex:1">WhatsApp</button><button class="btn btn-sm" data-act="email" style="flex:1">E-mail</button></div>'+
      '<div class="row" style="margin-top:6px;gap:6px"><button class="btn btn-sm" data-act="share" style="flex:1">'+esc(t('action.share'))+'</button><button class="btn btn-sm" data-act="duplicate" style="flex:1">'+esc(t('action.duplicate'))+'</button></div>'+
      '<div class="row" style="margin-top:6px;gap:6px"><button class="btn btn-sm" data-act="to-invoice" style="flex:1">'+esc(t('action.invoice'))+'</button><button class="btn btn-sm btn-danger" data-act="delete">✕</button></div>'+
      '</div></div>'+
    '<div class="panel"><div class="panel-head"><h3>'+esc(t('edit.template'))+'</h3><div class="spacer"></div><a href="#/templates" class="small">'+esc(t('action.see'))+'</a></div>'+
      '<div class="panel-body" style="display:grid;grid-template-columns:1fr 1fr;gap:6px">'+tplList+'</div></div>'+
    '<div class="panel"><div class="panel-head"><h3>'+esc(t('ai.title'))+'</h3><div class="spacer"></div><span class="pill '+(AI.hasGemini()?'accepted':'draft')+'">'+esc(AI.hasGemini()?t('ai.modeGemini'):t('ai.modeLocal'))+'</span></div>'+
      '<div class="panel-body">'+
        '<div class="field"><label>'+esc(t('ai.fromText'))+'</label><textarea id="ai-text" rows="3" placeholder="'+esc(t('ai.fromTextPh'))+'"></textarea></div>'+
        '<div class="row" style="margin-top:8px"><button class="btn btn-sm btn-accent" data-act="ai-parse">'+esc(t('ai.analyze'))+'</button>'+
        '<button class="btn btn-sm" data-act="ai-missing">'+esc(t('ai.missing'))+'</button>'+
        '<button class="btn btn-sm" data-act="ai-structure">'+esc(t('ai.structure'))+'</button></div>'+
        '<div class="row" style="margin-top:6px"><button class="btn btn-sm" data-act="ai-translate">'+esc(t('ai.translate'))+' → '+esc(W.lang.toUpperCase())+'</button></div>'+
        '<div id="ai-out" style="margin-top:10px"></div>'+
      '</div></div>'+
    '<div class="panel"><div class="panel-head"><h3>'+esc(t('tpl.preview'))+'</h3></div><div class="panel-body" style="padding:8px"><div id="mini-preview" class="doc-wrap" style="padding:6px;max-height:330px;overflow:hidden"></div></div></div>'+
  '</div></div>';
}
function totalsHTML(tot){
  const cur=W.currency;
  const rows=[];
  rows.push('<div class="tr"><span>'+esc(t('edit.subtotalHT'))+'</span><strong class="num">'+esc(m(tot.subtotal,cur))+'</strong></div>');
  if(tot.discount>0) rows.push('<div class="tr"><span>'+esc(t('edit.globalDiscount'))+'</span><strong class="num">− '+esc(m(tot.discount,cur))+'</strong></div>');
  if(tot.chargesTotal>0) rows.push('<div class="tr"><span>'+esc(t('edit.extraCharges'))+'</span><strong class="num">'+esc(m(tot.chargesTotal,cur))+'</strong></div>');
  tot.vatGroups.forEach(g=>rows.push('<div class="tr muted"><span>'+esc(t('doc.vatLine',{r:g.rate}))+' ('+esc(m(g.base,cur))+')</span><span class="num">'+esc(m(g.amount,cur))+'</span></div>'));
  rows.push('<div class="tr big"><span>'+esc(t('edit.totalTTC'))+'</span><span class="num">'+esc(m(tot.ttc,cur))+'</span></div>');
  if(tot.deposit>0){
    rows.push('<div class="tr muted"><span>'+esc(t('edit.depositAmount'))+' '+esc(Store.fmtNum(W.depositPct,0))+'%</span><span class="num">'+esc(m(tot.deposit,cur))+'</span></div>');
    rows.push('<div class="tr"><span>'+esc(t('edit.balance'))+'</span><strong class="num">'+esc(m(tot.balance,cur))+'</strong></div>');
  }
  rows.push('<div class="tr muted small"><span>'+esc(t('common.language'))+'</span><span>'+esc((W.lang||'fr').toUpperCase())+' · '+esc(t('doc.tpl.'+(W.template||'modern')))+'</span></div>');
  return rows.join('');
}
function refreshTotals(){
  const el=$('#totals-body'); if(el) el.innerHTML=totalsHTML(totals());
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
    markDirty();
    refreshTotals();
  });
  root.addEventListener('change',e=>{
    const el=e.target.closest('[data-bind]'); if(!el) return;
    const path=el.dataset.bind;
    setPath(W,path,el.value);
    markDirty();
    if(path==='lang'||path==='currency'||path==='template'){ /* re-render totals + preview */ refreshTotals(); }
  });
}

window.Editor={render,load,q,get W(){return W;},setW(v){W=v;},totals,refreshTotals,rerenderLines,rerenderCharges,markDirty,isDirty,bindInputs,
  setDirty(v){dirty=v;},scheduleMini,getPath,setPath,clone,UNIT_OPTS,editorHTML,linesHTML,totalsHTML};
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
function save(silent){
  const q=Editor.q();
  const existing=Store.getQuote(q.id);
  if(!q.number) q.number=Store.nextNumber('quote');
  Store.upsertQuote(Editor.clone(q));
  if(!existing) Store.bumpCounter(q.type==='invoice'?'invoice':'quote');
  Store.touchCustomerFromQuote(q);
  Store.logActivity('quote',(existing?t('edit.edit'):t('action.newQuote'))+' · '+(q.number||'')+' · '+((q.customer||{}).name||''),{id:q.id});
  Editor.setDirty(false);
  const d=$('#ed-dirty'); if(d) d.style.display='none';
  if(!silent) toast(t('toast.quoteSaved'),'ok');
  return q;
}
function requireSaved(){
  const q=Editor.q();
  if(!Store.getQuote(q.id)||Editor.isDirty()){ save(true); }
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
async function downloadPDF(){
  const q=requireSaved();
  try{ toast(t('pdf.generating')); await Pdf.download(Editor.clone(q)); toast(t('pdf.done'),'ok'); }
  catch(err){ console.warn(err); toast(t('pdf.error'),'err'); }
}
function printQ(){ const q=requireSaved(); Pdf.print(Editor.clone(q)); }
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
function whatsapp(){
  const q=requireSaved();
  const txt=summaryText(q);
  const phone=((q.customer||{}).phone||'').replace(/[^\d+]/g,'').replace(/^\+/,'');
  const url='https://wa.me/'+(phone?phone:'')+'?text='+encodeURIComponent(txt);
  window.open(url,'_blank');
}
function email(){
  const q=requireSaved();
  const txt=summaryText(q);
  const subject=I18N.tl(q.lang||'fr','share.emailSubject',{n:q.number||''});
  const body=txt;
  const to=(q.customer||{}).email||'';
  window.location.href='mailto:'+encodeURIComponent(to)+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);
}
async function share(){
  const q=requireSaved();
  const txt=summaryText(q);
  if(navigator.share){
    try{ await navigator.share({title:(q.number||'Devis'),text:txt}); return; }catch(e){ if(e.name==='AbortError') return; }
  }
  try{ await navigator.clipboard.writeText(txt); toast(t('share.copied'),'ok'); }catch(e){ toast(t('pdf.error'),'err'); }
}
function duplicate(){
  const q=requireSaved();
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
  Store.deleteQuote(q.id); Store.logActivity('quote',t('toast.quoteDeleted')+' · '+(q.number||''));
  toast(t('toast.quoteDeleted'),'ok'); UI.go('#/quotes');
}
function toInvoice(){
  const q=requireSaved();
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
  q.status=v; q.history=q.history||[]; q.history.unshift({at:new Date().toISOString(),status:v});
  if(Store.getQuote(q.id)){ Store.setStatus(Store.getQuote(q.id),v); }
  else save(true);
  Editor.markDirty();
  toast(t('toast.statusChanged'),'ok');
}
/* lines / sections */
function lineAdd(si){
  const q=Editor.q();
  q.sections[si].items.push(Store.defaultItem());
  Editor.rerenderLines(); Editor.markDirty();
}
function lineDel(si,ii){
  const q=Editor.q();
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
  if(!items.length){ aiOut('<div class="muted small">'+esc(t('ai.noLines'))+'</div>'); return; }
  aiOut('<div class="section-title">'+esc(t('ai.analysis'))+'</div>'+items.map((it,i)=>'<div class="row" style="justify-content:space-between;padding:5px 0;border-bottom:1px solid var(--line-2)"><div class="small">'+esc(it.description)+' <span class="muted">×'+esc(it.qty)+' '+esc(it.unit)+'</span></div></div>').join('')+
    '<div class="muted small" style="margin:6px 0">'+esc(t('ai.pricesNote'))+'</div>'+
    '<button class="btn btn-sm btn-primary" id="ai-apply">'+esc(t('ai.applyLines'))+'</button>');
  const btn=$('#ai-apply');
  if(btn) btn.addEventListener('click',()=>{
    const q=Editor.q();
    const secIdx=Math.max(0,q.sections.length-1);
    items.forEach(it=>{ it.id=Store.uid(); it.vat=Number(it.vat)||Number(S().settings.defaults.vat)||20; q.sections[secIdx].items.push(it); });
    Editor.rerenderLines(); Editor.markDirty(); aiOut('');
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
window.EditorActions={syncTermsToLang,save,preview,downloadPDF,printQ,whatsapp,email,share,duplicate,del,toInvoice,setStatus,
  lineAdd,lineDel,lineMove,secAdd,secDel,chargeAdd,chargeDel,tplSet,pickCustomer,pickProduct,
  aiParse,aiImprove,aiMissing,aiStructure,aiTranslate,renderFromW,summaryText,requireSaved};
})();
/* main — boot, routing, global actions */
(function(){
const {toast,modal,confirmBox,esc,m,$,$$,lang,S}=UI;
const t=I18N.t;
const A=()=>window.EditorActions;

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
    'save':()=>ed.save(),
    'preview':()=>ed.preview(),
    'pdf':()=>ed.downloadPDF(),
    'print':()=>ed.printQ(),
    'whatsapp':()=>ed.whatsapp(),
    'email':()=>ed.email(),
    'share':()=>ed.share(),
    'duplicate':()=>ed.duplicate(),
    'delete':()=>ed.del(),
    'to-invoice':()=>ed.toInvoice(),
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
    'export':()=>{
      const blob=new Blob([Store.exportJSON()],{type:'application/json'});
      const a=document.createElement('a'); a.href=URL.createObjectURL(blob);
      a.download='pro-devis-sauvegarde-'+Store.todayISO()+'.json'; a.click();
      setTimeout(()=>URL.revokeObjectURL(a.href),3000);
    },
    'import':()=>$('#import-file').click(),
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
    if(q){ Store.setStatus(q,sel.value); toast(t('toast.statusChanged'),'ok'); UI.render(); }
  }
});

function boot(){
  Store.load();
  I18N.setLang((S().ui&&S().ui.lang)||'fr');
  bindShell();
  if(!location.hash) location.hash='#/dashboard';
  window.Views=window.Views||{};
  Views.editor=function(param){ return Editor.render(param); };
  UI.route();
  // pull the synced state once, and adopt it only when it is newer than this device
  if(Store.remoteReady&&Store.remoteReady()){
    Store.pullRemote().then(row=>{
      if(row&&row.state&&(row.updated_at||'')>(S().savedAt||'')){ Store.applyRemote(row.state); UI.render(); }
      else if(location.hash.indexOf('settings')>=0) UI.render();   /* refresh the connected pill */
    });
  }
}
if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',boot); else boot();
})();
