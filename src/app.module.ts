import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CarsController } from './cars/cars.controller';
import { CarsService } from './cars/cars.service';
// provider es cualquier clase que se pueda inyectar en otras partes de la aplicación, como servicios, repositorios, etc. En este caso, AppService es un proveedor que se puede inyectar en otros componentes de la aplicación para proporcionar funcionalidades específicas.
@Module({
  imports: [],
  controllers: [AppController, CarsController],
  providers: [AppService, CarsService],
})
export class AppModule {}
