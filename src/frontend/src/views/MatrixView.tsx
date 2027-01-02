import { useState } from 'react';
import type {
  ArtifactRecord,
  ArtifactStatus,
  ForensicCase,
  RouteId,
  ScenarioId,
} from '../types/forensia';
import { SCENARIOS } from '../data/seedData';
import { Boton, Etiqueta, type EtiquetaEstado } from '../components/ui';

function artifactBadge(status: ArtifactStatus): EtiquetaEstado {
  switch (status) {
    case 'Persistente':
      return 'Éxito';
    case 'Recuperable':
      return 'Advertencia';
    default:
      return 'Error';
  }
}

interface MatrixViewProps {
  activeCase: ForensicCase;
  artifacts: ArtifactRecord[];
  activeScenario: ScenarioId;
  onSelectScenario: (scenario: ScenarioId) => void;
  onNavigate: (route: RouteId) => void;
}

export function MatrixView({
  activeCase,
  artifacts,
  activeScenario,
  onSelectScenario,
  onNavigate,
}: MatrixViewProps) {
  const [platformFilter, setPlatformFilter] = useState<'Todas' | 'Ollama' | 'LM Studio'>('Todas');

  const currentScenario = SCENARIOS.find((s) => s.id === activeScenario) ?? SCENARIOS[2];
  const visibleArtifacts = artifacts.filter(
    (a) => platformFilter === 'Todas' || a.platform === platformFilter,
  );

  return (
    <div className="flex flex-col gap-[24px] w-full">
      {/* Cabecera */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-[16px]">
        <div className="flex flex-col gap-[6px]">
          <p className="font-['Inter:Bold'] font-bold leading-[16px] text-[#00746d] text-[11px] tracking-[1.2px] uppercase">
            03 &nbsp;/&nbsp; INVENTARIO · {activeCase.code}
          </p>
          <h1 className="font-['Inter:Bold'] font-bold leading-[44px] text-[#142639] text-[36px]">
            Matriz de artefactos
          </h1>
          <p className="font-['Inter:Regular'] font-normal leading-[22px] text-[#506477] text-[14px]">
            {artifacts.length} registros de ejemplo. Las rutas corresponden a copias ficticias de
            laboratorio.
          </p>
        </div>

        <Boton
          estado="Normal"
          onClick={() => onNavigate('escenarios')}
          className="w-full sm:w-auto shrink-0"
        >
          Ver escenarios &nbsp;→
        </Boton>
      </div>

      {/* Banner del escenario activo */}
      <section className="bg-white border border-[#d7e2ea] rounded-[16px] p-[20px] flex flex-col lg:flex-row lg:items-center justify-between gap-[16px]">
        <div className="flex flex-col gap-[4px]">
          <h2 className="font-['Inter:Semi_Bold'] font-semibold leading-[22px] text-[#142639] text-[15px]">
            Escenario {currentScenario.codeLabel}
          </h2>
          <p className="font-['Inter:Medium'] font-medium leading-[18px] text-[#506477] text-[12px]">
            Los hashes de ejemplo se muestran abreviados. «—» indica que no hay hash registrado.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-[8px]">
          <div className="flex flex-wrap gap-[6px]" role="group" aria-label="Cambiar escenario">
            {SCENARIOS.map((sc) => (
              <button
                key={sc.id}
                type="button"
                onClick={() => onSelectScenario(sc.id)}
                className={`px-[10px] py-[6px] rounded-[8px] font-['Inter:Semi_Bold'] font-semibold text-[12px] cursor-pointer transition-colors border ${
                  sc.id === activeScenario
                    ? 'bg-[#142639] text-white border-[#142639]'
                    : 'bg-white text-[#506477] border-[#d7e2ea] hover:bg-[#f4f7fa] hover:text-[#142639]'
                }`}
              >
                {sc.id}
              </button>
            ))}
          </div>
          <select
            aria-label="Filtrar plataforma"
            value={platformFilter}
            onChange={(e) => setPlatformFilter(e.target.value as 'Todas' | 'Ollama' | 'LM Studio')}
            className="bg-[#f4f7fa] border border-[#d7e2ea] rounded-[8px] px-[10px] py-[6px] font-['Inter:Medium'] text-[12px] text-[#142639] cursor-pointer"
          >
            <option value="Todas">Todas las plataformas</option>
            <option value="Ollama">Ollama</option>
            <option value="LM Studio">LM Studio</option>
          </select>
        </div>
      </section>

      {/* Tabla de artefactos */}
      <section className="bg-white border border-[#d7e2ea] rounded-[16px] p-[12px] sm:p-[16px] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[860px] border-collapse text-left">
            <thead>
              <tr className="bg-[#e8f0fa]">
                <th className="py-[12px] px-[12px] rounded-l-[10px] font-['Inter:Semi_Bold'] font-semibold text-[#142639] text-[13px]">
                  ID
                </th>
                <th className="py-[12px] px-[10px] font-['Inter:Semi_Bold'] font-semibold text-[#142639] text-[13px]">
                  Plataforma
                </th>
                <th className="py-[12px] px-[10px] font-['Inter:Semi_Bold'] font-semibold text-[#142639] text-[13px]">
                  Artefacto
                </th>
                <th className="py-[12px] px-[10px] font-['Inter:Semi_Bold'] font-semibold text-[#142639] text-[13px]">
                  Ruta de copia
                </th>
                <th className="py-[12px] px-[10px] font-['Inter:Semi_Bold'] font-semibold text-[#142639] text-[13px]">
                  Tipo
                </th>
                <th className="py-[12px] px-[10px] font-['Inter:Semi_Bold'] font-semibold text-[#142639] text-[13px]">
                  Volatilidad
                </th>
                <th className="py-[12px] px-[10px] font-['Inter:Semi_Bold'] font-semibold text-[#142639] text-[13px]">
                  Herramienta
                </th>
                <th className="py-[12px] px-[10px] font-['Inter:Semi_Bold'] font-semibold text-[#142639] text-[13px]">
                  SHA-256
                </th>
                <th className="py-[12px] px-[12px] rounded-r-[10px] font-['Inter:Semi_Bold'] font-semibold text-[#142639] text-[13px]">
                  Estado
                </th>
              </tr>
            </thead>
            <tbody>
              {visibleArtifacts.map((row, idx) => {
                const status = row.statusByScenario[activeScenario];
                const isStriped = idx % 2 === 0;
                return (
                  <tr
                    key={row.id}
                    className={isStriped ? 'bg-[#f4f7fa]/75' : 'bg-white'}
                  >
                    <td className="py-[12px] px-[12px] font-['Inter:Semi_Bold'] font-semibold text-[#142639] text-[13px] whitespace-nowrap">
                      {row.id}
                    </td>
                    <td className="py-[12px] px-[10px] font-['Inter:Regular'] text-[#506477] text-[13px] whitespace-nowrap">
                      {row.platform}
                    </td>
                    <td className="py-[12px] px-[10px] font-['Inter:Regular'] text-[#506477] text-[13px]">
                      {row.name}
                    </td>
                    <td className="py-[12px] px-[10px] font-['Inter:Regular'] text-[#506477] text-[12px] break-all">
                      {row.copyPath.replace('F-024', activeCase.code)}
                    </td>
                    <td className="py-[12px] px-[10px] font-['Inter:Regular'] text-[#506477] text-[12px] whitespace-nowrap">
                      {row.type}
                    </td>
                    <td className="py-[12px] px-[10px] font-['Inter:Regular'] text-[#506477] text-[12px] whitespace-nowrap">
                      {row.volatility}
                    </td>
                    <td className="py-[12px] px-[10px] font-['Inter:Regular'] text-[#506477] text-[12px] whitespace-nowrap">
                      {row.tool}
                    </td>
                    <td
                      className="py-[12px] px-[10px] font-['Inter:Regular'] text-[#506477] text-[12px] whitespace-nowrap"
                      title={row.sha256Full ?? 'Sin hash registrado'}
                    >
                      {status === 'Perdido' ? '—' : row.sha256Short}
                    </td>
                    <td className="py-[12px] px-[12px] whitespace-nowrap">
                      <Etiqueta estado={artifactBadge(status)}>{status}</Etiqueta>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      <div className="flex flex-wrap gap-[10px]">
        <Boton estado="Secundario" onClick={() => onNavigate('escenarios')}>
          Continuar a escenarios
        </Boton>
        <Boton estado="Secundario" onClick={() => onNavigate('integridad')}>
          Verificar integridad SHA-256
        </Boton>
      </div>
    </div>
  );
}
