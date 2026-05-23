export interface MedicineResponse {
  results: Medicine[];
}

export interface Medicine {
  id: string;

  openfda?: {
    brand_name?: string[];
    generic_name?: string[];
    manufacturer_name?: string[];
  };

  indications_and_usage?: string[];
  warnings?: string[];
  drug_interactions?: string[];
}