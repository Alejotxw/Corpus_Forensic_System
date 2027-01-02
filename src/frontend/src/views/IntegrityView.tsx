import React, { useRef, useState } from 'react';
import type { ArtifactRecord, ForensicCase } from '../types/forensia';
import { Boton, Etiqueta } from '../components/ui';

interface IntegrityViewProps {
  activeCase: ForensicCase;
  artifacts: ArtifactRecord[];
  onLogCheck: (artifactId: string, matched: boolean, fileName: string) => void;
}

interface SelectedSample {
  name: string;
  computedHash: string;
  sourceLabel: string;
}

async function computeFileSha256(file: File): Promise<string> {
  const buffer = await file.arrayBuffer();
  const digest = await crypto.subtle.digest('SHA-256', buffer);
  const bytes = Array.from(new Uint8Array(digest));
  return bytes.map((b) => b.toString(16).padStart(2, '0')).join('');
}

export function IntegrityView({ activeCase, artifacts, onLogCheck }: IntegrityViewProps) {
  const hashableArtifacts = artifacts.filter((a) => Boolean(a.sha256Full));
  const defaultArtifact =
    hashableArtifacts.find((a) => a.id === 'E-002') ?? hashableArtifacts[0];

  const [selectedArtifactId, setSelectedArtifactId] = useState(defaultArtifact?.id ?? 'E-002');
  const [sample, setSample] = useState<SelectedSample | null>(null);
  const [comparisonResult, setComparisonResult] = useState<'match' | 'mismatch' | null>(null);
  const [isHashing, setIsHashing] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const artifact =
    hashableArtifacts.find((a) => a.id === selectedArtifactId) ?? defaultArtifact;

  const referenceHash =
    artifact?.sha256Full ??
    '4d6a23be23cf6e0906b68ec8f41a3d3a3911634ae0f0169b05b774d0c908f26e';

  const selectExampleMatching = () => {
    setComparisonResult(null);
    setSample({
      name: `${artifact.copyPath.split('/').pop() || 'modelo.json'} (copia de ejemplo)`,
      computedHash: referenceHash,
      sourceLabel: 'Archivo de ejemplo coincidente',
    });
  };

  const selectExampleDifferent = () => {
    setComparisonResult(null);
    const altered =
      referenceHash.slice(0, 8) === '9f8e7d6c'
        ? '1a2b3c4d5e6f708192a3b4c5d6e7f8091a2b3c4d5e6f708192a3b4c5d6e7f809'
        : '9f8e7d6c5b4a39281726354453627180a9b8c7d6e5f403122130495867768594';
    setSample({
      name: 'modelo_modificado.json (archivo distinto de ejemplo)',
      computedHash: altered,
      sourceLabel: 'Archivo de ejemplo alterado',
    });
  };

  const handleLocalFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setIsHashing(true);
    setComparisonResult(null);
    try {
      const hash = await computeFileSha256(file);
      setSample({
        name: file.name,
        computedHash: hash,
        sourceLabel: 'Cálculo local SHA-256 en el navegador',
      });
    } finally {
      setIsHashing(false);
      e.target.value = '';
    }
  };

  const handleCompare = () => {
    if (!sample) return;
    const matched = sample.computedHash.toLowerCase() === referenceHash.toLowerCase();
    setComparisonResult(matched ? 'match' : 'mismatch');
    onLogCheck(artifact.id, matched, sample.name);
  };

  return (
    <div className="flex flex-col gap-[24px] w-full">
      {/* Cabecera */}
      <div className="flex flex-col gap-[6px]">
        <p className="font-['Inter:Bold'] font-bold leading-[16px] text-[#00746d] text-[11px] tracking-[1.2px] uppercase">
          06 &nbsp;/&nbsp; SHA-256 · {activeCase.code}
        </p>
        <h1 className="font-['Inter:Bold'] font-bold leading-[44px] text-[#142639] text-[36px]">
          Verificador de integridad
        </h1>
        <p className="font-['Inter:Regular'] font-normal leading-[22px] text-[#506477] text-[14px]">
          Compara el hash de una copia de laboratorio con el valor de referencia registrado.
        </p>
      </div>

      {/* Tarjeta principal */}
      <section className="bg-white border border-[#d7e2ea] rounded-[16px] p-[20px] sm:p-[24px] flex flex-col gap-[16px]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-[12px]">
          <div className="flex flex-col gap-[4px]">
            <h2 className="font-['Inter:Semi_Bold'] font-semibold leading-[28px] text-[#142639] text-[20px]">
              {artifact.id} · {artifact.name}
            </h2>
            <p className="font-['Inter:Medium'] font-medium leading-[18px] text-[#506477] text-[12px]">
              Demostración con archivos de ejemplo; no accede a tu equipo ni adquiere evidencia.
            </p>
          </div>

          <select
            aria-label="Seleccionar artefacto de referencia"
            value={selectedArtifactId}
            onChange={(e) => {
              setSelectedArtifactId(e.target.value);
              setSample(null);
              setComparisonResult(null);
            }}
            className="bg-[#f4f7fa] border border-[#d7e2ea] rounded-[10px] px-[12px] py-[8px] font-['Inter:Medium'] text-[13px] text-[#142639] cursor-pointer"
          >
            {hashableArtifacts.map((a) => (
              <option key={a.id} value={a.id}>
                {a.id} · {a.name}
              </option>
            ))}
          </select>
        </div>

        {/* Bloque: Archivo de laboratorio */}
        <div className="bg-[#f4f7fa] border border-[#d7e2ea] rounded-[12px] p-[16px] sm:p-[20px] flex flex-col gap-[12px]">
          <p className="font-['Inter:Bold'] font-bold leading-[16px] text-[#00746d] text-[11px] tracking-[1.2px] uppercase">
            ARCHIVO DE LABORATORIO
          </p>
          <p className="font-['Inter:Semi_Bold'] font-semibold leading-[20px] text-[#142639] text-[14px]">
            {isHashing
              ? 'Calculando SHA-256…'
              : sample
                ? sample.name
                : 'Ningún archivo seleccionado'}
          </p>
          {sample && (
            <p className="font-['Inter:Regular'] font-normal leading-[18px] text-[#506477] text-[12px] break-all">
              SHA-256 calculado: <span className="text-[#142639]">{sample.computedHash}</span>
            </p>
          )}

          <div className="flex flex-wrap gap-[10px] pt-[2px]">
            <Boton estado="Normal" onClick={selectExampleMatching}>
              Seleccionar archivo de ejemplo
            </Boton>
            <Boton estado="Secundario" onClick={selectExampleDifferent}>
              Probar con archivo distinto
            </Boton>
            <Boton estado="Secundario" onClick={() => fileInputRef.current?.click()}>
              Calcular SHA-256 de archivo local
            </Boton>
            <input
              ref={fileInputRef}
              type="file"
              className="hidden"
              onChange={handleLocalFileChange}
            />
          </div>
        </div>

        {/* Bloque: SHA-256 de referencia */}
        <div className="bg-[#f4f7fa] border border-[#d7e2ea] rounded-[12px] p-[16px] sm:p-[20px] flex flex-col gap-[8px]">
          <p className="font-['Inter:Bold'] font-bold leading-[16px] text-[#00746d] text-[11px] tracking-[1.2px] uppercase">
            SHA-256 DE REFERENCIA
          </p>
          <p className="font-['Inter:Medium'] font-medium leading-[22px] text-[#142639] text-[13px] break-all select-all">
            {referenceHash}
          </p>
        </div>

        {/* Resultado de comparación */}
        {comparisonResult && (
          <div
            role="status"
            className={`border rounded-[12px] p-[16px] flex flex-col sm:flex-row sm:items-center justify-between gap-[12px] ${
              comparisonResult === 'match'
                ? 'bg-[#daf7f0] border-[#00746d]/30'
                : 'bg-[#fdecf0] border-[#a32841]'
            }`}
          >
            <div className="flex flex-col gap-[4px]">
              <p
                className={`font-['Inter:Semi_Bold'] font-semibold text-[15px] ${
                  comparisonResult === 'match' ? 'text-[#00746d]' : 'text-[#a32841]'
                }`}
              >
                {comparisonResult === 'match'
                  ? 'Integridad confirmada: los hashes coinciden'
                  : 'Alteración detectada: los hashes no coinciden'}
              </p>
              <p
                className={`font-['Inter:Regular'] text-[13px] ${
                  comparisonResult === 'match' ? 'text-[#142639]' : 'text-[#a32841]'
                }`}
              >
                {comparisonResult === 'match'
                  ? `La copia analizada corresponde exactamente al registro de referencia de ${artifact.id}.`
                  : `El resumen SHA-256 calculado difiere del valor de referencia almacenado para ${artifact.id}.`}
              </p>
            </div>
            <Etiqueta estado={comparisonResult === 'match' ? 'Éxito' : 'Error'}>
              {comparisonResult === 'match' ? 'Coincide' : 'No coincide'}
            </Etiqueta>
          </div>
        )}

        <div className="pt-[2px]">
          <Boton
            estado={sample ? 'Normal' : 'Deshabilitado'}
            disabled={!sample}
            onClick={handleCompare}
          >
            Comparar hashes
          </Boton>
        </div>
      </section>
    </div>
  );
}
