// Frases sin género (ni de quien escribe ni de quien recibe), sin nombres ni huecos.
// Las de 'invitar-salir' proponen un plan concreto y dejan salida para decir que no.
import type { ModeId, ToneId } from './options'

export const PHRASES: Record<ModeId, Record<ToneId, string[]>> = {
  'romper-hielo': {
    divertido: [
      'Pregunta muy seria: ¿la piña en la pizza es un sí, un no o un depende de quién invite?',
      'Vengo a romper el hielo, pero traje un martillo de juguete. Ten paciencia.',
      'Si tu semana tuviera título de película, ¿cuál sería? La mía va entre comedia y suspenso.',
      'Debate urgente: ¿el cereal va antes o después de la leche? Piensa bien tu respuesta.',
      'Llevo un rato buscando una forma original de saludar. Esto fue lo mejor: hola, con entusiasmo.',
      '¿Cuál es tu talento más inútil? El mío es abrir paquetes por el lado equivocado.',
      'Si solo pudieras comer una cosa toda la semana, ¿qué elegirías sin arrepentirte al tercer día?',
      'Encuesta rápida: ¿eres de poner una alarma o de poner siete y negociar con cada una?',
      '¿Qué canción cantas fatal pero con total confianza?',
      'Necesito una opinión experta: ¿un hot dog cuenta como sándwich?'
    ],
    atrevido: [
      'Podría empezar con un simple hola, pero me pareció que merecías un poco más de esfuerzo.',
      'Tengo curiosidad por ti y decidí no disimularlo. ¿Qué es lo que más te gusta hacer?',
      'Me animé a escribirte. Ahora te toca demostrarme que fue buena idea.',
      'Apuesto a que tienes una historia buena que no cuentas a la primera. ¿Me das una pista?',
      'Te propongo un trato: una pregunta tuya por una mía. Empiezas tú, si te atreves.',
      'Tienes pinta de ganar discusiones. Quiero comprobarlo: ¿playa o montaña?',
      'No suelo escribir primero, pero contigo me dieron ganas de hacer una excepción.',
      'Dime algo de ti que no se adivine a simple vista.',
      'Vamos directo a lo importante: ¿qué plan te hace decir que sí sin pensarlo?',
      'Creo que nos vamos a llevar bien. Aunque puedes intentar convencerme de lo contrario.'
    ],
    romantico: [
      'Hay conversaciones que empiezan por casualidad y terminan siendo las favoritas. Probemos.',
      '¿Qué cosa pequeña te alegra el día sin que casi nadie lo note?',
      'Me gustaría saber qué te hace perder la noción del tiempo.',
      'Si pudieras repetir un atardecer de tu vida, ¿cuál elegirías?',
      'Quise saludarte sin prisa: hola, me alegra coincidir contigo.',
      '¿Hay alguna canción que te lleve a un lugar bonito cada vez que suena?',
      'Me da curiosidad conocer lo que te importa de verdad, más allá del resumen rápido.',
      '¿Qué lugar te hace sentir en casa aunque no lo sea?',
      'Cuéntame un recuerdo que todavía te saque una sonrisa.',
      'A veces un hola sencillo abre una historia bonita. Aquí va el mío.'
    ],
    casual: [
      '¡Hola! ¿Qué tal va tu día?',
      'Hola, ¿qué has estado haciendo hoy?',
      '¿Alguna recomendación de serie? Ya se me acabaron las buenas.',
      '¿Qué música has estado escuchando últimamente?',
      'Hola, pasaba a saludar y a preguntar cómo va la semana.',
      '¿Tienes planes para el fin de semana o toca improvisar?',
      '¿Qué fue lo mejor que comiste estos días?',
      'Estoy buscando algo nuevo que probar. ¿Qué me recomiendas?',
      '¿Eres más de salir o de quedarte en casa con algo rico?',
      'Hola, ¿qué tema te puede tener hablando un buen rato?'
    ],
    elegante: [
      'Hola. Me pareció que valía la pena presentarme con calma.',
      'Buenas tardes o buenos días, según cuando leas esto. ¿Cómo estás?',
      'Me gustaría conocer tu opinión: ¿qué libro, película o disco recomendarías sin dudar?',
      'Si te parece bien, me encantaría conversar un momento contigo.',
      '¿Hay algún proyecto que te tenga con ilusión últimamente?',
      'Sospecho que tienes buen criterio. ¿Qué lugar de la ciudad vale realmente la pena?',
      'Prefiero una buena conversación a un saludo de compromiso. ¿Qué te interesa estos días?',
      '¿Cuál ha sido tu descubrimiento favorito del año?',
      'Permíteme una pregunta poco común: ¿qué te gustaría aprender si tuvieras tiempo de sobra?',
      'Un saludo cordial y una curiosidad sincera: ¿qué disfrutas hacer sin mirar el reloj?'
    ]
  },
  'sacar-sonrisa': {
    divertido: [
      'Interrumpo tu día para informarte que alguien, en algún lugar, pensó en ti y en tacos.',
      'Reporte oficial: tu nivel de simpatía superó lo permitido. Se te multa con una sonrisa.',
      'Hoy intenté aprovechar el día en serio y terminé ordenando las aplicaciones por color.',
      'Si te sirve de consuelo, yo también contesté «igualmente» cuando me dijeron «buen provecho».',
      'Mi planta y yo tenemos diferencias: yo digo que la riego, ella dice que no es suficiente.',
      'Te mando un aplauso imaginario por sobrevivir a las reuniones de hoy.',
      'Dato curioso: este mensaje no trae nada urgente, solo ganas de que sonrías.',
      'Acabo de saludar a alguien que no me saludaba a mí. Necesito apoyo moral.',
      'Te regalo un cupón válido por un chiste malo. Úsalo bajo tu propio riesgo.',
      '¿Qué le dijo una pared a la otra? Nos vemos en la esquina. Perdón, tenía que hacerlo.'
    ],
    atrevido: [
      'Seguro que ahora mismo estás intentando no sonreír. Te veo perder.',
      'Tengo un don: aparezco justo cuando te hacía falta una distracción.',
      'Admítelo, mi mensaje es lo más interesante de tu lista de notificaciones.',
      'Vengo a competir con quien te haya hecho sonreír hoy. Con respeto, pero a ganar.',
      'Si te ríes con esto, me debes un dato curioso sobre ti.',
      'Apuesto lo que quieras a que mi chiste malo es peor que el tuyo.',
      'Te aviso que mi sentido del humor crea costumbre.',
      'Hoy me siento con suerte: creo que te voy a sacar dos sonrisas seguidas.',
      'No quiero presumir, pero preparo un silencio incómodo de primera. Mejor contéstame.',
      'Tienes cinco segundos para fingir que este mensaje no te hizo gracia.'
    ],
    romantico: [
      'Vi algo bonito hoy y me acordé de ti. Quería que lo supieras.',
      'Ojalá tu día tenga un momento tan agradable como hablar contigo.',
      'Te mando un abrazo en forma de mensaje, para cuando lo necesites.',
      'Me gusta imaginar que ahora estás sonriendo un poquito.',
      'Hay personas que mejoran el día sin proponérselo. Tú eres una.',
      'Hoy sonó una canción bonita y pensé que te gustaría.',
      'No tengo flores a mano, así que te envío estas palabras: me alegra que existas.',
      'Que hoy algo pequeño te salga muy bien.',
      'Guardé una buena noticia para ti: alguien se alegra cada vez que escribes.',
      'Si tu día se pone gris, aquí tienes un poco de color.'
    ],
    casual: [
      'Paso a dejarte una sonrisa y ya me voy. Bueno, a menos que quieras hablar.',
      'Recordatorio amistoso: toma agua y no te estreses tanto.',
      '¿Cómo va eso? Espero que mejor que mi intento de cocinar.',
      'Te mando ánimo para lo que queda del día.',
      'Me crucé con un perro muy feliz y quise compartirte la energía.',
      'Si hoy fue pesado, mañana hay revancha.',
      'Solo pasaba a decir que me caes muy bien.',
      'Buenas noticias: ya falta menos para el fin de semana.',
      'Te dejo este mensaje como descanso oficial de cinco minutos.',
      '¿Qué fue lo más gracioso que te pasó hoy?'
    ],
    elegante: [
      'Permíteme alegrarte la tarde con un saludo sin ninguna obligación.',
      'Tu conversación tiene ese raro talento de mejorar cualquier jornada.',
      'Te deseo un día amable, con buen café y sin interrupciones innecesarias.',
      'Me tomé la libertad de enviarte una dosis discreta de buen ánimo.',
      'Hay un tipo de buen humor que solo aparece cuando escribes tú.',
      'Si la jornada se complica, recuerda que también las grandes obras tuvieron borradores.',
      'Brindo, con una taza de té, por tu paciencia de hoy.',
      'Declaro oficialmente inaugurada tu pausa. Se admiten sonrisas.',
      'Un detalle mínimo para un día que merece salir bien: hola.',
      'Que la tarde te trate con la misma gentileza con la que tratas a los demás.'
    ]
  },
  'buenos-dias': {
    divertido: [
      '¡Buenos días! Mi cuerpo ya se levantó; el resto llega en una hora.',
      'Buenos días. Le gané a la alarma, pero solo porque sonó cuatro veces.',
      'Que tu café esté fuerte y tus pendientes débiles. ¡Buen día!',
      'Buenos días. Este mensaje fue escrito con un ojo abierto.',
      '¡Arriba! La cama puede sobrevivir sin ti unas horas, lo prometió.',
      'Buen día. Te deseo cero correos que empiecen con «según lo conversado».',
      'Buenos días. Hoy el pronóstico anuncia alta probabilidad de bostezos.',
      'Que tu pan caiga siempre con la mantequilla hacia arriba. ¡Buenos días!',
      'Buenos días desde el equipo de personas que necesitan cinco minutos más.',
      '¡Buen día! Si ves mis ganas de madrugar, avísame.'
    ],
    atrevido: [
      'Buenos días. Quise ser lo primero que te hiciera sonreír, a ver si lo logré.',
      'Buen día. Aviso que hoy pienso aparecer en tu cabeza al menos una vez.',
      'Buenos días. Tienes mi atención; úsala con sabiduría.',
      '¡Buen día! Me gustaría saber si mi mensaje llegó antes que tu café.',
      'Buenos días. Hoy vas a brillar, y yo quiero el reporte completo.',
      'Te escribo temprano para ganar ventaja. Buenos días.',
      'Buenos días. No sé qué planes tienes, pero espero colarme en alguno de tus pensamientos.',
      'Buen día. Contéstame y prometo mejorar tu mañana. Bueno, al menos intentarlo.',
      'Buenos días. Admito que abrí el chat antes que la ventana.',
      '¡Buenos días! Me debes una sonrisa, puedes pagarla en mensajes.'
    ],
    romantico: [
      'Buenos días. Ojalá tu mañana empiece tan bonita como tú la haces para otros.',
      'Amaneció y me dieron ganas de saludarte. Que tengas un día precioso.',
      'Buenos días. Te deseo luz, calma y algo que te haga ilusión.',
      'Que hoy encuentres motivos pequeños para sonreír. Buen día.',
      'Buenos días. Me gusta que mi día empiece pensando en algo bonito, como hablar contigo.',
      'El sol ya cumplió; ahora vengo yo a desearte un buen día.',
      'Buenos días. Que la mañana te abrace despacio.',
      'Si pudiera, te dejaría un café recién hecho junto a este mensaje. Buen día.',
      'Buen día. Que todo lo que hoy te preocupa pese un poco menos.',
      'Buenos días. Me alegra tener a quién desearle que le vaya bonito.'
    ],
    casual: [
      '¡Buenos días! ¿Cómo amaneciste?',
      'Buen día, que te vaya muy bien hoy.',
      'Buenos días. ¿Qué toca hoy?',
      '¡Hola! Que tengas una mañana tranquila.',
      'Buenos días, ¿ya desayunaste?',
      'Buen día. Aquí reportando que sigo con sueño. ¿Y tú?',
      '¡Buenos días! Éxito con lo que tengas pendiente.',
      'Buenos días. Que hoy te salga todo sin complicaciones.',
      'Buen día, ¿cómo pinta la jornada?',
      '¡Buenos días! Ya casi es la hora del primer café.'
    ],
    elegante: [
      'Muy buenos días. Que la jornada sea tan grata como productiva.',
      'Buenos días. Te deseo una mañana serena y buenas noticias.',
      'Que este día te reciba con calma y te despida con satisfacción. Buenos días.',
      'Buen día. Espero que encuentres tiempo para algo que disfrutes.',
      'Buenos días. Un saludo breve para empezar bien la jornada.',
      'Que la inspiración te encuentre temprano. Muy buen día.',
      'Buenos días. Confío en que hoy las cosas se acomoden a tu favor.',
      'Te deseo un amanecer amable y un día a la altura de tus planes.',
      'Buenos días. Es un gusto empezar la mañana saludándote.',
      'Muy buen día. Que no te falten ni el café ni los buenos momentos.'
    ]
  },
  'invitar-salir': {
    divertido: [
      'Tengo una teoría: los tacos saben mejor en compañía. ¿Vamos el sábado a comprobarlo? Si no puedes, la ciencia esperará.',
      '¿Te animas a perder en el boliche este viernes? Prometo no celebrar demasiado. Si no te va, cero dramas.',
      'Necesito un jurado para elegir el mejor helado de la ciudad. ¿El domingo por la tarde? Puedes rechazar el cargo.',
      'Hay un minigolf que me está retando. ¿Me ayudas a defender el honor el sábado? Si no, iré a perder en privado.',
      'Propuesta oficial: noche de trivia el jueves. Tú pones la sabiduría y yo los nervios. Se aceptan negativas sin penalización.',
      '¿Café el miércoles? Te dejo burlarte de cómo pronuncio los nombres del menú. Si andas sin tiempo, lo entiendo.',
      'Vi una feria con juegos imposibles de ganar. ¿Vamos el sábado a fracasar en equipo? Si no te apetece, sin problema.',
      '¿Concurso de pizzas el viernes? Una tú, una yo, y que gane la mejor combinación. Si no se te antoja, no pasa nada.',
      'Mi bicicleta pide compañía. ¿Paseo por el parque el domingo? Si prefieres quedarte en el sofá, también lo respeto.',
      '¿Vamos a un karaoke el sábado a destrozar un clásico? Puedes decir que no y salvar tus oídos.'
    ],
    atrevido: [
      'Creo que en persona somos todavía mejores. ¿Café el jueves para comprobarlo? Si no te animas, seguimos igual de bien.',
      'Me quedé con ganas de seguir esta charla cara a cara. ¿Unas tapas el viernes? Tú decides, sin presión.',
      'Te reto a una partida de billar el sábado. Quien pierda elige el siguiente tema. Puedes pasar, sin rencores.',
      'Voy sin rodeos: me gustaría verte. ¿Helado el domingo? Un no también está bien.',
      '¿Y si dejamos de escribirnos un rato y vamos por un café el sábado? Solo si te provoca.',
      'Tengo un lugar favorito que no le muestro a cualquiera. ¿Vamos el viernes? Si no te cuadra, me lo dices tranquilamente.',
      'Sospecho que me ganas en los videojuegos. ¿Lo comprobamos en una sala de juegos el jueves? Puedes negarte, aunque perderías puntos imaginarios.',
      'Me atrevo yo primero: ¿cena sencilla el sábado? Si prefieres que no, sin explicaciones.',
      '¿Te animas a una clase de baile el miércoles? Saldremos con pisotones o con anécdotas. Si no es lo tuyo, cero problema.',
      'Quiero saber si tu risa suena como la imagino. ¿Un paseo con café el domingo? Solo si a ti también te apetece.'
    ],
    romantico: [
      'Me encantaría ver un atardecer contigo desde el mirador este sábado. Si no te apetece, no pasa nada.',
      '¿Caminamos por el centro el domingo y buscamos un café bonito? Solo si te hace ilusión.',
      'Hay un jardín precioso que me gustaría recorrer contigo. ¿El sábado por la mañana? Puedes decirme que no con total confianza.',
      '¿Te gustaría acompañarme el viernes a escuchar música en vivo? Si no puedes, me quedo con las ganas y con la buena charla.',
      'Me haría feliz invitarte un chocolate caliente el jueves y conversar sin prisa. Sin ningún compromiso.',
      '¿Un picnic sencillo en el parque el domingo? Llevo la fruta. Si no te va, lo entiendo perfectamente.',
      'Encontré una librería con cafetería y pensé en ti. ¿Vamos el sábado? Si prefieres que no, está bien.',
      '¿Vamos el viernes a una función de cine al aire libre? Solo si te nace; tu comodidad va primero.',
      'Me gustaría conocerte mejor con un paseo junto al agua el domingo. Siéntete libre de decir que no.',
      '¿Te animas a visitar juntos una exposición el sábado? Si el plan no te convence, no hay problema.'
    ],
    casual: [
      '¿Un café el jueves por la tarde? Si no puedes, todo bien.',
      'Voy a probar un sitio de hamburguesas el viernes. ¿Vienes? Sin compromiso.',
      '¿Te apetece ir al cine el sábado? Si no te apetece, tranqui.',
      'El domingo salgo a caminar por el parque. Si quieres sumarte, genial; si no, también.',
      '¿Vamos por un helado el sábado? Di que no sin pena si no te late.',
      'Hay un mercado de comida este fin de semana. ¿Te animas a ir el sábado? Si no, no pasa nada.',
      '¿Jugamos algo en un café de juegos de mesa el viernes? Solo si tienes ganas.',
      '¿Desayunamos el domingo en algún lugar rico? Si prefieres dormir, se entiende.',
      'El jueves hay música en una terraza cercana. ¿Vamos? Tú dirás, sin presión.',
      '¿Salimos a probar un puesto de tacos el miércoles? Si no te viene bien, sin problema.'
    ],
    elegante: [
      'Me encantaría invitarte a un café el sábado por la tarde. Si no te es posible, lo comprenderé.',
      '¿Aceptarías acompañarme a una exposición este domingo? Una negativa será igualmente bien recibida.',
      'Conozco un restaurante tranquilo donde se conversa muy bien. ¿Cenamos el viernes? Solo si te resulta grato.',
      'Me gustaría proponerte un paseo por el casco antiguo el domingo. Siéntete en plena libertad de declinar.',
      '¿Te gustaría asistir conmigo a un concierto el jueves? Si prefieres no hacerlo, no habrá ningún inconveniente.',
      'Hay una cata de café este sábado y creo que la disfrutarías. ¿Vamos? Sin compromiso alguno.',
      '¿Qué te parecería una tarde de teatro el viernes? Si no es de tu agrado, lo entenderé sin reservas.',
      'Sería un placer compartir un té contigo el miércoles. Y si no te apetece, seguimos conversando con gusto.',
      '¿Me permites invitarte a almorzar el domingo? Responde con toda tranquilidad, sea sí o no.',
      'Este sábado abren un jardín botánico de noche. Me gustaría ir contigo, solo si te ilusiona.'
    ]
  },
  'coqueteo-sutil': {
    divertido: [
      'No digo que esté pendiente del teléfono, pero lo tengo con volumen y todo.',
      'Tienes un problema grave: es muy fácil hablar contigo.',
      'Iba a hacerme de rogar para contestar, pero duré once segundos.',
      'Me caes tan bien que hasta te compartiría mis papas. Algunas.',
      'Ojo, que a este ritmo te voy a tener que poner un tono de notificación especial.',
      'Mi concentración presentó una queja: dice que apareces demasiado.',
      'Te iba a ignorar para parecer interesante, pero se me da fatal.',
      'Tu forma de escribir debería venir con advertencia: provoca sonrisas tontas.',
      'No estoy coqueteando. Bueno, solo un poco, con permiso de práctica.',
      'Si conversar contigo fuera deporte, ya estaría entrenando a diario.'
    ],
    atrevido: [
      'Me gusta cómo piensas. Y eso es un problema, porque ahora quiero saber más.',
      'Cuidado, que podría acostumbrarme a ti.',
      'Tienes algo que da curiosidad, y pienso averiguar qué es, si me dejas.',
      'No voy a negar que sonreí al ver tu nombre en la pantalla.',
      'Sigue así y voy a terminar admitiendo que me gustas.',
      'Hay gente interesante y luego estás tú, subiendo el nivel.',
      'Te ganaste un lugar en mis notificaciones favoritas. No lo desaproveches.',
      'Me pareces un reto bonito.',
      '¿Siempre tienes tanto encanto o es un esfuerzo especial por mí? Contesta con cuidado.',
      'Yo que tú seguiría escribiendo: vas muy bien.'
    ],
    romantico: [
      'Hablar contigo es mi parte favorita de algunos días.',
      'Hay algo en tu manera de contar las cosas que me hace querer escuchar más.',
      'Me quedé pensando en lo último que dijiste. De una forma bonita.',
      'Contigo las horas se portan raro: pasan volando.',
      'No sé cómo lo haces, pero dejas buen sabor en cada conversación.',
      'Me gusta descubrirte poco a poco.',
      'Tu mensaje llegó justo cuando hacía falta algo lindo.',
      'Si esta charla fuera un libro, no querría llegar al final.',
      'Tienes una forma de ser que se queda en la memoria.',
      'Cada vez que escribes, el día se pone un poco más suave.'
    ],
    casual: [
      'Me gusta hablar contigo, así de simple.',
      'Vi tu mensaje y se me mejoró la cara.',
      'Contigo da gusto quedarse conversando.',
      'Oye, tienes muy buen gusto. Me incluyo, por hablarme.',
      'Estaba pensando en eso que me contaste. Me quedé con ganas de saber el final.',
      'Qué fácil es llevarse bien contigo.',
      'Me caes mejor de lo que esperaba, y ya esperaba bastante.',
      'Escribe cuando quieras, siempre es buen momento.',
      'Eres de las pocas personas con las que no miro el reloj.',
      'Admito que hoy quería saber de ti.'
    ],
    elegante: [
      'Tienes una conversación que invita a volver.',
      'Confieso que disfruto más de lo previsto cada intercambio contigo.',
      'Posees un encanto discreto, de los que no necesitan anunciarse.',
      'Me resulta difícil no sonreír cuando escribes.',
      'Hay respuestas que se leen dos veces. Las tuyas suelen ser de esas.',
      'Tu ingenio merece un reconocimiento, y quizá también mi atención completa.',
      'Qué agradable casualidad haber coincidido contigo.',
      'Entre todo lo de hoy, esta charla destaca con diferencia.',
      'Me intriga la manera en que consigues hacer interesante lo cotidiano.',
      'Si la buena compañía se pudiera escribir, se parecería a tus mensajes.'
    ]
  }
}
