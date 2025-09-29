import { IsNotEmpty } from "class-validator";

export class CreateReservationDto {
    @IsNotEmpty()
    userId: number;

    @IsNotEmpty()
    roomId: number;

    @IsNotEmpty()
    date: string;

    @IsNotEmpty()
    hour: number; 
}