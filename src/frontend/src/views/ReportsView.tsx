import { useState } from 'react';
import type {
  ArtifactRecord,
  CustodyRecord,
  ForensicCase,
  ScenarioId,
} from '../types/forensia';
import { SCENARIOS } from '../data/seedData';
import { Boton } from '../components/ui';

interface ReportsViewProps {
  activeCase: ForensicCase;
  artifacts: ArtifactRecord[];
  activeScenario: ScenarioId;
  custody: CustodyRecord;
}

function escapeCsv(value: string): string {
  if (value.includes(',') || value.includes('"') || value.includes('\n')) {
    return `"${value.replace(/"/g, '""')}"`;
  }
  return value;
}

export function ReportsView({
  activeCase,
  artifacts,
  activeScenario,
  custody,
}: ReportsViewProps) {
  const [exportNotice, setExportNotice] = useState<string | null>(null);

  const scenarioInfo = SCENARIOS.find((s) => s.id === activeScenario) ?? SCENARIOS[2];
  const recoveredCount = artifacts.filter(
    (a) => a.statusByScenario[activeScenario] !== 'Perdido',
  ).length;
  const recoveredPct = Math.round((recoveredCount / Math.max(1, artifacts.length)) * 100);

  const ollamaArtifacts = artifacts.filter((a) => a.platform === 'Ollama');
  const ollamaRec = ollamaArtifacts.filter(
    (a) => a.statusByScenario[activeScenario] !== 'Perdido',
  ).length;
  const lmArtifacts = artifacts.filter((a) => a.platform === 'LM Studio');
  const lmRec = lmArtifacts.filter(
    (a) => a.statusByScenario[activeScenario] !== 'Perdido',
  ).length;

  const handleExportCsv = () => {
    const headers = [
      'Caso',
      'Escenario',
      'ID',
      'Plataforma',
      'Artefacto',
      'Ruta de copia',
      'Tipo',
      'Volatilidad',
      'Herramienta',
      'SHA-256',
      'Estado',
    ];
    const rows = artifacts.map((a) => {
      const status = a.statusByScenario[activeScenario];
      return [
        activeCase.code,
        scenarioInfo.codeLabel,
        a.id,
        a.platform,
        a.name,
        a.copyPath.replace('F-024', activeCase.code),
        a.type,
        a.volatility,
        a.tool,
        status === 'Perdido' ? '—' : (a.sha256Full ?? a.sha256Short),
        status,
      ]
        .map(escapeCsv)
        .join(',');
    });

    const csvContent = `\uFEFF${[headers.join(','), ...rows].join('\n')}`;
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `forensia-informe-${activeCase.code.toLowerCase()}-${activeScenario.toLowerCase()}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    setExportNotice(`Archivo CSV exportado para el expediente ${activeCase.code}.`);
  };

  const handleExportPdf = () => {
    setExportNotice('Se abrió el cuadro de impresión para guardar el informe como PDF.');
    window.print();
  };

  return (
    <div className="flex flex-col gap-[24px] w-full">
      {/* Cabecera */}
      <div className="flex flex-col gap-[14px] no-print">
        <div className="flex flex-col gap-[6px]">
          <p className="font-['Inter:Bold'] font-bold leading-[16px] text-[#00746d] text-[11px] tracking-[1.2px] uppercase">
            08 &nbsp;/&nbsp; ENTREGABLES · {activeCase.code}
          </p>
          <h1 className="font-['Inter:Bold'] font-bold leading-[44px] text-[#142639] text-[36px]">
            Reportes
          </h1>
          <p className="font-['Inter:Regular'] font-normal leading-[22px] text-[#506477] text-[14px]">
            Revisa el informe del caso antes de preparar la exportación.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-[10px]">
          <Boton estado="Secundario" onClick={handleExportCsv}>
            Exportar a CSV
          </Boton>
          <Boton estado="Normal" onClick={handleExportPdf}>
            Exportar a PDF
          </Boton>
          {exportNotice && (
            <span className="font-['Inter:Medium'] font-medium text-[13px] text-[#00746d]">
              {exportNotice}
            </span>
          )}
        </div>
      </div>

      {/* Vista previa del informe */}
      <article className="bg-white border border-[#d7e2ea] rounded-[16px] p-[20px] sm:p-[24px] flex flex-col gap-[20px] print-report">
        {/* Banner oscuro del informe */}
        <div className="bg-[#0b1a2b] rounded-[16px] p-[24px] flex flex-col gap-[6px]">
          <p className="font-['Inter:Bold'] font-bold leading-[16px] text-[#58e0c4] text-[11px] tracking-[1.2px] uppercase">
            INFORME FORENSE &nbsp;/&nbsp; EJEMPLO
          </p>
          <h2 className="font-['Inter:Bold'] font-bold leading-[36px] text-[24px] sm:text-[28px] text-white">
            {activeCase.code} · {activeCase.title}
          </h2>
          <p className="font-['Inter:Medium'] font-medium leading-[18px] text-[#aec3d3] text-[12px]">
            {activeCase.analyst} · {activeCase.date} · {activeCase.platform.replace(' + ', ' y ')}
          </p>
        </div>

        {/* 3 bloques resumen */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-[12px]">
          <div className="bg-[#f4f7fa] rounded-[12px] p-[16px] flex flex-col gap-[4px]">
            <p className="font-['Inter:Bold'] font-bold leading-[16px] text-[#00746d] text-[11px] tracking-[1.2px] uppercase">
              ESCENARIO
            </p>
            <p className="font-['Inter:Semi_Bold'] font-semibold leading-[22px] text-[#142639] text-[14px]">
              {scenarioInfo.codeLabel}
            </p>
          </div>
          <div className="bg-[#f4f7fa] rounded-[12px] p-[16px] flex flex-col gap-[4px]">
            <p className="font-['Inter:Bold'] font-bold leading-[16px] text-[#00746d] text-[11px] tracking-[1.2px] uppercase">
              RECUPERACIÓN
            </p>
            <p className="font-['Inter:Semi_Bold'] font-semibold leading-[22px] text-[#142639] text-[14px]">
              {recoveredCount} de {artifacts.length} · {recoveredPct} %
            </p>
          </div>
          <div className="bg-[#f4f7fa] rounded-[12px] p-[16px] flex flex-col gap-[4px]">
            <p className="font-['Inter:Bold'] font-bold leading-[16px] text-[#00746d] text-[11px] tracking-[1.2px] uppercase">
              ESTADO
            </p>
            <p className="font-['Inter:Semi_Bold'] font-semibold leading-[22px] text-[#142639] text-[14px]">
              {activeCase.status}
            </p>
          </div>
        </div>

        {/* Secciones 01-04 */}
        <div className="flex flex-col divide-y divide-[#d7e2ea]">
          <section className="py-[16px] first:pt-[4px] flex flex-col gap-[6px]">
            <h3 className="font-['Inter:Semi_Bold'] font-semibold leading-[22px] text-[#142639] text-[14px]">
              01 · Alcance
            </h3>
            <p className="font-['Inter:Regular'] font-normal leading-[22px] text-[#506477] text-[14px]">
              Revisión de artefactos y registros de sesiones de IA local recolectados en
              laboratorio. Forensia documenta el material recibido; no lo extrae.
            </p>
          </section>

          <section className="py-[16px] flex flex-col gap-[6px]">
            <h3 className="font-['Inter:Semi_Bold'] font-semibold leading-[22px] text-[#142639] text-[14px]">
              02 · Hallazgos de ejemplo
            </h3>
            <p className="font-['Inter:Regular'] font-normal leading-[22px] text-[#506477] text-[14px]">
              En {activeScenario} se registraron {ollamaRec} de {ollamaArtifacts.length} artefactos
              en Ollama y {lmRec} de {lmArtifacts.length} en LM Studio. Los resultados se limitaron
              al equipo {activeCase.workstation}.
            </p>
          </section>

          <section className="py-[16px] flex flex-col gap-[6px]">
            <h3 className="font-['Inter:Semi_Bold'] font-semibold leading-[22px] text-[#142639] text-[14px]">
              03 · Custodia e integridad
            </h3>
            <p className="font-['Inter:Regular'] font-normal leading-[22px] text-[#506477] text-[14px]">
              La copia de referencia {custody.evidenceId} de S1 se transfirió a {custody.receivedBy}{' '}
              el 18 nov 2026 a las 12:05 (UTC−05:00). El SHA-256 de referencia de E-002 quedó
              registrado.
            </p>
          </section>

          <section className="py-[16px] last:pb-[4px] flex flex-col gap-[6px]">
            <h3 className="font-['Inter:Semi_Bold'] font-semibold leading-[22px] text-[#142639] text-[14px]">
              04 · Limitaciones
            </h3>
            <p className="font-['Inter:Regular'] font-normal leading-[22px] text-[#506477] text-[14px]">
              Estos datos son ficticios; no deben interpretarse como resultados de una adquisición
              real ni extrapolarse a otras versiones o equipos.
            </p>
          </section>
        </div>
      </article>
    </div>
  );
}
