using System;

namespace CampusLifeOS.Application.DTOs;

public record GenerateCertificateDto(
    string FatherName,
    string MotherName,
    DateOnly DateOfBirth,
    string Conduct,
    string GeneralCharacter
);
