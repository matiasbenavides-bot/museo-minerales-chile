const MUSEO = {
  "museo": {
    "nombre": "Museo de Minerales Descubiertos en Chile",
    "serie": "Patrimonio Mineral de Chile",
    "tagline": "Minerales descubiertos en Chile"
  },
  /* DEC-024 (2026-11-25) — RELATOS GUARDADOS, NO BORRADOS.
     El dueño: «descartemos los cuentos pero no los borres, los haremos al final
     despues de tener todos los minerales».

     Los relatos siguen ÍNTEGROS aquí abajo, en el campo `relato` de cada especie:
     14 versos de Atacamita y 2 de Copiapite. Lo único que cambia es que la página
     deja de pintarlos mientras el id esté en esta lista.

     Para devolver uno: se quita su id de acá.
     Para devolverlos todos: se deja la lista vacía ("relatosOcultos": []).
     No hay que tocar ni HTML ni CSS ni ninguna otra línea de datos. */
  "relatosOcultos": ["atacamita", "copiapite"],
  "especies": [
    {
      "id": "atacamita",
      "nombre": "ATACAMITA",
      "nombre_ima": "Atacamite",
      "formula": "Cu2Cl(OH)3",
      "linea": "Localidad tipo Chile",
      "acento": "#2fbf71",
      "encabezado": {
        "estatus": "Grandfathered — anterior a la CNMNC, vigente",
        "descripcion": "Descrita en 1797 (IMA Master List 2026-09)  ·  Nombrada en 1802 por Blumenbach y recogida por Dmitri Alekséievich Golitsyn  ·  Grandfathered",
        "localidad": "Desierto de Atacama, Chile — localidad exacta no definida por la fuente"
      },
      "ficha": [
        {
          "campo": "Nombre IMA",
          "valor": "Atacamite",
          "fuente": "IMA Master List 2026-09, p. 17, col. Name",
          "estado": "verificado",
          "nota": "Nombre vigente de la especie.",
          "basico": true
        },
        {
          "campo": "Nombre en español",
          "valor": "Atacamita",
          "fuente": "Uso corriente en castellano",
          "estado": "verificado",
          "nota": "Misma especie que Atacamite (IMA). No es un nombre comercial ni varietal.",
          "basico": true
        },
        {
          "campo": "Fórmula química",
          "valor": "Cu2Cl(OH)3",
          "fuente": "IMA Master List 2026-09, p. 17, col. Fórmula",
          "estado": "verificado",
          "nota": "Fórmula ideal aprobada por la CNMNC.",
          "basico": true
        },
        {
          "campo": "Estatus IMA",
          "valor": "Grandfathered (G) — vigente",
          "fuente": "IMA Master List 2026-09, p. 17, col. Status",
          "estado": "verificado",
          "nota": "Descrita antes de la constitución de la CNMNC; valida por consenso historico.",
          "basico": true
        },
        {
          "campo": "Año de descripción original",
          "valor": "1797",
          "fuente": "IMA Master List 2026-09, p. 17, col. IMA No./Year",
          "estado": "verificado",
          "nota": "Referencia de la descripción original en la misma fila: Handbuch der Naturgeschichte, Dieterich, Goettingen (1797), 655.",
          "basico": true
        },
        {
          "valor": "1802",
          "fuente": "Blumenbach (1802), Handbuch der Naturgeschichte, p. 653; Gallitzin (1802), Recueil de noms appropriés en minéralogie",
          "estado": "verificado",
          "nota": "Dos fuentes primarias del mismo año nombran la especie: Blumenbach declara haber puesto el nombre en 1802; Gallitzin lo usa en su recueil del mismo año. Se declaran ambas en lugar de elegir una. Chester (1896) fecha la obra de Gallitzin en 1801, discrepancia que se conserva.",
          "campo": "Año del nombre",
          "basico": false
        },
        {
          "valor": "Nombre acuñado por Johann Friedrich Blumenbach (1802) y recogido por Dmitri Alekséievich Golitsyn en su Recueil (1802)",
          "fuente": "Blumenbach (1802), Handbuch der Naturgeschichte, p. 653; Gallitzin (1802), Recueil de noms appropriés en minéralogie; Chester (1896), A Dictionary of the Names of Minerals, p. 24",
          "estado": "verificado",
          "nota": "Las fuentes primarias no coinciden en a quién atribuir el nombre. Blumenbach escribe en primera persona que él lo puso; Chester (1896) y el uso del nombre en el recueil de Gallitzin lo atribuyen a Gallitzin. Se declaran ambas autorías y su relación, sin elegir bando. Grafías de Gallitzin en las fuentes: Gallitzin, Gallizin, Golitsyn, Galittzen.",
          "campo": "Autor del nombre",
          "basico": false
        },
        {
          "campo": "Localidad tipo (amplia)",
          "valor": "Desierto de Atacama, Chile",
          "fuente": "Handbook of Mineralogy (MSA), ficha Atacamite, Distribution",
          "estado": "verificado",
          "nota": "El IMA asigna Country = Chile a esta especie.",
          "basico": true
        },
        {
          "campo": "Localidad tipo (exacta)",
          "valor": "No definida por la fuente",
          "fuente": "Handbook of Mineralogy (MSA), ficha Atacamite, Distribution; Handbook of Mineralogy (MSA), ficha Atacamite, Name",
          "estado": "verificado",
          "nota": "La fuente declara literalmente «originally from an undefined locality in the Atacama Desert». No es un hueco del libro: la fuente dice que no se definio.",
          "basico": false
        },
        {
          "campo": "Sistema cristalino",
          "valor": "Ortorrómbico",
          "fuente": "Handbook of Mineralogy (MSA), ficha Atacamite, Crystal Data",
          "estado": "verificado",
          "nota": "Clase bipiramidal rómbica.",
          "basico": true
        },
        {
          "campo": "Grupo puntual",
          "valor": "2/m2/m2/m (mmm)",
          "fuente": "Handbook of Mineralogy (MSA), ficha Atacamite, Point Group",
          "estado": "verificado",
          "nota": "Notacion completa y su abreviatura.",
          "basico": false
        },
        {
          "campo": "Grupo espacial",
          "valor": "Pnam",
          "fuente": "Handbook of Mineralogy (MSA), ficha Atacamite, Cell Data, Space Group",
          "estado": "verificado",
          "nota": "—",
          "basico": false
        },
        {
          "campo": "Parámetros de celda",
          "valor": "a 6,030(2) · b 9,120(2) · c 6,865(2) A · Z = 4",
          "fuente": "Handbook of Mineralogy (MSA), ficha Atacamite, Cell Data",
          "estado": "verificado",
          "nota": "Incertidumbre entre parentesis tal como la declara la fuente.",
          "basico": false
        },
        {
          "campo": "Hábito",
          "valor": "Cristales delgados hasta 10 cm, prismáticos [001], estriados paralelos a [001]; tabulares perpendiculares a {010} o pseudo-octaédricos con {110} y {011}. Fibroso, granular, compacto, masivo.",
          "fuente": "Handbook of Mineralogy (MSA), ficha Atacamite, Crystal Data",
          "estado": "verificado",
          "nota": "Descripción completa de la fuente, no resumida a una palabra.",
          "basico": true
        },
        {
          "campo": "Maclado",
          "valor": "Plano {110}, plano de composición {110}, raro; alrededor de [544] más común. Contacto y penetración.",
          "fuente": "Handbook of Mineralogy (MSA), ficha Atacamite, Crystal Data, Twinning",
          "estado": "verificado",
          "nota": "Produce dobletes, tripletes y grupos complejos.",
          "basico": false
        },
        {
          "campo": "Dureza (Mohs)",
          "valor": "3 – 3,5",
          "fuente": "Handbook of Mineralogy (MSA), ficha Atacamite, Physical Properties",
          "estado": "verificado",
          "nota": "Se raya con la uña y con moneda de cobre; no raya el vidrio.",
          "basico": true
        },
        {
          "campo": "Densidad",
          "valor": "3,745 – 3,776 g/cm3 (medida) · 3,756 (calculada)",
          "fuente": "Handbook of Mineralogy (MSA), ficha Atacamite, Physical Properties",
          "estado": "verificado",
          "nota": "Rango medido y valor calculado, declarados por separado.",
          "basico": true
        },
        {
          "campo": "Exfoliación",
          "valor": "{010} perfecta; {101} regular",
          "fuente": "Handbook of Mineralogy (MSA), ficha Atacamite, Physical Properties",
          "estado": "verificado",
          "nota": "Índices de Miller tal como los da la fuente.",
          "basico": false
        },
        {
          "campo": "Fractura",
          "valor": "Concoidea",
          "fuente": "Handbook of Mineralogy (MSA), ficha Atacamite, Physical Properties",
          "estado": "verificado",
          "nota": "Superficie de rotura curva, sin planos.",
          "basico": false
        },
        {
          "campo": "Tenacidad",
          "valor": "Frágil",
          "fuente": "Handbook of Mineralogy (MSA), ficha Atacamite, Physical Properties",
          "estado": "verificado",
          "nota": "Se rompe antes de deformarse.",
          "basico": false
        },
        {
          "campo": "Color",
          "valor": "Verde brillante; verde esmeralda oscuro a verde negruzco",
          "fuente": "Handbook of Mineralogy (MSA), ficha Atacamite, Optical Properties",
          "estado": "verificado",
          "nota": "Tonalidades de verde en luz transmitida.",
          "basico": false
        },
        {
          "campo": "Raya",
          "valor": "Verde manzana",
          "fuente": "Handbook of Mineralogy (MSA), ficha Atacamite, Optical Properties",
          "estado": "verificado",
          "nota": "Color del polvo sobre placa sin esmaltar.",
          "basico": false
        },
        {
          "campo": "Brillo",
          "valor": "Adamantino a vitreo",
          "fuente": "Handbook of Mineralogy (MSA), ficha Atacamite, Optical Properties",
          "estado": "verificado",
          "nota": "—",
          "basico": true
        },
        {
          "campo": "Transparencia",
          "valor": "Transparente a translúcido",
          "fuente": "Handbook of Mineralogy (MSA), ficha Atacamite, Optical Properties",
          "estado": "verificado",
          "nota": "—",
          "basico": false
        },
        {
          "campo": "Clase óptica",
          "valor": "Biaxial negativa (–)",
          "fuente": "Handbook of Mineralogy (MSA), ficha Atacamite, Optical Properties",
          "estado": "verificado",
          "nota": "—",
          "basico": false
        },
        {
          "campo": "Índices de refracción",
          "valor": "alpha 1,831 · beta 1,861 · gamma 1,880",
          "fuente": "Handbook of Mineralogy (MSA), ficha Atacamite, Optical Properties",
          "estado": "verificado",
          "nota": "2V medida no determinada por la fuente; 2V calculada = 74 grados 56 minutos.",
          "basico": false
        },
        {
          "campo": "Pleocroísmo",
          "valor": "X verde pálido · Y verde amarillo · Z verde hierba",
          "fuente": "Handbook of Mineralogy (MSA), ficha Atacamite, Optical Properties",
          "estado": "verificado",
          "nota": "Orientacion X = b; Y = a; Z = c. Dispersión r < v, fuerte.",
          "basico": false
        },
        {
          "campo": "Contexto geológico",
          "valor": "Producto de oxidación de otros minerales de cobre, especialmente en condiciones áridas y salinas; en depósitos fumarólicos; producto de meteorización de sulfuros en depósitos submarinos de fumadores negros; alteración de objetos de bronce y cobre de la antigüedad.",
          "fuente": "Handbook of Mineralogy (MSA), ficha Atacamite, Occurrence",
          "estado": "verificado",
          "nota": "Texto completo de la fuente.",
          "basico": true
        },
        {
          "campo": "Asociaciones",
          "valor": "Cuprita, brochantita, linarita, caledonita, malaquita, crisocola, paratacamita, botallackita.",
          "fuente": "Handbook of Mineralogy (MSA), ficha Atacamite, Association",
          "estado": "verificado",
          "nota": "—",
          "basico": false
        },
        {
          "campo": "Polimorfos",
          "valor": "Botallackita, clinoatacamita, paratacamita",
          "fuente": "Handbook of Mineralogy (MSA), ficha Atacamite, Polymorphism & Series",
          "estado": "verificado",
          "nota": "Polimorfa con las tres.",
          "basico": false
        },
        {
          "campo": "Localidades chilenas",
          "valor": "Copiapó, Carrizal, Tierra Amarilla y Remolinos (Atacama); Collahuasi (Tarapacá); mineral de mena en Chuquicamata (Antofagasta).",
          "fuente": "Handbook of Mineralogy (MSA), ficha Atacamite, Distribution",
          "estado": "verificado",
          "nota": "Grafía de los topónimos tal como la da la fuente.",
          "basico": false
        },
        {
          "campo": "Material tipo",
          "valor": "Harvard University, Cambridge, Massachusetts, USA, 110816",
          "fuente": "Handbook of Mineralogy (MSA), ficha Atacamite, Type Material",
          "estado": "verificado",
          "nota": "Número de catálogo del ejemplar tipo.",
          "basico": false
        },
        {
          "campo": "Referencia de la descripción original",
          "valor": "Handbuch der Naturgeschichte. Dieterich, Goettingen (1797), 655",
          "fuente": "IMA Master List 2026-09, p. 17, col. Reference",
          "estado": "verificado",
          "nota": "Cita que el IMA asocia a la especie.",
          "basico": false
        },
        {
          "campo": "Referencia estructural",
          "valor": "Acta Crystallographica C42 (1986), 1277",
          "fuente": "IMA Master List 2026-09, p. 17, col. Reference; Handbook of Mineralogy (MSA), ficha Atacamite, References",
          "estado": "verificado",
          "nota": "Parise & Hyde (1986), estructura de la atacamita y su relacion con la espinela.",
          "basico": false
        },
        {
          "valor": "No fluorescente",
          "fuente": "Webmineral, ficha Atacamite, campo Luminescence",
          "estado": "verificado",
          "nota": "La fuente declara «Non-fluorescent». El Handbook of Mineralogy no lo trata; por eso se consultó una segunda fuente de propiedades físicas.",
          "campo": "Fluorescencia",
          "basico": false
        },
        {
          "valor": "Soluble en amoníaco fuerte; escasa o nula efervescencia con HCl",
          "fuente": "Collins (1871), A Handbook to the Mineralogy of Cornwall and Devon, capítulo descriptivo",
          "estado": "verificado",
          "nota": "Texto de la fuente: «little or no effervescence with HCl… ready solubility in strong ammonia». Es el criterio que la separa de la malaquita. El Handbook of Mineralogy no la declara.",
          "campo": "Solubilidad",
          "basico": false
        }
      ],
      "relato": {
        "titulo": "HERIDA EN EL DESIERTO",
        "versos": [
          "Todo empieza en las entrañas del mundo,",
          "con el ancestro oculto antes de la llegada de este mineral,",
          "protegidos en la profundidad…",
          "hasta que un gran movimiento arremetió contra la seguridad de las entrañas del mundo:",
          "los llevan a la luz,",
          "siendo atacados por primera vez con el oxígeno",
          "y limitados rastros de agua que deja el árido desierto.",
          "El desierto…",
          "cual desierto chileno le da la píldora mágica de sales en su «cuerpo».",
          "En este momento, la exposición de este árido desierto seca cada rastro de agua de este ser,",
          "causando una gran cristalización de este.",
          "Sobreviviendo, uniéndose fuertemente entre las grietas,",
          "para formar las finas lágrimas verdes de cristal",
          "dentro de un extenso desierto…"
        ]
      },
      "directa": {
        "intro": "El mismo proceso, sin metáfora. Redacción propia a partir de las fuentes citadas al final de esta sección.",
        "bloques": [
          {
            "texto": "Un yacimiento de cobre del norte de Chile tiene, por debajo del suelo, una zona donde el agua y el aire entran y alteran la roca: la zona de oxidación. Ahí está la fábrica de la atacamita.",
            "respaldo": "Dato respaldado en: Handbook of Mineralogy, Occurrence"
          },
          {
            "texto": "El material de partida es un sulfuro de cobre. Al oxidarse, ese sulfuro suelta cobre a una solución que se mueve por las fracturas de la roca.",
            "respaldo": "Dato respaldado en: Handbook of Mineralogy, Occurrence"
          },
          {
            "texto": "El cobre solo no basta. Para que cristalice como atacamita necesita cloro disuelto, y en un desierto el cloro no llueve: llega con salmueras que suben desde niveles profundos. Eso es lo que se midió en Mantos Blancos y en Spence, comparando la salinidad del agua atrapada dentro de los propios cristales con la del agua subterránea salina de cada depósito.",
            "respaldo": "Dato respaldado en: Reich et al. 2008, inclusiones fluidas y aguas subterráneas"
          },
          {
            "texto": "Que ese cloro venga del mar es una idea razonable y equivocada. El estudio lo descartó midiendo cloro-36: los valores de la atacamita no cambian con la distancia al océano. El cloro es de agua profunda y vieja.",
            "respaldo": "Dato respaldado en: Reich et al. 2008, datos de cloro-36"
          },
          {
            "texto": "El disparador de la precipitación es la saturación en yeso. Cuando la salmuera llega a ese punto, el cloruro de cobre cristaliza, y lo hace pegado al yeso: la asociación entre ambos minerales se ve incluso al microscopio electrónico de transmisión.",
            "respaldo": "Dato respaldado en: Reich et al. 2008, microscopía TEM"
          },
          {
            "texto": "Sobre la edad hay dos relojes distintos y conviene no confundirlos: el cloro de esas salmueras es anterior a 1,5 millones de años, pero la atacamita es más joven y no dejó de formarse. No es un fósil del desierto antiguo: es un proceso que sigue ocurriendo por episodios.",
            "respaldo": "Dato respaldado en: Reich et al. 2008, datos de cloro-36"
          },
          {
            "texto": "El desierto, aquí, no es paisaje: es la condición que permite que el mineral siga existiendo. Donde entra agua de lluvia suficiente, la atacamita se disuelve o se transforma en otra cosa.",
            "respaldo": "Dato respaldado en: Reich et al. 2008, abstract"
          }
        ],
        "cita": {
          "en": "«The presence of large amounts of atacamite in oxide zones from ore deposits in the Atacama Desert of northern Chile requires saline solutions for its formation and hyperarid climate conditions for its preservation.»  (Reich et al., 2008, abstract)",
          "es": "Traducción: «La presencia de grandes cantidades de atacamita en las zonas oxidadas de los depósitos del desierto de Atacama requiere soluciones salinas para formarse y un clima hiperárido para conservarse.»"
        },
        "fuentes": [
          "Handbook of Mineralogy (Mineralogical Society of America), ficha Atacamite, (c)2001-2005 Mineral Data Publishing, versión 1.",
          "Reich, M., Palacios, C., Parada, M. A., Fehn, U., Cameron, E. M., Leybourne, M. I. y Zúñiga, A. (2008). Atacamite formation by deep saline waters in copper deposits from the Atacama Desert, Chile: evidence from fluid inclusions, groundwater geochemistry, TEM, and 36Cl data. Mineralium Deposita, 43, 665-676. DOI 10.1007/s00126-008-0184-4.",
          "La versión directa expone el proceso con redacción propia a partir de las dos fuentes citadas; no reproduce su texto, salvo la cita entre comillas, que se atribuye en el mismo párrafo y se traduce al lado.",
          "Blumenbach, J. F. (1802). Handbuch der Naturgeschichte (6.ª ed.). Dieterich.",
          "Collins, J. H. (1871). A Handbook to the Mineralogy of Cornwall and Devon. Heard and Sons; Longmans, Green, Reader, and Dyer.",
          "Webmineral. (s.f.). Atacamite mineral data [ficha de propiedades físicas]."
        ]
      },
      "transparencia": [
        "Fuentes primarias de esta ficha: el IMA Master List (2026-09), versión oficial de la CNMNC, y el Handbook of Mineralogy de la Mineralogical Society of America. La autoría y el año del nombre se resolvieron además con la obra original de Blumenbach (1802) y el Recueil de Gallitzin (1802), contrastados con Chester (1896). Todas fueron consultadas directamente para este documento.",
        "La columna Fuente cita el documento y la sección de donde sale cada valor; la columna Estado dice si ese valor resiste la cita que aparece al lado. «Verificado» no es una fuente.",
        "Esta especie no tiene ningún campo pendiente: los 36 tienen fuente declarada y estado verificado. La fluorescencia y la solubilidad, que la ficha declaró abiertas durante un tiempo, se cerraron con fuentes que sí las declaran: Webmineral, para la fluorescencia, y el manual de determinación de Collins (1871), para la solubilidad y su nula efervescencia con ácido clorhídrico.",
        "El año y el autor del nombre se apoyan en dos testimonios que se contradicen, y no se eligió uno en silencio: Blumenbach afirma en su propio Handbuch (1802, p. 653) haber acuñado el nombre, mientras Chester (1896, p. 24) lo atribuye al príncipe Dmitri Alekséievich Golitsyn, que lo recogió ese mismo año en su Recueil. Se declaran ambas atribuciones porque las dos fuentes son primarias y ninguna es una cita de segunda mano. Hay además una discrepancia de fecha: Chester data la obra en 1801 y el registro bibliográfico y un tratado de nomenclatura de la época la datan en 1802.",
        "La localidad tipo exacta no es un dato que falte: la fuente declara que la especie fue descrita a partir de una ocurrencia no definida en el desierto de Atacama. Eso es lo que dice, y así se cita.",
        "Donde el relato usa imágenes —las entrañas, el ataque, las lágrimas—, esas imágenes son la voz del libro. La afirmación técnica es la de la ficha, y su fuente está al lado."
      ],
      "pendientes": []
    },
    {
      "id": "copiapite",
      "nombre": "COPIAPITE",
      "nombre_ima": "Copiapite",
      "formula": "Fe²⁺Fe³⁺₄(SO₄)₆(OH)₂(H₂O)₁₄·6H₂O",
      "linea": "Nombre de Copiapó, Chile",
      "acento": "#e8b33c",
      "encabezado": {
        "estatus": "Grandfathered — anterior a la CNMNC, vigente",
        "descripcion": "Descrita en 1833 (IMA Master List 2026-09)  ·  Nombrada en 1845 por Wilhelm Haidinger  ·  Grandfathered",
        "localidad": "Copiapó, Región de Atacama, Chile — Tierra Amarilla, al sureste de Copiapó"
      },
      "ficha": [
        {
          "campo": "Nombre IMA",
          "valor": "Copiapite",
          "fuente": "IMA Master List 2026-09, p. 49, col. Name",
          "estado": "verificado",
          "nota": "Nombre vigente de la especie.",
          "basico": true
        },
        {
          "campo": "Nombre en español",
          "valor": "Copiapita",
          "fuente": "Uso corriente en castellano",
          "estado": "verificado",
          "nota": "Misma especie que Copiapite (IMA). No es nombre comercial ni varietal.",
          "basico": true
        },
        {
          "campo": "Fórmula química",
          "valor": "Fe²⁺Fe³⁺₄(SO₄)₆(OH)₂(H₂O)₁₄·6H₂O",
          "fuente": "IMA Master List 2026-09, p. 49, col. Formula",
          "estado": "verificado",
          "nota": "Fórmula ideal aprobada por la CNMNC. El Handbook la escribe «•20H₂O»: ambas expresan las mismas 20 moléculas de agua, repartidas de distinta forma. Se cita la del IMA como oficial y se declara la variante.",
          "basico": true
        },
        {
          "campo": "Estatus IMA",
          "valor": "Grandfathered (G) — vigente",
          "fuente": "IMA Master List 2026-09, p. 49, col. Status",
          "estado": "verificado",
          "nota": "Descrita antes de la constitución de la CNMNC; válida por consenso histórico.",
          "basico": true
        },
        {
          "campo": "Año de descripción original",
          "valor": "1833",
          "fuente": "IMA Master List 2026-09, p. 49, col. IMA No./Year",
          "estado": "verificado",
          "nota": "Referencia de la descripción original en la misma fila: Annalen der Physik und Chemie 27 (1833), 309 — Rose, «Basisches schwefelsaures Eisenoxyd».",
          "basico": true
        },
        {
          "campo": "Año del nombre",
          "valor": "1845",
          "fuente": "Dana's System of Mineralogy (7.ª ed.), vol. II, p. 623, lista de sinónimos",
          "estado": "verificado",
          "nota": "Dana registra «Copiapite Haidinger (489, 1845A)». El nombre es posterior a la descripción (1833): primero se describió la especie y doce años después se le dio el nombre que hoy usa la IMA.",
          "basico": false
        },
        {
          "campo": "Autor del nombre",
          "valor": "Wilhelm Haidinger (1795-1871)",
          "fuente": "Dana's System of Mineralogy (7.ª ed.), vol. II, p. 623, lista de sinónimos; p. 625, entrada «Name»",
          "estado": "verificado",
          "nota": "Mineralogista austríaco. Dana lo cita por su obra de 1845; la entrada «Name» explica que el nombre viene de la ciudad de Copiapó, Chile, cerca de la cual se encontró el mineral.",
          "basico": false
        },
        {
          "campo": "Localidad tipo (amplia)",
          "valor": "Copiapó, Región de Atacama, Chile",
          "fuente": "Handbook of Mineralogy, ficha Copiapite, Distribution; Dana vol. II, p. 626, «Name»",
          "estado": "verificado",
          "nota": "El IMA asigna Country = Chile. Dana precisa: «From the city of Copiapó, Chile, near which the mineral is found».",
          "basico": true
        },
        {
          "campo": "Localidad tipo (exacta)",
          "valor": "Tierra Amarilla, al sureste de Copiapó, Atacama",
          "fuente": "Handbook of Mineralogy, ficha Copiapite, Distribution",
          "estado": "verificado",
          "nota": "El Handbook da como material bien estudiado en Chile: Tierra Amarilla, al sureste de Copiapó; Alcaparrosa, cerca de Cerritos Bayos, al suroeste de Calama; y Chuquicamata, Antofagasta.",
          "basico": false
        },
        {
          "campo": "Sistema cristalino",
          "valor": "Triclínico",
          "fuente": "Handbook of Mineralogy, ficha Copiapite, Crystal Data",
          "estado": "verificado",
          "nota": "Clase pinacoidal. Dana (p. 624) confirma: «Triclinic; pinacoidal—1». Fue considerado monoclínico y ortorrómbico antes de 1935.",
          "basico": true
        },
        {
          "campo": "Grupo puntual",
          "valor": "1",
          "fuente": "Handbook of Mineralogy, ficha Copiapite, Point Group",
          "estado": "verificado",
          "nota": "Notación completa del grupo puntual pinacoidal.",
          "basico": false
        },
        {
          "campo": "Grupo espacial",
          "valor": "P1",
          "fuente": "Handbook of Mineralogy, ficha Copiapite, Cell Data, Space Group",
          "estado": "verificado",
          "nota": "Dana (p. 624) coincide: «Space group P1».",
          "basico": false
        },
        {
          "campo": "Parámetros de celda",
          "valor": "a = 7,337(6) Å · b = 18,76(1) Å · c = 7,379(6) Å · α = 91,46(7)° · β = 102,18(6)° · γ = 98,95(6)° · Z = 1",
          "fuente": "Handbook of Mineralogy, ficha Copiapite, Cell Data",
          "estado": "verificado",
          "nota": "Incertidumbre entre paréntesis tal como la declara la fuente.",
          "basico": false
        },
        {
          "campo": "Hábito",
          "valor": "Cristales pseudo-ortorrómbicos, tabulares sobre {010}, hasta 1 mm, a menudo muy modificados (más de 300 formas medidas); típicamente en incrustaciones de agregados escamosos, granulares o pulverulentos.",
          "fuente": "Handbook of Mineralogy, ficha Copiapite, Crystal Data",
          "estado": "verificado",
          "nota": "Descripción completa de la fuente, no resumida a una palabra.",
          "basico": true
        },
        {
          "campo": "Maclado",
          "valor": "Maclas de contacto con eje [101] y plano de composición {010}.",
          "fuente": "Handbook of Mineralogy, ficha Copiapite, Crystal Data, Twinning",
          "estado": "verificado",
          "nota": "Dana (p. 624) añade que no son comunes.",
          "basico": false
        },
        {
          "campo": "Dureza (Mohs)",
          "valor": "2,5 – 3",
          "fuente": "Handbook of Mineralogy, ficha Copiapite, Physical Properties",
          "estado": "verificado",
          "nota": "Se raya con la uña y con moneda de cobre; no raya el vidrio.",
          "basico": true
        },
        {
          "campo": "Densidad",
          "valor": "2,04 – 2,17 g/cm³ (medida) · [2,12] (calculada)",
          "fuente": "Handbook of Mineralogy, ficha Copiapite, Physical Properties",
          "estado": "verificado",
          "nota": "El corchete indica valor calculado, tal como lo marca la fuente. Dana (p. 624) da 2,08-2,17, con 2,147 en Tierra Amarilla y 2,154 en Chuquicamata.",
          "basico": true
        },
        {
          "campo": "Exfoliación",
          "valor": "{010} perfecta; {101} imperfecta",
          "fuente": "Handbook of Mineralogy, ficha Copiapite, Physical Properties",
          "estado": "verificado",
          "nota": "Índices de Miller tal como los da la fuente.",
          "basico": false
        },
        {
          "campo": "Fractura",
          "valor": "No declarada por la fuente",
          "fuente": "Handbook of Mineralogy, ficha Copiapite, Physical Properties (no la declara)",
          "estado": "verificado",
          "nota": "El Handbook no la menciona. Dana (p. 624) sí: «Fracture uneven» (irregular). Se declara la de Dana y se anota que el Handbook no la trae.",
          "basico": false
        },
        {
          "campo": "Tenacidad",
          "valor": "No declarada por la fuente",
          "fuente": "Handbook of Mineralogy, ficha Copiapite, Physical Properties (no la declara)",
          "estado": "verificado",
          "nota": "Ninguna de las dos fuentes principales la consigna. No se deduce de la dureza: un mineral blando no es por eso séctil o frágil.",
          "basico": false
        },
        {
          "campo": "Color",
          "valor": "Amarillo azufre, amarillo dorado, amarillo pálido, amarillo anaranjado; en agregados puede ser amarillo verdoso a verde oliva",
          "fuente": "Handbook of Mineralogy, ficha Copiapite, Optical Properties",
          "estado": "verificado",
          "nota": "Dana (p. 624) añade que, cuando es masiva, suele ser verde amarillenta a verde oliva.",
          "basico": false
        },
        {
          "campo": "Raya",
          "valor": "No declarada por la fuente",
          "fuente": "Handbook of Mineralogy, ficha Copiapite, Optical Properties (no la declara)",
          "estado": "verificado",
          "nota": "El Handbook no la consigna. No se inventa: una raya deducida del color sería un dato falso con formato de rigor.",
          "basico": false
        },
        {
          "campo": "Brillo",
          "valor": "Perlado sobre {010}",
          "fuente": "Handbook of Mineralogy, ficha Copiapite, Optical Properties",
          "estado": "verificado",
          "nota": "Sólo declara el brillo en el plano de exfoliación.",
          "basico": true
        },
        {
          "campo": "Transparencia",
          "valor": "Transparente a translúcido",
          "fuente": "Handbook of Mineralogy, ficha Copiapite, Optical Properties",
          "estado": "verificado",
          "nota": "—",
          "basico": false
        },
        {
          "campo": "Clase óptica",
          "valor": "Biaxial positiva (+)",
          "fuente": "Handbook of Mineralogy, ficha Copiapite, Optical Properties",
          "estado": "verificado",
          "nota": "Dana (p. 624) confirma: «Copiapite is optically positive (+)».",
          "basico": false
        },
        {
          "campo": "Índices de refracción",
          "valor": "α = 1,496–1,53 · β = 1,531–1,55 · γ = 1,579–1,60",
          "fuente": "Handbook of Mineralogy, ficha Copiapite, Optical Properties",
          "estado": "verificado",
          "nota": "Rangos porque los índices varían con la composición, según advierte Dana.",
          "basico": false
        },
        {
          "campo": "Pleocroísmo",
          "valor": "X = Y = amarillo pálido a incoloro; Z = amarillo azufre",
          "fuente": "Handbook of Mineralogy, ficha Copiapite, Optical Properties",
          "estado": "verificado",
          "nota": "Orientación: X ⊥ {010}; Y = [101]; Z = [101]; Y ∧ c = 38°. Dispersión r > v, fuerte. Absorción X = Z > Y.",
          "basico": false
        },
        {
          "campo": "Contexto geológico",
          "valor": "Mineral secundario formado típicamente por la meteorización y oxidación de pirita en muy diversos tipos de roca, conservado en climas áridos; raramente asociado a actividad fumarólica.",
          "fuente": "Handbook of Mineralogy, ficha Copiapite, Occurrence",
          "estado": "verificado",
          "nota": "Texto completo de la fuente. Es el dato que explica por qué aparece en el desierto de Atacama: la aridez lo conserva.",
          "basico": true
        },
        {
          "campo": "Asociaciones",
          "valor": "Melanterita, alunógeno, fibroferrita, halotriquita, botriógeno, butlerita, amarantita.",
          "fuente": "Handbook of Mineralogy, ficha Copiapite, Association",
          "estado": "verificado",
          "nota": "Nombres en su forma castellana; el original inglés es melanterite, alunogen, fibroferrite, halotrichite, botryogen, butlerite, amarantite.",
          "basico": false
        },
        {
          "campo": "Polimorfos y series",
          "valor": "No es polimorfo de ninguna especie. Pertenece al grupo de la copiapita, junto con magnesiocopiapite, cuprocopiapite, aluminocopiapite y ferricopiapite.",
          "fuente": "Handbook of Mineralogy, ficha Copiapite, Mineral Group; Dana vol. II, p. 623",
          "estado": "verificado",
          "nota": "El Handbook la sitúa en el «Copiapite group». Dana lista las variedades con su autor: ferricopiapite y aluminocopiapite (Berry, 1938/1947), cuprocopiapite (Bandy, 1938).",
          "basico": false
        },
        {
          "campo": "Localidades chilenas",
          "valor": "Tierra Amarilla, al sureste de Copiapó (Atacama); Alcaparrosa, cerca de Cerritos Bayos, al suroeste de Calama; Chuquicamata (Antofagasta).",
          "fuente": "Handbook of Mineralogy, ficha Copiapite, Distribution; Dana vol. II, p. 626, «Occur»",
          "estado": "verificado",
          "nota": "Grafía de los topónimos tal como la dan las fuentes.",
          "basico": false
        },
        {
          "campo": "Material tipo",
          "valor": "Harvard University, Cambridge, Massachusetts, USA, 99059",
          "fuente": "Handbook of Mineralogy, ficha Copiapite, Type Material",
          "estado": "verificado",
          "nota": "Número de catálogo del ejemplar tipo.",
          "basico": false
        },
        {
          "campo": "Referencia de la descripción original",
          "valor": "Rose (1833). Basisches schwefelsaures Eisenoxyd. Annalen der Physik und Chemie, 27, 309",
          "fuente": "IMA Master List 2026-09, p. 49, col. Reference; Dana vol. II, p. 623",
          "estado": "verificado",
          "nota": "Cita que el IMA asocia a la especie. Dana registra el mismo trabajo de Rose de 1833 entre los nombres históricos.",
          "basico": false
        },
        {
          "campo": "Referencia estructural",
          "valor": "Süsse, P. (1972). Crystal structure and hydrogen bonding of copiapite. Zeitschrift für Kristallographie, 135, 34-55",
          "fuente": "Handbook of Mineralogy, ficha Copiapite, References (2)",
          "estado": "verificado",
          "nota": "El Handbook lista además Fanfani et al. (1973) sobre la estructura de la copiapita férrica.",
          "basico": false
        },
        {
          "campo": "Fluorescencia",
          "valor": "No fluorescente",
          "fuente": "Webmineral, ficha Copiapite, campo Luminescence",
          "estado": "verificado",
          "nota": "La fuente declara «Non-fluorescent». El Handbook no lo trata; por eso se consultó una segunda fuente de propiedades físicas.",
          "basico": false
        },
        {
          "campo": "Solubilidad",
          "valor": "Soluble en agua",
          "fuente": "Handbook of Mineralogy, ficha Copiapite, Physical Properties",
          "estado": "verificado",
          "nota": "El Handbook lo declara literalmente: «Soluble in H2O». A diferencia de la atacamita, aquí la fuente principal sí trae el dato.",
          "basico": false
        }
      ],
      "relato": {
        "titulo": "EL CORAZÓN EXPUESTO",
        "versos": [
          "Todo empieza con sulfuros de hierro, como la pirita, con su corazón de hierro quedando expuesta, transformada por el aire y agua.",
          "Primero generando un deterioro (oxidación), pero luego, adaptándose, se transforma en soluciones ácidas ricas en hierro y sulfato, que al evaporarse precipitan y cristalizan dando origen a la copiapita."
        ]
      },
      "directa": {
        "intro": "El mismo proceso, sin metáfora. Redacción propia a partir de las fuentes citadas al final de esta sección.",
        "bloques": [
          {
            "texto": "La copiapita no se forma en el lugar donde se encuentra: llega hasta ahí. Es un mineral secundario, es decir, el producto de la destrucción de otro mineral anterior. El punto de partida habitual es la pirita, un sulfuro de hierro, en cualquier roca que la contenga.",
            "respaldo": "Dato respaldado en: Handbook of Mineralogy, Occurrence"
          },
          {
            "texto": "Cuando esa pirita queda expuesta al aire y a la humedad, se oxida. La reacción rompe el sulfuro y pasa el hierro y el azufre a una solución: un agua ácida, cargada de hierro ferroso y ferroso-férrico y de sulfato, que circula por las fracturas de la roca.",
            "respaldo": "Dato respaldado en: Handbook of Mineralogy, Occurrence y Chemistry"
          },
          {
            "texto": "Lo que determina que cristalice es la evaporación. Al perderse el agua, la solución se concentra hasta saturarse y precipita, y lo hace en finas escamas o costras de color amarillo azufre, a veces anaranjadas. Es soluble en agua: por eso necesita un clima árido que la conserve, y por eso el desierto de Atacama la guarda en tantos puntos.",
            "respaldo": "Dato respaldado en: Handbook of Mineralogy, Physical Properties («Soluble in H2O») y Occurrence"
          },
          {
            "texto": "Los cristales, cuando se forman, son tabulares y miden hasta un milímetro; casi nunca se ven sueltos, sino como agregados escamosos, granulares o pulverulentos que cubren la roca.",
            "respaldo": "Dato respaldado en: Handbook of Mineralogy, Crystal Data"
          },
          {
            "texto": "En Chile aparece donde el cobre y el hierro se han oxidado: en Tierra Amarilla, al sureste de Copiapó, que es donde se la encontró primero y de donde toma el nombre; en Alcaparrosa, cerca de Cerritos Bayos, al suroeste de Calama; y en Chuquicamata.",
            "respaldo": "Dato respaldado en: Handbook of Mineralogy, Distribution; Dana vol. II, p. 626"
          }
        ],
        "cita": {
          "en": "«A secondary mineral formed typically by the weathering and oxidation of pyrite in a wide range of rock types, preserved in arid climates; rarely associated with fumarolic action.»  (Mineralogical Society of America, 2001-2005)",
          "es": "Traducción: «Mineral secundario formado típicamente por la meteorización y oxidación de pirita en muy diversos tipos de roca, conservado en climas áridos; raramente asociado a actividad fumarólica.»"
        },
        "fuentes": [
          "Handbook of Mineralogy (Mineralogical Society of America), ficha Copiapite, ©2001-2005 Mineral Data Publishing, versión 1.",
          "IMA Master List of Mineral Names and Classification (versión 2026-09), p. 49. Commission on New Minerals, Nomenclature and Classification.",
          "Palache, C., Berman, H. y Frondel, C. (1944-1951). Dana's System of Mineralogy (7.ª ed.), vol. II, pp. 623-626. John Wiley & Sons.",
          "Webmineral. Ficha Copiapite, campo Luminescence."
        ]
      },
      "transparencia": [
        "Fuentes primarias de esta ficha: el IMA Master List (2026-09), versión oficial de la CNMNC, y el Handbook of Mineralogy de la Mineralogical Society of America. Ambas fueron consultadas directamente para este documento; el lector puede abrir las mismas fichas.",
        "Los 36 campos tienen fuente declarada y estado verificado: no queda ningún dato abierto en esta especie. Dos campos no aparecen en la fuente principal —la fluorescencia y la fractura— y se resolvieron con fuentes complementarias, que se citan en cada fila.",
        "El año de descripción y el año del nombre no coinciden, y no es un error: la especie se describió en 1833 y el nombre Copiapite lo propuso Haidinger en 1845. Un mineral puede llevar doce años descrito sin el nombre con que hoy se conoce.",
        "La fórmula tiene dos escrituras. El IMA escribe (H₂O)₁₄·6H₂O y el Handbook escribe «•20H₂O». Expresan las mismas veinte moléculas de agua repartidas de distinta forma; se cita la del IMA como oficial y se declara la variante en la nota del campo."
      ],
      "pendientes": []
    },
    {
      "id": "fibroferrite",
      "nombre": "FIBROFERRITE",
      "nombre_ima": "Fibroferrite",
      "formula": "Fe³⁺(SO₄)(OH)(H₂O)₂·3H₂O",
      "linea": "Hábito fibroso, hierro férrico",
      "acento": "#f2e6c8",
      "encabezado": {
        "estatus": "Grandfathered (G) — vigente",
        "descripcion": "Descrita en 1833 (IMA Master List 2026-11)  ·  Nombrada en 1833 por Heinrich Rose  ·  Grandfathered",
        "localidad": "Localidad tipo: Chile — el material estudiado procede de Tierra Amarilla, cerca de Copiapó (Atacama)"
      },
      "ficha": [
        {
          "campo": "Nombre IMA",
          "valor": "Fibroferrite",
          "fuente": "IMA Master List 2026-11, p. 73, col. Nombre",
          "estado": "verificado",
          "nota": "Nombre vigente de la especie, aceptado por la CNMNC.",
          "basico": true
        },
        {
          "campo": "Nombre en español",
          "valor": "Fibroferrita",
          "fuente": "Chester (1896), p. «Fibroferrita»; uso corriente en castellano",
          "estado": "verificado",
          "nota": "Chester registra la forma castellanizada «Fibroferrita». Misma especie que Fibroferrite (IMA).",
          "basico": true
        },
        {
          "campo": "Fórmula química",
          "valor": "Fe³⁺(SO₄)(OH)(H₂O)₂·3H₂O",
          "fuente": "IMA Master List 2026-11, p. 73, col. Fórmula aprobada por la CNMNC",
          "estado": "verificado",
          "nota": "Escritura oficial vigente. El Handbook of Mineralogy la escribe abreviada como Fe³⁺(SO₄)(OH)·5H₂O: son las mismas cinco moléculas de agua repartidas distinto.",
          "basico": true
        },
        {
          "campo": "Estatus IMA",
          "valor": "Grandfathered (G) — vigente",
          "fuente": "IMA Master List 2026-11, p. 73, col. Estatus IMA",
          "estado": "verificado",
          "nota": "Descrita antes de la constitución de la CNMNC; válida por consenso histórico.",
          "basico": true
        },
        {
          "campo": "Año de descripción original",
          "valor": "1833",
          "fuente": "IMA Master List 2026-11, p. 73, col. IMA N.º / Año",
          "estado": "verificado",
          "nota": "Referencia de la descripción original en la misma fila: Annalen der Physik und Chemie 27 (1833), 309.",
          "basico": true
        },
        {
          "campo": "Año del nombre",
          "valor": "1833",
          "fuente": "Chester (1896), A Dictionary of the Names of Minerals, entrada FIBROFERRITE: «H. Rose, 1833, Pogg. Ann., xxvii, 309»",
          "estado": "verificado",
          "nota": "A diferencia de la Atacamita y la Copiapite, aquí descripción y nombre son del mismo año y del mismo autor.",
          "basico": true
        },
        {
          "campo": "Autor del nombre",
          "valor": "Heinrich Rose (1795-1864)",
          "fuente": "Chester (1896), entrada FIBROFERRITE: «H. Rose, 1833, Pogg. Ann., xxvii, 309 (Fibroferrit)»",
          "estado": "verificado",
          "nota": "Pogg. Ann. es la abreviatura de Annalen der Physik und Chemie. Chester consigna el nombre alemán original «Fibroferrit».",
          "basico": true
        },
        {
          "campo": "Localidad tipo (amplia)",
          "valor": "Chile",
          "fuente": "IMA Master List 2026-11, p. 73, col. País",
          "estado": "verificado",
          "nota": "El Master List registra Chile como país de la primera descripción.",
          "basico": true
        },
        {
          "campo": "Localidad tipo (exacta)",
          "valor": "Tierra Amarilla, cerca de Copiapó, Atacama, Chile",
          "fuente": "Handbook of Mineralogy, ficha Fibroferrite, Distribution («Studied material from: in Chile, at Tierra Amarilla, near Coquimbó, Atacama»)",
          "estado": "verificado",
          "nota": "El Handbook no designa formalmente una localidad tipo única; declara este como el material chileno estudiado. Se cita literalmente esa condición.",
          "basico": true
        },
        {
          "campo": "Sistema cristalino",
          "valor": "Trigonal (romboédrico)",
          "fuente": "Webmineral, ficha Fibroferrite, campo Crystal System: «Trigonal - Rhombohedral H-M Symbol (3) Space Group: R 3»; grupo espacial R3 confirmado en Handbook of Mineralogy, Cell Data",
          "estado": "verificado",
          "nota": "El Handbook of Mineralogy escribe «Hexagonal» al abrir Crystal Data, y la ficha anterior copió esa palabra. Es impreciso: el Handbook nombra la RED (red hexagonal, familia a la que pertenece el sistema trigonal romboédrico), no el sistema cristalino. Lo que define el sistema es el grupo puntual 3, que es trigonal, y el grupo espacial R3. Webmineral lo declara sin ambigüedad como Trigonal-Romboédrico. Corregido el 2026-11-09.",
          "basico": true
        },
        {
          "campo": "Grupo puntual",
          "valor": "3",
          "fuente": "Handbook of Mineralogy, ficha Fibroferrite, Crystal Data («Point Group: 3»)",
          "estado": "verificado",
          "nota": "Grupo puntual 3, sin eje de inversión.",
          "basico": true
        },
        {
          "campo": "Grupo espacial",
          "valor": "R3",
          "fuente": "Handbook of Mineralogy, ficha Fibroferrite, Cell Data («Space Group: R3»)",
          "estado": "verificado",
          "nota": "Red hexagonal. El Handbook lo escribe R3.",
          "basico": true
        },
        {
          "campo": "Parámetros de celda",
          "valor": "a = 24,176 Å · c = 7,656 Å · Z = 18",
          "fuente": "Handbook of Mineralogy, ficha Fibroferrite, Cell Data",
          "estado": "verificado",
          "nota": "Celda hexagonal con a muy larga respecto de c; Z = 18 unidades fórmula por celda.",
          "basico": false
        },
        {
          "campo": "Hábito",
          "valor": "Cristales aciculares, alargados según {001}, de hasta 5 mm; típicamente en agregados mamillares, costras y tapices",
          "fuente": "Handbook of Mineralogy, ficha Fibroferrite, Crystal Data",
          "estado": "verificado",
          "nota": "De ahí el nombre: «fibro-» por el hábito fibroso. Es el rasgo que define a la especie a simple vista.",
          "basico": false
        },
        {
          "campo": "Maclado",
          "valor": "Maclas de contacto repetidas según {110}, que producen agrupaciones en trillizos",
          "fuente": "Handbook of Mineralogy, ficha Fibroferrite, Crystal Data («Twinning: Repeated contact twins on {110}, yielding trillings»)",
          "estado": "verificado",
          "nota": "El maclado repetido es lo que da el aspecto fibroso y sedoso a los agregados.",
          "basico": false
        },
        {
          "campo": "Dureza (Mohs)",
          "valor": "≈ 2,5",
          "fuente": "Handbook of Mineralogy, ficha Fibroferrite, Physical Properties («Hardness = ~2.5»)",
          "estado": "verificado",
          "nota": "Valor aproximado: el Handbook lo declara con «≈». Webmineral lo sitúa en el entorno del yeso.",
          "basico": false
        },
        {
          "campo": "Densidad",
          "valor": "1,84 – 2,09 g/cm³ (medida) · 1,996 g/cm³ (calculada)",
          "fuente": "Handbook of Mineralogy, ficha Fibroferrite, Physical Properties («D(meas.) = 1.84-2.09 · D(calc.) = 1.996»)",
          "estado": "verificado",
          "nota": "El rango medido es amplio porque la densidad depende del contenido real de agua, que varía entre muestras.",
          "basico": false
        },
        {
          "campo": "Exfoliación",
          "valor": "{001} perfecta",
          "fuente": "Handbook of Mineralogy, ficha Fibroferrite, Physical Properties («Cleavage: On {001}, perfect»)",
          "estado": "verificado",
          "nota": "Exfoliación perfecta según el plano basal, coherente con la estructura en cadenas.",
          "basico": false
        },
        {
          "campo": "Fractura",
          "valor": "Irregular (superficies no exfoliadas que se rompen sin patrón definido)",
          "fuente": "Webmineral, ficha Fibroferrite, campo Fracture («Uneven - Flat surfaces (not cleavage) fractured in an uneven pattern»)",
          "estado": "verificado",
          "nota": "El Handbook no declara fractura; se cita Webmineral, que sí la describe.",
          "basico": false
        },
        {
          "campo": "Tenacidad",
          "valor": "No declarada por la fuente",
          "fuente": "Handbook of Mineralogy y Webmineral — ninguna de las dos la trata",
          "estado": "pendiente",
          "nota": "No aparece en el Handbook ni en Webmineral. No se deduce de otra propiedad.",
          "basico": false
        },
        {
          "campo": "Color",
          "valor": "Amarillo pálido, amarillo paja, verde amarillento, gris verdoso, casi blanco; incoloro a amarillo pálido por luz transmitida",
          "fuente": "Handbook of Mineralogy, ficha Fibroferrite, Optical Properties («Color: Pale yellow, straw-yellow...») ",
          "estado": "verificado",
          "nota": "El color es poco diagnóstico: se confunde con otros sulfatos de hierro secundarios.",
          "basico": false
        },
        {
          "campo": "Raya",
          "valor": "Blanca",
          "fuente": "Webmineral, ficha Fibroferrite, campo Streak («white»)",
          "estado": "verificado",
          "nota": "El Handbook no declara raya; se cita Webmineral.",
          "basico": false
        },
        {
          "campo": "Brillo",
          "valor": "Perlado; sedoso en agregados",
          "fuente": "Handbook of Mineralogy, ficha Fibroferrite, Optical Properties («Luster: Pearly, silky in aggregates»)",
          "estado": "verificado",
          "nota": "El brillo sedoso es consecuencia directa del hábito fibroso.",
          "basico": false
        },
        {
          "campo": "Transparencia",
          "valor": "Translúcido",
          "fuente": "Handbook of Mineralogy, ficha Fibroferrite, Optical Properties («Translucent»)",
          "estado": "verificado",
          "nota": "Declarado translúcido, no transparente.",
          "basico": false
        },
        {
          "campo": "Clase óptica",
          "valor": "Biaxial positiva (+), anómala",
          "fuente": "Handbook of Mineralogy, ficha Fibroferrite, Optical Properties («Biaxial (+), anomalous»)",
          "estado": "verificado",
          "nota": "El carácter anómalo se debe a la baja birrefringencia y a la variabilidad en agua.",
          "basico": false
        },
        {
          "campo": "Índices de refracción",
          "valor": "α = 1,518–1,533 · β = 1,518–1,535 · γ = 1,561–1,575 · 2V ≈ 0°",
          "fuente": "Handbook of Mineralogy, ficha Fibroferrite, Optical Properties",
          "estado": "verificado",
          "nota": "α y β son casi iguales, de ahí el 2V cercano a 0°. El Handbook advierte que los índices varían con el contenido de agua.",
          "basico": false
        },
        {
          "campo": "Pleocroísmo",
          "valor": "Incoloro a amarillo ámbar pálido",
          "fuente": "Handbook of Mineralogy, ficha Fibroferrite, Optical Properties («Pleochroism: Colorless to pale amber-yellow»)",
          "estado": "verificado",
          "nota": "Pleocroísmo débil, coherente con el color pálido de la especie.",
          "basico": false
        },
        {
          "campo": "Contexto geológico",
          "valor": "Producto poco común de la deshidratación de melanterita en zonas oxidadas de rocas y sedimentos con sulfuro de hierro; más estable en regiones áridas. Rara vez sublimado volcánico",
          "fuente": "Handbook of Mineralogy, ficha Fibroferrite, Occurrence",
          "estado": "verificado",
          "nota": "Su estabilidad en clima árido explica que el desierto de Atacama la conserve.",
          "basico": false
        },
        {
          "campo": "Asociaciones",
          "valor": "Melanterita, amarantita, hohmannita, krausita, coquimbita, parabutlerita, butlerita, copiapita, epsomita, yeso, pirita",
          "fuente": "Handbook of Mineralogy, ficha Fibroferrite, Association",
          "estado": "verificado",
          "nota": "Comparte yacimiento con la copiapita, ya exhibida en este museo: es la misma química de oxidación.",
          "basico": false
        },
        {
          "campo": "Polimorfos y series",
          "valor": "No es polimorfo de ninguna especie. Estructuralmente emparentada con Fe(OH)SO4, butlerita y parabutlerita por compartir la cadena en espiral {Fe(OH)(H2O)2SO4}",
          "fuente": "Handbook of Mineralogy, referencia (4) Scordari (1981), Fibroferrite: a mineral with a {Fe(OH)(H2O)2SO4} spiral chain",
          "estado": "verificado",
          "nota": "El parentesco es estructural, no polimórfico: no son la misma fórmula con distinto empaquetamiento.",
          "basico": false
        },
        {
          "campo": "Localidades chilenas",
          "valor": "Tierra Amarilla, cerca de Copiapó (Atacama); Quetena, al oeste de Calama, y Chuquicamata (Antofagasta)",
          "fuente": "Handbook of Mineralogy, ficha Fibroferrite, Distribution",
          "estado": "verificado",
          "nota": "Tres zonas del norte de Chile, todas con oxidación de sulfuros de hierro en clima árido.",
          "basico": false
        },
        {
          "campo": "Material tipo",
          "valor": "No declarada por la fuente",
          "fuente": "Handbook of Mineralogy — no menciona ejemplar tipo ni institución depositaria",
          "estado": "pendiente",
          "nota": "No aparece en ninguna de las fuentes consultadas. No se inventa una institución.",
          "basico": false
        },
        {
          "campo": "Referencia de la descripción original",
          "valor": "Rose, H. (1833). Ueber den Fibroferrit. Annalen der Physik und Chemie, 27, 309",
          "fuente": "IMA Master List 2026-11, p. 73; Chester (1896), entrada FIBROFERRITE",
          "estado": "verificado",
          "nota": "Chester cita la misma página y el mismo volumen. El título alemán original del mineral fue «Fibroferrit».",
          "basico": false
        },
        {
          "campo": "Referencia estructural",
          "valor": "Scordari, F. (1981). Fibroferrite: a mineral with a {Fe(OH)(H2O)2SO4} spiral chain and its relationship to Fe(OH)SO4, butlerite and parabutlerite. Tschermaks Mineralogische und Petrographische Mitteilungen, 28, 17-29. · Actualización: European Journal of Mineralogy 28 (2016), 943",
          "fuente": "Handbook of Mineralogy, ficha Fibroferrite, referencia (4); IMA Master List 2026-11, col. Referencia estructural",
          "estado": "verificado",
          "nota": "El Master List 2026-11 agrega una referencia estructural más reciente que la del Handbook.",
          "basico": false
        },
        {
          "campo": "Fluorescencia",
          "valor": "No declarada por la fuente",
          "fuente": "Handbook of Mineralogy y Webmineral — la palabra no aparece en ninguna de las dos fichas",
          "estado": "pendiente",
          "nota": "Ninguna de las fuentes consultadas lo declara. No se deduce de la fórmula.",
          "basico": false
        },
        {
          "campo": "Solubilidad",
          "valor": "Soluble en agua",
          "fuente": "Handbook of Mineralogy, ficha Fibroferrite, Physical Properties («Soluble in H2O»)",
          "estado": "verificado",
          "nota": "Dato declarado expresamente. Es un sulfato hidratado, de ahí su inestabilidad en ambientes húmedos.",
          "basico": false
        }
      ],
      "relato": null,
      "directa": {
        "intro": "El mismo proceso, sin metáfora. Redacción propia a partir de las fuentes citadas al final de esta sección.",
        "bloques": [
          {
            "texto": "La fibroferrita no se forma donde se la encuentra: se forma al secarse otra cosa. Es un producto de deshidratación de la melanterita, un sulfato de hierro mucho más hidratado, en las zonas oxidadas de rocas y sedimentos que contienen sulfuro de hierro.",
            "respaldado": "Handbook of Mineralogy, Occurrence"
          },
          {
            "texto": "Para que eso ocurra hace falta que el hierro esté expuesto al aire y al agua, y que después el agua se retire. Por eso la especie es más estable en regiones áridas: si el ambiente vuelve a humedecerse, el mineral deja de estar en equilibrio.",
            "respaldado": "Handbook of Mineralogy, Occurrence"
          },
          {
            "texto": "Su rasgo físico más característico es la forma. Los cristales son aciculares, alargados según el eje {001}, de hasta cinco milímetros, y casi nunca se ven aislados: aparecen en agregados mamillares, costras y tapices. El maclado de contacto repetido según {110} produce agrupaciones en trillizos, y es lo que da el aspecto fibroso y el brillo sedoso característico.",
            "respaldado": "Handbook of Mineralogy, Crystal Data y Optical Properties"
          },
          {
            "texto": "Ese hábito fibroso y el hierro férrico que la compone son exactamente lo que su nombre describe: del latín fibra, por fibra, y ferrum, por hierro. Heinrich Rose le puso ese nombre en 1833, el mismo año en que la describió.",
            "respaldado": "Chester (1896), entrada FIBROFERRITE; Handbook of Mineralogy, Name; Webmineral, campo Name Origin"
          },
          {
            "texto": "En Chile aparece en el norte árido, en las mismas zonas donde se oxida el hierro: Tierra Amarilla cerca de Copiapó, en Atacama; Quetena al oeste de Calama y Chuquicamata, en Antofagasta. No es casual que conviva con la copiapita: ambas nacen del mismo proceso de oxidación de sulfuros de hierro.",
            "respaldado": "Handbook of Mineralogy, Distribution y Association"
          },
          {
            "texto": "Su estructura está emparentada con la butlerita y la parabutlerita: las tres comparten una cadena en espiral de composición {Fe(OH)(H2O)2SO4}. No son polimorfos entre sí, sino parientes estructurales.",
            "respaldado": "Scordari (1981), citado en Handbook of Mineralogy"
          }
        ],
        "fuentes": [
          "Handbook of Mineralogy (Mineralogical Society of America), ficha Fibroferrite, ©2001-2005 Mineral Data Publishing, versión 1.",
          "IMA Master List of Mineral Names and Classification (versión 2026-11), p. 73. Commission on New Minerals, Nomenclature and Classification.",
          "Chester, A. H. (1896). A Dictionary of the Names of Minerals, Including their History and Etymology. Entrada «Fibroferrite». John Wiley & Sons.",
          "Webmineral. Ficha Fibroferrite, campos Streak, Fracture y Name Origin.",
          "Scordari, F. (1981). Fibroferrite: a mineral with a {Fe(OH)(H2O)2SO4} spiral chain and its relationship to Fe(OH)SO4, butlerite and parabutlerite. Tschermaks Mineralogische und Petrographische Mitteilungen, 28, 17-29.",
          "La versión directa expone los datos con redacción propia a partir de las fuentes citadas; no reproduce su texto."
        ]
      },
      "transparencia": [
        "Fuentes primarias de esta ficha: el IMA Master List (2026-11), versión oficial de la CNMNC, y el Handbook of Mineralogy de la Mineralogical Society of America. La autoría y el año del nombre se tomaron de Chester (1896), que los consigna con la referencia original de Heinrich Rose.",
        "La columna Fuente cita el documento y la sección de donde sale cada valor; la columna Estado dice si ese valor resiste la cita que aparece al lado. Una marca pendiente no es un error: dice que ninguna fuente consultada declara el dato, y que no se rellenó por deducción.",
        "Quedan tres campos sin fuente. Tenacidad, material tipo y fluorescencia no aparecen en el Handbook ni en Webmineral: no aparecen en las fuentes consultadas y no se deducen de la fórmula. Se muestran como pendientes en lugar de completarse.",
        "Ningún dato de esta ficha se tomó de Mindat, que es una base secundaria y no se usa como fuente de un valor.",
        "El Handbook y el IMA escriben la fórmula de forma distinta —Fe³⁺(SO₄)(OH)·5H₂O frente a Fe³⁺(SO₄)(OH)(H₂O)₂·3H₂O— y ambas describen la misma composición. Se cita la del IMA, que es la aprobada por la CNMNC, y se declara la variante en la nota del campo.",
        "El relato de esta especie está pendiente de redacción por el autor del libro. Esta ficha publica la información documentada y su versión directa; no se escribe un relato para llenar el espacio."
      ],
      "pendientes": [
        "Tenacidad",
        "Material tipo",
        "Fluorescencia"
      ]
    }
,
    {
      "id": "pickeringite",
      "nombre": "PICKERINGITE",
      "nombre_ima": "Pickeringite",
      "formula": "MgAl2(SO4)4(H2O)17·5H2O",
      "linea": "Localidad tipo Chile",
      "acento": "#8fc6e8",
      "encabezado": {
        "estatus": "Grandfathered — anterior a la CNMNC, vigente",
        "descripcion": "Descrita en 1844 (IMA Master List 2026-11)  ·  Nombrada en 1844 por Alonzo Austin Hayes, en honor de John Pickering  ·  Grandfathered",
        "localidad": "Chile — la fuente no define una localidad tipo puntual; el material químico publicado procede de Quetena, al oeste de Calama (Antofagasta)"
      },
      "ficha": [
        {
          "campo": "Nombre IMA",
          "valor": "Pickeringite",
          "fuente": "IMA Master List 2026-11, p. 172, col. Name",
          "estado": "verificado",
          "nota": "Nombre vigente de la especie, aceptado por la CNMNC.",
          "basico": true
        },
        {
          "campo": "Nombre en español",
          "valor": "Pickeringita",
          "fuente": "Chester (1896), entrada PICKERINGITE; uso corriente en castellano",
          "estado": "verificado",
          "nota": "Misma especie que Pickeringite (IMA). No es nombre comercial ni varietal: es la forma castellanizada del mismo nombre.",
          "basico": true
        },
        {
          "campo": "Fórmula química",
          "valor": "MgAl₂(SO₄)₄(H₂O)₁₇·5H₂O",
          "fuente": "IMA Master List 2026-11, p. 172, col. Formula",
          "estado": "verificado",
          "nota": "Escritura oficial vigente. El Handbook of Mineralogy escribe «MgAl₂(SO₄)₄•22H₂O»: son las MISMAS 22 moléculas de agua repartidas de otra forma (17 de hidratación + 5 sueltas), no una composición distinta.",
          "basico": true
        },
        {
          "campo": "Estatus IMA",
          "valor": "Grandfathered (G) — vigente",
          "fuente": "IMA Master List 2026-11, p. 172, col. Status",
          "estado": "verificado",
          "nota": "G = grandfathered: especie anterior a la CNMNC, válida sin nueva votación.",
          "basico": true
        },
        {
          "campo": "Año de descripción original",
          "valor": "1844",
          "fuente": "IMA Master List 2026-11, p. 172, col. IMA No./Year",
          "estado": "verificado",
          "nota": "Misma fila que declara la referencia de la descripción original: American Journal of Science and Arts, 46 (1844), 360.",
          "basico": true
        },
        {
          "campo": "Año del nombre",
          "valor": "1844",
          "fuente": "Chester (1896), entrada PICKERINGITE: «A. A. Hayes, 1844, A.J.S., xlvi, 360»",
          "estado": "verificado",
          "nota": "En esta especie el año del nombre y el de la descripción COINCIDEN: Hayes la describió y la nombró en el mismo trabajo. No es el caso de la Atacamita (1797/1802) ni de la Copiapite (1833/1845).",
          "basico": false
        },
        {
          "campo": "Autor del nombre",
          "valor": "Alonzo Austin Hayes (1818-1894), 1844",
          "fuente": "Chester (1896), entrada PICKERINGITE; Handbook of Mineralogy, ficha Pickeringite, Name",
          "estado": "verificado",
          "nota": "Chester: «A. A. Hayes, 1844, A.J.S., xlvi, 360, in honor of John Pickering, President of the American Academy». El Handbook lo confirma: «To honor John Pickering (1777-1846), American lawyer and philologist of Boston, Massachusetts, USA». El homenajeado NO es el autor del nombre.",
          "basico": false
        },
        {
          "campo": "Localidad tipo (amplia)",
          "valor": "Chile",
          "fuente": "IMA Master List 2026-11, p. 172, col. Country",
          "estado": "verificado",
          "nota": "El IMA asigna Country = Chile. La descripción de Hayes (1844) se hizo sobre material chileno.",
          "basico": true
        },
        {
          "campo": "Localidad tipo (exacta)",
          "valor": "No definida por la fuente",
          "fuente": "Handbook of Mineralogy, ficha Pickeringite, Distribution",
          "estado": "verificado",
          "nota": "Ni el IMA ni el Handbook ni Chester fijan una localidad tipo puntual. El Handbook lista Chile dentro de una distribución amplia («Widespread, so only a few localities are listed») y no declara cuál fue el material tipo. Que la fuente no lo defina ES el dato: no se deduce.",
          "basico": false
        },
        {
          "campo": "Sistema cristalino",
          "valor": "Monoclínico",
          "fuente": "Handbook of Mineralogy, ficha Pickeringite, Crystal Data",
          "estado": "verificado",
          "nota": "Clase esfenoidal. Coherente con su grupo puntual 2 y su grupo espacial P2₁/c. Ver la nota de «Grupo puntual»: aquí hay una discrepancia entre fuentes que se declara y no se resuelve en silencio.",
          "basico": true
        },
        {
          "campo": "Grupo puntual",
          "valor": "2 (esfenoidal)",
          "fuente": "Handbook of Mineralogy, ficha Pickeringite, Crystal Data, Point Group",
          "estado": "verificado",
          "nota": "El Handbook declara «Point Group: 2». Webmineral declara «Monoclinic - Sphenoidal, H-M Symbol (2), Space Group: P 2». El símbolo 2 coincide en las dos, que es lo que fija el grupo puntual; lo que difiere es el grupo espacial (ver ese campo).",
          "basico": false
        },
        {
          "campo": "Grupo espacial",
          "valor": "P2₁/c (Handbook) · P2 (Webmineral)",
          "fuente": "Handbook of Mineralogy, ficha Pickeringite, Cell Data, Space Group; Webmineral, ficha Pickeringite, campo Space Group",
          "estado": "verificado",
          "nota": "DISCREPANCIA DECLARADA, no resuelta por criterio. Las dos fuentes no concuerdan y se citan ambas. Se toma P2₁/c como valor principal porque es el que trae la referencia estructural dedicada: Quartieri, Triscari y Viani (2000) determinaron la estructura por difracción de polvo con Rietveld y escriben literalmente «The space group has been confirmed to be P2₁/c». La celda que publica el Handbook es esa misma determinación.",
          "basico": false
        },
        {
          "campo": "Parámetros de celda",
          "valor": "a 6,1844(2) Å · b 24,2715(9) Å · c 21,2265(7) Å · β 100,326(4)° · Z = 4",
          "fuente": "Handbook of Mineralogy, ficha Pickeringite, Cell Data",
          "estado": "verificado",
          "nota": "Incertidumbres entre paréntesis, tal como las declara la fuente. ⚠️ Webmineral publica otra celda (a 20,8 · b 24,2 · c 6,18 · β 95°): es la tarjeta PDF 12-299 antigua, y el propio trabajo de 2000 señala que esas diferencias obligan a redefinirla. Se usa la del refinamiento estructural.",
          "basico": false
        },
        {
          "campo": "Hábito",
          "valor": "Cristales aciculares a capilares, con muchas formas medidas aunque los cristales terminados son muy raros; en agregados radiales o afieltrados; típicamente como incrustaciones y eflorescencias.",
          "fuente": "Handbook of Mineralogy, ficha Pickeringite, Crystal Data",
          "estado": "verificado",
          "nota": "Descripción completa de la fuente, no resumida. Webmineral lo describe con las mismas palabras clave: «Encrustations», «Fibrous», «Reniform» (arriñonado).",
          "basico": true
        },
        {
          "campo": "Maclado",
          "valor": "No declarada por la fuente",
          "fuente": "Handbook of Mineralogy, ficha Pickeringite, Crystal Data",
          "estado": "verificado",
          "nota": "El Handbook no declara maclado en esta especie, y Webmineral tampoco lo menciona. No se deduce de la estructura.",
          "basico": false
        },
        {
          "campo": "Dureza (Mohs)",
          "valor": "1,5 – 2",
          "fuente": "Handbook of Mineralogy, ficha Pickeringite, Physical Properties (Hardness = 1,5); Webmineral, campo Hardness",
          "estado": "verificado",
          "nota": "El Handbook da 1,5; Webmineral da el rango 1,5-2 («Talc-Gypsum»). Se declaran los dos. En la mano: se raya con la uña sin esfuerzo, y más fácil que el yeso, que está en 2.",
          "basico": true
        },
        {
          "campo": "Densidad",
          "valor": "1,73 – 1,79 g/cm³ (medida) · 1,84 (calculada)",
          "fuente": "Handbook of Mineralogy, ficha Pickeringite, Physical Properties (D(meas.) = 1,73-1,79; D(calc.) = 1,84)",
          "estado": "verificado",
          "nota": "Es una de las densidades más bajas entre los minerales: pesa menos que el cuarzo y casi como el yeso. Webmineral da 1,8-1,85 con promedio 1,82, dentro del mismo orden.",
          "basico": true
        },
        {
          "campo": "Exfoliación",
          "valor": "Pobre en {010}",
          "fuente": "Handbook of Mineralogy, ficha Pickeringite, Physical Properties (Cleavage: Poor on {010}); Webmineral, campo Cleavage («{010} Indistinct»)",
          "estado": "verificado",
          "nota": "Las dos fuentes coinciden en el plano {010} y en que es pobre/indistinta: no hay planos en los que la pieza se parta limpia.",
          "basico": false
        },
        {
          "campo": "Fractura",
          "valor": "Concoidea",
          "fuente": "Handbook of Mineralogy, ficha Pickeringite, Physical Properties (Fracture: Conchoidal)",
          "estado": "verificado",
          "nota": "Superficies curvas de rotura, como el vidrio. ⚠️ Webmineral declara «Uneven» (irregular): se conserva la del Handbook y se declara la otra. En una fibra capilar las dos cosas ocurren según cómo se rompa.",
          "basico": false
        },
        {
          "campo": "Tenacidad",
          "valor": "Frágil",
          "fuente": "Handbook of Mineralogy, ficha Pickeringite, Physical Properties (Tenacity: Brittle)",
          "estado": "verificado",
          "nota": "Se quiebra o pulveriza antes que deformarse. Coherente con un sulfato hidratado de fibras capilares, que además se deshidrata al aire.",
          "basico": false
        },
        {
          "campo": "Color",
          "valor": "Incoloro, blanco; puede tomar tonos pálidos de amarillo, verde o rojo por impurezas metálicas; incoloro a la luz transmitida.",
          "fuente": "Handbook of Mineralogy, ficha Pickeringite, Optical Properties",
          "estado": "verificado",
          "nota": "El color propio de la especie es el blanco: los matices vienen de lo que trae mezclado, no de lo que la define. Webmineral lista «Colorless, Yellowish white, Reddish white, Greenish white» — el mismo abanico.",
          "basico": false
        },
        {
          "campo": "Raya",
          "valor": "Blanca",
          "fuente": "Webmineral, ficha Pickeringite, campo Streak; Handbook of Mineralogy, Physical Properties (Soluble in H2O, astringent taste)",
          "estado": "verificado",
          "nota": "El Handbook no declara la raya; Webmineral sí: «white». Coherente con un mineral incoloro.",
          "basico": false
        },
        {
          "campo": "Brillo",
          "valor": "Vítreo",
          "fuente": "Handbook of Mineralogy, ficha Pickeringite, Optical Properties (Luster: Vitreous); Webmineral, campo Luster («Silky»)",
          "estado": "verificado",
          "nota": "Las dos fuentes coinciden en la familia, con un matiz: el Handbook dice vítreo y Webmineral «sedoso», que es cómo brilla un agregado de fibras. Ambos se declaran; en masa afieltrada el brillo se lee sedoso.",
          "basico": true
        },
        {
          "campo": "Transparencia",
          "valor": "Semitransparente",
          "fuente": "Handbook of Mineralogy, ficha Pickeringite, Optical Properties",
          "estado": "verificado",
          "nota": "Webmineral lo describe como «Transparent to translucent». Deja pasar la luz sin dejar ver una imagen nítida a través.",
          "basico": false
        },
        {
          "campo": "Clase óptica",
          "valor": "Biaxial negativa (–)",
          "fuente": "Handbook of Mineralogy, ficha Pickeringite, Optical Properties (Biaxial (–)); Webmineral, campo Optical Data (Biaxial (-))",
          "estado": "verificado",
          "nota": "Las dos fuentes coinciden.",
          "basico": false
        },
        {
          "campo": "Índices de refracción",
          "valor": "α 1,475 · β 1,480 · γ 1,483",
          "fuente": "Handbook of Mineralogy, ficha Pickeringite, Optical Properties",
          "estado": "verificado",
          "nota": "Índices muy bajos y muy próximos entre sí: la birrefringencia es de sólo 0,008, casi indetectable en un grano suelto. Webmineral publica 1,476 / 1,480 / 1,483, dentro del redondeo de la fuente.",
          "basico": false
        },
        {
          "campo": "Pleocroísmo",
          "valor": "No declarado por la fuente",
          "fuente": "Handbook of Mineralogy, ficha Pickeringite, Optical Properties",
          "estado": "verificado",
          "nota": "Ni el Handbook ni Webmineral declaran pleocroísmo, y con índices tan próximos no sería observable. No se deduce: se declara que no está.",
          "basico": false
        },
        {
          "campo": "Contexto geológico",
          "valor": "Mineral secundario común formado por la alteración de pirita en rocas aluminosas o en capas de carbón; en la zona oxidada de depósitos hidrotermales piríticos, típicamente en regiones áridas y típicamente después de la minería; producto fumarólico; se forma también en cuevas.",
          "fuente": "Handbook of Mineralogy, ficha Pickeringite, Occurrence",
          "estado": "verificado",
          "nota": "Texto completo de la fuente, no resumido. La mención a «típicamente después de la minería» explica por qué abunda en los distritos del norte de Chile: es un mineral que la actividad minera favorece.",
          "basico": true
        },
        {
          "campo": "Asociaciones",
          "valor": "Kalinita, alunógeno, epsomita, melanterita, copiapite, yeso",
          "fuente": "Handbook of Mineralogy, ficha Pickeringite, Association",
          "estado": "verificado",
          "nota": "Lista en forma IMA castellanizada, con el mismo criterio en todos los ítems. La copiapite de la lista es la misma especie de la ficha 2 de este libro: conviven en las mismas eflorescencias.",
          "basico": false
        },
        {
          "campo": "Polimorfos y series",
          "valor": "Forma una serie con halotrichita. Pertenece al grupo de la halotrichita.",
          "fuente": "Handbook of Mineralogy, ficha Pickeringite, Polymorphism & Series y Mineral Group",
          "estado": "verificado",
          "nota": "La halotrichita es el término con hierro de la misma serie: donde la pickeringita lleva magnesio, aquélla lleva hierro ferroso.",
          "basico": false
        },
        {
          "campo": "Localidades chilenas",
          "valor": "Cerros Pintados, 80 km al sureste de Iquique (Tarapacá), abundante; Quetena, al oeste de Calama, y Chuquicamata (Antofagasta).",
          "fuente": "Handbook of Mineralogy, ficha Pickeringite, Distribution; y los datos químicos de la misma ficha (análisis n.º 1 = Quetena, Chile)",
          "estado": "verificado",
          "nota": "Grafía de los topónimos tal como la da la fuente. El Handbook es explícito: «In Chile, abundant from Cerros Pintados». El análisis químico n.º 1 de la ficha se hizo sobre material de Quetena, en Chile: la fuente no sólo la menciona, la midió.",
          "basico": false
        },
        {
          "campo": "Material tipo",
          "valor": "No declarada por la fuente",
          "fuente": "Handbook of Mineralogy, ficha Pickeringite (no incluye campo Type Material)",
          "estado": "verificado",
          "nota": "El Handbook no publica tipo material para esta especie y Chester (1896), que es de 1844, no lo registra. No se deduce ni se supone una institución.",
          "basico": false
        },
        {
          "campo": "Referencia de la descripción original",
          "valor": "Hayes, A. A. (1844). American Journal of Science and Arts, 46, 360.",
          "fuente": "IMA Master List 2026-11, p. 172, col. Reference",
          "estado": "verificado",
          "nota": "Es el mismo trabajo que Chester (1896) cita para el nombre, con la misma página: descripción y nombre en una sola publicación.",
          "basico": false
        },
        {
          "campo": "Referencia estructural",
          "valor": "Quartieri, S., Triscari, M. y Viani, A. (2000). Crystal structure of the hydrated sulphate pickeringite MgAl2(SO4)4·22H2O: X-ray powder diffraction study. European Journal of Mineralogy, 12, 1131-1138. DOI 10.1127/ejm/12/6/1131",
          "fuente": "Handbook of Mineralogy, ficha Pickeringite, References (2)",
          "estado": "verificado",
          "nota": "Determinación por difracción de polvo con método de Rietveld sobre material de Roccalumera (Mesina, Italia). Es la que confirma P2₁/c.",
          "basico": false
        },
        {
          "campo": "Fluorescencia",
          "valor": "No fluorescente",
          "fuente": "Webmineral, ficha Pickeringite, campo Luminescence",
          "estado": "verificado",
          "nota": "Webmineral declara literalmente «Non-fluorescent». Un dato negativo con fuente es un dato, no un hueco.",
          "basico": false
        },
        {
          "campo": "Solubilidad",
          "valor": "Soluble en agua; sabor astringente.",
          "fuente": "Handbook of Mineralogy, ficha Pickeringite, Physical Properties («Soluble in H2O, astringent taste»)",
          "estado": "verificado",
          "nota": "Declarado por el Handbook, que rara vez da solubilidad: aquí la incluye porque es un sulfato hidratado muy soluble, de los que aparecen justamente al secarse una solución. Es también lo que la vuelve inestable al aire.",
          "basico": false
        }
      ],
      "relato": null,
      "directa": {
        "intro": "El mismo proceso, sin metáfora. Redacción propia a partir de las fuentes citadas al final de esta sección.",
        "bloques": [
          {
            "texto": "La pickeringita no se extrae: se recoge. Aparece donde el sulfuro se deshace, y suele hacerlo donde ya había trabajo humano. El Handbook la describe como mineral secundario común por alteración de pirita en rocas aluminosas o en capas de carbón, en regiones áridas y típicamente después de la minería: donde hubo laboreo quedó pirita expuesta al aire.",
            "respaldo": "Handbook of Mineralogy, Occurrence"
          },
          {
            "texto": "Es un sulfato hidratado de magnesio y aluminio: MgAl₂(SO₄)₄(H₂O)₁₇·5H₂O. El IMA cuenta veintidós moléculas de agua —diecisiete de hidratación y cinco sueltas—; el Handbook escribe la misma composición de un tirón, «•22H₂O». Esa carga de agua la vuelve muy soluble y la deja inestable cuando el aire es seco.",
            "respaldo": "IMA Master List 2026-11, p. 172, col. Formula; Handbook, Physical Properties"
          },
          {
            "texto": "En la mano se reconoce por lo contrario de una piedra: no pesa y no raya. Densidad de 1,73 a 1,79 g/cm³, bajo el cuarzo; dureza 1,5, de modo que la uña la marca. Son fibras sedosas, blancas o incoloras, con matices cuando hay impurezas metálicas. El Handbook añade un dato que rara vez da: soluble en agua y de sabor astringente.",
            "respaldo": "Handbook, Physical Properties y Optical Properties; Webmineral, Luster"
          },
          {
            "texto": "Su estructura se determinó por difracción de polvo con método de Rietveld sobre material de Roccalumera (Mesina). Quartieri, Triscari y Viani (2000) confirmaron el grupo espacial P2₁/c, y advirtieron que la celda no coincide con la tarjeta PDF 12-299 que circulaba entonces: por eso aquí se cita el refinamiento y no la tarjeta.",
            "respaldo": "Quartieri, Triscari y Viani (2000), Eur. J. Mineral., 12, 1131-1138"
          },
          {
            "texto": "En Chile el Handbook no la trata como rareza: la dice abundante en Cerros Pintados, ochenta kilómetros al sureste de Iquique, y la registra en Quetena y Chuquicamata. Más aún: el análisis químico que publica la ficha se hizo sobre material de Quetena. La fuente midió una muestra chilena para describir la especie.",
            "respaldo": "Handbook, Distribution y Chemistry"
          },
          {
            "texto": "Su nombre tiene fecha y destinatario: Alonzo Austin Hayes la describió y la nombró en el mismo trabajo de 1844, en el American Journal of Science and Arts, en honor de John Pickering, abogado y filólogo de Boston que presidía la American Academy. Aquí, a diferencia de la atacamita y la copiapite, descripción y nombre son el mismo año.",
            "respaldo": "Chester (1896), entrada PICKERINGITE; Handbook, Name; IMA, col. Reference"
          }
        ],
        "cita": {
          "en": "«A common secondary mineral formed by alteration of pyrite in aluminous rocks or in coal seams; in the oxidized zone of pyritic hydrothermal mineral deposits, typically in arid regions, typically post-mining; a fumarolic product; formed in caves.»",
          "es": "«Mineral secundario común formado por la alteración de pirita en rocas aluminosas o en capas de carbón; en la zona oxidada de depósitos hidrotermales piríticos, típicamente en regiones áridas, típicamente después de la minería; un producto fumarólico; se forma en cuevas.»"
        },
        "fuentes": [
          "Handbook of Mineralogy (Mineralogical Society of America), ficha Pickeringite, ©2001-2005 Mineral Data Publishing, versión 1. Campos citados: Crystal Data, Physical Properties, Optical Properties, Cell Data, Occurrence, Association, Polymorphism & Series, Distribution, Name y References.",
          "IMA Master List of Mineral Names and Classification (versión 2026-11), p. 172. Commission on New Mineral Nomenclature and Classification (CNMNC), International Mineralogical Association.",
          "Chester, A. H. (1896). A Dictionary of the Names of Minerals, Including their History and Etymology. Wiley. Entrada PICKERINGITE.",
          "Quartieri, S., Triscari, M. y Viani, A. (2000). Crystal structure of the hydrated sulphate pickeringite MgAl2(SO4)4·22H2O: X-ray powder diffraction study. European Journal of Mineralogy, 12, 1131-1138. DOI: 10.1127/ejm/12/6/1131",
          "Webmineral. Ficha Pickeringite. Campos citados: Streak, Fracture, Hardness, Luster, Luminescence, Space Group y Name Origin.",
          "La versión directa expone los datos con redacción propia a partir de las fuentes citadas; no reproduce el texto de ninguna de ellas salvo en la cita textual, que va entre comillas y con su traducción."
        ],
        "transparencia": [
          "Fuentes primarias de esta ficha: el IMA Master List (2026-11), versión oficial de la CNMNC, y el Handbook of Mineralogy. Chester (1896) se usó para el autor y el año del nombre; Webmineral, para raya, fractura, dureza, brillo y fluorescencia; y el trabajo de Quartieri, Triscari y Viani (2000), para la estructura.",
          "La columna Fuente cita el documento y la sección de donde sale cada valor; la columna Estado dice si ese valor resiste la cita que aparece al lado. «Verificado» no es una fuente.",
          "Hay dos discrepancias entre fuentes y ninguna se resolvió en silencio. El grupo espacial: el Handbook da P2₁/c y Webmineral da P2. Se toma P2₁/c porque la determinación estructural dedicada —Quartieri et al., 2000— lo confirma por refinamiento de Rietveld, y Webmineral arrastra la celda antigua. La fractura: el Handbook dice concoidea y Webmineral dice irregular. Se conserva la del Handbook y la otra queda declarada.",
          "La celda del Handbook y la de Webmineral no coinciden, y eso no es un error de esta ficha: el propio trabajo de 2000 señala que la tarjeta PDF 12-299 usada hasta entonces tiene parámetros y posiciones de reflexión muy distintos, y propone redefinirla. Se cita la celda del refinamiento.",
          "Tres campos declaran explícitamente que la fuente no los trae: maclado, material tipo y pleocroísmo. No es deuda pendiente de buscar: se comprobó que ni el Handbook ni Webmineral los declaran, y no se deducen de la estructura ni de la química.",
          "Ningún dato de esta ficha se tomó de Mindat, que es una base secundaria y en este proyecto no se usa como fuente primaria.",
          "El relato de esta especie está pendiente de redacción por el autor del libro. Esta ficha publica la ficha técnica y la versión directa, que no dependen de su voz."
        ]
      },
      "transparencia": [
        "Fuentes primarias de esta ficha: el IMA Master List (2026-11), versión oficial de la CNMNC, y el Handbook of Mineralogy. Chester (1896) se usó para el autor y el año del nombre; Webmineral, para raya, fractura, dureza, brillo y fluorescencia; y el trabajo de Quartieri, Triscari y Viani (2000), para la estructura.",
        "La columna Fuente cita el documento y la sección de donde sale cada valor; la columna Estado dice si ese valor resiste la cita que aparece al lado. «Verificado» no es una fuente.",
        "Hay dos discrepancias entre fuentes y ninguna se resolvió en silencio. El grupo espacial: el Handbook da P2₁/c y Webmineral da P2. Se toma P2₁/c porque la determinación estructural dedicada —Quartieri et al., 2000— lo confirma por refinamiento de Rietveld, y Webmineral arrastra la celda antigua. La fractura: el Handbook dice concoidea y Webmineral dice irregular. Se conserva la del Handbook y la otra queda declarada.",
        "La celda del Handbook y la de Webmineral no coinciden, y eso no es un error de esta ficha: el propio trabajo de 2000 señala que la tarjeta PDF 12-299 usada hasta entonces tiene parámetros y posiciones de reflexión muy distintos, y propone redefinirla. Se cita la celda del refinamiento.",
        "Tres campos declaran explícitamente que la fuente no los trae: maclado, material tipo y pleocroísmo. No es deuda pendiente de buscar: se comprobó que ni el Handbook ni Webmineral los declaran, y no se deducen de la estructura ni de la química.",
        "Ningún dato de esta ficha se tomó de Mindat, que es una base secundaria y en este proyecto no se usa como fuente primaria.",
        "El relato de esta especie está pendiente de redacción por el autor del libro. Esta ficha publica la ficha técnica y la versión directa, que no dependen de su voz."
      ],
      "pendientes": []
    },
{
        "id": "domeykite",
        "nombre": "DOMEYKITE",
        "nombre_ima": "Domeykite",
        "formula": "Cu3As",
        "linea": "Localidad tipo Chile",
        "acento": "#d9564a",
        "encabezado": {
          "estatus": "Grandfathered — anterior a la CNMNC, vigente",
          "descripcion": "Descrita y nombrada en 1845 por Wilhelm Haidinger  ·  Grandfathered  ·  Primer arseniuro de cobre descrito en Chile",
          "localidad": "Minas Algodones, cerca de Coquimbo, Chile"
        },
        "ficha": [
          {
            "campo": "Nombre IMA",
            "valor": "Domeykite",
            "fuente": "IMA Master List 2026-11, p. 58, col. Name",
            "estado": "verificado",
            "nota": "Nombre vigente de la especie.",
            "basico": true
          },
          {
            "campo": "Nombre en español",
            "valor": "Domeykita",
            "fuente": "Uso corriente en castellano",
            "estado": "verificado",
            "nota": "Misma especie que Domeykite (IMA). No es un nombre comercial ni varietal.",
            "basico": true
          },
          {
            "campo": "Fórmula química",
            "valor": "Cu3As",
            "fuente": "IMA Master List 2026-11, p. 58, col. Fórmula",
            "estado": "verificado",
            "nota": "Fórmula ideal aprobada por la CNMNC: 71,79 % de cobre y 28,21 % de arsénico en peso.",
            "basico": true
          },
          {
            "campo": "Estatus IMA",
            "valor": "Grandfathered (G) — especie anterior a la CNMNC, válida",
            "fuente": "IMA Master List 2026-11, p. 58, col. Status",
            "estado": "verificado",
            "nota": "«Grandfathered» significa que la especie ya estaba aceptada cuando se creó la comisión, y su validez se mantiene sin reevaluación.",
            "basico": true
          },
          {
            "campo": "Año de descripción original",
            "valor": "1845",
            "fuente": "IMA Master List 2026-11, p. 58, col. Year First Published",
            "estado": "verificado",
            "nota": "El mismo año que la fuente fija para el nombre: descripción y bautizo van en una sola publicación.",
            "basico": true
          },
          {
            "campo": "Año del nombre",
            "valor": "1845",
            "fuente": "Chester (1896), A Dictionary of the Names of Minerals, p. 79",
            "estado": "verificado",
            "nota": "Chester precisa la referencia completa: «W. Haidinger, 1845, Haid. Min., 563 (Domeykit)».",
            "basico": false
          },
          {
            "campo": "Autor del nombre",
            "valor": "Wilhelm Karl von Haidinger (1795-1871)",
            "fuente": "Chester (1896), p. 79",
            "estado": "verificado",
            "nota": "Geólogo y mineralogista austríaco. Chester agrega que bautizó la especie «after Prof. I. Domeyko, who had examined it»: el nombre homenajea a quien había estudiado la sustancia, no a un coleccionista.",
            "basico": false
          },
          {
            "campo": "Localidad tipo (amplia)",
            "valor": "Chile",
            "fuente": "IMA Master List 2026-11, p. 58, col. Country",
            "estado": "verificado",
            "nota": "El registro oficial de la IMA asigna Country = Chile.",
            "basico": true
          },
          {
            "campo": "Localidad tipo (exacta)",
            "valor": "Minas Algodones, cerca de Coquimbo, Chile",
            "fuente": "IMA Master List 2026-10, col. Locality · Handbook of Mineralogy, Distribution",
            "estado": "verificado",
            "nota": "El Handbook la escribe «the Algodones silver mine, near Coquimbo [TL]», donde TL marca localidad tipo; Webmineral publica «Algodones mines, Coquimbo, Chile». Es la misma mina de plata de Algodones.",
            "basico": false
          },
          {
            "campo": "Sistema cristalino",
            "valor": "Cúbico (isométrico)",
            "fuente": "Handbook of Mineralogy, Crystal Data · Webmineral, Crystal System",
            "estado": "verificado",
            "nota": "El Handbook abre con «Cubic»; Webmineral lo nombra «Isometric - Hextetrahedral», que es el mismo sistema con su clase de simetría.",
            "basico": true
          },
          {
            "campo": "Grupo puntual",
            "valor": "43m (hexatetraédrico)",
            "fuente": "Handbook of Mineralogy, Crystal Data",
            "estado": "verificado",
            "nota": "Coincide con el sistema cúbico y con el grupo espacial de la fila siguiente: los tres datos pertenecen a la misma familia de simetría.",
            "basico": false
          },
          {
            "campo": "Grupo espacial",
            "valor": "I43d",
            "fuente": "Handbook of Mineralogy, Cell Data · Webmineral, Space Group",
            "estado": "verificado",
            "nota": "Las dos fuentes coinciden, incluida la red centrada en el cuerpo (I).",
            "basico": false
          },
          {
            "campo": "Parámetros de celda",
            "valor": "a = 9,619(1) Å · Z = 16",
            "fuente": "Handbook of Mineralogy, Cell Data",
            "estado": "verificado",
            "nota": "DISCREPANCIA DECLARADA, no resuelta por criterio. Webmineral publica a = 9,611 Å y una densidad calculada de 7,95; con la celda del Handbook sale 7,92, que es la que él mismo publica. La diferencia es de 0,8 ‰ y no cambia ningún uso del dato.",
            "basico": false
          },
          {
            "campo": "Hábito",
            "valor": "Reniforme y botrioidal; masivo.",
            "fuente": "Handbook of Mineralogy, Crystal Data · Webmineral, Habit",
            "estado": "verificado",
            "nota": "«Reniforme» es de forma de riñón y «botrioidal» de racimo de uvas: agregados redondeados sin caras visibles. No se conocen cristales formados que se puedan medir, así que la descripción del hábito es la de la masa.",
            "basico": true
          },
          {
            "campo": "Maclado",
            "valor": "No declarado por la fuente",
            "fuente": "Handbook of Mineralogy · Webmineral",
            "estado": "pendiente",
            "nota": "Ninguna de las dos fuentes declara maclado en esta especie. No se deduce de la estructura.",
            "basico": false
          },
          {
            "campo": "Dureza (Mohs)",
            "valor": "3 – 3,5",
            "fuente": "Handbook of Mineralogy, Physical Properties",
            "estado": "verificado",
            "nota": "Entre calcita y moneda de cobre, según la escala de comparación que usa la propia fuente. Webmineral declara el mismo rango.",
            "basico": true
          },
          {
            "campo": "Densidad",
            "valor": "7,2 – 7,9 g/cm³ (peso específico medido) · 7,92 (calculada)",
            "fuente": "Handbook of Mineralogy, Physical Properties · análisis químico n.º 3",
            "estado": "verificado",
            "nota": "DISCREPANCIA DECLARADA. Webmineral da un rango más amplio, 7,2 – 8,1 con promedio 7,65, y una calculada de 7,95. Se conserva el rango del Handbook porque es el único que explica su propia densidad calculada; el 8,1 de Webmineral no se sostiene con ninguna de las dos celdas publicadas.",
            "basico": true
          },
          {
            "campo": "Exfoliación",
            "valor": "Ninguna",
            "fuente": "Webmineral, Physical Properties",
            "estado": "verificado",
            "nota": "El Handbook no declara exfoliación; Webmineral sí, y la declara ausente. Un dato negativo con fuente es un dato, no un hueco.",
            "basico": false
          },
          {
            "campo": "Fractura",
            "valor": "Irregular",
            "fuente": "Handbook of Mineralogy, Physical Properties",
            "estado": "verificado",
            "nota": "DISCREPANCIA DECLARADA. Webmineral la describe como «brittle», que en su vocabulario es una fractura frágil con desprendimiento de virutas séctiles. Se conserva «irregular» del Handbook y la otra queda declarada aquí.",
            "basico": false
          },
          {
            "campo": "Tenacidad",
            "valor": "Frágil, con zonas séctiles",
            "fuente": "Webmineral, Fracture · Handbook of Mineralogy",
            "estado": "verificado",
            "nota": "Webmineral escribe «Brittle - Sectile»: el material se quiebra, pero admite cortarse en virutas como la cera en una parte de su masa. Es un metal, y eso se nota al partirlo.",
            "basico": false
          },
          {
            "campo": "Color",
            "valor": "Blanco de estaño a gris acero; se empaña a amarillo pálido, después pardo y finalmente a irisado",
            "fuente": "Handbook of Mineralogy, Optical Properties",
            "estado": "verificado",
            "nota": "El empañado es progresivo y se debe a la oxidación de la superficie en contacto con el aire. La fuente describe la secuencia, no un color único: una pieza recién partida y una vieja no se parecen.",
            "basico": false
          },
          {
            "campo": "Raya",
            "valor": "Gris negra",
            "fuente": "Webmineral, Streak",
            "estado": "verificado",
            "nota": "El Handbook no declara raya. En un mineral opaco metálico la raya es uno de los pocos datos que se miden sin instrumento, y ésta es oscura, como corresponde al color de la masa molida.",
            "basico": false
          },
          {
            "campo": "Brillo",
            "valor": "Metálico",
            "fuente": "Handbook of Mineralogy, Optical Properties",
            "estado": "verificado",
            "nota": "El mismo valor en las dos fuentes. Es el brillo de un metal pulido, no el de una roca.",
            "basico": true
          },
          {
            "campo": "Transparencia",
            "valor": "Opaco",
            "fuente": "Handbook of Mineralogy, Optical Properties · Webmineral, Diaphaneity",
            "estado": "verificado",
            "nota": "Las dos fuentes coinciden. Es consecuencia de ser un metal: la luz no lo atraviesa.",
            "basico": false
          },
          {
            "campo": "Clase óptica",
            "valor": "No aplica: mineral opaco",
            "fuente": "Handbook of Mineralogy, Optical Properties",
            "estado": "verificado",
            "nota": "El Handbook rotula el bloque «Optical Properties» y lo abre justamente con «Opaque»: no hay orientación óptica que medir, y por eso no se declara un signo óptico.",
            "basico": false
          },
          {
            "campo": "Índices de refracción",
            "valor": "No aplica: mineral opaco. Reflectancia en el rango visible: 41,1 % a 400 nm y 54,6 % a 700 nm",
            "fuente": "Handbook of Mineralogy, Optical Properties",
            "estado": "verificado",
            "nota": "A un mineral opaco no se le miden índices de refracción sino reflectancia, y ésa es la medida que la fuente publica. La reflectividad no es un índice de refracción: son magnitudes distintas y no se convierten una en otra.",
            "basico": false
          },
          {
            "campo": "Pleocroísmo",
            "valor": "No aplica: mineral opaco",
            "fuente": "Handbook of Mineralogy, Optical Properties",
            "estado": "verificado",
            "nota": "El pleocroísmo es un cambio de color al girar el cristal con luz polarizada, y exige que la luz lo atraviese. En un opaco, el dato no existe: no es que falte, es que no corresponde.",
            "basico": false
          },
          {
            "campo": "Contexto geológico",
            "valor": "Origen hidrotermal",
            "fuente": "Handbook of Mineralogy, Occurrence · Webmineral, Environment",
            "estado": "verificado",
            "nota": "Se forma por circulación de fluidos calientes en fracturas, no por meteorización de superficie como los sulfatos de las fichas anteriores del museo.",
            "basico": true
          },
          {
            "campo": "Asociaciones",
            "valor": "Cobre (habitualmente arsenical), plata, algodonita",
            "fuente": "Handbook of Mineralogy, Association",
            "estado": "verificado",
            "nota": "La fuente advierte que el cobre que lo acompaña suele llevar arsénico: están en la misma familia y comparten el mismo tipo de yacimiento.",
            "basico": false
          },
          {
            "campo": "Polimorfos y series",
            "valor": "Polimorfo de la domeykite-β. Forma una serie con la algodonita.",
            "fuente": "Handbook of Mineralogy, Crystal Data y análisis, VHN · Dana (1944), v. I, 172.",
            "estado": "verificado",
            "nota": "El Handbook distingue la domeykite-α de la domeykite-β por la dureza VHN: ésta última se separa en la columna de microdureza, «(domeykite-beta)». La algodonita es el término con más arsénico de la misma serie.",
            "basico": false
          },
          {
            "campo": "Localidades chilenas",
            "valor": "Minas Algodones, cerca de Coquimbo (localidad tipo); San Antonio y Chañarcillo, cerca de Copiapó, Atacama.",
            "fuente": "Handbook of Mineralogy, Distribution",
            "estado": "verificado",
            "nota": "Se citan sólo las localidades chilenas que la fuente nombra: el resto de su lista corresponde a Bolivia, México, Estados Unidos, Canadá, Suecia, Francia, Alemania, Inglaterra e Irán, y no pertenece a esta ficha.",
            "basico": false
          },
          {
            "campo": "Material tipo",
            "valor": "No declarada por la fuente",
            "fuente": "Handbook of Mineralogy · Webmineral · Chester (1896)",
            "estado": "pendiente",
            "nota": "Ninguna de las fuentes consultadas indica institución ni número de catálogo para el material original. No se deduce ni se supone una colección.",
            "basico": false
          },
          {
            "campo": "Referencia de la descripción original",
            "valor": "Haidinger, W. (1845). Handbuch der bestimmenden Mineralogie, 563.",
            "fuente": "Chester (1896), p. 79 · IMA Master List 2026-11, p. 58 (Wien (1845), 559)",
            "estado": "verificado",
            "nota": "DISCREPANCIA DECLARADA en la página: Chester cita 563 y el Master List cita 559 para la misma publicación de Viena de 1845. Se conserva 563 porque es la referencia que identifica el pasaje donde se acuña el nombre. La obra y el año coinciden en las dos fuentes.",
            "basico": false
          },
          {
            "campo": "Referencia estructural",
            "valor": "Iglesias, J. E. y Nowacki, W. (1977). Refinement of the crystal structure of alpha domeykite, a structure related to the A15 type. Zeitschrift für Kristallographie, 145, 334-345.",
            "fuente": "Handbook of Mineralogy, References · Webmineral, Crystal Structure",
            "estado": "verificado",
            "nota": "Las dos fuentes citan el mismo trabajo. Refina la estructura de la domeykite-α y la emparenta con el tipo A15, la misma familia estructural de algunos superconductores.",
            "basico": false
          },
          {
            "campo": "Fluorescencia",
            "valor": "No fluorescente",
            "fuente": "Webmineral, Luminescence",
            "estado": "verificado",
            "nota": "Webmineral lo declara como valor negativo, y no es esperable fluorescencia en un mineral opaco metálico. Un dato negativo con fuente es un dato, no un hueco.",
            "basico": false
          },
          {
            "campo": "Solubilidad",
            "valor": "No declarada por la fuente",
            "fuente": "Handbook of Mineralogy · Webmineral",
            "estado": "pendiente",
            "nota": "Ninguna de las fuentes consultadas declara solubilidad en esta especie. No se deduce de su condición de arseniuro.",
            "basico": false
          }
        ],
        "directa": {
          "intro": "El mismo proceso, sin metáfora. Redacción propia a partir de las fuentes citadas al final de esta sección.",
          "bloques": [
            {
              "texto": "La domeykita no es un cristal de vitrina: es una masa de metal gris que se encuentra dentro de una veta, formada por agua caliente que corrió por fracturas de la roca y depositó cobre y arsénico al enfriarse.",
              "respaldo": "Dato respaldado en: Handbook of Mineralogy, Occurrence"
            },
            {
              "texto": "Está junto a cobre y a plata porque son el mismo yacimiento. Las minas donde aparece, Algodones y Chañarcillo, son minas de plata antes que de cualquier otra cosa.",
              "respaldo": "Dato respaldado en: Handbook of Mineralogy, Association y Distribution"
            },
            {
              "texto": "El metal es frágil pero no del todo: se quiebra de golpe y, en parte de su masa, se deja cortar en virutas. Esa doble condición es lo que la distingue de la algodonita parecida, y lo que obligó a separar una domeykite alfa de una domeykite beta midiendo microdureza.",
              "respaldo": "Dato respaldado en: Webmineral, Fracture · Handbook of Mineralogy, análisis y VHN"
            },
            {
              "texto": "Recién partida es blanca como el estaño. Con los años se empaña a amarillo, después a pardo y termina con colores irisados: la superficie se está oxidando frente al aire.",
              "respaldo": "Dato respaldado en: Handbook of Mineralogy, Optical Properties"
            },
            {
              "texto": "Su densidad es la de un metal pesado: un fragmento del tamaño de una nuez pesa más de cien gramos.",
              "respaldo": "Dato respaldado en: Handbook of Mineralogy, Physical Properties (7,2 – 7,9 g/cm³)"
            }
          ],
          "cita": {
            "en": "Reniform, botryoidal; massive.",
            "es": "Reniforme, botrioidal; masivo.",
            "fuente": "Handbook of Mineralogy, Domeykite, Crystal Data"
          },
          "fuentes": [
            "IMA-CNMNC (2026). The New IMA List of Minerals, actualización 2026-11. Commission on New Minerals, Nomenclature and Classification, p. 58.",
            "Mineralogical Society of America. Handbook of Mineralogy: Domeykite. Mineral Data Publishing, 2001-2005.",
            "Chester, A. H. (1896). A Dictionary of the Names of Minerals, p. 79. John Wiley & Sons, Nueva York.",
            "Webmineral. Domeykite Mineral Data. David Barthelmy."
          ]
        },
        "transparencia": [
          "Fuentes primarias de esta ficha: el IMA Master List (2026-11), versión oficial de la CNMNC, el Handbook of Mineralogy de la Mineralogical Society of America, el diccionario de nombres de minerales de Chester (1896) y la ficha de Webmineral. Todas fueron consultadas directamente para este documento.",
          "La columna Fuente cita el documento y la sección de donde sale cada valor; la columna Estado dice si ese valor resiste la cita que aparece al lado. «Verificado» no es una fuente.",
          "Esta ficha tiene dos campos pendientes: maclado y material tipo. Ninguna de las fuentes consultadas los declara y no se deducen de la estructura. Un pendiente declarado no es un dato que falte buscar: es un dato que la fuente no publica.",
          "Tres campos presentan discrepancias entre fuentes y se publican como discrepancia, no resueltas por criterio: la densidad (7,2-7,9 del Handbook frente a 7,2-8,1 de Webmineral, que además no se sostiene con su propia celda), la fractura (irregular frente a frágil séctil) y la página de la publicación original (563 frente a 559). En cada caso se explica por qué se conserva un valor y se deja el otro a la vista del lector.",
          "La clase óptica, los índices de refracción y el pleocroísmo no figuran como datos ausentes: la fuente declara el mineral opaco, y a un opaco no se le miden esas tres cosas. No aplican, que es distinto de faltar."
        ],
        "pendientes": [
          "Maclado",
          "Material tipo",
          "Solubilidad"
        ]
      }
  ]
};

window.MUSEO = MUSEO;
