(()=>{'use strict';
const A=window.APP,$=s=>document.querySelector(s),main=$('#main'),modal=$('#modal'),body=$('#modalBody'),GOAL=7,storage=A.key+'-v1';
const toneFor=topic=>['Love','Mercy','Compassion','Forgiveness','Reconciliation','Community','Connection','Welcome','Gentleness','Humility','Service'].includes(topic)?'rose':['Purpose','Truth','Wisdom','Integrity','Justice','Faith','Practice','Priorities','Leadership','Character','Sincerity','Prayer','Life'].includes(topic)?'violet':'dawn';
const graceTones={dawn:{bg:'#13223a',glow:'#876c55',accent:'#ffe1b0',middle:'#3e607e'},rose:{bg:'#19263c',glow:'#70638f',accent:'#f1ddff',middle:'#465d88'},violet:{bg:'#11243e',glow:'#486fa6',accent:'#dcecff',middle:'#3e658b'}};
const locales=window.GRACE_LOCALES,canonical=A.items.slice();let lang='en',activeLocale=locales.en,translation=A.translation?.code||'',languageRequest=0;
const phrases={"en":["Your space","Saved collection","Private journal","Save a card from the feed to revisit here.","Explore collection","Read","Remove","No reflections yet. Start with a card that moves you.","Edit","Delete","Delete reflection?","This cannot be undone.","Delete permanently","Export backup","Restore backup","Resume draft","Small","Default","Large","Larger","Dark","Light","Text size","Appearance","Scripture translation","No matches. Try another word or topic.","Copy reading link","Link copied","Journal updated","Discard draft","Download my text","Draft saved on this device.","No pending edits.","Draft recovered on this device.","Drafts stay in this browser.","Keep a private backup. Browser data can be erased. The file includes notes, drafts, saved cards and history in plain text.","Read together","What word in @ stays with you?","Who needs the care you see in @?","What question would you bring to Jesus after reading @?","How could you put @ into practice today?","What might @ invite you to let go of?","How does @ change your next prayer?","What surprises you in @?","What does @ ask you to reconsider?","Read the chapter","Privacy and contact","This text is unsaved. Download a copy before closing. Check storage or changes in another tab.","Close without saving your changes?","Discard this draft?","Write something first. Use Journal to delete an entry.","Merge backup? Existing notes take priority.","New entries","Skipped","Backup restored","Invalid backup","Use your browser menu to add this app to your Home Screen. Back up first.","Source and credits"],"tl":["Iyong espasyo","Mga naka-save","Pribadong talaarawan","I-save ang isang kard para mabalikan dito.","Tingnan ang koleksiyon","Basahin","Alisin","Wala pang pagninilay. Magsimula sa isang talatang tumimo sa iyo.","Baguhin","Burahin","Burahin ang pagninilay?","Hindi na ito maibabalik.","Tuluyang burahin","Mag-backup","Ibalik ang backup","Ituloy ang burador","Maliit","Karaniwan","Malaki","Mas malaki","Madilim","Maliwanag","Laki ng teksto","Hitsura","Salin ng Bibliya","Walang tugma. Subukan ang ibang salita.","Kopyahin ang link","Nakopya ang link","Nai-save sa talaarawan","Itapon ang burador","I-download ang teksto","Nai-save ang burador sa device na ito.","Walang nakabinbing pagbabago.","Naibalik ang burador.","Sa browser na ito lang ang mga burador.","Magtabi ng pribadong backup. Maaaring mabura ang datos ng browser. Mababasa sa file ang mga tala, burador, kard at kasaysayan.","Basahin din","Anong salita sa @ ang tumatak sa iyo?","Sino ang nangangailangan ng malasakit na makikita sa @?","Ano ang itatanong mo kay Jesus matapos basahin ang @?","Paano mo maisasabuhay ang @ ngayon?","Ano ang maaari mong bitawan ayon sa @?","Paano babaguhin ng @ ang iyong panalangin?","Ano ang ikinagulat mo sa @?","Ano ang hinihikayat ng @ na pag-isipan mong muli?","Basahin ang kabanata","Pagkapribado at pakikipag-ugnayan","Hindi na-save. Mag-download ng kopya bago isara. Tingnan ang espasyo o ibang tab.","Isara nang hindi sine-save?","Itapon ang burador?","Sumulat muna. Sa talaarawan maaaring magbura.","Pagsamahin ang backup? Mananatili ang mga kasalukuyang tala.","Mga bagong tala","Nilaktawan","Naibalik ang backup","Di-wastong backup","Idagdag sa Home Screen gamit ang menu ng browser. Mag-backup muna.","Pinagmulan at mga pagkilala"],"es":["Tu espacio","Guardados","Diario privado","Guarda una tarjeta para volver a verla aquí.","Explorar colección","Leer","Quitar","Aún no hay reflexiones. Empieza con un pasaje que te conmueva.","Editar","Eliminar","¿Eliminar reflexión?","No se puede deshacer.","Eliminar para siempre","Exportar copia","Restaurar copia","Continuar borrador","Pequeño","Normal","Grande","Más grande","Oscuro","Claro","Tamaño del texto","Apariencia","Traducción bíblica","Sin resultados. Prueba otra palabra.","Copiar enlace","Enlace copiado","Diario actualizado","Descartar borrador","Descargar texto","Borrador guardado aquí.","Sin cambios pendientes.","Borrador recuperado.","Los borradores se guardan en este navegador.","Guarda una copia privada. El navegador puede borrar los datos. El archivo incluye notas, borradores, tarjetas e historial sin cifrar.","Lee también","¿Qué palabra de @ recuerdas?","¿Quién necesita el cuidado que ves en @?","¿Qué le preguntarías a Jesús tras leer @?","¿Cómo puedes vivir @ hoy?","¿Qué te invita a soltar @?","¿Cómo cambia @ tu oración?","¿Qué te sorprende de @?","¿Qué te invita a reconsiderar @?","Leer el capítulo","Privacidad y contacto","Texto sin guardar. Descarga una copia antes de cerrar. Revisa el espacio u otra pestaña.","¿Cerrar sin guardar?","¿Descartar este borrador?","Escribe algo primero. Elimina las entradas desde el diario.","¿Combinar la copia? Se conservan las notas actuales.","Entradas nuevas","Omitidas","Copia restaurada","Copia no válida","Añade la app a la pantalla de inicio desde el navegador. Haz una copia primero.","Fuente y créditos"],"pt":["Seu espaço","Itens salvos","Diário privado","Salve um cartão para revê-lo aqui.","Explorar coleção","Ler","Remover","Ainda não há reflexões. Comece com uma passagem que toque você.","Editar","Excluir","Excluir reflexão?","Esta ação é irreversível.","Excluir para sempre","Exportar cópia","Restaurar cópia","Retomar rascunho","Pequeno","Normal","Grande","Maior","Escuro","Claro","Tamanho do texto","Aparência","Tradução bíblica","Sem resultados. Tente outra palavra.","Copiar link","Link copiado","Diário atualizado","Descartar rascunho","Baixar texto","Rascunho salvo aqui.","Sem alterações pendentes.","Rascunho recuperado.","Os rascunhos ficam neste navegador.","Guarde uma cópia privada. O navegador pode apagar os dados. O arquivo contém notas, rascunhos, cartões e histórico sem criptografia.","Leia também","Que palavra de @ ficou com você?","Quem precisa do cuidado que você vê em @?","O que perguntaria a Jesus após ler @?","Como viver @ hoje?","O que @ convida você a deixar para trás?","Como @ muda sua oração?","O que surpreende você em @?","O que @ convida você a repensar?","Ler o capítulo","Privacidade e contato","Texto não salvo. Baixe uma cópia antes de fechar. Verifique o espaço ou outra aba.","Fechar sem salvar?","Descartar este rascunho?","Escreva algo primeiro. Exclua pelo diário.","Mesclar cópia? As notas atuais serão mantidas.","Novas entradas","Ignoradas","Cópia restaurada","Cópia inválida","Use o menu do navegador para adicionar à tela inicial. Faça uma cópia antes.","Fonte e créditos"],"fr":["Votre espace","Favoris","Journal privé","Enregistrez une carte pour la retrouver ici.","Explorer la collection","Lire","Retirer","Aucune réflexion. Commencez par un passage qui vous touche.","Modifier","Supprimer","Supprimer cette réflexion ?","Cette action est irréversible.","Supprimer définitivement","Exporter une copie","Restaurer une copie","Reprendre le brouillon","Petit","Normal","Grand","Très grand","Sombre","Clair","Taille du texte","Apparence","Traduction biblique","Aucun résultat. Essayez un autre mot.","Copier le lien","Lien copié","Journal mis à jour","Supprimer le brouillon","Télécharger le texte","Brouillon enregistré ici.","Aucune modification en attente.","Brouillon récupéré.","Les brouillons restent dans ce navigateur.","Gardez une copie privée. Le navigateur peut effacer les données. Le fichier contient notes, brouillons, cartes et historique en clair.","À lire aussi","Quel mot de @ vous reste en mémoire ?","Qui a besoin de cette attention évoquée en @ ?","Que demanderiez-vous à Jésus après avoir lu @ ?","Comment vivre @ aujourd’hui ?","Que pourriez-vous lâcher après avoir lu @ ?","Comment @ change-t-il votre prière ?","Que trouvez-vous surprenant en @ ?","Que pourriez-vous reconsidérer après avoir lu @ ?","Lire le chapitre","Confidentialité et contact","Texte non enregistré. Téléchargez une copie avant de fermer. Vérifiez le stockage ou un autre onglet.","Fermer sans enregistrer ?","Supprimer ce brouillon ?","Écrivez d’abord. Supprimez depuis le journal.","Fusionner la copie ? Vos notes actuelles seront conservées.","Nouvelles entrées","Ignorées","Copie restaurée","Copie invalide","Ajoutez cette app à l’écran d’accueil via le navigateur. Faites une copie avant.","Source et crédits"],"de":["Dein Bereich","Gespeichert","Privates Tagebuch","Speichere eine Karte, um sie hier wiederzufinden.","Sammlung öffnen","Lesen","Entfernen","Noch keine Einträge. Beginne mit einem Vers, der dich berührt.","Bearbeiten","Löschen","Eintrag löschen?","Das lässt sich nicht rückgängig machen.","Endgültig löschen","Sicherung exportieren","Sicherung laden","Entwurf fortsetzen","Klein","Standard","Groß","Größer","Dunkel","Hell","Textgröße","Darstellung","Bibelübersetzung","Keine Treffer. Versuche ein anderes Wort.","Link kopieren","Link kopiert","Eintrag gespeichert","Entwurf verwerfen","Text herunterladen","Entwurf hier gespeichert.","Keine offenen Änderungen.","Entwurf wiederhergestellt.","Entwürfe bleiben in diesem Browser.","Bewahre eine private Sicherung auf. Browserdaten können gelöscht werden. Die Datei enthält Notizen, Entwürfe, Karten und Verlauf im Klartext.","Lies auch","Welches Wort aus @ bleibt dir im Sinn?","Wer braucht die Fürsorge aus @?","Was würdest du Jesus nach dem Lesen von @ fragen?","Wie kannst du @ heute leben?","Was könntest du nach der Lektüre von @ loslassen?","Wie verändert @ dein Gebet?","Was überrascht dich an @?","Was möchtest du nach @ neu überdenken?","Kapitel lesen","Datenschutz und Kontakt","Text nicht gespeichert. Lade vor dem Schließen eine Kopie herunter. Prüfe Speicher und andere Tabs.","Ohne Speichern schließen?","Entwurf verwerfen?","Schreibe zuerst etwas. Löschen kannst du im Tagebuch.","Sicherung zusammenführen? Vorhandene Notizen bleiben erhalten.","Neue Einträge","Übersprungen","Sicherung geladen","Ungültige Sicherung","Über das Browsermenü zum Startbildschirm hinzufügen. Erstelle vorher eine Sicherung.","Quelle und Mitwirkende"],"ru":["Ваш раздел","Сохранённое","Личный дневник","Сохраните карточку, чтобы вернуться к ней здесь.","Открыть коллекцию","Читать","Убрать","Записей пока нет. Начните со стиха, который вас тронул.","Изменить","Удалить","Удалить запись?","Действие нельзя отменить.","Удалить навсегда","Создать копию","Восстановить копию","Открыть черновик","Мелкий","Обычный","Крупный","Ещё крупнее","Тёмная","Светлая","Размер текста","Оформление","Перевод Библии","Ничего не найдено. Попробуйте другое слово.","Копировать ссылку","Ссылка скопирована","Запись сохранена","Удалить черновик","Скачать текст","Черновик сохранён.","Нет изменений.","Черновик восстановлен.","Черновики хранятся в этом браузере.","Храните копию в надёжном месте. Браузер может удалить данные. Записи, черновики, карточки и история в файле не зашифрованы.","Читайте также","Какое слово из @ вам запомнилось?","Кому нужна забота, о которой напоминает @?","Что вы спросили бы у Иисуса после чтения @?","Как применить @ сегодня?","Что вы готовы отпустить после чтения @?","Как @ меняет вашу молитву?","Что удивляет вас в @?","Что стоит переосмыслить после чтения @?","Читать главу","Конфиденциальность и связь","Текст не сохранён. Скачайте копию перед закрытием. Проверьте память и другие вкладки.","Закрыть без сохранения?","Удалить черновик?","Сначала напишите текст. Удалять записи можно в дневнике.","Объединить данные? Текущие записи сохранятся.","Новые записи","Пропущено","Копия восстановлена","Некорректная копия","Добавьте приложение на главный экран через меню браузера. Сначала сделайте копию.","Источник и авторы"],"zh":["个人空间","收藏夹","私人日记","收藏卡片后可在这里重读。","浏览经文","阅读","移除","还没有笔记。从打动你的经文开始吧。","编辑","删除","删除这篇笔记？","此操作无法撤销。","永久删除","导出备份","恢复备份","继续草稿","小","默认","大","更大","深色","浅色","字体大小","外观","圣经译本","没有结果，请换个词试试。","复制链接","链接已复制","日记已保存","放弃草稿","下载文字","草稿已保存在本机。","没有待保存的修改。","已恢复草稿。","草稿仅保存在此浏览器中。","请妥善保管备份。浏览器可能清除数据。文件中的笔记、草稿、收藏和历史记录未经加密。","延伸阅读","@ 中哪个词让你印象深刻？","谁需要你在 @ 中看到的关怀？","读完 @，你想问耶稣什么？","今天怎样实践 @ 的教导？","读完 @，你愿意放下什么？","@ 怎样改变你的祷告？","@ 中什么让你意外？","读完 @，你想重新思考什么？","阅读整章","隐私与联系","未保存。关闭前请下载副本。检查存储空间和其他标签页。","放弃更改并关闭？","放弃这份草稿？","请先输入文字。可在日记中删除。","合并备份？将保留现有笔记。","新增","跳过","备份已恢复","备份无效","请先备份，再通过浏览器菜单添加到主屏幕。","来源与致谢"],"ar":["مساحتك","المحفوظات","يومياتي الخاصة","احفظ بطاقة لتجدها هنا.","تصفّح المجموعة","اقرأ","إزالة","لا توجد تأملات بعد. ابدأ بآية لمست قلبك.","تعديل","حذف","حذف التأمل؟","لا يمكن التراجع عن ذلك.","حذف نهائي","تصدير نسخة","استعادة نسخة","متابعة المسودة","صغير","عادي","كبير","أكبر","داكن","فاتح","حجم النص","المظهر","ترجمة الكتاب المقدس","لا توجد نتائج. جرّب كلمة أخرى.","نسخ الرابط","تم نسخ الرابط","تم حفظ التدوينة","تجاهل المسودة","تنزيل النص","تم حفظ المسودة هنا.","لا تغييرات معلقة.","تمت استعادة المسودة.","تبقى المسودات في هذا المتصفح.","احتفظ بنسخة خاصة. قد يمسح المتصفح البيانات. يحوي الملف الملاحظات والمسودات والبطاقات والسجل دون تشفير.","اقرأ أيضًا","أي كلمة من @ بقيت في ذهنك؟","من يحتاج إلى الرعاية التي تراها في @؟","ماذا تسأل يسوع بعد قراءة @؟","كيف تطبّق @ اليوم؟","ما الذي يمكنك تركه بعد قراءة @؟","كيف تغيّر @ صلاتك؟","ما الذي يفاجئك في @؟","ما الذي يدعوك @ إلى إعادة النظر فيه؟","اقرأ الأصحاح","الخصوصية والتواصل","النص غير محفوظ. نزّل نسخة قبل الإغلاق. تحقّق من مساحة التخزين وعلامات التبويب الأخرى.","إغلاق دون حفظ؟","تجاهل المسودة؟","اكتب أولًا. يمكنك الحذف من اليوميات.","دمج النسخة؟ سنحتفظ بالملاحظات الحالية.","تدوينات جديدة","تم تخطيها","تمت الاستعادة","نسخة غير صالحة","أضف التطبيق إلى الشاشة الرئيسية من قائمة المتصفح بعد حفظ نسخة.","المصدر والشكر"],"hi":["आपका स्थान","सहेजे गए कार्ड","निजी डायरी","कार्ड सहेजें और उसे यहाँ फिर पढ़ें।","संग्रह देखें","पढ़ें","हटाएँ","अभी कोई विचार नहीं। मन को छूने वाले वचन से शुरू करें।","बदलें","मिटाएँ","विचार मिटाएँ?","इसे वापस नहीं लाया जा सकता।","हमेशा के लिए मिटाएँ","बैकअप लें","बैकअप बहाल करें","मसौदा खोलें","छोटा","सामान्य","बड़ा","और बड़ा","गहरा","हल्का","अक्षर का आकार","रूप","बाइबल का अनुवाद","कुछ नहीं मिला। दूसरा शब्द आज़माएँ।","लिंक कॉपी करें","लिंक कॉपी हुआ","डायरी सहेजी गई","मसौदा हटाएँ","पाठ डाउनलोड करें","मसौदा यहाँ सहेजा गया।","कोई बदलाव बाकी नहीं।","मसौदा मिल गया।","मसौदे इसी ब्राउज़र में रहते हैं।","बैकअप निजी रखें। ब्राउज़र डेटा मिटा सकता है। फ़ाइल में नोट, मसौदे, कार्ड और इतिहास बिना एन्क्रिप्शन के हैं।","साथ में पढ़ें","@ का कौन सा शब्द याद रहा?","@ में दिखने वाली देखभाल की ज़रूरत किसे है?","@ पढ़कर आप यीशु से क्या पूछेंगे?","आज आप @ को कैसे अपनाएँगे?","@ पढ़कर आप क्या छोड़ सकते हैं?","@ आपकी प्रार्थना कैसे बदलता है?","@ में क्या चौंकाता है?","@ पढ़कर किस बात पर फिर सोचना चाहेंगे?","अध्याय पढ़ें","गोपनीयता और संपर्क","पाठ सहेजा नहीं गया। बंद करने से पहले कॉपी डाउनलोड करें। जगह और दूसरे टैब जाँचें।","बिना सहेजे बंद करें?","मसौदा हटाएँ?","पहले कुछ लिखें। डायरी से मिटा सकते हैं।","बैकअप मिलाएँ? पुराने नोट रहेंगे।","नई प्रविष्टियाँ","छोड़ी गईं","बैकअप बहाल हुआ","अमान्य बैकअप","पहले बैकअप लें। ब्राउज़र मेनू से होम स्क्रीन पर जोड़ें।","स्रोत और आभार"]},W=i=>(phrases[lang]||phrases.en)[i];
const T=k=>activeLocale.ui[k]??locales.en.ui[k]??k;
const topicLabel=t=>t==='All'?T('all'):(activeLocale.topics[t]||t);
const refLabel=item=>item.ref+(translation?' · '+translation:'');
const bookcodes={Matthew:'MAT',Mark:'MRK',Luke:'LUK',John:'JHN'};
const booknames=Object.keys(bookcodes);
document.body.dataset.brand=A.key;$('#brand').textContent=A.name;
let state={drafts:{},saved:[],notes:{},days:{},completed:{},preferences:{size:1,appearance:'dark',language:'en'}},volatile=false;

let raw=null,locked=false,dirty=false;
const record=o=>o&&typeof o==='object'&&!Array.isArray(o);
try{
 raw=localStorage.getItem(storage);
 if(raw!==null){
 const v=JSON.parse(raw);
 if(!record(v)||!Array.isArray(v.saved)||!record(v.notes)||!record(v.days)||Object.values(v.days).some(x=>!Array.isArray(x))||('drafts'in v&&!record(v.drafts))||('completed'in v&&(!record(v.completed)||Object.values(v.completed).some(ids=>!Array.isArray(ids)))))throw Error();
 state={...state,...v,preferences:{...state.preferences,...v.preferences}}
 }
}catch{volatile=locked=true}
const equal=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const blank=()=>({saved:[],notes:{},drafts:{},days:{},completed:{},preferences:{size:1,appearance:'dark',language:'en'}});
function decode(text){
 const v=text===null?blank():JSON.parse(text);
 if(!record(v)||!Array.isArray(v.saved)||!record(v.notes)||!record(v.days)||Object.values(v.days).some(x=>!Array.isArray(x))||('drafts'in v&&!record(v.drafts))||('completed'in v&&(!record(v.completed)||Object.values(v.completed).some(ids=>!Array.isArray(ids)))))throw Error();
 return {...blank(),...v,preferences:{...blank().preferences,...v.preferences}}
}
function rebase(base,next,latest){
 const result={...latest};
 result.saved=[...new Set([...latest.saved.filter(id=>!base.saved.includes(id)||next.saved.includes(id)),...next.saved.filter(id=>!base.saved.includes(id))])];
 result.completed={...latest.completed};
 for(const [d,ids] of Object.entries(next.completed)){
  const old=base.completed[d]||[];
  if(equal(ids,old))continue;
  const merged=new Set(latest.completed[d]||[]);
  for(const id of old)if(!ids.includes(id))merged.delete(id);
  for(const id of ids)if(!old.includes(id))merged.add(id);
  result.completed[d]=[...merged]
 }
 result.days={...latest.days};
 for(const [d,ids] of Object.entries(next.days))if(!equal(ids,base.days[d]))result.days[d]=[...new Set([...(latest.days[d]||[]),...ids])];
 for(const k of ['notes','drafts','preferences']){
 result[k]={...latest[k]};
 for(const id of new Set([...Object.keys(base[k]),...Object.keys(next[k])])){
 if(equal(base[k][id],next[k][id]))continue;
 if(k!=='preferences'&&(!equal(base.notes[id],latest.notes[id])||!equal(base.drafts[id],latest.drafts[id])))throw Error('conflict');
 if(Object.hasOwn(next[k],id))result[k][id]=next[k][id];else delete result[k][id]
 }}
 return result
}
function commit(next,silent=false){
 try{
 if(locked)throw Error();
 const current=localStorage.getItem(storage);
 if(current!==raw){
 if(current===null){raw=null;state=blank();throw Error()}
 next=rebase(decode(raw),next,decode(current))
 }
 const data=JSON.stringify(next);
 if(localStorage.getItem(storage)!==current)throw Error();
 localStorage.setItem(storage,data);
 if(localStorage.getItem(storage)!==data)throw Error();
 raw=data;state=next;volatile=false;return true
 }catch{volatile=true;if(!silent)toast('Could not save. Check storage or reload after copying your work.');return false}
}
function persist(){return commit(state)}
function syncTabs(){
 try{
 const current=localStorage.getItem(storage);
 if(current===raw)return;
 const incoming=decode(current),before=state,repaint=!equal(incoming.saved,state.saved)||!equal(incoming.preferences,state.preferences);
 state=incoming;raw=current;locked=volatile=false;
 applyPrefs();
 if(A.key==='red-letter'){
 wantsMusic=state.preferences.musicEnabled!==false;level=musicLevel();syncMusic();
 if(!modal.open&&lang!==(state.preferences.language||'en')){selectLanguage(state.preferences.language||'en',true);return}
 }
 if(!modal.open&&((tab==='journal'&&(!equal(before.notes,state.notes)||!equal(before.drafts,state.drafts)))||repaint)){
 const top=main.scrollTop;render(tab,activeIndex);if(tab!=='feed')main.scrollTop=top
 }else update()
 }catch{volatile=true}
}
window.addEventListener('storage',e=>{if(e.key===storage||e.key===null)syncTabs()});
window.addEventListener('pageshow',syncTabs);
window.addEventListener('focus',syncTabs);
window.addEventListener('beforeunload',e=>{if(dirty){e.preventDefault();e.returnValue=''}});
function allowClose(){return !dirty||confirm(W(48))}
modal.addEventListener('cancel',e=>{if(!allowClose())e.preventDefault()});
modal.addEventListener('close',()=>{dirty=false;if(tab==='journal'||tab==='saved')render(tab);else if(tab==='feed')refreshHearts()});

function applyPrefs(){let size=Number(state.preferences.size);if(![.88,1,1.15,1.3].includes(size))size=1;document.documentElement.style.setProperty('--reading-scale',size);const mode=state.preferences.appearance==='light'?'light':'dark';document.body.dataset.appearance=mode;document.documentElement.style.colorScheme=mode==='light'?'only light':'only dark';const bg=mode==='light'?'#fbfcfe':'#081428';document.documentElement.style.backgroundColor=bg;document.querySelector('meta[name=theme-color]').content=bg}
const day=()=>{let d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`};
const daynum=()=>{let d=new Date();return Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000)};
let date=day(),offset=(daynum()*GOAL)%A.items.length,items=Array.from({length:A.items.length},(_,i)=>A.items[(offset+i)%A.items.length]),tab='feed',observer,timer,activeIndex=0,search='',topic='All',lastFocus;
let feedStart=0,feedEnd=0,adjusting=false;
const at=i=>items[i%items.length];
let lookup=new Map(A.items.map(x=>[x.id,x]));
const el=(tag,cls,txt)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(txt!==undefined)e.textContent=txt;return e};
function button(txt,fn,cls){let b=el('button',cls,txt);b.type='button';b.addEventListener('click',fn);return b}
function toast(t){let n=$('#toast');n.textContent=t;n.classList.add('show');clearTimeout(timer);timer=setTimeout(()=>n.classList.remove('show'),2400)}
function show(title,content){
 const isAbout=content[0]?.className==='ab-content',isPrefs=content[0]?.className==='pref-sheet';
 modal.classList.toggle('preferences',isPrefs);
 modal.classList.toggle('about-grace',isAbout);
 const titleNode=el('h2','',title);
 titleNode.id='dialog-title';
 if(isAbout){modal.removeAttribute('aria-labelledby');modal.setAttribute('aria-label',title)}
 else{modal.removeAttribute('aria-label');modal.setAttribute('aria-labelledby',titleNode.id)}
 if(spoken?.preview)stopReading();if(!modal.open)lastFocus=document.activeElement;const wasOpen=modal.open;body.replaceChildren(titleNode,...content);
 if(!wasOpen)modal.showModal();
 if(isPrefs)$('#close').focus({preventScroll:true});
 else if(wasOpen&&!isAbout)$('#close').focus({preventScroll:true});
 modal.scrollTop=0}
$('#close').onclick=()=>{if(allowClose())modal.close()};modal.addEventListener('close',()=>lastFocus?.isConnected&&lastFocus.focus({preventScroll:true}));
const paths={listen:'<path d="M3 13v-2a9 9 0 0 1 18 0v2"/><rect x="3" y="12" width="4" height="8" rx="2"/><rect x="17" y="12" width="4" height="8" rx="2"/>',detail:'<path d="M12 5v15M3 5c4-1 7 0 9 2 2-2 5-3 9-2v14c-4-1-7 0-9 2-2-2-5-3-9-2z"/>',note:'<path d="m15 5 4 4M4 20l5-1L21 7l-4-4L5 15z"/>',save:'<path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78Z"/>',saved:'<path fill="currentColor" d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78Z"/>',share:'<path d="M3.5 4.5 21 12 3.5 19.5 7.5 12 3.5 4.5Z M7.5 12H21"/>',today:'<circle cx="12" cy="12" r="4"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2"/>',library:'<rect x="3" y="4" width="7" height="7" rx="1"/><rect x="14" y="4" width="7" height="7" rx="1"/><rect x="3" y="15" width="7" height="6" rx="1"/><rect x="14" y="15" width="7" height="6" rx="1"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6m0-10v.1"/>',next:'<path d="m6 9 6 6 6-6"/>',previous:'<path d="m6 15 6-6 6 6"/>',check:'<path d="m5 12 4 4 10-10"/>'};
function svg(key){return '<svg viewBox="0 0 24 24" aria-hidden="true">'+(paths[key]||'')+'</svg>'}
function iconButton(key,label,fn,cls){let b=button('',fn,cls);b.innerHTML=svg(key);b.setAttribute('aria-label',label);return b}
function localizeChrome(){renderInstall();musicLabel();document.documentElement.lang=activeLocale.locale;
 document.documentElement.dir=document.body.dir=activeLocale.dir;
 for(const bar of document.querySelectorAll('header,nav'))bar.dir=activeLocale.dir;
 document.body.dataset.language=lang;body.dir=activeLocale.dir;document.body.dataset.rtl=activeLocale.dir;$('#gesture-help').textContent=labelsQuiet()[1];$('#settings').setAttribute('aria-label',T('settings'));$('#brand').setAttribute('aria-label',aboutTitle());$('#close').textContent=T('done');for(const b of document.querySelectorAll('nav button')){const name={feed:'today',library:'library',saved:'saved',journal:'journal'}[b.dataset.tab];b.replaceChildren(b.querySelector('i'),document.createTextNode(T(name)))}}
function guide(item,idx,pack){
 const localRef=r=>{const [b,v]=r.split(' ');return activeLocale.books[booknames.indexOf(b)]+' '+v};
 const [ch,v]=item.ref.split(':'),near=canonical.filter(x=>x.ref.startsWith(ch+':')&&x.id!==item.id).sort((a,b)=>Math.abs(+a.ref.split(':')[1]-v)-Math.abs(+b.ref.split(':')[1]-v));
 const mate=near[0]||canonical.find(x=>x.id!==item.id&&x.topic===item.topic)||canonical[(idx+1)%canonical.length];
 const choices=({Compassion:[38,40,42],Service:[38,40,44],Prayer:[42,39,37],Love:[38,40,42],Priorities:[41,44,40],Trust:[41,42,39],Peace:[42,37,44],Practice:[40,44,37]})[item.topic]||[37,39,43,44,42];
 return {context:W(36)+' · '+localRef(mate.ref)+' — '+pack.verses[mate.id],prompt:W(choices[idx%choices.length]).replace('@',localRef(item.ref))}
}
async function selectLanguage(code,initial=false){
 if(!locales[code])return;
 const request=++languageRequest;
 let pack=null;
 if(code!=='en'){if(!initial)toast(T('loading'));try{const response=await fetch('./lang-'+code+'.json');if(!response.ok)throw Error('download');pack=await response.json();if(pack.language!==code||canonical.some(item=>typeof pack.verses?.[item.id]!=='string'||!pack.verses[item.id].trim()))throw Error('validation')}catch{if(request===languageRequest){toast(T('error'));if(initial){state.preferences.language='en';persist()}}return}}
 if(request!==languageRequest)return;
 lang=code;activeLocale=locales[code];translation=activeLocale.code;
 A.items=canonical.map((item,idx)=>{if(code==='en')return item;const [book,ref]=item.ref.split(' '),chapter=ref.split(':')[0],headline=pack.verses[item.id];return {...item,canonicalRef:item.ref,ref:activeLocale.books[booknames.indexOf(book)]+' '+ref,headline,verseText:headline,excerpt:false,translation,...guide(item,idx,pack),source:'https://ebible.org/'+activeLocale.sourceId+'/'+bookcodes[book]+chapter.padStart(2,'0')+'.htm'}});
 items=Array.from({length:A.items.length},(_,i)=>A.items[(offset+i)%A.items.length]);lookup=new Map(A.items.map(x=>[x.id,x]));
 if(!initial){state.preferences.language=code;persist();search='';if(modal.open)modal.close()}localizeChrome();render(tab,activeIndex);
}
function languagePicker(){const list=el('div','language-list');for(const [code,m] of Object.entries(locales)){const b=button('',()=>selectLanguage(code),'language-option');b.setAttribute('aria-pressed',String(code===lang));b.append(el('div','language-copy'),el('i','language-check'));b.firstChild.append(el('strong','',m.name),el('span','',m.edition+' · '+(code==='en'?T('default'):m.code)));b.lastChild.innerHTML=code===lang?svg('check'):'';list.append(b)}const terms=el('a','source',activeLocale.credit+' · '+activeLocale.license+' ↗');terms.href=lang==='en'?A.translation.licenseUrl:activeLocale.terms;terms.target='_blank';terms.rel='noopener noreferrer';show(T('languageTitle'),[el('p','dialogtext',T('languageNote')),list,terms])}
const dailyLabel={en:'Daily reading goal',tl:'Layunin sa pagbabasa ngayong araw',es:'Meta diaria de lectura',fr:'Objectif de lecture du jour',pt:'Meta diária de leitura',de:'Tagesziel fürs Lesen',ru:'Цель чтения на сегодня',zh:'每日阅读目标',hi:'दैनिक पठन लक्ष्य',ar:'هدف القراءة اليومي'};
function update(){const unique=readSummary();let n=Math.min(GOAL,unique);$('#progressText').textContent=n>=GOAL?T('goal'):T('progress').replace('{n}',n).replace('{g}',GOAL);const meter=$('#progressTrack'),count=T('progress').replace('{n}',n).replace('{g}',GOAL);meter.setAttribute('aria-label',dailyLabel[lang]||dailyLabel.en);meter.setAttribute('aria-valuenow',String(n));meter.setAttribute('aria-valuetext',count+(n===GOAL?' · '+T('goal'):''));Array.from(meter.children).forEach((tick,i)=>tick.classList.toggle('lit',i<n));meter.title=count;renderInvite()}
const readingLabels={
 en:['Mark read','Read today','Read before','Back','Mark as unread today'],
 es:['Marcar leído','Leído hoy','Leído antes','Volver','Marcar como no leído hoy'],
 pt:['Marcar como lido','Lido hoje','Já lido','Voltar','Marcar como não lido hoje'],
 fr:['Marquer comme lu','Lu aujourd’hui','Déjà lu','Retour','Marquer comme non lu aujourd’hui'],
 de:['Als gelesen markieren','Heute gelesen','Schon gelesen','Zurück','Heute als ungelesen markieren'],
 ru:['Отметить прочитанным','Прочитано сегодня','Уже прочитано','Назад','Отменить отметку за сегодня'],
 zh:['标为已读','今日已读','以前读过','返回','标为今日未读'],
 ar:['تحديد كمقروء','قُرئ اليوم','قُرئ سابقًا','رجوع','إلغاء علامة القراءة اليوم'],
 hi:['पढ़ा हुआ चिह्नित करें','आज पढ़ा','पहले पढ़ा','वापस','आज के लिए पढ़ा हुआ चिह्न हटाएँ'],
 tl:['Markahang nabasa','Nabasa ngayon','Nabasa na','Bumalik','Alisin ang marka para sa araw na ito']
};
const labelsRead=()=>readingLabels[lang]||readingLabels.en;
let hasPrevious=false;
const backControl=$('#grace-back');
function syncBack(){
 const direct=new URL(location.href).searchParams.has('read');
 backControl.hidden=tab==='feed'&&!activeIndex&&!direct&&!hasPrevious;
 backControl.title=labelsRead()[3];
 backControl.setAttribute('aria-label',labelsRead()[3])
}
backControl.onclick=()=>{
 const direct=new URL(location.href).searchParams.get('read');
 if(tab==='feed'&&activeIndex>0&&(!direct||at(activeIndex).id!==direct)){move(activeIndex-1);return}
 if(hasPrevious){history.back();return}
 history.replaceState(null,'',new URL('./',location.href));
 render('feed',0);history.replaceState(position(),'')
};
function markRead(id){
 if(day()!==date){rollover();return}
 const today=new Set(state.completed[date]||[]);
 if(today.has(id))today.delete(id);else today.add(id);
 const completed={...state.completed,[date]:[...today]};
 if(!commit({...state,completed}))return;
 update()
}
let priorSource,priorDate,priorIds;
function beforeToday(){
 if(priorSource!==state.completed||priorDate!==date){
  priorSource=state.completed;priorDate=date;priorIds=new Set();
  for(const [d,ids] of Object.entries(state.completed))if(d<date)for(const id of ids)priorIds.add(id)
 }
 return priorIds
}
function paintRead(b,today,prior){
 const id=b.dataset.passage,done=today.has(id),past=prior.has(id),words=labelsRead(),count=Math.min(today.size,GOAL)+'/'+GOAL;
 const status=done?words[1]:words[0],label=(done?words[4]:words[0])+' · '+count;
 const key=[lang,done,past,count].join('|');if(b.dataset.painted===key)return;
 b.dataset.painted=key;b.setAttribute('aria-pressed',String(done));
 b.setAttribute('aria-label',status+' · '+(past&&!done?words[2]+' · ':'')+count);
 b.title=label;b.classList.toggle('read-earlier',past&&!done);
 const icon=el('i','read-ring');icon.innerHTML=svg('check');
 b.replaceChildren(icon)
}
function readSummary(){
 const today=new Set((state.completed[date]||[]).filter(id=>lookup.has(id)));
 const prior=beforeToday();
 $('#daily-num').textContent=Math.min(today.size,GOAL)+'/'+GOAL;
 for(const b of main.querySelectorAll('.read-mark'))paintRead(b,today,prior);
 for(const tag of main.querySelectorAll('.read-history')){
  const id=tag.dataset.passage,word=today.has(id)?labelsRead()[1]:prior.has(id)?labelsRead()[2]:'';
  tag.textContent=word?'✓ '+word:'';tag.hidden=!word
 }
 syncBack();return today.size
}
function readMarker(id){
 const b=button('',()=>markRead(id),'read-mark');
 b.dataset.passage=id;
 paintRead(b,new Set((state.completed[date]||[]).filter(x=>lookup.has(x))),beforeToday());
 return b
}
function syncVisible(){
 if(tab!=='feed'||adjusting||!main.clientHeight)return;
 const root=main.getBoundingClientRect(),center=root.top+root.height/2;
 const card=Array.from(main.querySelectorAll('.moment')).find(el=>{
  const box=el.getBoundingClientRect();
  return box.top<=center&&box.bottom>center
 });
 if(!card)return;
 const i=Number(card.dataset.index);
 if(i===activeIndex){syncBack();return}
 if(spoken&&!spoken.preview&&spoken.id!==card.dataset.id)stopReading();
 activeIndex=i;read(card.dataset.id);maintainFeed(i)
}
main.addEventListener('scrollend',syncVisible);
function read(id){if(day()!==date){rollover();return}
 if(at(activeIndex).id===id&&history.state?.id!==id)history.replaceState(position(),'');
 syncBack()
}
const removeLabel=()=>({
 en:'Remove from saved',es:'Quitar de guardados',pt:'Remover dos salvos',
 fr:'Retirer des favoris',de:'Aus gespeicherten Versen entfernen',ru:'Удалить из сохранённых',
 zh:'取消收藏',hi:'सहेजे गए में से हटाएँ',ar:'إزالة من المحفوظات',tl:'Alisin sa mga naka-save'
 })[lang]||'Remove from saved';
function refreshHearts(){
 for(const card of main.querySelectorAll('section[data-id]')){
 const b=card.querySelector('.quick-actions button.action');if(!b)continue;
 const on=state.saved.includes(card.dataset.id),label=A.key==='sophia'?(on?'Saved':'Save'):T(on?'savedState':'save');
 b.querySelector('i').innerHTML=svg(on?'saved':'save');b.querySelector('span').textContent=label;
 b.setAttribute('aria-pressed',String(on));b.setAttribute('aria-label',on?removeLabel():label)
 }}
function save(item,b){const saved=state.saved.includes(item.id)?state.saved.filter(x=>x!==item.id):[...state.saved,item.id];if(!commit({...state,saved}))return;let yes=state.saved.includes(item.id);if(b){b.querySelector('i').innerHTML=svg(yes?'saved':'save');b.setAttribute('aria-pressed',String(yes));b.querySelector('span').textContent=yes?T('savedState'):T('save');b.setAttribute('aria-label',yes?removeLabel():T('save'))}toast(yes?T('savedToast'):T('removedToast'));if(tab==='saved')render('saved')}
function detail(item){const parts=[el('div','eyebrow',refLabel(item)+(lang==='en'?(item.excerpt?' · excerpt':''):' · '+T('fullVerse'))),el('p','quote-in-dialog',item.headline),el('p','dialogtext',item.context),el('p','fine',lang==='en'?'Editorial context · not Scripture':activeLocale.edition+' · '+activeLocale.credit+' · '+activeLocale.license)];parts[1].dir=activeLocale.dir;parts[2].dir=activeLocale.dir;if(item.source){let a=el('a','source',T('readSource')+' ↗');a.href=item.source;a.target='_blank';a.rel='noopener noreferrer';parts.push(a)}if(lang!=='en'){let a=el('a','source',activeLocale.license+' · '+W(57)+' ↗');a.href=activeLocale.terms;a.target='_blank';a.rel='noopener noreferrer';parts.push(a);if(activeLocale.license==='CC BY-SA 4.0'){let l=el('a','source','CC BY-SA 4.0 ↗');l.href=activeLocale.licenseUrl;l.target='_blank';l.rel='noopener noreferrer';parts.push(l)}}show(T('context'),parts)}
function download(data,name,type){
 const url=URL.createObjectURL(new Blob([data],{type})),a=el('a');a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000)
}
function reflect(item){
 const id=item.id,t=el('textarea'),status=el('p','fine'),note=state.notes[id]?.text||'',draft=state.drafts[id];
 let expected=JSON.stringify([state.notes[id],state.drafts[id]]);
 function conflict(){
 if(expected===JSON.stringify([state.notes[id],state.drafts[id]]))return false;
 dirty=true;rescue.hidden=false;status.textContent=W(47);return true
 }
 dirty=false;t.dir='auto';t.placeholder=A.key==='sophia'?'Your private thoughts…':T('thoughts');t.setAttribute('aria-label',t.placeholder);
 t.value=draft?.text??note;status.setAttribute('role','status');
 status.textContent=draft?W(33):W(34);
 const rescue=button(W(30),()=>download(t.value,A.name+'-note.txt','text/plain'),'secondary');rescue.hidden=true;
 function write(final){if(conflict())return false;
 const drafts={...state.drafts},notes={...state.notes};
 if(final||t.value===note)delete drafts[id];else drafts[id]={text:t.value,date:day(),cursor:t.selectionStart};
 if(final)notes[id]={text:t.value,date:day()};
 dirty=!commit({...state,notes,drafts},true);rescue.hidden=!dirty;if(!dirty)expected=JSON.stringify([state.notes[id],state.drafts[id]]);
 status.textContent=dirty?W(47):drafts[id]?W(31):W(32);
 return !dirty
 }
 t.oninput=()=>write(false);
 const saveNote=button(A.key==='sophia'?'Save to journal':T('saveJournal'),()=>{
 if(!t.value.trim()){status.textContent=W(50);return}
 if(write(true)){modal.close();toast(W(28))}
 },'primary');
 const discard=button(W(29),()=>{if(!conflict()&&confirm(W(49))){const drafts={...state.drafts};delete drafts[id];if(commit({...state,drafts})){dirty=false;modal.close()}else status.textContent='Could not discard the draft.'}},'text-button');
 show(A.key==='sophia'?A.journal:T('reflection'),[el('div','eyebrow',item.ref),el('p','dialogtext',item.prompt),t,status,rescue,saveNote,discard]);
 if(draft)t.setSelectionRange(draft.cursor??t.value.length,draft.cursor??t.value.length)
}
function mergeBackup(value){
 const check=b=>{if(!b)throw Error(W(55))};
 check(record(value));
 const data=value.version===1?value:{app:A.key,notes:value,saved:[],drafts:{},days:{}};
 check(data.app===A.key&&record(data.notes)&&record(data.drafts)&&record(data.days)&&Array.isArray(data.saved));
 const dateOK=d=>typeof d==='string'&&/^\d{4}-\d\d-\d\d$/.test(d)&&new Date(d).toISOString().slice(0,10)===d;
 const union=(a,b)=>{check(Array.isArray(b)&&b.every(id=>lookup.has(id)));return [...new Set([...a,...b])]};
 const next={...state,saved:union(state.saved,data.saved),days:{...state.days},completed:{...state.completed}};
 let added=0,skipped=0;
 for(const k of ['notes','drafts']){
 next[k]={...state[k]};
 for(const [id,n] of Object.entries(data[k])){
 check(lookup.has(id)&&record(n)&&typeof n.text==='string'&&dateOK(n.date));
 if(next.notes[id]||next.drafts[id]){skipped++;continue}
 next[k][id]={text:n.text,date:n.date};added++
 }}
 for(const [d,ids] of Object.entries(data.days)){check(dateOK(d));next.days[d]=union(next.days[d]||[],ids)}
 if('completed' in data){
  check(record(data.completed));
  for(const [d,ids] of Object.entries(data.completed)){check(dateOK(d));next.completed[d]=union(next.completed[d]||[],ids)}
 }
 return {next,added,skipped}
}
function backupControls(){
 const box=el('div','backup'),file=el('input');file.type='file';file.accept='.json,application/json';file.hidden=true;
 file.onchange=async()=>{
 const f=file.files[0];if(!f)return;file.value='';
 try{
 if(f.size>32000000)throw Error();
 const {next,added,skipped}=mergeBackup(JSON.parse(await f.text()));
 if(!confirm(W(51)+' '+W(52)+' '+added+' · '+W(53)+' '+skipped))return;
 if(commit(next)){render(tab);toast(W(54))}
 }catch{toast(W(55))}
 };
 const exp=button(W(13),()=>download(JSON.stringify({version:1,app:A.key,notes:state.notes,drafts:state.drafts,saved:state.saved,days:state.days,completed:state.completed}),A.name+'-'+day()+'.json','application/json'),'text-button');
 box.append(el('p','fine',W(35)),exp,button(W(14),()=>file.click(),'text-button'),file);
 if(locked){exp.disabled=true;box.append(el('p','fine','Storage unavailable. Existing data cannot be safely loaded.'))}
 for(const [id,n] of Object.entries(state.drafts)){const item=lookup.get(id);if(item)box.append(button(W(15)+' · '+item.ref,()=>reflect(item),'secondary'))}
 return box
}


const soundLabels={
en:['Ambient music','Music volume'],es:['Música ambiental','Volumen de la música'],pt:['Música ambiente','Volume da música'],fr:['Musique d’ambiance','Volume de la musique'],de:['Hintergrundmusik','Musiklautstärke'],ru:['Фоновая музыка','Громкость музыки'],zh:['背景音乐','音乐音量'],ar:['موسيقى هادئة','مستوى الموسيقى'],hi:['पृष्ठभूमि संगीत','संगीत की आवाज़'],tl:['Musika','Lakas ng musika']};
// Psalm 50. Route the music through a gain node so the volume works on iOS.
const musicBtn=$('#music');
const musicLevel=()=>Number.isFinite(state.preferences.musicVolume)?Math.min(1,Math.max(0,state.preferences.musicVolume)):.16;
let wantsMusic=state.preferences.musicEnabled!==false,level=musicLevel(),spoken=null;
let ambient=null,leaving=false,fadeTimer;
const musicWanted=()=>wantsMusic&&level>0&&!spoken&&!document.hidden&&!leaving;
function musicLabel(){
 const label=(soundLabels[lang]||soundLabels.en)[0];
 const playing=musicWanted()&&ambient?.source&&ambient.ctx.state==='running';
 musicBtn.title=label+' · Psalm 50'+(playing?' ♪':'');
 musicBtn.setAttribute('aria-label',label);
 musicBtn.setAttribute('aria-pressed',String(wantsMusic));
 musicBtn.dataset.playing=playing?'yes':'no'
}
function volumeControl(){
 const box=el('div','volume-box'),label=el('label','eyebrow',(soundLabels[lang]||soundLabels.en)[1]),slider=el('input'),out=el('output');
 slider.type='range';slider.min=0;slider.max=100;slider.step=1;slider.value=Math.round(level*100);slider.id='music-volume';label.htmlFor=slider.id;out.textContent=slider.value+'%';
 slider.oninput=()=>{level=Number(slider.value)/100;out.textContent=slider.value+'%';state.preferences.musicVolume=level;syncMusic()};
 slider.onchange=persist;fillTrack(slider);slider.addEventListener('input',()=>fillTrack(slider));box.append(label,out,slider);return box
}
function changeGain(player,amount,tau){
 const now=player.ctx.currentTime,gain=player.master.gain;
 gain.cancelScheduledValues(now);gain.setTargetAtTime(amount,now,tau)
}
function musicFailure(player){
 if(ambient!==player)return;
 ambient=null;wantsMusic=false;clearTimeout(fadeTimer);
 if(player){player.ctx.onstatechange=null;player.ctx.close().catch(()=>{})}
 musicLabel();toast('Music unavailable. Tap the music button to retry.')
}
async function loadChant(player){
 try{
  const res=await fetch('./audio/v1/psalm50-quiet-v1.mp3');
  if(!res.ok)throw Error('audio');
  const bytes=await res.arrayBuffer(),buffer=await player.ctx.decodeAudioData(bytes);
  if(ambient!==player)return;
  const source=player.ctx.createBufferSource();source.buffer=buffer;source.loop=true;
  source.connect(player.master);player.source=source;source.start();
  if(musicWanted())changeGain(player,level,.55);
  musicLabel()
 }catch{musicFailure(player)}
}
function syncMusic(){
 clearTimeout(fadeTimer);
 if(!musicWanted()){
  const player=ambient;
  if(player){
   changeGain(player,0,spoken ? .018 : .06);
   const pause=()=>{if(player===ambient&&!musicWanted())player.ctx.suspend().catch(()=>{})};
   if(document.hidden||leaving)pause();else fadeTimer=setTimeout(pause,spoken?115:350)
  }
  musicLabel();return
 }
 try{
  if(!ambient){
   const AC=window.AudioContext||window.webkitAudioContext;
   let ctx;try{ctx=new AC({sampleRate:24000})}catch{ctx=new AC()}
   const master=ctx.createGain();master.gain.value=0;master.connect(ctx.destination);
   const player=ambient={ctx,master,source:null};
   ctx.onstatechange=()=>{if(ambient===player)musicLabel()};
   loadChant(player)
  }
  const player=ambient;
  if(player.ctx.state!=='running')player.ctx.resume().then(musicLabel).catch(e=>{if(e.name!=='NotAllowedError')musicFailure(player)});
  if(player.source)changeGain(player,level,.34);
  musicLabel()
 }catch{musicFailure(ambient)}
}
musicBtn.onclick=()=>{wantsMusic=!wantsMusic;state.preferences.musicEnabled=wantsMusic;
 if(wantsMusic&&level===0)state.preferences.musicVolume=level=.16;
 syncMusic();persist()};
function unlockChant(e){
 if(!musicWanted()||ambient?.ctx.state==='running'||musicBtn.contains(e.target))return;
 syncMusic()
}
for(const type of ['pointerdown','touchend','click','keydown'])document.addEventListener(type,unlockChant,{capture:true,passive:true});
document.addEventListener('visibilitychange',syncMusic);
window.addEventListener('pagehide',()=>{leaving=true;syncMusic()});
window.addEventListener('pageshow',()=>{leaving=false;syncMusic()});
const synth=window.speechSynthesis;
const narrationLabels={
 en:['Reading voice','Automatic','Preview voice','Stop','Pace','Device default','Voice unavailable. Try a different voice.'],
 es:['Voz de lectura','Automática','Probar voz','Detener','Velocidad','Voz del dispositivo','Voz no disponible. Prueba otra.'],
 pt:['Voz de leitura','Automática','Ouvir amostra','Parar','Velocidade','Voz do dispositivo','Voz indisponível. Tente outra.'],
 fr:['Voix de lecture','Automatique','Écouter un extrait','Arrêter','Vitesse','Voix du système','Voix indisponible. Essayez une autre voix.'],
 de:['Vorlesestimme','Automatisch','Stimme testen','Stopp','Tempo','Systemstimme','Stimme nicht verfügbar. Bitte eine andere wählen.'],
 ru:['Голос чтения','Автоматически','Послушать голос','Стоп','Темп','Голос устройства','Выберите другой голос.'],
 zh:['朗读声音','自动','试听','停止','语速','系统默认','请尝试其他声音。'],
 ar:['صوت القراءة','تلقائي','معاينة الصوت','إيقاف','السرعة','صوت الجهاز','جرّب صوتًا آخر.'],
 hi:['पढ़ने की आवाज़','स्वचालित','आवाज़ सुनें','रोकें','गति','डिवाइस की आवाज़','दूसरी आवाज़ आज़माएँ।'],
 tl:['Boses sa pagbasa','Awtomatiko','Subukan ang boses','Itigil','Bilis','Boses ng device','Subukan ang ibang boses.']
};
const voiceLocale=()=>A.key==='sophia'?'en-US':activeLocale.locale;
const voiceWords=()=>narrationLabels[A.key==='sophia'?'en':lang]||narrationLabels.en;
const normalizeLang=x=>String(x).toLowerCase().replace(/_/g,'-').replace(/^tl(?=-|$)/,'fil');
const voiceId=v=>[v.name,v.lang,v.voiceURI].join('|');
function voicesForReading(){
 const locale=normalizeLang(voiceLocale()),base=locale.split('-')[0];
 const score=v=>{
  const n=v.name,l=normalizeLang(v.lang);
  let rating=(l===locale?12:0)+(v.default?2:0);
  if(/natural|neural|premium|enhanced|siri|enhanced quality/i.test(n))rating+=55;
  if(/ava|serena|samantha|allison|karen|aria|jenny|libby|sonia|zoe|moira|susan|joanna/i.test(n))rating+=14;
  if(/google/i.test(n))rating+=17;
  if(/compact|espeak|eloquence|robot|whisper|zarvox|trinoids|bells|bad news|good news|boing|bubbles|cellos|jester|wobble|superstar|bahh|organ|albert|junior|hysterical|deranged|princess|agnes|fred|grandma|grandpa|rocko|shelley|reed|eddy|flo\b/i.test(n))rating-=110;
  return rating
 };
 return Array.from(synth?.getVoices?.()||[]).filter(v=>{const l=normalizeLang(v.lang);return l.split('-')[0]===base&&!(base==='zh'&&/hk|yue/.test(l))}).sort((a,b)=>score(b)-score(a))
}
function selectedVoice(list=voicesForReading()){
 const key=state.preferences.narrators?.[voiceLocale()];
 return key==='system'?null:list.find(v=>voiceId(v)===key)||list[0]||null
}
const DEFAULT_PACE=.85;
const readingPace=()=>Math.min(1.1,Math.max(.7,Number(state.preferences.pace)||DEFAULT_PACE));
function paintVoice(){
 for(const b of main.querySelectorAll('.narrate')){
  const on=!!spoken&&!spoken.preview&&b.dataset.readId===spoken.id;
  const label=on?voiceWords()[3]:A.key==='sophia'?'Listen':T('listen');
  b.setAttribute('aria-label',label);b.querySelector('span').textContent=label;
  b.querySelector('i').innerHTML=on?'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="5" width="14" height="14" rx="3" fill="currentColor"/></svg>':svg('listen')
 }
 const b=$('#voice-preview');if(b)paintSample(b)
}
function recordedPace(){
 const p=state.preferences;
 const rate=Number(p.kokoroPace)||DEFAULT_PACE;
 return Math.max(.70,Math.min(1.25,Math.round(rate*100)/100))
}
const recordedName=A.key==='sophia'?'Michael':'Heart';
const isEnglish=()=>A.key==='sophia'||lang==='en';
const useRecording=()=>isEnglish()&&state.preferences.englishAudio!=='device';
function releaseAudio(run){
 if(!run?.audio)return;
 const a=run.audio;
 a.onended=a.onerror=a.onplaying=a.onwaiting=null;
 a.pause();a.removeAttribute('src');a.load()
}
function playRecording(item,preview){
 const a=new Audio(),run={id:item.id,preview,audio:a};spoken=run;
 const label='Kokoro · '+recordedName+(preview?' · '+recordedPace().toFixed(2)+'×':'');
 const showStatus=text=>{if(preview){const f=$('#sample-status');if(f)f.textContent=text}else toast(text)};
 const end=(fallback=false)=>{
  if(spoken!==run)return;
  spoken=null;clearTimeout(run.deadline);releaseAudio(run);paintVoice();
  if(fallback&&!document.hidden){
   showStatus('Recording unavailable. Using device voice.');
   listen(item,preview,true)
  }else if(preview)showStatus('✓ '+label);
  syncMusic()
 };
 const wait=()=>{clearTimeout(run.deadline);run.deadline=setTimeout(()=>end(true),12000)};
 a.onended=()=>end();a.onerror=()=>end(true);a.onwaiting=wait;
 a.onplaying=()=>{
  if(spoken!==run)return;
  clearTimeout(run.deadline);
  if(!run.started){showStatus('♪ '+label);run.started=true}
 };
 syncMusic();paintVoice();wait();
 a.preload='auto';a.src='./audio/v1/'+encodeURIComponent(item.id)+'.mp3';
 a.defaultPlaybackRate=a.playbackRate=recordedPace();
 a.preservesPitch=true;
 try{a.play()?.catch(()=>end(true))}catch{end(true)}
}

function stopReading(){
 if(!spoken)return;
 const old=spoken;spoken=null;clearTimeout(old.timer);clearTimeout(old.deadline);releaseAudio(old);synth?.cancel();paintVoice();syncMusic()
}
function listen(item,preview=false,deviceOnly=false){
 if(spoken){const same=spoken.id===item.id&&spoken.preview===preview;stopReading();if(same)return}
 if(!deviceOnly&&useRecording()&&typeof Audio==='function'){playRecording(item,preview);return}
 if(!synth||!window.SpeechSynthesisUtterance){toast(voiceWords()[6]);return}
 const locale=voiceLocale(),voice=selectedVoice();
 let parts=[item.headline.trim()];
 try{parts=Array.from(new Intl.Segmenter(locale,{granularity:'sentence'}).segment(parts[0]),x=>x.segment.trim()).filter(Boolean)}catch{}
 if(preview)parts=parts.slice(0,1);
 const run={id:item.id,preview,parts,index:0};spoken=run;syncMusic();paintVoice();
 const finish=fail=>{if(spoken!==run)return;if(preview&&$('#sample-status'))$('#sample-status').textContent=fail?voiceWords()[6]:'✓ '+(voice?.name||voiceWords()[5]);clearTimeout(run.deadline);spoken=null;paintVoice();syncMusic();if(fail)toast(voiceWords()[6])};
 function next(){
  if(spoken!==run)return;
  const u=new SpeechSynthesisUtterance(parts[run.index]);run.utterance=u;
  if(voice)u.voice=voice;
  u.lang=voice?.lang||locale;u.rate=readingPace();u.pitch=1;u.volume=.82;
  const valid=()=>spoken===run&&run.utterance===u;
  u.onstart=()=>{if(!valid())return;run.started=true;const name=voice?.name||voiceWords()[5];if(preview){const feedback=$('#sample-status');if(feedback)feedback.textContent='♪ '+name+' · '+readingPace().toFixed(2)+'×'}else if(run.index===0)toast('♪ '+name)};
  u.onend=()=>{if(!valid())return;clearTimeout(run.deadline);run.utterance=null;
   if(++run.index>=parts.length){finish(false);return}
   run.timer=setTimeout(next,/[?？]$/.test(u.text)?480:340)
  };
  u.onerror=()=>{if(valid())finish(true)};
  run.deadline=setTimeout(()=>{if(valid()){stopReading();toast(voiceWords()[6])}},Math.max(30000,u.text.length*350));
  try{synth.speak(u)}catch{finish(true)}
 }
 next()
}
function voicePanel(){
 const words=voiceWords(),box=el('div','voice-panel'),label=el('label','eyebrow',words[0]),select=el('select','speaker-select'),speed=el('input'),pace=el('label','',words[4]),value=el('output'),sample=button(words[2],()=>listen(at(activeIndex),true),'secondary');
 label.htmlFor=select.id='narrator';sample.id='voice-preview';speed.type='range';speed.min=70;pace.htmlFor=speed.id='pace';
 const paceUI=()=>{
  const recorded=useRecording(),rate=recorded?recordedPace():readingPace();
  speed.max=recorded?125:110;speed.step=recorded?1:5;speed.value=Math.round(rate*100);
  fillTrack(speed);value.textContent=rate.toFixed(2)+'×';speed.setAttribute('aria-valuetext',value.textContent)
 };
 paceUI();
 const update=()=>{
  const list=voicesForReading(),key=state.preferences.narrators?.[voiceLocale()]||'auto';
  const option=(name,id)=>{const o=el('option','',name);o.value=id;return o};
  select.replaceChildren(option(words[1]+' · '+(list[0]?.name||words[5]),'auto'),option(words[5],'system'),...list.map(v=>option(v.name+' · '+v.lang,voiceId(v))));
  if(isEnglish())select.prepend(option('Kokoro · '+recordedName,'kokoro'));
  select.value=useRecording()?'kokoro':key;if(select.selectedIndex<0)select.value='auto'
 };
 update();select.onchange=()=>{feedback.textContent='';stopReading();if(isEnglish())state.preferences.englishAudio=select.value==='kokoro'?'recorded':'device';
 if(select.value!=='kokoro')(state.preferences.narrators??={})[voiceLocale()]=select.value;
 paceUI();persist()};
 speed.oninput=()=>{feedback.textContent='';stopReading();state.preferences[useRecording()?'kokoroPace':'pace']=Number(speed.value)/100;paceUI()};speed.onchange=persist;
 const feedback=el('div','fine');feedback.id='sample-status';feedback.setAttribute('role','status');const picker=el('div','pref-picker'),row=el('div','pref-narrator'),controls=el('div','pref-speed');
 select.dir='auto';paintSample(sample);picker.append(select,prefIcon('down'));row.append(picker,sample);
 controls.append(pace,value,speed);box.append(label,row,feedback,controls);
 box.refresh=update;return box
}
synth?.getVoices?.();synth?.addEventListener?.('voiceschanged',()=>$('.voice-panel')?.refresh?.());
modal.addEventListener('close',()=>{if(spoken?.preview)stopReading()});
window.addEventListener('pagehide',stopReading);
async function shareText(item){let text=item.headline+'\n'+refLabel(item)+'\n'+A.name+' — '+T('tagline')+'\n'+(lang==='en'?'':activeLocale.edition+' · '+activeLocale.credit+' · '+activeLocale.license+'\n'+activeLocale.terms+'\n')+readingURL(item);try{if(navigator.share){await navigator.share({text});return}if(navigator.clipboard){await navigator.clipboard.writeText(text);toast('Copied to clipboard');return}}catch(e){if(e.name==='AbortError')return}const t=el('textarea');t.value=text;t.readOnly=true;show(T('share'),[el('p','dialogtext',T('shareTextCopy')),t]);t.select()}
async function share(item){try{let c=document.createElement('canvas');c.width=1080;c.height=1350;let ctx=c.getContext('2d');if(!ctx)throw Error();let red=A.key==='red-letter',palette=graceTones[toneFor(item.topic)],bg=palette.bg,color='#fbfcff',accent=palette.accent;ctx.fillStyle=bg;ctx.fillRect(0,0,1080,1350);let grad=ctx.createRadialGradient(920,70,15,920,70,1100);grad.addColorStop(0,palette.glow);grad.addColorStop(1,bg);ctx.fillStyle=grad;ctx.fillRect(0,0,1080,1350);let gl=ctx.createRadialGradient(0,800,0,0,800,950);gl.addColorStop(0,palette.middle+'ba');gl.addColorStop(1,palette.middle+'00');ctx.fillStyle=gl;ctx.fillRect(0,0,1080,1350);ctx.strokeStyle=accent+'25';ctx.lineWidth=2;for(let r of [310,380,450]){ctx.beginPath();ctx.arc(1030,30,r,0,Math.PI*2);ctx.stroke()}ctx.strokeStyle=accent+'50';ctx.lineWidth=2;ctx.strokeRect(54,54,972,1242);ctx.fillStyle=accent;ctx.font='500 32px system-ui';const rtl=activeLocale.dir==='rtl';ctx.direction=rtl?'rtl':'ltr';ctx.textAlign=rtl?'right':'left';const pos=rtl?990:90;ctx.fillText(topicLabel(item.topic).toUpperCase(),pos,130,900);let fs=item.headline.length>220?44:item.headline.length>180?50:item.headline.length>100?62:76,lines=[];function wrap(){ctx.font=(red?'400 ':'500 ')+fs+'px '+(red?'Georgia, serif':'system-ui');let tokens;try{tokens=[...new Intl.Segmenter(activeLocale.locale,{granularity:'word'}).segment(item.headline)].map(x=>x.segment)}catch{tokens=lang==='zh'?Array.from(item.headline):item.headline.match(/\S+\s*|\s+/g)||[item.headline]}let out=[],line='';for(const token of tokens){let next=line+token;if(ctx.measureText(next).width>900&&line.trim()){out.push(line.trim());line=token.trimStart()}else line=next}if(line.trim())out.push(line.trim());return out}do{lines=wrap();if(lines.length*fs*1.25<=700||fs<=30)break;fs-=4}while(true);const leading=fs*1.25;let yy=620-(lines.length-1)*leading/2;ctx.fillStyle=color;for(const l of lines){ctx.fillText(l,pos,yy,900);yy+=leading}ctx.fillStyle=accent;ctx.font='400 30px system-ui';ctx.fillText(refLabel(item),pos,Math.min(yy+25,1040),900);ctx.direction='ltr';ctx.fillStyle=color;ctx.font='400 66px Georgia';ctx.fillText(A.name,pos,1180);ctx.direction=activeLocale.dir;ctx.font='28px system-ui';ctx.fillStyle=accent;ctx.fillText(T('tagline'),pos,1230,900);ctx.direction='ltr';ctx.textAlign='left';if(lang!=='en'&&activeLocale.license==='CC BY-SA 4.0'){ctx.font='21px system-ui';ctx.fillText(activeLocale.credit+' · CC BY-SA 4.0',90,1265,900);ctx.font='16px system-ui';ctx.fillText('ebible.org/'+activeLocale.sourceId+' · creativecommons.org/licenses/by-sa/4.0/',90,1288,900)};let url=c.toDataURL('image/png'),preview=el('img','share-preview');preview.src=url;preview.alt='Shareable reading card';show(T('shareMoment'),[preview,button(T('shareImage'),async()=>{const blob=await new Promise(r=>c.toBlob(r,'image/png'));if(!blob)return;const file=new File([blob],'grace-'+item.id+'.png',{type:'image/png'});try{if(navigator.canShare?.({files:[file]})){await navigator.share({files:[file]});return}}catch(e){if(e.name==='AbortError')return}const a=el('a');a.href=url;a.download=file.name;a.click()},'primary'),button(T('shareText'),()=>shareText(item),'secondary'),button(W(26),()=>copyReading(item),'secondary')])}catch{shareText(item)}}
function action(key,label,fn){let b=button('',fn,'action'),i=el('i');i.innerHTML=svg(key);b.append(i,el('span','',label));b.setAttribute('aria-label',label);return b}
function appendFeed(end){let f=document.createDocumentFragment(),created=[];for(let i=feedEnd;i<end;i++){let slide=card(at(i),i);created.push(slide);f.append(slide)}main.append(f);feedEnd=end;for(let slide of created)observer?.observe(slide)}
function maintainFeed(index){
 if(tab!=='feed'||adjusting)return;adjusting=true;
 try{
  if(index>=feedEnd-6)appendFeed(feedEnd+12);
  const anchor=main.querySelector('[data-index="'+index+'"]'),top=anchor?.getBoundingClientRect().top;
  let changed=false;
  if(index<feedStart+4&&feedStart>0){const start=Math.max(0,feedStart-12),f=document.createDocumentFragment(),created=[];for(let i=start;i<feedStart;i++){let slide=card(at(i),i);created.push(slide);f.append(slide)}main.querySelector('.moment').before(f);feedStart=start;for(let slide of created)observer?.observe(slide);changed=true}
  if(index-feedStart>28){let until=index-16;while(feedStart<until){const s=main.querySelector('.moment');observer?.unobserve(s);s.remove();feedStart++;changed=true}}
  if(feedEnd-index>42){let until=Math.max(index+24,feedStart+18);while(feedEnd>until){const s=main.lastElementChild;observer?.unobserve(s);s.remove();feedEnd--;changed=true}}
  if(changed&&anchor)main.scrollTop+=anchor.getBoundingClientRect().top-top;
 }finally{adjusting=false}
}
function move(i){if(main.contains(document.activeElement))main.focus({preventScroll:true});let dest=Math.max(0,i);if(tab!=='feed')return;maintainFeed(activeIndex);let target=main.querySelector('[data-index="'+dest+'"]');if(!target){render('feed',dest);return}target.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'})}
const quietLabels={
 en:['Reflect','Tap the verse to hide or show controls. Swipe up for another reading.'],
 es:['Reflexionar','Toca el versículo para ocultar o mostrar los controles. Desliza hacia arriba para seguir.'],
 pt:['Refletir','Toque no versículo para ocultar ou mostrar os controles. Deslize para cima para continuar.'],
 fr:['Méditer','Touchez le verset pour masquer ou afficher les commandes. Balayez vers le haut pour continuer.'],
 de:['Nachdenken','Tippe auf den Vers, um die Bedienung ein- oder auszublenden. Wische nach oben, um weiterzulesen.'],
 ru:['Размышлять','Коснитесь стиха, чтобы скрыть или показать кнопки. Проведите вверх для следующего стиха.'],
 zh:['默想','轻点经文可隐藏或显示控件。向上滑动阅读下一节。'],
 hi:['मनन करें','नियंत्रण छिपाने या दिखाने के लिए वचन पर टैप करें। आगे पढ़ने के लिए ऊपर स्वाइप करें।'],
 ar:['تأمّل','اضغط على الآية لإظهار الأزرار أو إخفائها. اسحب لأعلى لقراءة المزيد.'],
 tl:['Magnilay','Pindutin ang talata para itago o ipakita ang mga kontrol. Mag-swipe pataas para magpatuloy.']
};
const labelsQuiet=()=>quietLabels[lang]||quietLabels.en;
paths.reflect='<path d="M12 2c.9 6.7 3.3 9.1 10 10-6.7.9-9.1 3.3-10 10C11.1 15.3 8.7 12.9 2 12 8.7 11.1 11.1 8.7 12 2Z"/>';
const focusReading=on=>{
 document.body.classList.toggle('still',on);renderInvite();
 main.querySelectorAll('.verse-toggle').forEach(b=>b.setAttribute('aria-pressed',String(on)));
 if(on)$('#toast').classList.remove('show')
};
const flipReading=()=>{if(tab==='feed'&&!modal.open&&!window.getSelection()?.toString())focusReading(!document.body.classList.contains('still'))};
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!modal.open)focusReading(false)});
main.addEventListener('click',e=>{if(document.body.classList.contains('still')&&!e.target.closest('button'))flipReading()});
function reflectionSheet(item){
 const question=el('p','quiet-question',item.prompt);question.dir=activeLocale.dir;
 show(T('reflection'),[el('div','eyebrow',topicLabel(item.topic)+' · '+refLabel(item)),question,button(T('notes'),()=>reflect(item),'primary'),button(T('context'),()=>detail(item),'secondary')])
}
function card(item,index){
 const s=el('section','moment');s.dataset.id=item.id;s.dataset.index=index;
 const text=el('article','passage'),heading=el('p','verse-line'),toggle=button(item.headline,flipReading,'verse-toggle');
 heading.dataset.size=item.headline.length>225?'xl':item.headline.length>170?'l':item.headline.length>94?'m':'s';
 heading.lang=activeLocale.locale;toggle.setAttribute('aria-describedby','gesture-help');toggle.setAttribute('aria-pressed',String(document.body.classList.contains('still')));
 heading.append(toggle);text.dir=activeLocale.dir;
 const ref=button(item.ref,()=>{if(document.body.classList.contains('still'))flipReading();else detail(item)},'verse-ref');
 ref.setAttribute('aria-label',item.ref+' · '+T('context'));text.append(heading,ref);
 const actions=el('div','quick-actions'),saved=state.saved.includes(item.id),b=action(saved?'saved':'save',saved?T('savedState'):T('save'),()=>save(item,b));
 b.setAttribute('aria-pressed',String(saved));b.setAttribute('aria-label',saved?removeLabel():T('save'));
 actions.setAttribute('role','group');actions.setAttribute('aria-label',T('reading'));
 actions.append(readMarker(item.id),b,action('note',T('notes'),()=>reflect(item)),action('share',T('share'),()=>share(item)));
 const tools=el('div','quiet-tools'),narrator=action('listen',T('listen'),()=>listen(item));
 narrator.classList.add('narrate');narrator.dataset.readId=item.id;
 tools.append(narrator,action('reflect',labelsQuiet()[0],()=>reflectionSheet(item)));
 const footer=el('div','moment-foot');footer.append(tools,actions);
 const prev=button(T('previous'),()=>move(index-1),'assist-move'),next=button(T('next'),()=>move(index+1),'assist-move');
 prev.disabled=index===0;s.append(text,footer,prev,next);return s
}

function readingURL(item){return new URL('./?read='+encodeURIComponent(item.id),location.href).href}
async function copyReading(item){
 const link=readingURL(item);
 try{await navigator.clipboard.writeText(link);toast(W(27))}catch{const t=el('textarea');t.value=link;t.readOnly=true;show(W(26),[t]);t.select()}
}
function rollover(){
 const newDay=day();if(date===newDay||modal.open)return;
 const id=at(activeIndex).id;date=newDay;offset=(daynum()*GOAL)%A.items.length;
 items=A.items.slice(offset).concat(A.items.slice(0,offset));
 const daily=tab==='feed'&&!new URL(location.href).searchParams.has('read');
 activeIndex=daily?0:Math.max(0,items.findIndex(i=>i.id===id));
 if(tab==='feed')render(tab,activeIndex);else update();
 if(daily)history.replaceState(position(),'');
}
function position(){return {tab,id:at(activeIndex).id,top:main.scrollTop,search,topic,date,hasPrevious}}
function navigate(next,item){
 rollover();
 const today=next==='feed'&&!item;
 if(next===tab&&!item&&!today)return;
 if(today){
  const wasDaily=tab==='feed'&&!new URL(location.href).searchParams.has('read');
  if(wasDaily)history.replaceState(null,'',new URL('./',location.href));
  else{history.replaceState(position(),'');history.pushState(null,'',new URL('./',location.href));hasPrevious=true}
  render('feed',0);history.replaceState(position(),'');return
 }
 history.replaceState(position(),'');
 history.pushState(null,'',item?readingURL(item):new URL('./',location.href));hasPrevious=true;
 render(next,item?items.findIndex(i=>i.id===item.id):activeIndex);
 history.replaceState(position(),'')
}
function jump(item){navigate('feed',item)}
function restorePage(h,opening=false){
 const direct=new URL(location.href).searchParams.get('read'),stale=!!h?.date&&h.date!==date;
 const newDay=opening&&stale&&!direct;hasPrevious=!newDay&&h?.hasPrevious===true;
 const id=newDay?null:stale?direct||((h?.tab==='feed')?null:h?.id):h?.id||direct;
 const i=items.findIndex(x=>x.id===id);
 activeIndex=Math.max(0,i);search=newDay?'':h?.search||'';topic=newDay?'All':h?.topic||'All';
 render(newDay?'feed':h?.tab||'feed',activeIndex);if(tab!=='feed')main.scrollTop=h?.top||0
}
function boot(){
 history.scrollRestoration='manual';
 restorePage(history.state,true);history.replaceState(position(),'');
 window.addEventListener('popstate',e=>{
 if(modal.open){if(!allowClose()){history.pushState(position(),'');return}modal.close()}
 restorePage(e.state)
 });
 modal.addEventListener('close',rollover);setInterval(rollover,15000);window.addEventListener('focus',rollover);document.addEventListener('visibilitychange',()=>{if(!document.hidden)rollover()})
}
function renderLibrary(){let p=el('section','panel library-panel'),header=el('div','page-heading');header.append(el('div','eyebrow',T('collection')),el('h1','',T('libraryTitle')),el('p','',A.items.length+' · '+activeLocale.edition));let searchBox=el('input','search');searchBox.type='search';searchBox.placeholder=T('search');searchBox.value=search;searchBox.setAttribute('aria-label',T('search'));let chips=el('div','chips'),results=el('div','results'),resultCount=el('p','fine');let topics=['All',...new Set(A.items.map(i=>i.topic))].sort((a,b)=>a==='All'?-1:b==='All'?1:topicLabel(a).localeCompare(topicLabel(b),activeLocale.locale));function filter(){let q=search.toLocaleLowerCase().trim();let visible=A.items.filter(i=>(topic==='All'||i.topic===topic)&&(!q||[i.headline,i.ref,i.canonicalRef||i.ref,i.topic,topicLabel(i.topic),i.context].some(v=>v.toLocaleLowerCase().includes(q))));resultCount.textContent=visible.length+' '+T('results');results.replaceChildren();if(!visible.length)results.append(el('p','empty',W(25)));for(const item of visible){let b=button('',()=>jump(item),'library-row'),copy=el('div');const tag=el('span','read-history');tag.dataset.passage=item.id;copy.append(el('span','eyebrow',topicLabel(item.topic)+' · '+item.ref),tag,el('p','',item.headline));b.append(copy,el('span','open-arrow','↗'));results.append(b)}readSummary();for(let c of chips.children)c.setAttribute('aria-pressed',String(c.dataset.topic===topic))}
searchBox.addEventListener('input',()=>{search=searchBox.value;filter()});for(let t of topics){const b=button(topicLabel(t),()=>{topic=t;filter()},'chip');b.dataset.topic=t;chips.append(b)}p.append(header,searchBox,chips,resultCount,results);main.append(p);filter()}
function renderPanel(next){let p=el('section','panel');p.append(el('div','eyebrow',W(0)),el('h1','',next==='saved'?W(1):W(2)));if(next==='saved'){const saved=state.saved.map(id=>lookup.get(id)).filter(Boolean);if(!saved.length)p.append(el('p','empty',W(3)),button(W(4),()=>navigate('library'),'primary'));for(let item of saved){let e=el('article','entry');e.append(el('div','eyebrow',item.ref),el('p','entry-quote',item.headline),button(W(5),()=>jump(item),'text-button'),button(T('context'),()=>detail(item),'text-button'),button(T('reflection'),()=>reflect(item),'text-button'),button(W(6),()=>save(item),'text-button'));p.append(e)}}else{p.append(backupControls());let notes=Object.entries(state.notes).filter(([id])=>lookup.has(id)).sort((a,b)=>(b[1].date||'').localeCompare(a[1].date||''));if(!notes.length&&!Object.keys(state.drafts).length)p.append(el('p','empty',W(7)));for(const [id,n] of notes){let item=lookup.get(id),e=el('article','entry');e.append(el('div','eyebrow',item.ref+' · '+n.date),el('p','',n.text),button(W(8),()=>reflect(item),'text-button'),button(W(9),()=>show(W(10),[el('p','dialogtext',W(11)),button(W(12),()=>{if(!equal(state.notes[id],n)){modal.close();toast('This entry changed in another tab.');return}const notes={...state.notes};delete notes[id];if(commit({...state,notes}))modal.close()},'primary')]),'text-button'));p.append(e)}}main.append(p)}
function render(next,start){document.body.classList.toggle('in-reader',next==='feed');if(next!=='feed')focusReading(false);main.dir=activeLocale.dir;stopReading();tab=next;if(observer){observer.disconnect();observer=null}main.className=next==='feed'?'feed':'';main.replaceChildren();$('#progress').hidden=next!=='feed';document.querySelectorAll('nav button').forEach(b=>b.dataset.tab===next?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current'));if(next==='feed'){main.append(el('h1','reading-title',A.name+' · '+T('today')));let desired=Math.max(0,start??activeIndex);activeIndex=desired;feedStart=Math.max(0,desired-4);feedEnd=feedStart;appendFeed(Math.max(feedStart+18,desired+12));main.scrollTop=0;const target=main.querySelector('[data-index="'+desired+'"]');if(target)target.scrollIntoView({block:'start'});observer=new IntersectionObserver(syncVisible,{root:main,threshold:[.05,.1,.15,.2,.25,.3,.35,.4,.45,.5,.55,.58,.6,.7,.8,.9]});main.querySelectorAll('[data-id]').forEach(x=>observer.observe(x))}else{if(next==='library')renderLibrary();else renderPanel(next);main.scrollTop=0}update()}
function choosePreference(key,val,group,selected){
 state.preferences[key]=val;persist();applyPrefs();
 for(const opt of group.children)opt.setAttribute('aria-pressed',String(opt===selected));
 selected.focus({preventScroll:true})
}
const prefGlyphs={
 night:'<path d="M21 13A9 9 0 0 1 11 3a9 9 0 1 0 10 10Z"/>',
 day:paths.today,
 globe:'<circle cx="12" cy="12" r="9.5"/><ellipse cx="12" cy="12" rx="4" ry="9.5"/><path d="M3 12h18"/>',
 arrow:'<path d="m9 6 6 6-6 6"/>',down:paths.next,info:paths.info,
 play:'<path d="M7.5 5.5v13L18 12Z" fill="currentColor"/>',stop:'<rect x="6" y="6" width="12" height="12" rx="2" fill="currentColor"/>'
};
function prefIcon(name){
 const icon=el('i','pref-icon pref-'+name);
 icon.setAttribute('aria-hidden','true');
 icon.innerHTML='<svg viewBox="0 0 24 24">'+prefGlyphs[name]+'</svg>';return icon
}
function paintSample(b){
 const playing=!!spoken?.preview;
 b.title=voiceWords()[playing?3:2];b.setAttribute('aria-label',b.title);
 b.replaceChildren(prefIcon(playing?'stop':'play'))
}
function fillTrack(input){
 input.style.setProperty('--fill',100*(Number(input.value)-Number(input.min))/(Number(input.max)-Number(input.min))+'%')
}
function settings(){
 stopReading();
 const sheet=el('div','pref-sheet'),display=el('div','pref-group'),audio=el('div','pref-group pref-audio');
 function segment(key,label,options){
  const block=el('div','pref-block'),line=el('div','pref-line',label),group=el('div','pref-segment pref-'+key);
  group.setAttribute('role','group');group.setAttribute('aria-label',label);
  const caption=el('span','pref-value');if(key==='size')line.append(caption);
  for(const [val,name] of options){
   const b=button('',()=>{
    choosePreference(key,val,group,b);caption.textContent=name
   },'pref-choice');
   const selected=state.preferences[key]===val;
   b.setAttribute('aria-pressed',String(selected));b.setAttribute('aria-label',name);
   if(selected)caption.textContent=name;
   if(key==='size'){
    const letter=el('span','',({ar:'أ',hi:'अ',zh:'文',ru:'А'})[lang]||'A');letter.setAttribute('aria-hidden','true');b.append(letter);b.title=name
   }else b.append(prefIcon(val==='light'?'day':'night'),el('span','',name));
   group.append(b)
  }
  block.append(line,group);display.append(block)
 }
 segment('size',W(22),[[.88,W(16)],[1,W(17)],[1.15,W(18)],[1.3,W(19)]]);
 segment('appearance',W(23),[['dark',W(20)],['light',W(21)]]);
 const language=button('',languagePicker,'pref-row pref-language'),edition=el('span','pref-value',activeLocale.name+' · '+translation);
 edition.dir='auto';language.title=activeLocale.edition;
 language.setAttribute('aria-label',T('languageTitle')+' · '+activeLocale.name+' · '+translation);
 language.append(prefIcon('globe'),el('span','',T('language')),edition,prefIcon('arrow'));display.append(language);
 audio.append(voicePanel(),volumeControl());
 const more=button('',about,'pref-row pref-about');more.append(prefIcon('info'),el('span','',aboutTitle()),prefIcon('arrow'));
 sheet.append(display,audio,more);show(T('settings'),[sheet])
}

function aboutTitle(){return ({tl:'Tungkol sa Grace',fr:'À propos de Grace',hi:'Grace के बारे में'})[lang]||T('about')+' '+A.name}
const aboutWords={
"en":["Explore 365 readings from the Gospels. Start with seven a day or go at your own pace.","Reading with Grace","Scripture and credits","Privacy","Contact","Copy email address","Email copied","No account needed. Your notes and progress stay in this browser. Export a backup from Journal before clearing your data.","Listen plays a Kokoro recording. If a recording is unavailable, your device may use an online voice.","Storage is unavailable. Back up your notes."],
"tl":["May 365 babasahin mula sa mga Ebanghelyo. Magsimula sa pito bawat araw o magbasa sa sarili mong ritmo.","Pagbabasa sa Grace","Kasulatan at mga sanggunian","Pagkapribado","Makipag-ugnayan","Kopyahin ang email address","Nakopya ang email","Hindi kailangan ng account. Nasa browser na ito ang iyong mga tala at progreso. Mag-backup sa iyong talaarawan bago magbura ng data.","Boses ng device mo ang ginagamit sa pagbasa. Maaaring kailangan nito ng internet.","Hindi ma-save ang data. Mag-backup ng mga tala."],
"es":["Explora 365 lecturas de los Evangelios. Empieza con siete al día o lee a tu ritmo.","Cómo leer en Grace","Escritura y créditos","Privacidad","Contacto","Copiar correo electrónico","Correo copiado","Sin cuenta. Tus notas y tu progreso se guardan en este navegador. Exporta una copia desde el diario antes de borrar los datos.","La voz de tu dispositivo puede usar un servicio en línea.","No hay almacenamiento disponible. Guarda una copia de tus notas."],
"pt":["Explore 365 leituras dos Evangelhos. Comece com sete por dia ou leia no seu ritmo.","Como ler no Grace","Escrituras e créditos","Privacidade","Contato","Copiar endereço de e-mail","E-mail copiado","Não é preciso criar uma conta. Suas notas e seu progresso ficam neste navegador. Exporte uma cópia pelo diário antes de limpar os dados.","A voz do dispositivo pode usar um serviço online.","Armazenamento indisponível. Faça uma cópia das suas notas."],
"fr":["Découvrez 365 lectures des Évangiles. Commencez par sept par jour ou lisez à votre rythme.","Lire avec Grace","Écritures et crédits","Confidentialité","Nous contacter","Copier l’adresse e-mail","Adresse copiée","Aucun compte requis. Vos notes et votre progression restent dans ce navigateur. Exportez une sauvegarde depuis le journal avant d’effacer les données.","La voix de votre appareil peut utiliser un service en ligne.","Stockage indisponible. Sauvegardez vos notes."],
"de":["Entdecke 365 Lesungen aus den Evangelien. Beginne mit sieben am Tag oder lies in deinem eigenen Tempo.","Lesen mit Grace","Bibeltext und Quellen","Datenschutz","Kontakt","E-Mail-Adresse kopieren","Adresse kopiert","Du brauchst kein Konto. Notizen und Fortschritt bleiben in diesem Browser. Sichere dein Tagebuch, bevor du die Daten löschst.","Die Stimme deines Geräts kann einen Onlinedienst nutzen.","Speicher nicht verfügbar. Sichere deine Notizen."],
"ru":["365 отрывков из Евангелий. Начните с семи в день или читайте в своём темпе.","Как читать в Grace","Писание и источники","Конфиденциальность","Связаться с нами","Скопировать адрес почты","Адрес скопирован","Регистрация не нужна. Заметки и прогресс хранятся в этом браузере. Перед очисткой данных экспортируйте копию из дневника.","Озвучивание на вашем устройстве может использовать онлайн-сервис.","Хранилище недоступно. Сохраните копию заметок."],
"zh":["365 篇福音书选读。每天从七篇开始，也可以按自己的节奏阅读。","如何使用 Grace","经文与致谢","隐私","联系我们","复制邮箱地址","邮箱地址已复制","无需注册。笔记和阅读进度保存在此浏览器中。清除数据前，请先从日记中导出备份。","设备朗读时可能会使用在线语音服务。","无法使用本地存储。请备份笔记。"],
"hi":["सुसमाचारों से 365 पाठ पढ़ें। रोज़ सात पाठ से शुरू करें या अपनी गति से पढ़ें।","Grace में कैसे पढ़ें","पवित्र शास्त्र और स्रोत","गोपनीयता","संपर्क करें","ईमेल पता कॉपी करें","ईमेल पता कॉपी हुआ","खाते की ज़रूरत नहीं है। आपके नोट और प्रगति इसी ब्राउज़र में रहते हैं। डेटा मिटाने से पहले डायरी से बैकअप लें।","आपका डिवाइस पढ़कर सुनाने के लिए ऑनलाइन सेवा का उपयोग कर सकता है।","स्टोरेज उपलब्ध नहीं है। अपने नोट का बैकअप लें।"],
"ar":["اكتشف ٣٦٥ قراءة من الأناجيل. ابدأ بسبع قراءات يوميًا أو اقرأ بالوتيرة التي تناسبك.","القراءة مع Grace","الكتاب المقدس والمصادر","الخصوصية","تواصل معنا","نسخ عنوان البريد الإلكتروني","تم نسخ العنوان","لا تحتاج إلى حساب. تبقى ملاحظاتك وتقدّمك في هذا المتصفح. صدّر نسخة احتياطية من يومياتك قبل مسح البيانات.","قد يستخدم جهازك خدمة صوتية عبر الإنترنت للقراءة.","التخزين غير متاح. احتفظ بنسخة من ملاحظاتك."]
};
const aboutPaths={
 help:'<path d="M20.5 5.6a5.3 5.3 0 0 0-7.5 0l-1 1-1-1a5.3 5.3 0 0 0-7.5 7.5l8.5 8 8.5-8a5.3 5.3 0 0 0 0-7.5Z"/>',
 book:'<path d="M12 6C9 4 5 4 2 5v14c3-1 7-1 10 1 3-2 7-2 10-1V5c-3-1-7-1-10 1Zm0 0v14"/>',
 sun:'<path d="M2 17h20M6 21h12M6 17a6 6 0 0 1 12 0M12 3v4M3 8l2.5 2M21 8l-2.5 2"/>',
 shield:'<path d="m12 2 8 3v6q0 7-8 11-8-4-8-11V5Z"/><path d="m8.6 12 2.2 2.2 4.7-5"/>',
 install:'<path d="M12 3v12m-5-5 5 5 5-5M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4"/>',
 email:'<rect x="2" y="4.5" width="20" height="15" rx="3"/><path d="m3.5 6 8.5 7 8.5-7"/>',
 copy:'<rect x="8" y="8" width="13" height="13" rx="3"/><path d="M4.5 16A2 2 0 0 1 3 14V5a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2"/>',
 copied:'<path d="m4 12 5 5L20 6"/>',arrow:'<path d="M6 18 18 6M6 6h12v12"/>',down:'<path d="m6 9 6 6 6-6"/>',close:'<path d="M6 6l12 12M6 18 18 6"/>'
};
function aboutIcon(name){
 const icon=el('i','ab-icon');icon.setAttribute('aria-hidden','true');
 icon.innerHTML='<svg viewBox="0 0 24 24">'+aboutPaths[name]+'</svg>';return icon
}
function graceSky(){
 const sky=el('div','ab-sky');sky.setAttribute('aria-hidden','true');
 const rays=Array.from({length:29},(_,i)=>'<path d="M200 45V'+(i%4?35:26)+'" transform="rotate('+((i-14)*6)+' 200 89)"/>').join('');
 sky.innerHTML='<svg viewBox="0 0 400 126" preserveAspectRatio="xMidYMax slice">'+
 '<g stroke="currentColor" opacity=".48" stroke-width=".8">'+rays+'</g>'+
 '<g fill="currentColor" stroke="none"><path d="M198.6 41h2.8v14h12v2.6h-12V89h-2.8V57.6h-12V55h12Z"/>'+
 '<circle cx="87" cy="51" r="1"/><circle cx="114" cy="31" r=".7"/><circle cx="288" cy="36" r=".9"/><circle cx="306" cy="58" r="1.2"/><circle cx="61" cy="29" r=".75"/><circle cx="260" cy="22" r=".7"/></g>'+
 '<g stroke="none"><path fill="var(--ridge1)" d="M0 64 40 77 73 70 95 78 133 72 185 92 214 85 239 89 286 66 302 69 345 54 400 66V126H0Z"/>'+
 '<path fill="var(--ridge2)" d="M0 58Q50 68 111 92L149 86 177 94 210 88 232 97 300 80 325 84 400 64V126H0Z"/>'+
 '<path fill="var(--ridge3)" d="M0 85Q71 77 144 99Q200 67 255 96Q306 108 400 79V126H0Z"/></g></svg>';
 return sky
}
function about(){
 const w=aboutWords[lang]||aboutWords.en,wrap=el('div','ab-content'),top=el('div','ab-top'),title=el('div','ab-brand','Grace');
 title.dir='ltr';title.setAttribute('aria-hidden','true');
 top.append(graceSky(),title,el('p','ab-line',T('tagline')),el('p','ab-intro',w[0]));
 const list=el('div','ab-list');
 const row=(control,icon,label,tail)=>{
  control.classList.add('ab-row');control.append(aboutIcon(icon),el('span','',label),aboutIcon(tail));return control
 };
 const fold=(icon,label,contents)=>{
  const d=el('details','ab-fold'),sum=row(el('summary'),icon,label,'down'),p=el('div','ab-info');
  p.append(...contents);d.append(sum,p);list.append(d)
 };
 const paragraph=t=>el('p','',t);
 fold('sun',w[1],[paragraph(labelsQuiet()[1]),paragraph(w[7]),paragraph(w[8]),...(isEnglish()?[paragraph('Kokoro recordings load as you listen. Cached recordings play offline. If a recording is unavailable, the reader tries your device voice.')]:[])]);
 const attribution=[el('strong','',activeLocale.edition+' ('+translation+')')];
 if(lang==='en'){
  attribution.push(paragraph('Grace uses verses and excerpts from the third printing of the Berean Standard Bible, which is in the public domain. The Grace team wrote the context notes and reflection questions.'),
   paragraph('The BSB was produced in cooperation with Bible Hub, Discovery Bible, unfoldingWord, Bible Aquifer, OpenBible.com and the Berean Bible Translation Committee.'))
 }else attribution.push(paragraph([activeLocale.credit,activeLocale.license].filter((v,i,a)=>a.indexOf(v)===i).join(' · ')));
 const source=el('a','ab-source',W(57)+' ↗');source.href=activeLocale.terms;source.target='_blank';source.rel='noopener noreferrer';
 attribution.push(source);fold('book',w[2],attribution);
 const privacy=row(el('a'),'shield',w[3],'arrow');privacy.href='./privacy.html';privacy.target='_blank';privacy.rel='noopener noreferrer';
 const install=row(button('',requestInstall,'install-more'),'install',installText()[1],'arrow');install.hidden=installedHere();
 const supportLabels={"en":"Help keep Grace free","tl":"Tumulong para manatiling libre ang Grace","es":"Ayuda a que Grace siga siendo gratis","pt":"Ajude a manter o Grace gratuito","fr":"Aidez-nous à garder Grace gratuite","de":"Hilf mit, damit Grace kostenlos bleibt","ru":"Помогите сохранить Grace бесплатным приложением","zh":"帮助 Grace 保持免费","hi":"Grace को मुफ़्त रखने में मदद करें","ar":"ساهم في إبقاء Grace مجانيًا"};
 const support=row(el('a'),'help',supportLabels[lang]||supportLabels.en,'arrow');
 support.href="https://sociabuzz.com/avery_feynman/tribe";support.target='_blank';support.rel='noopener noreferrer';support.classList.add('ab-support');
 list.append(privacy,install,support);
 const mail='hello@feynmanstudio.com',contact=el('div','ab-contact'),email=el('a','ab-mail'),label=el('span','ab-address'),address=el('span','',mail);
 address.dir='ltr';label.append(el('strong','',w[4]),address);email.href='mailto:'+mail+'?subject=Grace';email.append(aboutIcon('email'),label);
 const copied=el('span','ab-feedback');copied.setAttribute('role','status');
 const copy=button('',async()=>{
  try{
   await navigator.clipboard.writeText(mail);
   copy.replaceChildren(aboutIcon('copied'));copied.textContent=w[6];address.hidden=true;
   clearTimeout(copy.reset);copy.reset=setTimeout(()=>{copy.replaceChildren(aboutIcon('copy'));copied.textContent='';address.hidden=false},2000)
  }catch{
   const field=el('input','ab-select');field.readOnly=true;field.value=mail;field.dir='ltr';field.setAttribute('aria-label',w[5]);
   contact.querySelector('.ab-select')?.remove();contact.append(field);field.focus();field.select()
  }
 },'ab-copy');copy.setAttribute('aria-label',w[5]);copy.title=w[5];copy.append(aboutIcon('copy'));label.append(copied);
 contact.append(email,copy);
 wrap.append(top);if(volatile)wrap.append(el('p','ab-warning',w[9]));wrap.append(list,contact,el('div','ab-studio','Feynman Studio'));
 const dismiss=button('',()=>modal.close(),'ab-dismiss');dismiss.setAttribute('aria-label',T('done'));dismiss.append(aboutIcon('close'));
 show(aboutTitle(),[wrap,dismiss]);modal.setAttribute('aria-label',aboutTitle());dismiss.focus({preventScroll:true});body.scrollTop=0
}
const installPill=$('#get-app'), standalone=matchMedia('(display-mode: standalone)');
let installOffer=null,installing=false,installed=false;
const installedHere=()=>installed||standalone.matches||navigator.standalone===true||matchMedia('(display-mode: fullscreen)').matches&&document.referrer.startsWith('android-app://');
const installStrings={
 en:['Install','Install app','In Safari, tap Share. If it’s hidden, open the page menu first.','Choose Add to Home Screen. If missing, scroll to Edit Actions.','Turn on Open as Web App if shown, then tap Add.','Open this page in Chrome and tap the ⋮ menu.','Choose Install app or Add to Home screen, then confirm.','Look for Install in your browser’s address bar or menu. In Safari on Mac, choose File → Add to Dock.','Have saved readings or notes? Export a backup from Journal first. The installed app may use separate storage.','Installed'],
 tl:['I-install','I-install ang app','Sa Safari, pindutin ang Share. Buksan muna ang menu kung nakatago ito.','Piliin ang Add to Home Screen. Kung wala, tingnan ang Edit Actions.','I-on ang Open as Web App kung mayroon, tapos pindutin ang Add.','Sa Chrome, buksan ang menu na ⋮.','Piliin ang Install app o Add to Home screen at kumpirmahin.','Hanapin ang Install sa menu ng browser. Sa Safari sa Mac, piliin ang File → Add to Dock.','May mga tala o na-save na kard? Mag-backup muna sa talaarawan. Maaaring hiwalay ang imbakan ng app.','Naka-install na'],
 es:['Instalar','Instalar app','En Safari, toca Compartir en la barra o el menú de página.','Elige Añadir a pantalla de inicio. Si no aparece, toca Editar acciones.','Activa Abrir como app web si aparece y toca Añadir.','Abre el menú ⋮ de Chrome.','Elige Instalar aplicación o Añadir a pantalla de inicio y confirma.','Busca Instalar en el navegador. En Safari para Mac, Archivo → Añadir al Dock.','Exporta una copia del diario antes de instalar. La app puede usar otro almacenamiento.','Instalada'],
 pt:['Instalar','Instalar app','No Safari, toque em Compartilhar na barra ou no menu da página.','Escolha Adicionar à Tela de Início. Se necessário, toque em Editar Ações.','Ative Abrir como App da Web se disponível e toque em Adicionar.','Abra o menu ⋮ do Chrome.','Escolha Instalar app ou Adicionar à tela inicial e confirme.','Procure Instalar no navegador. No Safari para Mac, Arquivo → Adicionar ao Dock.','Exporte uma cópia do diário antes de instalar. O app pode usar armazenamento separado.','Instalado'],
 fr:['Installer','Installer l’app','Dans Safari, touchez Partager dans la barre ou le menu de la page.','Choisissez Sur l’écran d’accueil. Si besoin, touchez Modifier les actions.','Activez Ouvrir comme app web si proposé et touchez Ajouter.','Ouvrez le menu ⋮ de Chrome.','Choisissez Installer ou Ajouter à l’écran d’accueil et confirmez.','Cherchez Installer dans le navigateur. Sur Safari pour Mac, Fichier → Ajouter au Dock.','Exportez une copie du journal avant l’installation. Le stockage peut être distinct.','Installée'],
 de:['Installieren','App installieren','In Safari auf Teilen in der Leiste oder im Seitenmenü tippen.','Zum Home-Bildschirm wählen. Bei Bedarf Aktionen bearbeiten öffnen.','Wenn verfügbar, Als Web-App öffnen aktivieren und auf Hinzufügen tippen.','In Chrome das Menü ⋮ öffnen.','App installieren oder Zum Startbildschirm hinzufügen wählen und bestätigen.','Im Browser nach Installieren suchen. Safari auf dem Mac bietet Ablage → Zum Dock hinzufügen.','Sichere zuerst dein Tagebuch. Die App kann einen eigenen Speicher verwenden.','Installiert'],
 ru:['Установить','Установить приложение','В Safari нажмите «Поделиться» на панели или в меню страницы.','Выберите «На экран Домой». При необходимости откройте «Изменить действия».','Если доступно, включите «Открывать как веб-приложение» и нажмите «Добавить».','Откройте меню ⋮ в Chrome.','Выберите установку приложения или добавление на главный экран и подтвердите.','В меню браузера выберите установку. В Safari на Mac выберите Файл → Добавить в Dock.','Сначала сохраните копию дневника. Приложение может использовать отдельное хранилище.','Установлено'],
 zh:['安装','安装应用','在 Safari 中，轻点工具栏或页面菜单中的“分享”。','选择“添加到主屏幕”。如未显示，轻点“编辑操作”。','若有“作为网页 App 打开”，请开启，然后轻点“添加”。','在 Chrome 中打开 ⋮ 菜单。','选择“安装应用”或“添加到主屏幕”，然后确认。','在浏览器菜单中找到“安装”。在 Mac 版 Safari 中选择“文件”→“添加到程序坞”。','请先导出日记备份。应用可能使用独立存储空间。','已安装'],
 ar:['تثبيت','تثبيت التطبيق','في Safari اضغط على مشاركة من الشريط أو قائمة الصفحة.','اختر إضافة إلى الشاشة الرئيسية. إن لم تجدها فاضغط على تعديل الإجراءات.','فعّل الفتح كتطبيق ويب إن ظهر الخيار ثم اضغط على إضافة.','افتح قائمة ⋮ في Chrome.','اختر تثبيت التطبيق أو الإضافة إلى الشاشة الرئيسية ثم أكّد.','ابحث عن التثبيت في المتصفح. في Safari على Mac اختر ملف ثم إضافة إلى Dock.','صدّر نسخة من يومياتك أولًا. قد يستخدم التطبيق مساحة تخزين منفصلة.','تم التثبيت'],
 hi:['इंस्टॉल','ऐप इंस्टॉल करें','Safari के टूलबार या पेज मेनू में शेयर पर टैप करें।','होम स्क्रीन पर जोड़ें चुनें। न दिखे तो ऐक्शन संपादित करें खोलें।','यदि उपलब्ध हो तो वेब ऐप के रूप में खोलें चालू करें और जोड़ें दबाएँ।','Chrome में ⋮ मेनू खोलें।','ऐप इंस्टॉल करें या होम स्क्रीन पर जोड़ें चुनकर पुष्टि करें।','ब्राउज़र में इंस्टॉल विकल्प देखें। Mac पर Safari में फ़ाइल → Dock में जोड़ें चुनें।','पहले डायरी का बैकअप लें। ऐप का स्टोरेज अलग हो सकता है।','इंस्टॉल हुआ']
};
const installText=()=>installStrings[A.key==='sophia'?'en':lang]||installStrings.en;
function renderInstall(){
 const t=installText();
 installPill.hidden=installedHere();installPill.disabled=installing;
 installPill.toggleAttribute('data-seen',!!state.preferences.installSeen);
 installPill.title=t[1]+' · '+A.name;installPill.setAttribute('aria-label',installPill.title);renderInvite();
 document.querySelectorAll('.install-more').forEach(b=>b.hidden=installedHere());
}
function installHelp(){
 const w=installText(),ua=navigator.userAgent,ios=/iPad|iPhone|iPod/.test(ua)||(/Mac/.test(navigator.platform)&&navigator.maxTouchPoints>1);
 const steps=ios?[2,3,4]:/Android/i.test(ua)?[5,6]:[7];
 const list=el('ol','install-list'),icon=el('img','install-icon');icon.src='./apple-touch-icon.png?v=5.9.3';icon.alt='';icon.width=54;icon.height=54;
 for(const i of steps){const row=el('li','',w[i]);if(i===2){const mark=el('span','share-mark');mark.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15V2m-5 5 5-5 5 5M7 10H4v12h16V10h-3"/></svg>';row.prepend(mark)}list.append(row)}
 const parts=[icon,list];
 if(state.saved.length||Object.keys(state.notes).length||Object.keys(state.drafts).length)parts.push(el('p','fine',w[8]));
 show(w[1]+' · '+A.name,parts);modal.scrollTop=0
}
async function requestInstall(){
 if(installing||installedHere())return;
 const event=installOffer;
 if(!event){installHelp();return}
 installOffer=null;installing=true;renderInstall();
 try{await event.prompt();await event.userChoice}
 catch{if(!installedHere())installHelp()}
 finally{installing=false;renderInstall()}
}
const inviteStrings={
 en:['Seven today. Well done.','Keep Grace on your home screen for tomorrow’s reading.','Add to home screen','Not now'],
 tl:['Pito ngayong araw. Mahusay!','Ilagay ang Grace sa iyong home screen para sa pagbasa bukas.','Idagdag sa home screen','Hindi muna'],
 es:['Siete hoy. ¡Bien hecho!','Ten Grace en tu pantalla de inicio para la lectura de mañana.','Añadir a inicio','Ahora no'],
 pt:['Sete hoje. Muito bem!','Deixe o Grace na tela inicial para a leitura de amanhã.','Adicionar à tela inicial','Agora não'],
 fr:['Sept aujourd’hui. Bravo !','Gardez Grace sur votre écran d’accueil pour la lecture de demain.','Ajouter à l’écran d’accueil','Plus tard'],
 de:['Sieben heute. Gut gemacht!','Leg dir Grace für die Lesung von morgen auf den Startbildschirm.','Zum Startbildschirm','Nicht jetzt'],
 ru:['Семь за сегодня. Отлично!','Добавьте Grace на главный экран для завтрашнего чтения.','На главный экран','Не сейчас'],
 zh:['今天读完七段，很好！','把 Grace 添加到主屏幕，方便明天继续阅读。','添加到主屏幕','以后再说'],
 ar:['سبع قراءات اليوم. أحسنت!','أضف Grace إلى الشاشة الرئيسية لقراءة الغد.','إضافة إلى الشاشة الرئيسية','ليس الآن'],
 hi:['आज सात पूरे। बहुत बढ़िया!','कल के पाठ के लिए Grace को होम स्क्रीन पर रखें।','होम स्क्रीन पर जोड़ें','अभी नहीं']
};
const invite=$('#invite');let inviteClosed=false;
function inviteDue(){
 const p=state.preferences;
 if(document.body.classList.contains('still')||inviteClosed||tab!=='feed'||installedHere())return false;
 if(p.installInviteUntil&&p.installInviteUntil>date)return false;
 const today=new Set((state.completed[date]||[]).filter(id=>lookup.has(id))).size;
 if(today<GOAL)return false;
 return Object.entries(state.completed).some(([d,ids])=>d<date&&Array.isArray(ids)&&ids.length)
}
function renderInvite(){
 const show=inviteDue();
 if(show){const w=inviteStrings[lang]||inviteStrings.en;$('#inviteTitle').textContent=w[0];$('#inviteText').textContent=w[1];$('#inviteAdd').textContent=w[2];$('#inviteLater').textContent=w[3];invite.dir=activeLocale.dir}
 if(invite.hidden===!show)return;
 invite.hidden=!show;
 if(tab==='feed'){const s=main.querySelector('[data-index="'+activeIndex+'"]');if(s)s.scrollIntoView({block:'start'})}
}
function markInstallSeen(){if(!state.preferences.installSeen){state.preferences.installSeen=true;persist()}renderInstall()}
$('#inviteAdd').onclick=()=>{inviteClosed=true;renderInvite();markInstallSeen();requestInstall()};
$('#inviteLater').onclick=()=>{const d=new Date();d.setDate(d.getDate()+30);state.preferences.installInviteUntil=`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;inviteClosed=true;persist();renderInvite()};
installPill.onclick=()=>{markInstallSeen();requestInstall()};

window.addEventListener('beforeinstallprompt',event=>{event.preventDefault();installOffer=event;renderInstall()});
window.addEventListener('appinstalled',()=>{installed=true;installOffer=null;renderInstall();toast(installText()[9])});
standalone.addEventListener?.('change',renderInstall);
window.addEventListener('pageshow',renderInstall);
renderInstall();

document.querySelectorAll('nav button').forEach(b=>{b.onclick=()=>navigate(b.dataset.tab);b.querySelector('i').innerHTML=svg(({feed:'today',library:'library',saved:'save',journal:'note'})[b.dataset.tab])});$('#settings').onclick=settings;$('#brand').onclick=about;applyPrefs();localizeChrome();boot();if(state.preferences.language&&state.preferences.language!=='en')selectLanguage(state.preferences.language,true);document.addEventListener('keydown',e=>{if(tab==='feed'&&!modal.open&&!['INPUT','TEXTAREA','SELECT'].includes(document.activeElement?.tagName)){if(e.key==='ArrowDown'){e.preventDefault();move(activeIndex+1)}if(e.key==='ArrowUp'){e.preventDefault();move(activeIndex-1)}}});if('serviceWorker'in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('./sw.js').catch(()=>{});
})();
