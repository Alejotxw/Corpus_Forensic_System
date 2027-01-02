import React from 'react';

const assetPathPrefix = '/assets';
export const IMG_ESCUDO = `${assetPathPrefix}/34a30cc34a30f901.svg`;
export const IMG_MENU = `${assetPathPrefix}/b9ea627215fe1307.svg`;

export function ForensiaLogo({
  onClick,
  asButton = true,
}: {
  onClick?: () => void;
  asButton?: boolean;
}) {
  const content = (
    <>
      <span className="bg-[#142639] flex items-center justify-center p-[8px] rounded-[8px] shrink-0">
        <img alt="" className="block size-[18px]" src={IMG_ESCUDO} width={18} height={18} />
      </span>
      <span className="font-['Inter:Semi_Bold'] font-semibold leading-[28px] text-[#142639] text-[20px] whitespace-nowrap">
        Forensia
      </span>
    </>
  );

  if (!asButton) {
    return <div className="flex gap-[8px] items-center shrink-0">{content}</div>;
  }

  return (
    <button
      type="button"
      onClick={onClick}
      className="flex gap-[8px] items-center shrink-0 cursor-pointer rounded-[8px] text-left transition-opacity hover:opacity-85"
    >
      {content}
    </button>
  );
}

export type BotonEstado = 'Normal' | 'Secundario' | 'Claro' | 'OscuroSutil' | 'Deshabilitado';

export interface BotonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  estado?: BotonEstado;
  fullWidth?: boolean;
}

export function Boton({
  estado = 'Normal',
  fullWidth = false,
  className = '',
  disabled,
  children,
  type = 'button',
  ...rest
}: BotonProps) {
  const isDisabled = disabled || estado === 'Deshabilitado';

  const variantClasses: Record<BotonEstado, string> = {
    Normal:
      'bg-[#142639] border-[#142639] text-white hover:bg-[#1d344d] active:bg-[#0f1d2c]',
    Secundario:
      'bg-white border-[#d7e2ea] text-[#142639] hover:bg-[#f4f7fa] hover:border-[#b9cad6]',
    Claro:
      'bg-white border-white text-[#142639] hover:bg-[#f4f7fa]',
    OscuroSutil:
      'bg-[#142639] border-[#1e354d] text-white hover:bg-[#1b3148]',
    Deshabilitado:
      'bg-[#f4f7fa] border-[#f4f7fa] text-[#506477] cursor-not-allowed',
  };

  const activeStyle = isDisabled ? variantClasses.Deshabilitado : variantClasses[estado];

  return (
    <button
      type={type}
      disabled={isDisabled}
      className={`border border-solid inline-flex items-center justify-center gap-[6px] min-h-[40px] px-[16px] py-[8px] rounded-[12px] font-['Inter:Semi_Bold'] font-semibold leading-[20px] text-[14px] whitespace-nowrap transition-colors ${
        isDisabled ? 'cursor-not-allowed' : 'cursor-pointer'
      } ${fullWidth ? 'w-full' : ''} ${activeStyle} ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}

export type EtiquetaEstado = 'Normal' | 'Éxito' | 'Advertencia' | 'Error';

export function Etiqueta({
  estado = 'Normal',
  children,
  className = '',
}: {
  estado?: EtiquetaEstado;
  children: React.ReactNode;
  className?: string;
}) {
  const styleByState: Record<EtiquetaEstado, string> = {
    Normal: 'bg-[#e8f0fa] border-[#d7e2ea] text-[#142639]',
    Éxito: 'bg-[#daf7f0] border-[#d7e2ea] text-[#00746d]',
    Advertencia: 'bg-[#fff3dd] border-[#d7e2ea] text-[#835416]',
    Error: 'bg-[#fdecf0] border-[#a32841] text-[#a32841]',
  };

  return (
    <span
      className={`border border-solid inline-flex items-center px-[10px] py-[4px] rounded-[24px] font-['Inter:Semi_Bold'] font-semibold leading-[20px] text-[13px] whitespace-nowrap ${styleByState[estado]} ${className}`}
    >
      {children}
    </span>
  );
}

export interface CampoInputProps {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  type?: React.HTMLInputTypeAttribute;
  errorText?: string;
  readOnly?: boolean;
  required?: boolean;
  className?: string;
}

export function CampoInput({
  id,
  label,
  value,
  onChange,
  placeholder,
  type = 'text',
  errorText,
  readOnly = false,
  required = false,
  className = '',
}: CampoInputProps) {
  const hasError = Boolean(errorText);
  return (
    <label
      htmlFor={id}
      className={`border border-solid flex flex-col gap-[8px] items-start p-[16px] rounded-[12px] w-full transition-colors cursor-text ${
        hasError
          ? 'bg-[#fdecf0] border-[#a32841]'
          : 'bg-white border-[#d7e2ea] hover:border-[#b3c5d4] focus-within:border-[#00746d]'
      } ${className}`}
    >
      <span
        className={`font-['Inter:Semi_Bold'] font-semibold leading-[20px] text-[14px] w-full ${
          hasError ? 'text-[#a32841]' : 'text-[#142639]'
        }`}
      >
        {label}
      </span>
      <input
        id={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        readOnly={readOnly}
        required={required}
        className={`w-full bg-transparent border-0 p-0 focus:outline-none font-['Inter:Regular'] font-normal leading-[22px] text-[14px] ${
          hasError
            ? 'text-[#a32841] placeholder:text-[#a32841]/80'
            : 'text-[#142639] placeholder:text-[#506477]'
        }`}
      />
      {errorText && (
        <span className="font-['Inter:Regular'] font-normal leading-[20px] text-[13px] text-[#a32841]">
          {errorText}
        </span>
      )}
    </label>
  );
}

export interface CampoSelectProps {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: string[];
  className?: string;
}

export function CampoSelect({
  id,
  label,
  value,
  onChange,
  options,
  className = '',
}: CampoSelectProps) {
  return (
    <label
      htmlFor={id}
      className={`bg-white border border-[#d7e2ea] border-solid flex flex-col gap-[8px] items-start p-[16px] rounded-[12px] w-full transition-colors hover:border-[#b3c5d4] focus-within:border-[#00746d] cursor-pointer ${className}`}
    >
      <span className="font-['Inter:Semi_Bold'] font-semibold leading-[20px] text-[#142639] text-[14px] w-full">
        {label}
      </span>
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full bg-transparent border-0 p-0 focus:outline-none font-['Inter:Regular'] font-normal leading-[22px] text-[14px] text-[#506477] cursor-pointer"
      >
        {options.map((opt) => (
          <option key={opt} value={opt} className="text-[#142639]">
            {opt}
          </option>
        ))}
      </select>
    </label>
  );
}

export function BarraProgreso({ percent }: { percent: number }) {
  const clamped = Math.max(0, Math.min(100, percent));
  return (
    <div className="bg-[#e8f0fa] h-[6px] rounded-full overflow-hidden w-full">
      <div
        className="bg-[#00746d] h-full rounded-full transition-all duration-300"
        style={{ width: `${clamped}%` }}
      />
    </div>
  );
}
