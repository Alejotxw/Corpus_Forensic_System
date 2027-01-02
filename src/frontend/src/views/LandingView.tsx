import type { RouteId } from '../types/forensia';
import { Boton, ForensiaLogo } from '../components/ui';

const WORKFLOW_STEPS = [
  { num: '01', title: 'Identificar', desc: 'Delimita el caso y el entorno.' },
  { num: '02', title: 'Adquirir', desc: 'Registra lo adquirido en el laboratorio.' },
  { num: '03', title: 'Preservar', desc: 'Documenta integridad y custodia.' },
  { num: '04', title: 'Analizar', desc: 'Compara artefactos y escenarios.' },
  { num: '05', title: 'Reportar', desc: 'Consolida hallazgos y limitaciones.' },
];

export function LandingView({ onNavigate }: { onNavigate: (route: RouteId) => void }) {
  return (
    <div className="bg-[#f4f7fa] min-h-dvh flex flex-col w-full">
      {/* Barra superior pública */}
      <header className="bg-white border-b border-[#d7e2ea] w-full">
        <div className="max-w-[1280px] mx-auto flex items-center justify-between px-[16px] md:px-[32px] py-[16px]">
          <ForensiaLogo asButton={false} />
          <div className="hidden sm:flex items-center gap-[16px]">
            <span className="font-['Inter:Bold'] font-bold leading-[16px] text-[#506477] text-[11px] tracking-[1.2px] uppercase whitespace-nowrap">
              CUADERNO DIGITAL FORENSE
            </span>
            <button
              type="button"
              onClick={() => onNavigate('login')}
              className="bg-[#142639] hover:bg-[#1d344d] transition-colors flex items-center min-h-[40px] px-[16px] py-[8px] rounded-[8px] cursor-pointer"
            >
              <span className="font-['Inter:Semi_Bold'] font-semibold leading-[20px] text-white text-[14px] whitespace-nowrap">
                Iniciar sesión
              </span>
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 w-full max-w-[1280px] mx-auto px-[16px] md:px-[32px] py-[24px] md:py-[32px] flex flex-col gap-[24px]">
        {/* Hero principal */}
        <section className="bg-[#0b1a2b] rounded-[20px] p-[24px] md:p-[40px] lg:p-[48px] grid grid-cols-1 lg:grid-cols-12 gap-[28px] lg:gap-[32px] items-center">
          <div className="lg:col-span-7 flex flex-col gap-[18px] items-start">
            <p className="font-['Inter:Bold'] font-bold leading-[16px] text-[#58e0c4] text-[11px] tracking-[1.2px] uppercase">
              CUADERNO DIGITAL &nbsp;/&nbsp; IA LOCAL
            </p>
            <h1 className="font-['Inter:Bold'] font-bold text-white text-[36px] leading-[42px] sm:text-[48px] sm:leading-[56px] lg:text-[56px] lg:leading-[64px] tracking-[-1.5px] lg:tracking-[-2px]">
              Cada hallazgo,
              <br />
              con su contexto.
            </h1>
            <p className="font-['Inter:Regular'] font-normal leading-[22px] text-[#aec3d3] text-[14px] max-w-[560px]">
              Documenta el análisis forense de IA generativa local con Ollama y LM Studio. Reúne
              casos, evidencias y cadena de custodia en un solo lugar.
            </p>
            <div className="flex flex-col sm:flex-row gap-[10px] w-full sm:w-auto pt-[6px]">
              <Boton estado="Claro" onClick={() => onNavigate('login')} className="w-full sm:w-auto">
                Iniciar sesión &nbsp;→
              </Boton>
              <Boton
                estado="OscuroSutil"
                onClick={() => onNavigate('registro')}
                className="w-full sm:w-auto"
              >
                Crear una cuenta
              </Boton>
            </div>
          </div>

          {/* Ficha de laboratorio de ejemplo */}
          <div className="lg:col-span-5">
            <div className="bg-[#0f2136] border border-[#243952] rounded-[16px] p-[24px] flex flex-col gap-[16px]">
              <div className="flex flex-col gap-[8px]">
                <p className="font-['Inter:Bold'] font-bold leading-[16px] text-[#58e0c4] text-[11px] tracking-[1.2px] uppercase">
                  FICHA DE LABORATORIO &nbsp;/&nbsp; EJEMPLO
                </p>
                <h2 className="font-['Inter:Bold'] font-bold leading-[36px] text-[28px] text-white">
                  Expediente F-024
                </h2>
                <p className="font-['Inter:Regular'] font-normal leading-[22px] text-[#aec3d3] text-[14px]">
                  Revisión de asistentes locales
                </p>
              </div>

              <div className="bg-[#243952] h-px w-full" />

              <dl className="flex flex-col gap-[12px] text-[13px]">
                <div className="flex items-center justify-between gap-[12px]">
                  <dt className="font-['Inter:Medium'] font-medium text-[#aec3d3]">01 &nbsp;Plataformas</dt>
                  <dd className="font-['Inter:Semi_Bold'] font-semibold text-white text-right">
                    Ollama · LM Studio
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-[12px]">
                  <dt className="font-['Inter:Medium'] font-medium text-[#aec3d3]">02 &nbsp;Evidencia</dt>
                  <dd className="font-['Inter:Semi_Bold'] font-semibold text-white text-right">
                    17 artefactos de referencia
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-[12px]">
                  <dt className="font-['Inter:Medium'] font-medium text-[#aec3d3]">03 &nbsp;Trazabilidad</dt>
                  <dd className="font-['Inter:Semi_Bold'] font-semibold text-white text-right">
                    Registro cronológico
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </section>

        {/* Aviso: Documenta, no extrae */}
        <section className="bg-white border border-[#d7e2ea] rounded-[16px] p-[24px] flex flex-col gap-[8px]">
          <h2 className="font-['Inter:Semi_Bold'] font-semibold leading-[28px] text-[#142639] text-[20px]">
            Documenta, no extrae
          </h2>
          <p className="font-['Inter:Regular'] font-normal leading-[22px] text-[#506477] text-[14px]">
            Forensia no extrae evidencia. Solo registra y organiza lo obtenido en el laboratorio.
            Los datos de este prototipo son ficticios y se marcan como ejemplo.
          </p>
        </section>

        {/* Flujo de trabajo 01-05 */}
        <section className="flex flex-col gap-[16px] pt-[4px] pb-[20px]">
          <div className="flex flex-col gap-[6px]">
            <p className="font-['Inter:Bold'] font-bold leading-[16px] text-[#00746d] text-[11px] tracking-[1.2px] uppercase">
              01—05 &nbsp;/&nbsp; FLUJO DE TRABAJO
            </p>
            <h2 className="font-['Inter:Bold'] font-bold leading-[36px] text-[#142639] text-[28px]">
              Del caso al informe
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-[14px]">
            {WORKFLOW_STEPS.map((step) => (
              <div
                key={step.num}
                className="bg-white border border-[#d7e2ea] rounded-[16px] p-[20px] flex flex-col gap-[8px]"
              >
                <span className="font-['Inter:Bold'] font-bold leading-[16px] text-[#00746d] text-[11px] tracking-[1.2px]">
                  {step.num}
                </span>
                <h3 className="font-['Inter:Semi_Bold'] font-semibold leading-[28px] text-[#142639] text-[20px]">
                  {step.title}
                </h3>
                <p className="font-['Inter:Regular'] font-normal leading-[22px] text-[#506477] text-[14px]">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="pt-[4px]">
            <Boton
              estado="Secundario"
              onClick={() => onNavigate('metodologia')}
              className="w-full sm:w-auto"
            >
              Consultar metodología &nbsp;→
            </Boton>
          </div>
        </section>
      </main>
    </div>
  );
}
