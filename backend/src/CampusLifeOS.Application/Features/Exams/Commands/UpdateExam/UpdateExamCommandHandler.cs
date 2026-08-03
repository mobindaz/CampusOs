using System;
using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Application.Common.Interfaces;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Exams.DTOs;
using CampusLifeOS.Domain.Interfaces;
using MediatR;

namespace CampusLifeOS.Application.Features.Exams.Commands.UpdateExam;

public class UpdateExamCommandHandler(IExamRepository examRepository, IUnitOfWork unitOfWork) : IRequestHandler<UpdateExamCommand, Result<ExamDetailDto>>
{
    public async Task<Result<ExamDetailDto>> Handle(UpdateExamCommand request, CancellationToken cancellationToken)
    {
        var exam = await examRepository.GetByIdAsync(request.Id, cancellationToken);
        
        if (exam == null)
            return Result<ExamDetailDto>.Failure("Exam not found");

        exam.Update(
            request.Data.Title,
            request.Data.ExamType,
            request.Data.Semester,
            request.Data.AcademicYear,
            request.Data.ExamDate,
            request.Data.StartTime,
            request.Data.EndTime,
            request.Data.TotalMarks,
            request.Data.PassingMarks,
            request.Data.Venue,
            request.Data.Status
        );

        await examRepository.UpdateAsync(exam, cancellationToken);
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
            exam.Results.Count,
            0,
            Array.Empty<ExamResultDto>()
        );

        return Result<ExamDetailDto>.Success(dto);
    }
}
