import { Body, Controller, Delete, Get, Param, ParseIntPipe, Post, Put } from '@nestjs/common';
import { carsService } from './cars.service';
import type { CreateCar } from '../core/models/car.entity';

@Controller('cars')
export class CarsController {
  constructor(private readonly carsService: carsService) {}

  @Post()
  createCar(@Body() body: CreateCar) {
    return this.carsService.CreateCar(body);
  }

  @Get()
  getAllCars() {
    return this.carsService.getAllCars();
  }

  @Get(':id')
  getCarById(@Param('id', ParseIntPipe) id: number) {
    return this.carsService.getCarById(id);
  }
  @Put(':id')
  updateCar(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: CreateCar
  ) {
    return this.carsService.updateCar(id, body);
  }

  @Delete(':id')
  deleteCar(@Param('id', ParseIntPipe) id: number) {
    return this.carsService.deleteCar(id);
  }
}