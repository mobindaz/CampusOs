using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Application.Common.Interfaces;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Domain.Entities.Exams;
using CampusLifeOS.Domain.Interfaces;
using MediatR;

namespace CampusLifeOS.Application.Features.Exams.Commands.BulkEnterMarks;

public class BulkEnterMarksCommandHandler(IExamRepository examRepository, IExamResultRepository resultRepository, IUnitOfWork unitOfWork) : IRequestHandler<BulkEnterMarksCommand, Result<int>>
{
    public async Task<Result<int>> Handle(BulkEnterMarksCommand request, CancellationToken cancellationToken)
    {
        var exam = await examRepository.GetByIdAsync(request.Data.ExamId, cancellationToken, includeResults: true);
        if (exam == null) return Result<int>.Failure("Exam not found");

        var resultsToAdd = new List<ExamResult>();
        int processedCount = 0;

        foreach (var studentMark in request.Data.Students)
        {
            if (studentMark.MarksObtained > exam.TotalMarks) continue;

            var existingResult = exam.Results.FirstOrDefault(r => r.StudentId == studentMark.StudentId);
            if (existingResult != null)
            {
                existingResult.UpdateMarks(studentMark.MarksObtained, exam.TotalMarks, exam.PassingMarks, studentMark.Remarks);
                await resultRepository.UpdateAsync(existingResult, cancellationToken);
            }
            else
            {
                var newResult = ExamResult.Create(
                    exam.Id,
                    exam.Title,
                    studentMark.StudentId,
                    studentMark.StudentEnrollmentNumber,
                    studentMark.StudentName,
                    studentMark.MarksObtained,
                    exam.TotalMarks,
                    exam.PassingMarks,
                    studentMark.Remarks
                );
                resultsToAdd.Add(newResult);
            }
            processedCount++;
        }

        if (resultsToAdd.Any())
        {
            await resultRepository.AddRangeAsync(resultsToAdd, cancellationToken);
        }

        await unitOfWork.SaveChangesAsync(cancellationToken);

        return Result<int>.Success(processedCount);
    }
}
