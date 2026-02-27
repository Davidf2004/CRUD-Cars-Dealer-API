import { Injectable } from '@nestjs/common';
import { Car } from '../models';
import { CreateCar, UpdateCar } from '../models/car.models';

@Injectable()
export class CarsService {
    private cars : Car[]= [
        { id: 1, make: 'Toyota', model: 'Camry', year: 2020 },
        { id: 2, make: 'Honda', model: 'Civic', year: 2019 },
        { id: 3, make: 'Ford', model: 'Mustang', year: 2021 },
    ];

    getAllCars() {
        return this.cars;
    }

    getCarsById(id: number) {
        const car = this.cars.find(car => car.id === id);
        if (!car) {
            throw new Error(`Car with id ${id} not found`);
        }
        return car;
    }

    createCar(car: CreateCar) : Car {
        const ids = this.cars.map(c => c.id);
        const nextId = Math.max(...ids) + 1;
        const newCar: Car = {
            id: nextId,
            make: car.name,
            model: car.model,
            year: car.year,
        };
        this.cars.push(newCar);
        return newCar;
    }

    updateCar(id: number, update: UpdateCar): Car {
        const index = this.cars.findIndex(car => car.id === id);
        if (index === -1) {
            throw new Error(`Car with id ${id} not found`);
        }

        const existing = this.cars[index];
        const updated: Car = {
            ...existing,
            make: update.name ?? existing.make,
            model: update.model ?? existing.model,
            year: update.year ?? existing.year,
        };

        this.cars[index] = updated;
        return updated;
    }

    deleteCar(id: number): void {
        const index = this.cars.findIndex(car => car.id === id);
        if (index === -1) {
            throw new Error(`Car with id ${id} not found`);
        }

        this.cars.splice(index, 1);
    }
}
