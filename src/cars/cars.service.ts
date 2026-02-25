import { Injectable } from '@nestjs/common';
import { CreateCar } from 'src/core/models/car.entity';

@Injectable()
export class carsService {
  CreateCar(body: CreateCar) {
    throw new Error('Method not implemented.');
  }
  getAllCars() {
    throw new Error('Method not implemented.');
  }
  getCarById(id: number) {
    throw new Error('Method not implemented.');
  }
  updateCar(id: number, body: CreateCar) {
    throw new Error('Method not implemented.');
  }
  deleteCar(id: number) {
    throw new Error('Method not implemented.');
  }
}
