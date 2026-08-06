using System;
using System.Collections.Generic;
using System.Threading.Tasks;
using CampusLifeOS.Application.Common.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace CampusLifeOS.API.Controllers.v1
{
    [ApiController]
    [Route("api/v1/ai")]
    [Authorize]
    public class AiController : ControllerBase
    {
        [HttpGet("attendance-prediction/{studentId:guid}")]
        public IActionResult PredictAttendance(Guid studentId)
        {
            var result = new
            {
                StudentId = studentId,
                CurrentAttendancePercent = 74.2,
                PredictedFinalPercent = 81.5,
                IsShortageRisk = false,
                RecommendedClassesToAttend = 4,
                Insight = "Attendance is currently healthy. Attending 4 more sessions guarantees >80% threshold."
            };
            return Ok(new ApiResponse<object> { success = true, isSuccess = true, statusCode = 200, data = result, message = "AI Attendance prediction generated" });
        }

        [HttpPost("study-plan")]
        public IActionResult GenerateStudyPlan([FromBody] StudyPlanRequest dto)
        {
            var plan = new
            {
                StudentId = dto.StudentId,
                RecommendedSchedule = new[]
                {
                    new { Day = "Monday", Subject = "Algorithms & Data Structures", Hours = 2.0, TopicFocus = "Dynamic Programming & Trees" },
                    new { Day = "Tuesday", Subject = "Database Systems", Hours = 1.5, TopicFocus = "Query Optimization & Indexing" },
                    new { Day = "Wednesday", Subject = "Operating Systems", Hours = 2.0, TopicFocus = "Memory Management & Paging" }
                }
            };
            return Ok(new ApiResponse<object> { success = true, isSuccess = true, statusCode = 200, data = plan, message = "AI Study Plan generated" });
        }

        [HttpPost("question-paper")]
        public IActionResult GenerateQuestionPaper([FromBody] QuestionPaperRequest dto)
        {
            var questions = new[]
            {
                new { Id = Guid.NewGuid(), Topic = "Data Structures", QuestionText = "Explain the time complexity of QuickSort in worst and average cases.", Difficulty = "Medium", Marks = 5 },
                new { Id = Guid.NewGuid(), Topic = "DBMS", QuestionText = "What is 3NF normalization? Provide a normalized schema example.", Difficulty = "Hard", Marks = 10 }
            };
            return Ok(new ApiResponse<object> { success = true, isSuccess = true, statusCode = 200, data = questions, message = "AI Question Paper generated" });
        }

        [HttpPost("chat")]
        public IActionResult StudentChatAssistant([FromBody] ChatRequest dto)
        {
            var reply = $"AI Assistant Response: I found information regarding '{dto.Prompt}'. Your next exam is Data Structures on Friday at 10:00 AM in Room 304.";
            return Ok(new ApiResponse<object> { success = true, isSuccess = true, statusCode = 200, data = new { Response = reply }, message = "AI Assistant response" });
        }

        [HttpPost("resume-review")]
        public IActionResult ReviewResume([FromBody] ResumeReviewRequest dto)
        {
            var result = new
            {
                Score = 88,
                Feedback = "Strong technical background in React and ASP.NET. Add Docker and CI/CD pipelines to increase match score to 95%.",
                Suggestions = new[]
                {
                    new { CompanyName = "Google SDE Campus Hiring", MatchScorePercent = 92, SkillsMatched = new[] { "Algorithms", "React", "C#" } },
                    new { CompanyName = "Microsoft Cloud Associate", MatchScorePercent = 86, SkillsMatched = new[] { "SQL", "Azure", "TypeScript" } }
                }
            };
            return Ok(new ApiResponse<object> { success = true, isSuccess = true, statusCode = 200, data = result, message = "AI Resume review generated" });
        }

        [HttpPost("categorize-complaint")]
        public IActionResult CategorizeComplaint([FromBody] CategorizeComplaintRequest dto)
        {
            var category = dto.Title.Contains("WiFi", StringComparison.OrdinalIgnoreCase) || dto.Description.Contains("Internet", StringComparison.OrdinalIgnoreCase) ? "IT_Network" : "Maintenance";
            var priority = dto.Description.Contains("Urgent", StringComparison.OrdinalIgnoreCase) || dto.Description.Contains("Broken", StringComparison.OrdinalIgnoreCase) ? "High" : "Medium";

            return Ok(new ApiResponse<object> { success = true, isSuccess = true, statusCode = 200, data = new { Category = category, Priority = priority }, message = "AI Complaint categorization completed" });
        }
    }

    public record StudyPlanRequest(Guid StudentId);
    public record QuestionPaperRequest(string SubjectCode, string Difficulty);
    public record ChatRequest(string Prompt);
    public record ResumeReviewRequest(Guid StudentId);
    public record CategorizeComplaintRequest(string Title, string Description);
}
