using System;
using System.Collections.Generic;

namespace CampusLifeOS.Application.Common.Models
{
    public class ApiResponse<T>
    {
        public bool Success { get; set; }
        public T? Data { get; set; }
        public string? Message { get; set; }
        public IReadOnlyList<string>? Errors { get; set; }
        public string? TraceId { get; set; }
        public DateTime Timestamp { get; set; }

        public ApiResponse()
        {
            Timestamp = DateTime.UtcNow;
        }

        public static ApiResponse<T> Ok(T data, string? message = null)
        {
            return new ApiResponse<T>
            {
                Success = true,
                Data = data,
                Message = message
            };
        }

        public static ApiResponse<T> Fail(string error)
        {
            return new ApiResponse<T>
            {
                Success = false,
                Message = error,
                Errors = new List<string> { error }
            };
        }

        public static ApiResponse<T> Fail(IReadOnlyList<string> errors)
        {
            return new ApiResponse<T>
            {
                Success = false,
                Message = "Multiple errors occurred.",
                Errors = errors
            };
        }
    }
}
