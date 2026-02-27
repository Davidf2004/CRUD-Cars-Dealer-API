import {Body,Controller,Delete,Get,Param,ParseIntPipe,Patch,Post,} from '@nestjs/common';
import { CarsService } from './cars.service';
import type { CreateCar, UpdateCar } from '../models/car.models';

@Controller('cars')
export class CarsController {

    constructor(private readonly carsService: CarsService) {}
    @Get()
    getAllCars() {
        return this.carsService.getAllCars();
    }

    @Get(':id')
    getCarById(@Param('id', ParseIntPipe) id: number) {
        const car = this.carsService.getAllCars().find(car => car.id === id);
        if (!car) {
            return { message: 'Car not found' };
        }
        return car;
    }

    @Post()
    createCar(@Body() body: CreateCar) {
        const result = this.carsService.createCar(body);
        return result;
    }

    @Get(':id/:model')
    getModelById(@Param('id', ParseIntPipe) id: number, @Param('model') model: string) {
        const car = this.carsService.getAllCars().find(car => car.id === id && car.model.toLowerCase() === model.toLowerCase());
        if (!car) {
            return { message: 'Car not found' };
        }
        return car;
    }

    @Patch(':id')
    updateCar(@Param('id', ParseIntPipe) id: number, @Body() body: UpdateCar) {
        try {
            return this.carsService.updateCar(id, body);
        } catch (error) {
            return { message: (error as Error).message };
        }
    }

    @Delete(':id')
    deleteCar(@Param('id', ParseIntPipe) id: number) {
        try {
            this.carsService.deleteCar(id);
            return { message: `Car with id ${id} deleted successfully` };
        } catch (error) {
            return { message: (error as Error).message };
        }
    }
}
