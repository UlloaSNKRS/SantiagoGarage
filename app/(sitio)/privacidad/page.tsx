import type { Metadata } from "next";
import Link from "next/link";
import { compartir } from "@/lib/compartir";
import { DIRECCION, EMAIL_CONTACTO, TELEFONO_VISIBLE, WA_URL } from "@/lib/site";
import { DIAS_GUARDAR_FOTOS } from "@/lib/agenda";

export const metadata: Metadata = {
  title: "Política de privacidad",
  description:
    "Cómo Santiago Garage trata los datos personales que entregas al agendar una hora o pedir una cotización en santiagogarage.cl.",
  alternates: { canonical: "/privacidad" },
  ...compartir(
    "/privacidad",
    "Política de privacidad | Santiago Garage",
    "Qué datos recibimos en santiagogarage.cl, para qué los usamos y cómo ejercer tus derechos.",
  ),
};

/** Cambiar esta fecha cada vez que cambie el texto. */
const ACTUALIZADA = "31 de diciembre de 2026";

const ROJO = "#D0021B";
const GRIS = "#4B5563";

function Seccion({ n, titulo, children }: { n: number; titulo: string; children: React.ReactNode }) {
  return (
    <section className="py-8" style={{ borderTop: "1px solid #E8E6E1" }}>
      <h2 className="font-display font-bold text-[20px] sm:text-[22px] mb-4" style={{ letterSpacing: "-0.3px" }}>
        <span style={{ color: ROJO }}>{n}.</span> {titulo}
      </h2>
      <div className="flex flex-col gap-3 text-[16px]" style={{ color: GRIS, lineHeight: 1.7 }}>
        {children}
      </div>
    </section>
  );
}

function Lista({ items }: { items: React.ReactNode[] }) {
  return (
    <ul className="flex flex-col gap-2 pl-5" style={{ listStyle: "disc" }}>
      {items.map((x, i) => <li key={i}>{x}</li>)}
    </ul>
  );
}

const enlace = "underline underline-offset-4 font-semibold";
const fuerte = { color: "#16181D" } as const;

export default function Privacidad() {
  return (
    <div className="px-5 sm:px-10 pb-24" style={{ paddingTop: 132 }}>
      <article className="max-w-[760px] mx-auto">
        <p className="font-display text-[13px] font-medium tracking-[3px] uppercase mb-4" style={{ color: ROJO }}>
          Santiago Garage
        </p>
        <h1 className="font-display font-bold uppercase mb-5" style={{ fontSize: "clamp(36px,5vw,60px)", lineHeight: 1.05, letterSpacing: "-1.5px" }}>
          Política de privacidad
        </h1>
        <p className="text-[17px] font-light mb-2" style={{ color: "#6B7280", lineHeight: 1.7 }}>
          Aquí explicamos qué datos personales recibimos en santiagogarage.cl, para qué los usamos, con quién se
          comparten y cómo puedes pedir que los revisemos, corrijamos o eliminemos.
        </p>
        <p className="text-[14px] mb-10" style={{ color: "#9CA3AF" }}>Última actualización: {ACTUALIZADA}</p>

        <Seccion n={1} titulo="Quién es responsable de tus datos">
          <p>
            <strong style={fuerte}>Santiago Garage SpA</strong>, taller de desabolladura y pintura automotriz, ubicado en {DIRECCION}.
          </p>
          <p>
            Para cualquier consulta sobre tus datos escríbenos a{" "}
            <a href={`mailto:${EMAIL_CONTACTO}`} className={enlace} style={fuerte}>{EMAIL_CONTACTO}</a>{" "}
            o al WhatsApp{" "}
            <a href={WA_URL} target="_blank" rel="noopener noreferrer" className={enlace} style={fuerte}>{TELEFONO_VISIBLE}</a>.
          </p>
        </Seccion>

        <Seccion n={2} titulo="Qué datos recibimos">
          <p>Solo los que tú nos entregas al usar el sitio:</p>
          <Lista
            items={[
              <><strong style={fuerte}>Al agendar una hora:</strong> nombre, teléfono, correo electrónico, marca, modelo y patente del auto, compañía aseguradora y número de siniestro (si corresponde), tu comentario y las fotos del daño que decidas subir.</>,
              <><strong style={fuerte}>Al pedir una cotización:</strong> nombre, teléfono, correo (opcional), auto y mensaje. El formulario abre WhatsApp con tu mensaje ya escrito.</>,
              <><strong style={fuerte}>Si nos escribes directamente</strong> por WhatsApp o correo: lo que tú decidas contarnos.</>,
              <><strong style={fuerte}>Datos técnicos:</strong> tu dirección IP se usa en el momento para proteger el sitio contra abusos (por ejemplo, limitar envíos repetidos de formularios). No la usamos para identificarte ni para publicidad.</>,
            ]}
          />
          <p>
            No pedimos datos sensibles. Te pedimos no incluir en los comentarios ni en las fotos información que no sea
            necesaria para evaluar tu auto.
          </p>
        </Seccion>

        <Seccion n={3} titulo="Para qué los usamos">
          <Lista
            items={[
              "Agendar, confirmar, reprogramar o cancelar tu hora, y enviarte la confirmación por correo.",
              "Recordarte tu hora por WhatsApp el día anterior, cuando ese servicio está activo, y recibir tu respuesta (confirmar o cancelar).",
              "Responder tu solicitud de cotización y preparar el presupuesto.",
              "Evaluar el daño de tu auto con las fotos que subes, antes de que vengas al taller.",
              "Gestionar el trabajo con tu compañía de seguros, cuando la atención es por un siniestro.",
              "Mantener el sitio seguro y funcionando.",
            ]}
          />
          <p>
            No vendemos ni arrendamos tus datos, y no los usamos para enviarte publicidad sin que nos lo pidas.
          </p>
        </Seccion>

        <Seccion n={4} titulo="Por qué podemos usarlos">
          <p>
            Tratamos tus datos porque tú nos los entregas para pedir un servicio: los necesitamos para darte la hora,
            responder tu cotización y hacer el trabajo. Cuando hay un siniestro, también para cumplir lo que exige su
            tramitación con la aseguradora. Además, cumplimos las obligaciones legales del taller, por ejemplo, las
            tributarias.
          </p>
          <p>
            Todo esto se rige por la ley chilena de protección de datos personales (Ley N° 19.628, con las
            modificaciones de la Ley N° 21.719).
          </p>
        </Seccion>

        <Seccion n={5} titulo="Con quién se comparten">
          <p>Para que el sitio funcione usamos servicios de terceros que tratan los datos solo por encargo nuestro:</p>
          <Lista
            items={[
              <><strong style={fuerte}>Vercel</strong>: aloja el sitio web.</>,
              <><strong style={fuerte}>Supabase</strong>: guarda las horas agendadas, las solicitudes y las fotos.</>,
              <><strong style={fuerte}>Nuestro proveedor de correo</strong>: envía las confirmaciones desde {EMAIL_CONTACTO}.</>,
              <><strong style={fuerte}>WhatsApp (Meta)</strong>: cuando nos escribes por WhatsApp o recibes el recordatorio de tu hora.</>,
            ]}
          />
          <p>
            Al ver la página, tu navegador también se conecta a <strong style={fuerte}>OpenFreeMap</strong> para cargar el mapa
            de Contacto y a <strong style={fuerte}>Google</strong> para mostrar las fotos de perfil de las reseñas. Estos
            servicios reciben datos técnicos como tu dirección IP, según sus propias políticas.
          </p>
          <p>
            Si tu atención es por un siniestro, compartimos con tu compañía de seguros lo necesario para tramitarlo.
            Fuera de esto, solo entregaremos datos a una autoridad cuando la ley lo exija.
          </p>
        </Seccion>

        <Seccion n={6} titulo="Datos fuera de Chile">
          <p>
            Algunos de estos servicios guardan o procesan los datos en servidores ubicados fuera de Chile (por ejemplo, en
            Estados Unidos). Elegimos proveedores que usan conexiones cifradas y medidas de seguridad reconocidas.
          </p>
        </Seccion>

        <Seccion n={7} titulo="Cuánto tiempo los guardamos">
          <Lista
            items={[
              <><strong style={fuerte}>Fotos del daño:</strong> se borran automáticamente {DIAS_GUARDAR_FOTOS} días después de la fecha de tu hora.</>,
              <><strong style={fuerte}>Horas agendadas y solicitudes de cotización:</strong> mientras sean necesarias para atenderte y llevar el historial de trabajos del taller. Puedes pedir que las eliminemos en cualquier momento, salvo lo que la ley nos obligue a conservar.</>,
              <><strong style={fuerte}>Documentos del trabajo</strong> (por ejemplo, boletas o facturas): por los plazos que exige la ley tributaria.</>,
            ]}
          />
        </Seccion>

        <Seccion n={8} titulo="Cookies">
          <p>
            Este sitio no usa cookies de publicidad ni herramientas para seguir tu navegación, y no tiene analítica de
            visitas. Tampoco guarda información en tu navegador para identificarte.
          </p>
        </Seccion>

        <Seccion n={9} titulo="Cómo protegemos tus datos">
          <p>
            El sitio funciona siempre con conexión cifrada (HTTPS). Los formularios tienen protección contra envíos
            masivos, las fotos se revisan antes de guardarse y solo el personal del taller puede ver tus datos.
          </p>
        </Seccion>

        <Seccion n={10} titulo="Tus derechos">
          <p>En cualquier momento puedes pedirnos:</p>
          <Lista
            items={[
              <><strong style={fuerte}>Acceso:</strong> saber qué datos tuyos tenemos y para qué los usamos.</>,
              <><strong style={fuerte}>Rectificación:</strong> corregir datos incorrectos o incompletos.</>,
              <><strong style={fuerte}>Supresión:</strong> eliminar tus datos.</>,
              <><strong style={fuerte}>Oposición:</strong> que dejemos de usarlos para un fin determinado.</>,
              <><strong style={fuerte}>Portabilidad:</strong> recibir una copia de tus datos en un formato de uso común.</>,
              <><strong style={fuerte}>Bloqueo:</strong> que suspendamos su uso de forma temporal.</>,
            ]}
          />
          <p>
            Escríbenos a{" "}
            <a href={`mailto:${EMAIL_CONTACTO}`} className={enlace} style={fuerte}>{EMAIL_CONTACTO}</a>{" "}
            indicando tu nombre, el teléfono o correo con que agendaste y qué necesitas. Para proteger tus datos, podemos
            pedirte confirmar tu identidad. Te responderemos dentro de los plazos que establece la ley. Si no quedas
            conforme con la respuesta, puedes reclamar ante la Agencia de Protección de Datos Personales.
          </p>
        </Seccion>

        <Seccion n={11} titulo="Menores de edad">
          <p>
            No buscamos recopilar datos de menores de edad. Si un menor nos entregó datos, su padre, madre o
            representante puede pedirnos eliminarlos.
          </p>
        </Seccion>

        <Seccion n={12} titulo="Cambios a esta política">
          <p>
            Si cambiamos esta política, publicaremos la nueva versión en esta página con su fecha de actualización.
          </p>
          <p>
            <Link href="/contacto" className={enlace} style={fuerte}>Ir a Contacto</Link>
          </p>
        </Seccion>
      </article>
    </div>
  );
}
