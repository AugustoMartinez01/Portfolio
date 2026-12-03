import { perfil, herramientas } from '../data/perfil.js'
import TituloSeccion from './TituloSeccion.jsx'
import { useIdioma } from '../i18n.jsx'
import { useAparecer } from '../animaciones.jsx'

export default function SobreMi() {
  const { t } = useIdioma()
  const refTexto = useAparecer()
  const refTarjetas = useAparecer()

  return (
    <section className="seccion seccion--sobre" id="sobre-mi">
      <div className="contenedor sobre">
        <div className="sobre__texto" ref={refTexto}>
          <TituloSeccion
            numero="03"
            etiqueta={t.sobreMi.etiqueta}
            titulo={t.sobreMi.titulo}
            marcado={t.sobreMi.tituloMarcado}
          />
          <div className="sobre__perfil">
            <img
              className="sobre__foto"
              src="/foto-augusto.jpg"
              alt={perfil.nombre}
              width="160"
              height="160"
              loading="lazy"
            />
            <div className="sobre__nombre">
              <strong>{perfil.nombre}</strong>
              <span>{perfil.apodo} · San Miguel de Tucumán</span>
            </div>
          </div>
          <p>{t.sobreMi.parrafo1(perfil.apodo)}</p>
          <p>{t.sobreMi.parrafo2}</p>
        </div>

        <div className="sobre__tarjetas" ref={refTarjetas}>
          <div className="sobre__tarjeta">
            <h3 className="sobre__subtitulo">{t.sobreMi.idiomas}</h3>
            <ul className="chips chips--grandes chips--rellenos">
              {t.sobreMi.listaIdiomas.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
          </div>

          <div className="sobre__tarjeta">
            <h3 className="sobre__subtitulo">{t.sobreMi.herramientas}</h3>
            <div className="herramientas">
              {Object.entries(herramientas).map(([grupo, lista]) => (
                <div key={grupo} className={`herramientas__grupo herramientas__grupo--${grupo}`}>
                  <p className="herramientas__titulo">{t.sobreMi.grupos[grupo]}</p>
                  <ul className="chips chips--herramientas">
                    {lista.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
