import { IsEmail, IsNotEmpty, IsOptional, IsString, Matches, MaxLength } from 'class-validator';

export class CreateContactDto {
  @IsNotEmpty()
  @IsString()
  @MaxLength(100)
  @Matches(/^[A-Za-z\s,'-]+$/, {
    message: 'First name can only contain letters, hyphens, commas and apostrophes',
  })
  firstName: string;

  @IsNotEmpty()
  @IsString()
  @MaxLength(100)
  @Matches(/^[A-Za-z\s,'-]+$/, {
    message: 'Last name can only contain letters, hyphens, commas and apostrophes',
  })
  lastName: string;

  @IsEmail()
  email: string;

  @Matches(/^(\+?61|0)4\d{8}$/, {
    message: 'Phone must be a valid Australian mobile number',
  })
  phone: string;

  @IsOptional()
  @IsString()
  note?: string;
}