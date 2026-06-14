import { IsBoolean, IsNotEmpty } from 'class-validator';

export class UpdateContactDto {
  @IsNotEmpty()
  @IsBoolean()
  verified: boolean;
}