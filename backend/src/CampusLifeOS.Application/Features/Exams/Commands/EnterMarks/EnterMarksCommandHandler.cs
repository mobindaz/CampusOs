using System;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Application.Common.Interfaces;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Exams.DTOs;
using CampusLifeOS.Domain.Entities.Exams;
using CampusLifeOS.Domain.Interfaces;
using MediatR;

namespace CampusLifeOS.Application.Features.Exams.Commands.EnterMarks;

public class EnterMarksCommandHandler(IExamRepository examRepository, IExamResultRepository resultRepository, IUnitOfWork unitOfWork) : IRequestHandler<EnterMarksCommand, Result<ExamResultDto>>
{
    public async Task<Result<ExamResultDto>> Handle(EnterMarksCommand request, CancellationToken cancellationToken)
    {
        var exam = await examRepository.GetByIdAsync(request.Data.ExamId, cancellationToken, includeResults: true);
        if (exam == null) return Result<ExamResultDto>.Failure("Exam not found");
        
        if (request.Data.MarksObtained > exam.TotalMarks)
            return Result<ExamResultDto>.Failure("Marks obtained cannot be greater than total marks");

        var existingResult = exam.Results.FirstOrDefault(r => r.StudentId == request.Data.StudentId);
        
        ExamResult result;
        if (existingResult != null)
        {
            existingResult.UpdateMarks(request.Data.MarksObtained, exam.TotalMarks, exam.PassingMarks, request.Data.Remarks);
            await resultRepository.UpdateAsync(existingResult, cancellationToken);
            result = existingResult;
        }
        else
        {
            result = ExamResult.Create(
                exam.Id,
                exam.Title,
                request.Data.StudentId,
                request.Data.StudentEnrollmentNumber,
                request.Data.StudentName,
                request.Data.MarksObtained,
                exam.TotalMarks,
                exam.PassingMarks,
                request.Data.Remarks
            );
            await resultRepository.AddAsync(result, cancellationToken);
        }

        await unitOfWork.SaveChangesAsync(cancellationToken);

        var dto = new ExamResultDto(
            result.Id,
            result.ExamId,
            result.ExamTitle,
            result.StudentId,
            result.StudentEnrollmentNumber,
            result.StudentName,
            result.MarksObtained,
            result.MaxMarks,
            result.Percentage,
            result.Grade,
            result.Grade.ToString(),
            result.IsPassed,
            result.Remarks
        );

        return Result<ExamResultDto>.Success(dto);
    }
}
