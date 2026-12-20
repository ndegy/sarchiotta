import json, html
M=json.load(open('img/meta.json'))
def files(n): return M[n]['files']
G=[ # name, cat, alt
 ('hero','casa','La casa di S’Archiotta tra palme e macchia, sotto la montagna'),
 ('casa-monte','casa','La casa con il tetto in coppi e la montagna alle spalle'),
 ('camera-1','camere','Camera 1 con letto matrimoniale in ferro battuto'),
 ('golfo','territorio','Il golfo di San Nicolò visto dalla collina'),
 ('casa-ingresso','casa','Il vialetto lastricato che porta all’ingresso'),
 ('buggerru-porto','buggerru','Il porto turistico di Buggerru sotto le falesie'),
 ('camera-2','camere','Camera 2 con armadio in legno dipinto'),
 ('casa-valle','casa','Il B&B nella valle verde di San Nicolò'),
 ('piscina-morta','territorio','Il lago di Piscina Morta tra le colline'),
 ('bagno-1','camere','Il bagno con doccia di una delle camere'),
 ('buggerru-chiesa','buggerru','La chiesa di Buggerru in festa, con le bandierine'),
 ('casa-macchia','casa','La casa vista dall’alto, immersa nella macchia'),
 ('cala-domestica','territorio','Cala Domestica tra le scogliere'),
 ('camera-3','camere','Camera 3 con le pareti azzurre'),
 ('buggerru-alto','buggerru','Buggerru dall’alto con il porto e la spiaggia'),
 ('casa-sentiero','casa','Il sentiero tra gli ulivi verso la casa'),
 ('costa','territorio','Grotta e acqua turchese sotto la costa di Buggerru'),
 ('bagno-2','camere','Il bagno con lavabo e mobile in legno chiaro'),
 ('buggerru-barche','buggerru','Barche in festa nel porto di Buggerru'),
 ('casa-giardino','casa','Il giardino fiorito con palme e oleandri'),
 ('buggerru-paese','buggerru','Le case di Buggerru e il mare visti dalla collina'),
 ('casa-fronte','casa','La facciata con il portico'),
 ('buggerru-porto-2','buggerru','Il molo del porto di Buggerru'),
 ('casa-veranda','casa','Il portico bianco all’ombra dell’ulivo'),
]
out=[]
for n,cat,alt in G:
    f=files(n); small=f[0]; big=f[-1]
    out.append(f'        <figure data-cat="{cat}"><button type="button" data-full="img/{n}-{big[0]}.webp" aria-label="Ingrandisci: {html.escape(alt)}"><img src="img/{n}-{small[0]}.webp" width="{small[0]}" height="{small[1]}" alt="{html.escape(alt)}" loading="lazy" decoding="async"></button></figure>')
T=[ # name, kind, title, text
 ('galleria-henry','Miniera','Galleria Henry','Costruita nel 1884 per la ferrovia della miniera. Oggi si visita su un trenino elettrico, con una passeggiata a 50 metri sul mare.'),
 ('museo','Museo','Museo del minatore','Nell’ex officina dove avvenne l’eccidio del 1904: visite guidate, e d’estate concerti, libri e sagre di cucina mineraria.'),
 ('antas','Archeologia','Antas e Su Mannau','A Fluminimaggiore il tempio del Sardus Pater, il museo etnografico e la grotta di Su Mannau, tra le più lunghe d’Europa.'),
 ('cala-domestica','Mare','Spiagge e costa','Cala Domestica, San Nicolò e la spiaggia del paese; in gommone dal porto fino al Pan di Zucchero e a Porto Flavia.'),
 ('trekking','Natura','Trekking','Percorsi segnati nell’entroterra, di durata e difficoltà diverse, con le guide in vendita sul posto.'),
 ('mtb','Natura','Mountain bike','Strade sterrate e vecchie vie minerarie tra colline e mare, con vista sul golfo.'),
 ('surf','Sport','Surf e pesca','Buggerru è uno spot per il surf, con una scuola aperta tutto l’anno; San Nicolò è meta di surf casting in autunno e inverno.'),
 ('arrampicata','Sport','Climbing, diving e cavallo','Una parete attrezzata vicino a casa, immersioni guidate dal porto e maneggi per escursioni a cavallo.'),
]
td=[]
for i,(n,kind,title,text) in enumerate(T):
    f=files(n); sm=f[0]
    d=f' d{i%4}' if i%4 else ''
    td.append(f'''        <article class="card rv{d}" tabindex="0">
          <div class="ph"><img src="img/{n}-{sm[0]}.webp" width="{sm[0]}" height="{sm[1]}" alt="" loading="lazy" decoding="async"></div>
          <span class="todo__kind">{kind}</span>
          <div class="todo__txt"><h3>{title}</h3><p>{text}</p></div>
        </article>''')
s=open('index.src.html').read().replace('<!--GALLERY-->','\n'.join(out)).replace('<!--TODO-->','\n'.join(td))
open('index.html','w').write(s)
print('ok', len(out), len(td))
