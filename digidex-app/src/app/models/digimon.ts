// =====================================================
// ESTRUCTURAS DE LA API: https://digi-api.com/api/v1
// =====================================================

// Estructura de Imagen
export interface DigimonImage {
  href: string;
  transparent: boolean;
}

// Estructura de Nivel
export interface DigimonLevel {
  id: number;
  level: string;
}

// Estructura de Tipo
export interface DigimonType {
  id: number;
  type: string;
}

// Estructura de Atributo
export interface DigimonAttribute {
  id: number;
  attribute: string;
}

// Estructura de Campo
export interface DigimonField {
  id: number;
  field: string;
  image: string;
}

// Estructura de Descripción
export interface DigimonDescription {
  origin: string;
  language: string;
  description: string;
}

// Estructura de Habilidad/Skill
export interface DigimonSkill {
  id: number;
  skill: string;
  translation: string;
  description: string;
}

// Estructura de Evolución
export interface DigimonEvolution {
  id: number;
  digimon: string;
  condition: string;
  image: string;
  url: string;
}

// =====================================================
// INTERFACES PRINCIPALES
// =====================================================

// Interfaz Digimon - Para lista
export interface Digimon {
  id: number;
  name: string;
  images?: DigimonImage[];
  levels?: DigimonLevel[];
  types?: DigimonType[];
  attributes?: DigimonAttribute[];
}

// Interfaz DigimonDetail - Para detalle completo
export interface DigimonDetail extends Digimon {
  xAntibody?: boolean;
  releaseDate?: string;
  fields?: DigimonField[];
  descriptions?: DigimonDescription[];
  skills?: DigimonSkill[];
  priorEvolutions?: DigimonEvolution[];
  nextEvolutions?: DigimonEvolution[];
}

// Respuesta de API para lista
export interface DigimonListResponse {
  content: Digimon[];
}
