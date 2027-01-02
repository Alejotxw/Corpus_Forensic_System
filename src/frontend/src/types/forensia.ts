export type RouteId =
  | 'inicio'
  | 'login'
  | 'registro'
  | 'panel'
  | 'casos'
  | 'nuevo-caso'
  | 'matriz'
  | 'escenarios'
  | 'custodia'
  | 'integridad'
  | 'metodologia'
  | 'reportes';

export type WorkspaceRouteId = Exclude<RouteId, 'inicio' | 'login' | 'registro'>;

export type CasePlatform = 'Ollama' | 'LM Studio' | 'Ollama + LM Studio';
export type CaseStatus = 'Identificación' | 'Preservación' | 'En análisis' | 'Reportado';
export type ArtifactStatus = 'Persistente' | 'Recuperable' | 'Perdido';
export type ScenarioId = 'S1' | 'S2' | 'S3' | 'S4' | 'S5';

export interface UserAccount {
  name: string;
  email: string;
  password: string;
}

export interface ForensicCase {
  id: string;
  code: string;
  title: string;
  analyst: string;
  workstation: string;
  os: string;
  platform: CasePlatform;
  date: string;
  updatedAt: string;
  status: CaseStatus;
  notes?: string;
}

export interface ArtifactRecord {
  id: string;
  platform: 'Ollama' | 'LM Studio';
  name: string;
  copyPath: string;
  type: 'JSON' | 'JSONL' | 'LOG' | 'CSV' | 'BIN';
  volatility: 'Baja' | 'Alta';
  tool: 'Inventario' | 'Visor';
  sha256Short: string;
  sha256Full: string | null;
  statusByScenario: Record<ScenarioId, ArtifactStatus>;
}

export interface ScenarioInfo {
  id: ScenarioId;
  codeLabel: string;
  description: string;
  recoveredCount: number;
  totalCount: number;
  sampleId: string;
  status: ArtifactStatus;
}

export interface CustodyTimelineItem {
  id: string;
  time: string;
  title: string;
  detail: string;
}

export interface CustodyRecord {
  evidenceId: string;
  evidenceLabel: string;
  contextNote: string;
  responsible: string;
  tag: string;
  tagDateTime: string;
  container: string;
  seal: string;
  deliveredBy: string;
  receivedBy: string;
  reasonAndDestination: string;
  transferDateTime: string;
  timelineDateHeader: string;
  timeline: CustodyTimelineItem[];
}

export interface MethodologyItem {
  id: string;
  text: string;
  done: boolean;
}

export interface MethodologyPhase {
  id: string;
  code: string;
  title: string;
  description: string;
  items: MethodologyItem[];
}

export interface ActivityEntry {
  id: string;
  timestamp: string;
  title: string;
  detail: string;
}

export interface ForensiaState {
  users: UserAccount[];
  currentUser: Omit<UserAccount, 'password'> | null;
  cases: ForensicCase[];
  activeCaseId: string;
  activeScenario: ScenarioId;
  artifacts: ArtifactRecord[];
  custody: CustodyRecord;
  methodology: MethodologyPhase[];
  activity: ActivityEntry[];
}
