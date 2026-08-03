using System;
using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Application.Common.Interfaces;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Exams.DTOs;
using CampusLifeOS.Domain.Entities.Exams;
using CampusLifeOS.Domain.Interfaces;
using MediatR;

namespace CampusLifeOS.Application.Features.Exams.Commands.CreateExam;

public class CreateExamCommandHandler(IExamRepository examRepository, IUnitOfWork unitOfWork) : IRequestHandler<CreateExamCommand, Result<ExamDetailDto>>
{
    public async Task<Result<ExamDetailDto>> Handle(CreateExamCommand request, CancellationToken cancellationToken)
    {
        var exam = Exam.Create(
            request.Data.Title,
            request.Data.ExamType,
            request.Data.DepartmentId,
            request.Data.DepartmentName,
            request.Data.CourseId,
            request.Data.CourseCode,
            request.Data.CourseName,
            request.Data.Semester,
            request.Data.AcademicYear,
            request.Data.ExamDate,
            request.Data.StartTime,
            request.Data.EndTime,
            request.Data.TotalMarks,
            request.Data.PassingMarks,
            request.Data.Venue
        );

        await examRepository.AddAsync(exam, cancellationToken);
        await unitOfWork.SaveChangesAsync(cancellationToken);

        var dto = new ExamDetailDto(
            exam.Id,
            exam.Title,
            exam.ExamType,
            exam.ExamType.ToString(),
            exam.DepartmentId,
            exam.DepartmentName,
            exam.CourseId,
            exam.CourseCode,
            exam.CourseName,
            exam.Semester,
            exam.AcademicYear,
            exam.ExamDate,
            exam.StartTime,
            exam.EndTime,
            exam.TotalMarks,
            exam.PassingMarks,
            exam.Venue,
            exam.Status,
            exam.Status.ToString(),
            exam.CreatedAt,
            0,
            0,
            Array.Empty<ExamResultDto>()
        );

        return Result<ExamDetailDto>.Success(dto);
    }
}
