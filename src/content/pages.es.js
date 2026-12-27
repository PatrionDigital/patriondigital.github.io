// Spanish (Spain) copy for /privacy and /support, also used for the Mexico
// store listing. Mirrors the English in pages.js.
const UNITY_POLICY = 'https://unity.com/legal/game-player-app-user-privacy-policy';

export const privacyEs = {
  title: 'Política de privacidad',
  intro: [
    'Esta política se aplica a los juegos publicados por Patrion Digital y a este sitio web. Vigente desde el 27 de diciembre de 2026.',
    'Algunos de nuestros juegos muestran anuncios y otros no. La página de cada juego en la tienda indica si contiene anuncios.',
  ],
  sections: [
    {
      heading: 'Lo que se queda en tu dispositivo',
      paragraphs: [
        'Nuestros juegos pueden guardar tu progreso y tus ajustes en tu dispositivo. Si haces una copia de seguridad del dispositivo, Apple, Google o tu ordenador pueden conservar una copia como parte de ella. Al eliminar un juego se borra lo que había guardado en ese dispositivo.',
      ],
    },
    {
      heading: 'Anuncios en nuestros juegos',
      paragraphs: [
        'Los juegos que muestran anuncios usan los servicios publicitarios de Unity: Unity Ads y, en algunos juegos, Unity LevelPlay, que incluye tecnología de ironSource. Cuando uno de estos juegos los inicia o muestra un anuncio, Unity puede recopilar:',
      ],
      list: [
        'tu dirección IP, que indica el país en el que estás',
        'identificadores de tu dispositivo o del juego instalado en él, incluido el identificador de publicidad del dispositivo si tus ajustes lo permiten',
        'qué anuncios has visto y tocado, y las compras relacionadas con anuncios o hechas en el juego',
        'cómo usas el juego, por ejemplo cuándo juegas y durante cuánto tiempo',
        'datos de tu dispositivo, como el modelo, el idioma, el tamaño de pantalla y el tipo de conexión',
        'datos de rendimiento, como la velocidad de carga de los anuncios',
      ],
      after: [
        'Unity usa estos datos para elegir y mostrar anuncios, medir resultados, prevenir el fraude y mejorar su servicio. Según lo que elijas, los anuncios pueden estar personalizados. Unity comparte datos, incluido el identificador de publicidad, con socios publicitarios. Algunas leyes, como la de California, pueden llamar a esto «venta» o «compartición» de información personal.',
        `Unity es responsable de cómo trata estos datos. Su [política de privacidad para jugadores](${UNITY_POLICY}) (en inglés) enumera sus socios y explica cuánto tiempo conserva los datos. Unity puede tratar datos fuera de tu país.`,
      ],
    },
    {
      heading: 'Tus opciones sobre los anuncios',
      list: [
        '**Consentimiento:** donde la ley lo exige, como en el Espacio Económico Europeo, el Reino Unido y Suiza, solo ves anuncios personalizados si los aceptas. Si no, sigues viendo anuncios, pero no están personalizados.',
        '**En un anuncio:** toca el icono Unity Data Privacy para desactivar los anuncios personalizados, ver los datos que ha recopilado Unity o pedirle que los elimine. Si un juego tiene sus propias opciones de anuncios en los ajustes, también puedes usarlas.',
        '**En iPhone y iPad:** un juego solo puede usar tu identificador de publicidad si permites el rastreo cuando Apple te lo pregunta. Puedes cambiarlo en Ajustes, en Privacidad y seguridad, y después Rastreo.',
        '**En Android:** puedes eliminar tu identificador de publicidad en los ajustes de privacidad del dispositivo.',
      ],
      after: [
        'Al eliminar un juego se detiene toda la recopilación de datos por su parte, pero no se borran los datos ya enviados.',
      ],
    },
    {
      heading: 'Cómo juegas',
      paragraphs: [
        'Algunos de nuestros juegos te preguntan si podemos recopilar datos sobre cómo juegas. Si aceptas, los usamos para entender hasta dónde llegan los jugadores y decidir qué mejorar o añadir. Si no aceptas, no se recopila nada con este fin y el juego funciona igual.',
        'Si aceptas, recopilamos:',
      ],
      list: [
        'tu progreso y tu actividad en el juego, como los días jugados, el tiempo de juego, los objetos comprados y los anuncios vistos, incluidos los totales de antes de que aceptaras',
        'un identificador del juego en tu dispositivo, y un identificador que tu dispositivo asigna a nuestros juegos',
        'tu dirección IP, que indica el país en el que estás',
        'datos de tu dispositivo, como el modelo, la versión del sistema, el idioma, la pantalla, la memoria, el nivel de batería y el volumen',
      ],
      after: [
        'Unity Analytics recopila y almacena estos datos por nosotros, y puede tratarlos fuera de tu país. De forma predeterminada, Unity conserva los datos personales de este servicio durante 13 meses.',
        'Puedes cambiar de opinión en cualquier momento en los ajustes del juego. Al desactivarlo, el juego deja de recopilar los datos y pide a Unity que elimine los que tiene. Hazlo antes de eliminar el juego, porque después el juego ya no puede enviar esa solicitud. También puedes escribir a [support@patrion.xyz](mailto:support@patrion.xyz).',
      ],
    },
    {
      heading: 'Tus derechos',
      paragraphs: [
        'Según dónde vivas, puedes tener derecho a acceder a tus datos personales, rectificarlos o eliminarlos, a oponerte a su uso, a retirar tu consentimiento y a presentar una reclamación ante tu autoridad de protección de datos. Para los datos de los anuncios, usa el icono Data Privacy de un anuncio o escribe a [DPO@unity3d.com](mailto:DPO@unity3d.com). Para todo lo demás, escribe a [support@patrion.xyz](mailto:support@patrion.xyz).',
      ],
    },
    {
      heading: 'Lo que Apple puede compartir con nosotros',
      paragraphs: [
        'Si has elegido en los ajustes del iPhone compartir análisis con los desarrolladores de apps, Apple puede enviarnos informes de fallos y cifras de uso. No nos dicen quién eres. Puedes desactivarlo en Ajustes, en Privacidad y seguridad, y después Análisis y mejoras. Apple trata estos datos según su propia política de privacidad.',
      ],
    },
    {
      heading: 'Menores',
      paragraphs: [
        'Nuestros juegos están pensados para el público general y no están dirigidos a menores. Si eres madre, padre o tutor y tienes alguna pregunta sobre los datos de tu hijo o hija, escríbenos.',
      ],
    },
    {
      heading: 'Nuestro sitio web',
      paragraphs: [
        'El enlace a la política de privacidad de nuestros juegos abre esta página en tu navegador. Nuestro proveedor de alojamiento web puede registrar datos técnicos habituales de la visita, como tu dirección IP, para hacer funcionar y proteger el sitio.',
      ],
    },
    {
      heading: 'Si nos escribes',
      paragraphs: [
        'Si nos envías un correo, recibimos tu dirección y lo que escribas. Los usamos solo para responderte, y los eliminamos si nos lo pides.',
      ],
    },
    {
      heading: 'Cambios',
      paragraphs: [
        'Si un juego empieza a tratar los datos de otra manera, actualizaremos esta página y su fecha antes de que se publique esa versión.',
      ],
    },
    {
      heading: 'Contacto',
      paragraphs: ['Patrion Digital, [support@patrion.xyz](mailto:support@patrion.xyz)', '[Asistencia](/support/)'],
    },
  ],
};

export const supportEs = {
  title: 'Ayuda con nuestros juegos',
  intro: [
    '¿Necesitas ayuda o has encontrado un error? Escribe a [support@patrion.xyz](mailto:support@patrion.xyz) con el nombre del juego, el modelo de tu dispositivo y la versión de su sistema. Eso nos ayuda a encontrar el problema.',
  ],
  sections: [
    {
      heading: '¿Dónde se guarda mi progreso?',
      paragraphs: [
        'Salvo que el juego indique lo contrario, en tu dispositivo. En ese caso, al eliminar el juego se borra tu progreso, y no se sincroniza entre dispositivos.',
      ],
    },
    {
      heading: '¿Por qué veo anuncios?',
      paragraphs: [
        'Los anuncios financian algunos de nuestros juegos. La página de cada juego en la tienda indica si contiene anuncios.',
      ],
    },
    {
      heading: '¿Por qué no hay ningún anuncio que ver para conseguir una recompensa?',
      paragraphs: [
        'Los anuncios necesitan conexión a Internet, y a veces no hay. Vuelve a intentarlo más tarde.',
      ],
    },
    {
      heading: 'He visto un anuncio pero no he recibido la recompensa. ¿Qué puedo hacer?',
      paragraphs: [
        'Las recompensas solo se dan cuando el anuncio se ha reproducido el tiempo suficiente. Si fue así y falta la recompensa, escríbenos con el nombre del juego y cuándo ocurrió, aproximadamente.',
      ],
    },
    {
      heading: '¿Cómo desactivo los anuncios personalizados?',
      paragraphs: [
        'Toca el icono Unity Data Privacy en un anuncio. Si el juego tiene opciones de anuncios en sus ajustes, también puedes usarlas.',
      ],
    },
    {
      heading: '¿Puedo dejar de compartir cómo juego?',
      paragraphs: [
        'Sí. Si el juego recopila estos datos, sus ajustes tienen un interruptor para ello. Al desactivarlo también se pide que se eliminen los datos, así que hazlo antes de eliminar el juego.',
      ],
    },
    {
      heading: '¿Cómo desactivo el sonido o la vibración?',
      paragraphs: ['Consulta los ajustes del juego.'],
    },
  ],
  outro: ['[Política de privacidad](/privacy/)'],
};
