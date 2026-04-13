import { useState, useEffect, useCallback } from "react";

const BRAND = {
  navy: "#152038",
  orange: "#D4762C",
  cream: "#F5E6C8",
  olive: "#8B9A5B",
  lightBg: "#FAF6F0",
  white: "#FFFFFF",
  darkText: "#2A2A2A",
  mutedText: "#6B7280",
};

const MEMBERS = [
  {
    id: "anahi",
    name: "Anahí",
    business: "EIA Wellness / Esthetics / Visuals",
    valor: "CLARIDAD",
    contexto: "Hoy elegiste una dirección y empezaste a construir tu mensaje desde tu valor. Ese acto de elegir — aunque se sienta incompleto — ya es comunicación. Tu audiencia no necesita que lo tengas todo perfecto. Necesita saber que tú sabes a dónde vas.",
    questions: [
      "¿Cuál fue el negocio que elegiste representar hoy en tu mensaje? ¿Por qué ese y no los otros?",
      "Escribe tu frase Historia → Postura → Promesa tal como quedó al final de la sesión de hoy (aunque no esté perfecta).",
      "¿Qué parte de tu mensaje sentiste más auténtica? ¿Qué parte sientes que todavía no te suena como tú?",
    ],
    reto: "Convierte tu frase de hoy en un contenido real: reel hablando a cámara, post de texto, o audio de WhatsApp. Publícalo o compártelo en el grupo antes del jueves. No lo perfecciones — publícalo.",
    retoProfundo: "Antes de publicar, pregúntate: ¿Esta frase la diría en una conversación real? Si la respuesta es no, cámbiala hasta que sí lo sea.",
  },
  {
    id: "wanda",
    name: "Wanda Bonilla",
    business: "Dielees Sweets & More",
    valor: "FAMILIA",
    contexto: "Llevas 11 años creando momentos de celebración. Hoy pusiste en palabras algo que ya hacías con las manos: crear la mesa donde la familia se reúne. Tu mensaje no es sobre comida — es sobre lo que pasa cuando las personas se juntan. Ese es tu diferenciador.",
    questions: [
      "Escribe tu frase Historia → Postura → Promesa tal como quedó hoy. No la edites — escríbela como salió.",
      "Cuando compartiste tu mensaje en la sala pequeña, ¿qué reacción tuvieron tus compañeras? ¿Qué te dijeron?",
      "¿Cómo se conecta tu valor FAMILIA con la historia que escribiste hoy? ¿Se nota esa conexión en tu frase?",
    ],
    reto: "Graba un reel de 30 segundos contando la historia de UNA celebración que preparaste y lo que sintió el cliente. No menciones los ingredientes. Solo el momento. Compártelo en el grupo antes del jueves.",
    retoProfundo: "Si tu audiencia leyera tu mensaje hoy, ¿sabría que para ti la familia es sagrada? Eso es lo que debe quedar claro.",
  },
  {
    id: "arelis",
    name: "Arelis Rodríguez Ch",
    business: "Marca personal — Belleza, bienestar y salud visual",
    valor: "BIENESTAR INTEGRAL",
    contexto: "Tu reto siempre ha sido encontrar el hilo que conecta tus múltiples líneas. Hoy empezaste a articular ese hilo desde tu historia. El bienestar integral no es un concepto — es el resultado que todas tus clientas buscan cuando llegan a ti, vengan de donde vengan.",
    questions: [
      "Escribe tu frase Historia → Postura → Promesa tal como quedó hoy.",
      "¿Lograste que tu mensaje conectara todas tus líneas de negocio en una sola idea? Si no, ¿cuál línea dominó y por qué?",
      "¿Qué fue lo más difícil de construir tu mensaje hoy? ¿Fue la historia, la postura o la promesa?",
    ],
    reto: "Escribe un post de texto donde cuentes en 3 párrafos: por qué empezaste, qué crees sobre el bienestar de la mujer, y qué ofreces. Usa la fórmula de hoy. Compártelo en el grupo antes del jueves.",
    retoProfundo: "El mensaje que conecta todo no es el que explica todo — es el que hace sentir algo. ¿Tu frase hace sentir algo?",
  },
  {
    id: "liz",
    name: "Liz Jara",
    business: "Mentoría en Transformación Personal y Financiera — Alquimia",
    valor: "COMPROMISO",
    contexto: "Hoy no fue solo una clase de marketing — fue un espejo. Construir tu mensaje en voz alta frente a otras personas es exactamente el tipo de compromiso que tu programa Alquimia necesita de ti. Cada vez que lo compartes, se vuelve más real.",
    questions: [
      "Escribe tu frase Historia → Postura → Promesa tal como quedó hoy.",
      "¿Cómo se siente leer tu mensaje en voz alta? ¿Qué parte te genera incomodidad y por qué?",
      "Tu valor es el COMPROMISO. ¿Tu mensaje de hoy refleja el compromiso que tú misma vives? Sé honesta.",
    ],
    reto: "Esta semana el reto es doble: publica el contenido basado en tu mensaje (reel, post o audio) Y comparte una acción diaria relacionada con Alquimia en el grupo de WhatsApp. 7 días, 7 acciones.",
    retoProfundo: "El mensaje que publiques esta semana no tiene que ser perfecto. Tiene que ser tuyo. La consistencia es el mensaje.",
  },
  {
    id: "misladys",
    name: "Misladys",
    business: "Espazioconproposito — Armonización energética",
    valor: "PAZ",
    contexto: "Hoy construiste un mensaje que traduce lo invisible en algo que cualquiera puede sentir. La armonización energética puede ser difícil de explicar — pero la paz en el hogar la entiende todo el mundo. Ese puente que hiciste hoy es tu mayor activo comunicacional.",
    questions: [
      "Escribe tu frase Historia → Postura → Promesa tal como quedó hoy.",
      "En la sala pequeña, ¿pudieron tus compañeras entender lo que haces sin que usaras palabras técnicas? ¿Qué dijeron?",
      "¿Tu mensaje de hoy lo podría entender alguien que nunca ha escuchado sobre Reiki o energía? Si no, ¿cómo lo simplificarías?",
    ],
    reto: "Graba un video o audio de 60 segundos donde le cuentes a una amiga que no sabe nada de energía QUÉ haces y POR QUÉ. Sin palabras técnicas. Solo el resultado: paz. Compártelo en el grupo antes del jueves.",
    retoProfundo: "No vendes Reiki. Vendes la sensación de llegar a casa y respirar diferente. Eso es lo que tu contenido debe transmitir.",
  },
  {
    id: "mimi",
    name: "Mimi Marianella",
    business: "Mimistar — Construcción + Marketing de afiliados",
    valor: "AUTENTICIDAD",
    contexto: "Hoy fue un momento clave: tuviste que elegir cuál de tus dos mundos lidera tu mensaje. La autenticidad no se puede dividir entre dos direcciones — necesita un centro. Lo que escribiste hoy te da pistas sobre dónde está ese centro.",
    questions: [
      "Escribe tu frase Historia → Postura → Promesa tal como quedó hoy.",
      "Al escribir tu mensaje, ¿cuál de tus dos negocios fue más fácil de conectar con tu historia personal? ¿Por qué?",
      "Si tu audiencia ideal leyera tu mensaje de hoy, ¿podría identificarse con él? ¿A quién le estás hablando realmente?",
    ],
    reto: "Elige UNO de tus dos negocios y publica un contenido esta semana desde ese lugar. El contenido debe comenzar con tu historia, no con el producto. Compártelo en el grupo antes del jueves.",
    retoProfundo: "La autenticidad no es mostrar todo. Es mostrar lo que es verdadero. ¿Qué es lo más verdadero que puedes decir sobre por qué haces lo que haces?",
  },
  {
    id: "floredith",
    name: "Floredith",
    business: "Unique Cleaning Services LLC",
    valor: "RESPETO",
    contexto: "Hoy diste un paso enorme: dejaste de describir tu negocio como un servicio de limpieza y empezaste a describir lo que realmente ofreces — el respeto por el espacio de alguien. Ese cambio de perspectiva es el corazón de tu marca.",
    questions: [
      "Escribe tu frase Historia → Postura → Promesa tal como quedó hoy.",
      "¿Lograste describir lo que el cliente SIENTE cuando llega a su casa después de tu servicio? ¿Cómo lo describiste?",
      "¿Cómo se conecta tu valor RESPETO con la forma en que tratas el espacio de tus clientes? ¿Lo mencionas en tu mensaje?",
    ],
    reto: "Escribe 3 oraciones describiendo tu servicio SIN usar la palabra 'limpieza'. Solo el resultado emocional. Luego conviértelas en un post o reel y compártelo en el grupo antes del jueves.",
    retoProfundo: "Tu cliente no te contrata para limpiar. Te contrata para recuperar su tranquilidad. Ese es el mensaje que diferencia a Unique Cleaning de todas las demás.",
  },
  {
    id: "joanmirse",
    name: "Joanmirse Chacoa",
    business: "Bienestar y efectividad para madres emprendedoras",
    valor: "ENFOQUE",
    contexto: "Aunque no tienes negocio formal todavía, hoy construiste algo más valioso: tu mensaje de origen. El problema que quieres resolver es real y lo viviste en carne propia. Esa historia personal es tu mayor credencial — antes que cualquier certificación.",
    questions: [
      "Escribe tu frase Historia → Postura → Promesa tal como quedó hoy, aunque tu negocio aún no esté definido.",
      "¿Qué parte de tu historia personal usaste para construir tu mensaje? ¿Fue fácil o difícil compartirla?",
      "¿Tu mensaje de hoy le hablaría a una madre emprendedora que está exactamente donde tú estabas antes? ¿Cómo lo sabes?",
    ],
    reto: "Escribe un párrafo contando tu historia de agotamiento y el momento en que encontraste el enfoque. Publícalo como post de texto esta semana. No necesitas tener el negocio listo para empezar a construir tu audiencia. Compártelo en el grupo antes del jueves.",
    retoProfundo: "Las personas no te siguen porque tienes un negocio perfecto. Te siguen porque se ven en tu historia. Empieza a contar la tuya.",
  },
  {
    id: "ady",
    name: "Ady",
    business: "Servicios Financieros — Pólizas, 401k, will & trust",
    valor: "PROTECCIÓN",
    contexto: "Hoy tu mensaje tomó una forma muy poderosa: el de alguien que protege familias latinas no desde un catálogo de productos, sino desde una experiencia personal de dolor y aprendizaje. Esa historia es lo que ningún otro agente financiero puede copiar porque es tuya.",
    questions: [
      "Escribe tu frase Historia → Postura → Promesa tal como quedó hoy.",
      "¿Mencionaste en tu mensaje la situación personal que te llevó a este negocio? ¿Cómo reaccionaron tus compañeras cuando la escucharon?",
      "¿Cómo describes la protección que ofreces sin usar lenguaje técnico de seguros? ¿Qué palabras usaste hoy?",
    ],
    reto: "Graba un audio o video de 60 segundos contándole a una familia hispana POR QUÉ haces lo que haces — desde tu historia personal. No menciones productos ni precios. Solo el por qué. Compártelo en el grupo antes del jueves.",
    retoProfundo: "No vendes seguros. Vendes la tranquilidad de saber que tu familia está protegida si algo pasa. Eso es un legado. Comunícalo así.",
  },
  {
    id: "luisandra",
    name: "Luisandra Rodríguez",
    business: "Comunidad de crecimiento personal y marketing digital",
    valor: "CONFIANZA",
    contexto: "Hoy fue el día en que dejaste de hablar como aprendiz y empezaste a hablar como guía. Dos años de recorrido te dan autoridad. El mensaje que construiste hoy debe reflejar esa transición — de 'estoy aprendiendo contigo' a 'ya caminé este camino y te muestro cómo'.",
    questions: [
      "Escribe tu frase Historia → Postura → Promesa tal como quedó hoy.",
      "¿Tu mensaje de hoy suena como el de una experta o como el de alguien que todavía está dudando? ¿Qué palabras delataron esa duda?",
      "¿Qué logro concreto de estos 2 años incluiste (o deberías incluir) en tu mensaje para darle credibilidad?",
    ],
    reto: "Escribe y publica un post esta semana presentándote como EXPERTA. Menciona algo que hayas logrado, algo que enseñas, y a quién ayudas. Sin frases como 'todavía estoy aprendiendo'. Compártelo en el grupo antes del jueves.",
    retoProfundo: "La confianza no se pide — se declara. Esta semana, declárala.",
  },
  {
    id: "desiree",
    name: "Desiree Castañeda",
    business: "Franquicia Personal Rent A House — Venezuela",
    valor: "CONFIANZA",
    contexto: "Cinco años en bienes raíces te dan algo que no se improvisa: una reputación construida caso a caso. Hoy el reto fue articular ese diferenciador en palabras. La confianza que transmites no puede quedarse solo en la experiencia en vivo — tiene que verse en tu contenido digital.",
    questions: [
      "Escribe tu frase Historia → Postura → Promesa tal como quedó hoy.",
      "¿Qué hace diferente tu acompañamiento al de otros asesores de Rent A House? ¿Lograste capturarlo en tu mensaje?",
      "Si alguien te ve en redes sociales por primera vez hoy, ¿siente que puede confiar en ti? ¿Qué debe cambiar en tu mensaje para que eso ocurra?",
    ],
    reto: "Escribe 3 razones por las que un cliente debería elegirte A TI — razones que solo apliquen a Desiree Castañeda, no a Rent A House en general. Conviértelas en un post o reel y compártelo en el grupo antes del jueves.",
    retoProfundo: "En bienes raíces la gente no compra una propiedad — compra la certeza de que está tomando la mejor decisión. Tu mensaje debe hacer sentir esa certeza.",
  },
  {
    id: "mayra",
    name: "Mayra",
    business: "En desarrollo",
    valor: "VALORES COMO BRÚJULA",
    contexto: "Esta semana diste el ejemplo más poderoso del grupo: usaste lo aprendido en clase para ayudar a tu esposo a tomar una decisión difícil desde sus valores. Eso no es teoría — es la prueba de que lo que aprendes aquí cambia vidas reales. Ese testimonio ya es parte de tu mensaje.",
    questions: [
      "Escribe tu frase Historia → Postura → Promesa tal como quedó hoy en clase.",
      "La historia que viviste con tu esposo esta semana es un testimonio poderoso. ¿Cómo podrías incorporarla en tu mensaje de marca?",
      "¿Qué aprendiste sobre ti misma al construir tu mensaje hoy? ¿Qué parte fue más fácil de lo que esperabas?",
    ],
    reto: "Comparte en el grupo (audio, texto o video) la historia de cómo los valores que aprendiste aquí impactaron una decisión real en tu vida esta semana. Eso ya es contenido. Eso ya es tu mensaje.",
    retoProfundo: "Tu testimonio de esta semana es exactamente lo que otras mujeres necesitan escuchar para entender por qué esto importa. No lo guardes — compártelo.",
  },
];

const SCREENS = { SELECT: "select", HOMEWORK: "homework", ADMIN: "admin" };

async function loadResponses(memberId) {
  try {
    const result = await window.storage.get(`clase2:${memberId}`);
    if (!result || !result.value || result.value === "") return null;
    const parsed = JSON.parse(result.value);
    if (!parsed || Object.keys(parsed).length === 0) return null;
    return parsed;
  } catch { return null; }
}

async function saveResponses(memberId, data) {
  try {
    await window.storage.set(`clase2:${memberId}`, JSON.stringify(data));
    return true;
  } catch { return false; }
}

async function loadAllResponses() {
  const all = {};
  for (const m of MEMBERS) {
    const r = await loadResponses(m.id);
    if (r) all[m.id] = r;
  }
  return all;
}

function Header({ screen, onBack, onAdmin }) {
  return (
    <div style={{ background: BRAND.navy, padding: "16px 24px", display: "flex", alignItems: "center", justifyContent: "space-between", position: "sticky", top: 0, zIndex: 50 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        {screen !== SCREENS.SELECT && (
          <button onClick={onBack} style={{ background: "none", border: "none", color: BRAND.cream, fontSize: 20, cursor: "pointer", padding: "4px 8px" }}>←</button>
        )}
        <div>
          <div style={{ color: BRAND.orange, fontWeight: 700, fontSize: 16, letterSpacing: 1 }}>MENTES ABUNDANTES</div>
          <div style={{ color: BRAND.cream, fontSize: 11, opacity: 0.8, marginTop: 2 }}>Tu Voz Antes que Tu Nicho</div>
        </div>
      </div>
      {screen === SCREENS.SELECT && (
        <button onClick={onAdmin} style={{ background: BRAND.orange, border: "none", color: BRAND.white, fontSize: 11, padding: "6px 12px", borderRadius: 6, cursor: "pointer", fontWeight: 600 }}>
          📊 Ver Respuestas
        </button>
      )}
    </div>
  );
}

function MemberCard({ member, hasResponse, onClick }) {
  return (
    <button onClick={onClick} style={{
      width: "100%", textAlign: "left", background: BRAND.white,
      border: `1px solid ${hasResponse ? BRAND.olive : "#E5E7EB"}`,
      borderRadius: 12, padding: "16px 20px", cursor: "pointer",
      boxShadow: "0 1px 3px rgba(0,0,0,0.06)", position: "relative", overflow: "hidden",
    }}
      onMouseOver={e => e.currentTarget.style.transform = "translateY(-2px)"}
      onMouseOut={e => e.currentTarget.style.transform = "translateY(0)"}
    >
      {hasResponse && (
        <div style={{ position: "absolute", top: 12, right: 12, background: BRAND.olive, color: BRAND.white, fontSize: 10, padding: "3px 8px", borderRadius: 10, fontWeight: 600 }}>✓ Completada</div>
      )}
      <div style={{ fontWeight: 700, fontSize: 16, color: BRAND.navy, marginBottom: 4 }}>{member.name}</div>
      <div style={{ fontSize: 13, color: BRAND.mutedText, marginBottom: 8 }}>{member.business}</div>
      <span style={{ background: BRAND.cream, color: BRAND.navy, fontSize: 11, padding: "3px 10px", borderRadius: 6, fontWeight: 600 }}>
        Valor: {member.valor}
      </span>
    </button>
  );
}

function SelectScreen({ onSelect, completedIds }) {
  return (
    <div style={{ maxWidth: 600, margin: "0 auto", padding: "24px 16px" }}>
      <div style={{ background: BRAND.navy, borderRadius: 14, padding: "18px 20px", marginBottom: 20 }}>
        <div style={{ fontSize: 11, color: BRAND.orange, fontWeight: 700, letterSpacing: 1, marginBottom: 10 }}>EL HILO DEL PROGRAMA</div>
        <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
          {[
            { n: "Clase 1", t: "Valores", done: true },
            { n: "Clase 2", t: "Tu Mensaje", active: true },
            { n: "Clase 3", t: "Propósito", done: false },
            { n: "Clase 4", t: "Marca Personal", done: false },
          ].map((c, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <div style={{
                background: c.active ? BRAND.orange : c.done ? BRAND.olive : "transparent",
                border: `1px solid ${c.active ? BRAND.orange : c.done ? BRAND.olive : BRAND.cream + "40"}`,
                borderRadius: 8, padding: "5px 12px",
              }}>
                <div style={{ fontSize: 9, color: c.active ? BRAND.navy : BRAND.cream, opacity: 0.75, fontWeight: 600 }}>{c.n}</div>
                <div style={{ fontSize: 12, color: c.active ? BRAND.navy : BRAND.cream, fontWeight: c.active ? 700 : 400 }}>{c.t}</div>
              </div>
              {i < 3 && <div style={{ color: BRAND.cream, opacity: 0.3, fontSize: 16 }}>→</div>}
            </div>
          ))}
        </div>
      </div>

      <div style={{ textAlign: "center", marginBottom: 24 }}>
        <div style={{ fontSize: 11, color: BRAND.orange, fontWeight: 700, letterSpacing: 1, marginBottom: 6 }}>CLASE 2 — TAREA</div>
        <h1 style={{ fontSize: 22, color: BRAND.navy, fontWeight: 700, margin: "0 0 8px" }}>Tu Mensaje de Marca</h1>
        <p style={{ fontSize: 14, color: BRAND.mutedText, margin: 0 }}>Selecciona tu nombre para completar tu tarea personalizada</p>
      </div>

      <div style={{ background: `${BRAND.olive}15`, border: `1px solid ${BRAND.olive}30`, borderRadius: 12, padding: "14px 16px", marginBottom: 20 }}>
        <div style={{ fontSize: 11, fontWeight: 700, color: BRAND.olive, marginBottom: 6 }}>LO QUE CONSTRUISTE HOY</div>
        <p style={{ fontSize: 13, color: BRAND.darkText, margin: 0, lineHeight: 1.6 }}>
          Historia → Postura → Promesa. Esos tres pilares son el corazón de tu comunicación. Esta tarea te ayuda a afinarlo y convertirlo en contenido real antes del jueves.
        </p>
      </div>

      <div style={{ display: "grid", gap: 12 }}>
        {MEMBERS.map(m => (
          <MemberCard key={m.id} member={m} hasResponse={completedIds.has(m.id)} onClick={() => onSelect(m)} />
        ))}
      </div>

      <div style={{ textAlign: "center", marginTop: 24, padding: "16px", background: `${BRAND.orange}10`, borderRadius: 12, border: `1px solid ${BRAND.orange}30` }}>
        <p style={{ fontSize: 13, color: BRAND.orange, fontWeight: 600, margin: "0 0 4px" }}>Fecha límite: Jueves antes de la próxima sesión</p>
        <p style={{ fontSize: 12, color: BRAND.mutedText, margin: 0 }}>Comparte tu contenido en el grupo de WhatsApp</p>
      </div>
    </div>
  );
}

function Section({ emoji, title, children }) {
  return (
    <div style={{ marginBottom: 24, background: BRAND.white, borderRadius: 14, padding: "20px", boxShadow: "0 1px 4px rgba(0,0,0,0.05)", border: "1px solid #F0F0F0" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14 }}>
        <span style={{ fontSize: 18 }}>{emoji}</span>
        <h2 style={{ fontSize: 17, fontWeight: 700, color: BRAND.navy, margin: 0 }}>{title}</h2>
      </div>
      {children}
    </div>
  );
}

function HomeworkScreen({ member }) {
  const [responses, setResponses] = useState({ q0: "", q1: "", q2: "", reto: "", contenidoTipo: "", contenidoUrl: "" });
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    loadResponses(member.id).then(data => {
      if (data) setResponses(data);
      setLoaded(true);
    });
  }, [member.id]);

  const update = (key, val) => { setResponses(prev => ({ ...prev, [key]: val })); setSaved(false); };

  const handleSave = async () => {
    setSaving(true);
    await saveResponses(member.id, responses);
    setSaving(false); setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  if (!loaded) return <div style={{ textAlign: "center", padding: 40, color: BRAND.mutedText }}>Cargando...</div>;

  const inputStyle = {
    width: "100%", border: "1px solid #E5E7EB", borderRadius: 10, padding: "12px 14px",
    fontSize: 14, fontFamily: "inherit", resize: "vertical", minHeight: 90,
    outline: "none", boxSizing: "border-box", lineHeight: 1.6, background: BRAND.white,
  };

  return (
    <div style={{ maxWidth: 640, margin: "0 auto", padding: "20px 16px 100px" }}>

      {/* Header card */}
      <div style={{ background: BRAND.navy, borderRadius: 16, padding: "24px 20px", marginBottom: 20, position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: -20, right: -20, width: 100, height: 100, borderRadius: "50%", background: BRAND.orange, opacity: 0.1 }} />
        <div style={{ fontSize: 12, color: BRAND.orange, fontWeight: 600, letterSpacing: 1, marginBottom: 6 }}>CLASE 2 — TU MENSAJE DE MARCA</div>
        <div style={{ fontSize: 24, color: BRAND.white, fontWeight: 700, marginBottom: 4 }}>{member.name}</div>
        <div style={{ fontSize: 14, color: BRAND.cream, opacity: 0.85 }}>{member.business}</div>
        <div style={{ marginTop: 12, display: "inline-block", background: `${BRAND.orange}30`, padding: "4px 12px", borderRadius: 8 }}>
          <span style={{ fontSize: 12, color: BRAND.orange, fontWeight: 600 }}>Valor: {member.valor}</span>
        </div>
      </div>

      {/* Hilo */}
      <div style={{ background: `${BRAND.olive}12`, border: `1px solid ${BRAND.olive}30`, borderRadius: 12, padding: "14px 16px", marginBottom: 20 }}>
        <div style={{ fontSize: 10, fontWeight: 700, color: BRAND.olive, letterSpacing: 1, marginBottom: 8 }}>TU HILO EN EL PROGRAMA</div>
        <div style={{ display: "flex", gap: 6, alignItems: "center", flexWrap: "wrap" }}>
          {[
            { label: "✓ Clase 1: Valores", bg: BRAND.olive, color: BRAND.white },
            { label: "← Aquí: Tu Mensaje", bg: BRAND.orange, color: BRAND.white },
            { label: "Clase 3: Propósito", bg: "#E5E7EB", color: BRAND.mutedText },
            { label: "Clase 4: Marca", bg: "#E5E7EB", color: BRAND.mutedText },
          ].map((item, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <span style={{ background: item.bg, color: item.color, fontSize: 11, fontWeight: 600, padding: "4px 10px", borderRadius: 6 }}>{item.label}</span>
              {i < 3 && <span style={{ color: BRAND.mutedText, fontSize: 12 }}>→</span>}
            </div>
          ))}
        </div>
      </div>

      {/* Contexto */}
      <Section emoji="🔍" title="Dónde Estás Hoy">
        <p style={{ fontSize: 14, color: BRAND.darkText, lineHeight: 1.7, margin: 0 }}>{member.contexto}</p>
      </Section>

      {/* Fórmula recordatorio */}
      <Section emoji="📐" title="La Fórmula de Hoy">
        <div style={{ background: BRAND.cream, borderRadius: 12, padding: "16px 18px", marginBottom: 10 }}>
          {[
            { label: "Historia", text: "Empecé [negocio] porque [razón personal].", color: BRAND.navy },
            { label: "Postura", text: "Creo que [lo que crees sobre tu industria].", color: BRAND.orange },
            { label: "Promesa", text: "Si tú también [problema], [promesa / invitación].", color: BRAND.olive },
          ].map((p, i) => (
            <div key={i} style={{ display: "flex", gap: 10, alignItems: "flex-start", marginBottom: i < 2 ? 10 : 0 }}>
              <span style={{ background: p.color, color: BRAND.white, fontSize: 10, fontWeight: 700, padding: "3px 8px", borderRadius: 6, flexShrink: 0, marginTop: 2 }}>{p.label}</span>
              <p style={{ fontSize: 13, color: BRAND.darkText, margin: 0, lineHeight: 1.5, fontStyle: "italic" }}>{p.text}</p>
            </div>
          ))}
        </div>
        <p style={{ fontSize: 12, color: BRAND.mutedText, margin: 0, lineHeight: 1.5 }}>Esta no es una fórmula rígida — es un mapa. Ajústala hasta que suene como tú.</p>
      </Section>

      {/* Preguntas */}
      <Section emoji="💭" title="Preguntas de Reflexión">
        {member.questions.map((q, i) => (
          <div key={i} style={{ marginBottom: 20 }}>
            <div style={{ display: "flex", gap: 10, marginBottom: 8 }}>
              <span style={{ background: BRAND.orange, color: BRAND.white, width: 24, height: 24, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 700, flexShrink: 0, marginTop: 1 }}>{i + 1}</span>
              <p style={{ fontSize: 14, color: BRAND.navy, fontWeight: 600, margin: 0, lineHeight: 1.5 }}>{q}</p>
            </div>
            <textarea
              style={inputStyle}
              value={responses[`q${i}`]}
              onChange={e => update(`q${i}`, e.target.value)}
              placeholder="Escribe tu respuesta aquí..."
              onFocus={e => e.target.style.borderColor = BRAND.orange}
              onBlur={e => e.target.style.borderColor = "#E5E7EB"}
            />
          </div>
        ))}
      </Section>

      {/* Reto */}
      <Section emoji="🎯" title="Tu Reto de la Semana">
        <div style={{ background: `${BRAND.olive}15`, border: `1px solid ${BRAND.olive}40`, borderRadius: 12, padding: "16px 18px", marginBottom: 10 }}>
          <p style={{ fontSize: 14, color: BRAND.navy, fontWeight: 600, margin: 0, lineHeight: 1.6 }}>{member.reto}</p>
        </div>
        <div style={{ background: `${BRAND.navy}08`, border: `1px solid ${BRAND.navy}15`, borderRadius: 10, padding: "12px 14px", marginBottom: 14 }}>
          <p style={{ fontSize: 12, color: BRAND.navy, margin: 0, lineHeight: 1.6, fontStyle: "italic" }}>💡 {member.retoProfundo}</p>
        </div>
        <textarea
          style={{ ...inputStyle, minHeight: 100 }}
          value={responses.reto}
          onChange={e => update("reto", e.target.value)}
          placeholder="¿Qué contenido vas a crear? ¿Cómo lo vas a hacer? Escribe tu plan aquí..."
          onFocus={e => e.target.style.borderColor = BRAND.olive}
          onBlur={e => e.target.style.borderColor = "#E5E7EB"}
        />
      </Section>

      {/* Contenido publicado */}
      <Section emoji="📲" title="Tu Contenido (cuando lo publiques)">
        <p style={{ fontSize: 13, color: BRAND.mutedText, margin: "0 0 14px", lineHeight: 1.5 }}>
          Cuando publiques tu contenido esta semana, regresa aquí y comparte los detalles:
        </p>
        <div style={{ marginBottom: 14 }}>
          <label style={{ fontSize: 13, fontWeight: 600, color: BRAND.navy, display: "block", marginBottom: 8 }}>¿Qué tipo de contenido creaste?</label>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {["Reel", "Post de texto", "Audio de WhatsApp", "Video", "Historia"].map(tipo => (
              <button key={tipo} onClick={() => update("contenidoTipo", tipo)} style={{
                padding: "8px 14px", borderRadius: 20, fontSize: 12, cursor: "pointer", fontWeight: 600,
                background: responses.contenidoTipo === tipo ? BRAND.orange : "transparent",
                color: responses.contenidoTipo === tipo ? BRAND.white : BRAND.mutedText,
                border: `1px solid ${responses.contenidoTipo === tipo ? BRAND.orange : "#E5E7EB"}`,
              }}>
                {tipo}
              </button>
            ))}
          </div>
        </div>
        <div>
          <label style={{ fontSize: 13, fontWeight: 600, color: BRAND.navy, display: "block", marginBottom: 6 }}>Link del contenido publicado (opcional):</label>
          <input
            style={{ ...inputStyle, minHeight: "auto", padding: "10px 14px" }}
            value={responses.contenidoUrl}
            onChange={e => update("contenidoUrl", e.target.value)}
            placeholder="https://instagram.com/p/... o link del reel"
            onFocus={e => e.target.style.borderColor = BRAND.orange}
            onBlur={e => e.target.style.borderColor = "#E5E7EB"}
          />
        </div>
      </Section>

      {/* Save */}
      <div style={{ position: "fixed", bottom: 0, left: 0, right: 0, background: "linear-gradient(transparent, white 30%)", padding: "20px 16px 16px", zIndex: 40 }}>
        <div style={{ maxWidth: 640, margin: "0 auto" }}>
          <button onClick={handleSave} disabled={saving} style={{
            width: "100%", padding: "16px", borderRadius: 14, border: "none", fontWeight: 700, fontSize: 16,
            cursor: saving ? "wait" : "pointer",
            background: saved ? BRAND.olive : BRAND.orange, color: BRAND.white,
            boxShadow: "0 4px 12px rgba(212,118,44,0.3)",
          }}>
            {saving ? "Guardando..." : saved ? "✓ ¡Guardado con éxito!" : "💾 Guardar Mis Respuestas"}
          </button>
        </div>
      </div>
    </div>
  );
}

function AdminScreen() {
  const [allData, setAllData] = useState({});
  const [loading, setLoading] = useState(true);
  const [expanded, setExpanded] = useState(null);
  const [copied, setCopied] = useState(false);
  const [showReset, setShowReset] = useState(false);

  useEffect(() => {
    loadAllResponses().then(data => { setAllData(data); setLoading(false); });
  }, []);

  const generateCSV = useCallback(() => {
    const headers = ["Nombre", "Negocio", "Valor", "Pregunta 1", "Pregunta 2", "Pregunta 3", "Plan de Contenido", "Tipo de Contenido", "Link Publicado"];
    const esc = v => '"' + (v || "").replace(/"/g, '""').replace(/\n/g, " ") + '"';
    const rows = MEMBERS.filter(m => allData[m.id]).map(m => {
      const d = allData[m.id];
      return [m.name, m.business, m.valor, d.q0, d.q1, d.q2, d.reto, d.contenidoTipo, d.contenidoUrl].map(esc).join(",");
    });
    return headers.join(",") + "\n" + rows.join("\n");
  }, [allData]);

  const handleCopyCSV = () => {
    const csv = generateCSV();
    navigator.clipboard.writeText(csv).then(() => { setCopied(true); setTimeout(() => setCopied(false), 3000); })
      .catch(() => {
        const ta = document.createElement("textarea");
        ta.value = csv; document.body.appendChild(ta); ta.select(); document.execCommand("copy"); document.body.removeChild(ta);
        setCopied(true); setTimeout(() => setCopied(false), 3000);
      });
  };

  const handleDownloadCSV = () => {
    const csv = "\uFEFF" + generateCSV();
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = "Respuestas_Clase2_Mensaje_Marca.csv"; a.click();
    URL.revokeObjectURL(url);
  };

  const handleResetAll = async () => {
    for (const m of MEMBERS) {
      try { await window.storage.set(`clase2:${m.id}`, ""); } catch {}
      try { await window.storage.delete(`clase2:${m.id}`); } catch {}
    }
    setAllData({}); setShowReset(false);
  };

  if (loading) return <div style={{ textAlign: "center", padding: 40, color: BRAND.mutedText }}>Cargando respuestas...</div>;

  const completedCount = Object.keys(allData).length;
  const conContenido = Object.values(allData).filter(d => d.contenidoTipo).length;

  return (
    <div style={{ maxWidth: 640, margin: "0 auto", padding: "20px 16px" }}>
      <div style={{ textAlign: "center", marginBottom: 20 }}>
        <h1 style={{ fontSize: 20, color: BRAND.navy, margin: "0 0 4px" }}>Panel — Clase 2</h1>
        <p style={{ fontSize: 14, color: BRAND.mutedText, margin: "0 0 12px" }}>{completedCount} de {MEMBERS.length} han respondido · {conContenido} publicaron contenido</p>
        <div style={{ height: 6, background: "#E5E7EB", borderRadius: 3, overflow: "hidden" }}>
          <div style={{ height: "100%", width: `${(completedCount / MEMBERS.length) * 100}%`, background: BRAND.olive, borderRadius: 3, transition: "width 0.5s" }} />
        </div>
      </div>

      <div style={{ display: "flex", gap: 10, marginBottom: 16 }}>
        <button onClick={handleDownloadCSV} style={{ flex: 1, padding: "12px 16px", borderRadius: 10, border: "none", background: BRAND.navy, color: BRAND.white, fontWeight: 600, fontSize: 13, cursor: "pointer" }}>
          📥 Descargar CSV
        </button>
        <button onClick={handleCopyCSV} style={{ flex: 1, padding: "12px 16px", borderRadius: 10, border: "none", background: copied ? BRAND.olive : BRAND.orange, color: BRAND.white, fontWeight: 600, fontSize: 13, cursor: "pointer", transition: "background 0.3s" }}>
          {copied ? "✓ ¡Copiado!" : "📋 Copiar para Sheets"}
        </button>
      </div>

      {MEMBERS.map(m => {
        const data = allData[m.id];
        const isExpanded = expanded === m.id;
        return (
          <div key={m.id} style={{ marginBottom: 10, borderRadius: 12, overflow: "hidden", border: `1px solid ${data ? BRAND.olive + "60" : "#E5E7EB"}` }}>
            <button onClick={() => setExpanded(isExpanded ? null : m.id)} style={{
              width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center",
              background: data ? `${BRAND.olive}10` : BRAND.white, border: "none", padding: "14px 18px", cursor: "pointer", textAlign: "left",
            }}>
              <div>
                <span style={{ fontWeight: 700, fontSize: 15, color: BRAND.navy }}>{m.name}</span>
                <span style={{ fontSize: 12, color: BRAND.mutedText, marginLeft: 8 }}>{m.valor}</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                {data
                  ? <span style={{ fontSize: 11, color: BRAND.olive, fontWeight: 600, background: `${BRAND.olive}20`, padding: "3px 8px", borderRadius: 6 }}>✓ Completada</span>
                  : <span style={{ fontSize: 11, color: BRAND.mutedText, background: "#F3F4F6", padding: "3px 8px", borderRadius: 6 }}>Pendiente</span>
                }
                {data?.contenidoTipo && (
                  <span style={{ fontSize: 11, color: BRAND.orange, fontWeight: 600, background: `${BRAND.orange}15`, padding: "3px 8px", borderRadius: 6 }}>{data.contenidoTipo}</span>
                )}
                <span style={{ fontSize: 14, color: BRAND.mutedText, transform: isExpanded ? "rotate(180deg)" : "rotate(0)", transition: "transform 0.2s" }}>▼</span>
              </div>
            </button>
            {isExpanded && data && (
              <div style={{ padding: "16px 18px", background: BRAND.white, borderTop: "1px solid #F0F0F0" }}>
                {m.questions.map((q, i) => (
                  <div key={i} style={{ marginBottom: 14 }}>
                    <div style={{ fontSize: 12, color: BRAND.orange, fontWeight: 600, marginBottom: 4 }}>Pregunta {i + 1}</div>
                    <div style={{ fontSize: 12, color: BRAND.mutedText, marginBottom: 4 }}>{q}</div>
                    <div style={{ fontSize: 14, color: BRAND.darkText, background: BRAND.lightBg, padding: "10px 12px", borderRadius: 8, lineHeight: 1.6 }}>
                      {data[`q${i}`] || <em style={{ color: "#CCC" }}>Sin respuesta</em>}
                    </div>
                  </div>
                ))}
                {data.reto && (
                  <div style={{ marginBottom: 14 }}>
                    <div style={{ fontSize: 12, color: BRAND.olive, fontWeight: 600, marginBottom: 4 }}>Plan de Contenido</div>
                    <div style={{ fontSize: 14, color: BRAND.darkText, background: `${BRAND.olive}10`, padding: "10px 12px", borderRadius: 8, lineHeight: 1.6 }}>{data.reto}</div>
                  </div>
                )}
                {(data.contenidoTipo || data.contenidoUrl) && (
                  <div style={{ background: BRAND.cream, padding: "12px 14px", borderRadius: 10, marginTop: 8 }}>
                    <div style={{ fontSize: 12, fontWeight: 700, color: BRAND.navy, marginBottom: 6 }}>Contenido Publicado</div>
                    {data.contenidoTipo && <div style={{ fontSize: 13, color: BRAND.darkText, marginBottom: 4 }}><strong>Formato:</strong> {data.contenidoTipo}</div>}
                    {data.contenidoUrl && (
                      <div style={{ fontSize: 13 }}>
                        <strong style={{ color: BRAND.darkText }}>Link: </strong>
                        <a href={data.contenidoUrl} target="_blank" rel="noreferrer" style={{ color: BRAND.orange }}>{data.contenidoUrl}</a>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}
            {isExpanded && !data && (
              <div style={{ padding: "20px", background: BRAND.white, textAlign: "center", borderTop: "1px solid #F0F0F0" }}>
                <p style={{ fontSize: 14, color: BRAND.mutedText, margin: 0 }}>Aún no ha enviado respuestas</p>
              </div>
            )}
          </div>
        );
      })}

      <div style={{ marginTop: 24, textAlign: "center" }}>
        {!showReset ? (
          <button onClick={() => setShowReset(true)} style={{ padding: "10px 20px", borderRadius: 8, border: "1px solid #E5E7EB", background: BRAND.white, color: "#EF4444", fontSize: 12, cursor: "pointer" }}>
            🗑 Limpiar todas las respuestas
          </button>
        ) : (
          <div style={{ background: "#FEF2F2", border: "1px solid #FECACA", borderRadius: 10, padding: 16 }}>
            <p style={{ fontSize: 13, color: "#DC2626", fontWeight: 600, margin: "0 0 12px" }}>¿Estás segura? Esto borrará TODAS las respuestas de la Clase 2.</p>
            <div style={{ display: "flex", gap: 10, justifyContent: "center" }}>
              <button onClick={handleResetAll} style={{ padding: "10px 24px", borderRadius: 8, border: "none", background: "#DC2626", color: BRAND.white, fontSize: 13, fontWeight: 600, cursor: "pointer" }}>Sí, borrar todo</button>
              <button onClick={() => setShowReset(false)} style={{ padding: "10px 24px", borderRadius: 8, border: "1px solid #E5E7EB", background: BRAND.white, color: BRAND.mutedText, fontSize: 13, cursor: "pointer" }}>Cancelar</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function App() {
  const [screen, setScreen] = useState(SCREENS.SELECT);
  const [selectedMember, setSelectedMember] = useState(null);
  const [completedIds, setCompletedIds] = useState(new Set());

  useEffect(() => {
    loadAllResponses().then(data => setCompletedIds(new Set(Object.keys(data))));
  }, []);

  const handleSelect = member => { setSelectedMember(member); setScreen(SCREENS.HOMEWORK); };
  const handleBack = () => {
    setScreen(SCREENS.SELECT); setSelectedMember(null);
    loadAllResponses().then(data => setCompletedIds(new Set(Object.keys(data))));
  };

  return (
    <div style={{ minHeight: "100vh", background: BRAND.lightBg, fontFamily: "'Nunito Sans', 'Segoe UI', sans-serif" }}>
      <link href="https://fonts.googleapis.com/css2?family=Nunito+Sans:wght@400;600;700;800&display=swap" rel="stylesheet" />
      <Header screen={screen} onBack={handleBack} onAdmin={() => setScreen(SCREENS.ADMIN)} />
      {screen === SCREENS.SELECT && <SelectScreen onSelect={handleSelect} completedIds={completedIds} />}
      {screen === SCREENS.HOMEWORK && selectedMember && <HomeworkScreen member={selectedMember} />}
      {screen === SCREENS.ADMIN && <AdminScreen />}
    </div>
  );
}
