export interface Car {
  id: number;
  make: string;
  model: string;
  year: number;
}

export interface CreateCar {
  name: string;
  model: string;
  year: number;
}

export interface UpdateCar {
  name?: string;
  model?: string;
  year?: number;
}
